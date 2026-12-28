// Salvamento: banco da página (vale em qualquer aparelho da conta) ou, sem ele, só neste aparelho.
const Banco = {
  db: null, fila: new Map(), indo: false, erro: false, aviso: () => {},
  async abrir() {
    if (!window.claude?.use) return false;
    const espera = new Promise(r => setTimeout(r, 12000, null));
    try { this.db = await Promise.race([Promise.resolve(window.claude?.use?.('db')), espera]) || null; } catch { this.db = null; }
    return !!this.db;
  },
  ler(k) { try { return JSON.parse(localStorage.getItem('grim:' + k)); } catch { return null; } },
  por(k, v) { try { v == null ? localStorage.removeItem('grim:' + k) : localStorage.setItem('grim:' + k, JSON.stringify(v)); return true; } catch { return false; } },
  locais() { try { return Object.keys(localStorage).filter(k => /^grim:saves\/[^/]+$/.test(k)).map(k => this.ler(k.slice(5))).filter(Boolean); } catch { return []; } },
  prazo: p => Promise.race([p, new Promise((_, n) => setTimeout(n, 10000, { code: 'unavailable' }))]),
  async listar() {
    if (!this.db) return this.locais();
    const s = await this.prazo(this.db.collection('saves').get()), l = s.docs.map(d => clone(d.data()));
    for (const x of this.locais()) if (!l.some(y => y.id === x.id) && !s.metadata.fromCache) { // jogo criado sem conexão com o banco: sobe agora
      l.push(x);
      for (const t of this.ler(`turnos/${x.id}`) || []) this.gravar(`saves/${x.id}/turnos/${t.id}`, t);
      this.gravar('saves/' + x.id, x);
    }
    return l;
  },
  async turnos(id, antes = 1e9) {
    if (!this.db) return (this.ler(`turnos/${id}`) || []).filter(t => t.n < antes).slice(-30);
    const s = await this.prazo(this.db.collection(`saves/${id}/turnos`).where('n', '<', antes).orderBy('n', 'desc').limit(30).get());
    return s.docs.map(d => clone(d.data())).reverse();
  },
  gravar(cam, dado) { // dado null apaga
    if (!this.db) {
      const m = cam.match(/^saves\/([^/]+)\/turnos\/(.+)$/);
      let ok;
      if (m) { const k = `turnos/${m[1]}`, l = (this.ler(k) || []).filter(t => t.id !== m[2]); if (dado) l.push(dado); ok = this.por(k, l.slice(-120)); }
      else { ok = this.por(cam, dado); if (!dado) this.por('turnos/' + cam.slice(6), null); }
      if (!ok) this.aviso('Não consegui salvar neste aparelho.');
      return;
    }
    this.fila.set(cam, dado && clone(dado)); this.escoar();
  },
  async escoar() {
    if (this.indo) return; this.indo = true;
    while (this.fila.size) {
      const [cam, dado] = this.fila.entries().next().value;
      try {
        await (dado ? this.db.doc(cam).set(dado) : this.db.doc(cam).delete());
        if (this.fila.get(cam) === dado) this.fila.delete(cam);
        const m = cam.match(/^saves\/([^/]+)$/); if (m && this.ler(cam)) { this.por(cam, null); this.por('turnos/' + m[1], null); }
        if (this.erro) { this.erro = false; this.aviso('Tudo salvo de novo.'); }
      } catch (e) {
        if (!this.erro) { this.erro = true; this.aviso(e?.code === 'quota_exceeded' ? 'O espaço para salvar acabou. Apague uma aventura antiga.' : 'Ainda não salvou. Vou tentar de novo; não feche a página.'); }
        setTimeout(() => this.escoar(), 8000); break;
      }
    }
    this.indo = false;
  },
  async apagar(id) {
    if (this.db) for (;;) { const s = await this.prazo(this.db.collection(`saves/${id}/turnos`).limit(200).get()); if (s.empty) break; for (const d of s.docs) await this.db.doc(`saves/${id}/turnos/${d.id}`).delete(); }
    this.gravar('saves/' + id, null);
  },
};
