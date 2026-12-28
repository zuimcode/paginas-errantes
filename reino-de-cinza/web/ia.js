// IA opcional: usa o Gemini com a chave gratuita do jogador. O jogo inteiro funciona sem ela.
// A chave fica só no navegador (localStorage) e só é enviada ao Google.
const IA = {
  url: 'https://generativelanguage.googleapis.com/v1beta/', pausa: {}, usado: '',
  chave: () => Banco.ler('chave') || '',
  // Tempos: sem texto em ESPERA, chama outro modelo em paralelo; sem nenhum texto em TOTAL, ou parado no meio por PARADA, desiste.
  ESPERA: 9000, TOTAL: 60000, PARADA: 20000, semNivel: {},
  async listar(chave, signal) { // modelos de texto que esta chave enxerga, na ordem em que vale a pena tentar
    const c = new AbortController(), para = () => c.abort(), t = setTimeout(para, 15000); signal?.addEventListener('abort', para);
    let r, j;
    try { r = await fetch(this.url + 'models?pageSize=1000', { headers: { 'x-goog-api-key': chave }, signal: c.signal }); if (r.ok) j = await r.json(); }
    catch { throw { code: signal?.aborted ? 'cancelled' : 'rede' }; } finally { clearTimeout(t); signal?.removeEventListener('abort', para); }
    if (!r.ok) throw { code: [400, 401, 403].includes(r.status) ? 'chave' : r.status === 429 ? 'limite' : 'rede' };
    const l = (j.models || []).filter(m => m.supportedGenerationMethods?.includes('generateContent')).map(m => m.name.replace('models/', ''))
      .filter(n => /^gemini-/.test(n) && !/pro|image|tts|live|audio|embed|computer|robotic|carbon|argon|neon|omni|transl|transcr|research|-\d{3}$/.test(n));
    if (!l.length) throw { code: 'sem_modelo' };
    const ord = this.ordenar(l); Banco.por('modelos2', { em: Date.now(), l: ord }); return ord;
  },
  ordenar(l) { // intercala os Flash com os Flash-Lite, que respondem mais rápido; o resto vai para o fim
    const v = n => (parseFloat(n.match(/-(\d+(\.\d+)?)/)?.[1]) || 0) - (/preview|exp/.test(n) ? .05 : 0), novo = (a, b) => v(b) - v(a);
    const f = l.filter(n => /flash/.test(n) && !/lite|latest/.test(n)).sort(novo), li = l.filter(n => /flash-lite/.test(n) && !/latest/.test(n)).sort(novo), mix = [];
    for (let i = 0; i < Math.max(f.length, li.length); i++) mix.push(...[f[i], li[i]].filter(Boolean));
    return [...mix, ...l.filter(n => !mix.includes(n)).sort(novo)];
  },
  async modelos(signal) {
    const c = Banco.ler('modelos2'), l = c && Date.now() - c.em < 864e5 ? c.l : await this.listar(this.chave(), signal), pref = Banco.ler('modelo');
    return pref && l.includes(pref) ? [pref, ...l.filter(x => x !== pref)] : l;
  },
  async perguntar(prompt, { signal, onText, onEstado }) {
    if (!this.chave()) throw { code: 'sem_chave' };
    const l = await this.modelos(signal), livres = l.filter(m => !(this.pausa[m] > Date.now())), fila = (livres.length ? livres : l).slice(0, 6);
    if (signal?.aborted) throw { code: 'cancelled' };
    return new Promise((ok, erro) => {
      const ativos = new Map(); let dono = null, acabou = false, falha = '', tEspera, tParada;
      const fim = (f, v) => { if (acabou) return; acabou = true; clearTimeout(tEspera); clearTimeout(tParada); clearTimeout(tTotal); signal?.removeEventListener('abort', parar); for (const c of ativos.values()) c.abort(); f(v); };
      const parar = () => fim(erro, { code: 'cancelled' });
      const tTotal = setTimeout(() => { if (dono) return; for (const m of ativos.keys()) this.pausa[m] = Date.now() + 3e5; fim(erro, { code: 'lenta' }); }, this.TOTAL);
      const vigia = () => { clearTimeout(tParada); tParada = setTimeout(() => { this.pausa[dono] = Date.now() + 3e5; fim(erro, { code: 'parou' }); }, this.PARADA); };
      const proximo = () => {
        clearTimeout(tEspera); if (acabou || dono) return;
        const m = fila.shift();
        if (!m) { if (!ativos.size) fim(erro, { code: falha || 'ocupada' }); return; }
        const c = new AbortController(); ativos.set(m, c);
        this.chamar(m, prompt, c.signal, x => { // o primeiro que escrever fica com o turno
          if (acabou || dono && dono !== m) return;
          if (!dono) { dono = m; clearTimeout(tEspera); for (const [n, k] of ativos) if (n !== m) k.abort(); }
          vigia(); onText(x);
        }).then(r => {
          if (acabou || dono && dono !== m) return;
          if (r.text != null) { this.usado = m; return fim(ok, r); }
          ativos.delete(m); falha = falha === 'limite' ? falha : r.falha;
          this.pausa[m] = Date.now() + (r.falha === 'limite' ? 6e5 : 6e4); onEstado?.('Esse modelo está cheio. Tentando outro…'); proximo();
        }, e => { if (!acabou && (!dono || dono === m)) fim(erro, e); });
        tEspera = setTimeout(() => { if (fila.length && ativos.size < 3) { onEstado?.('A IA gratuita está lenta. Chamando outro modelo…'); proximo(); } }, this.ESPERA);
      };
      signal?.addEventListener('abort', parar); proximo();
    });
  },
  pensar(m) { // pouco raciocínio antes de escrever: por padrão alguns modelos pensam por muito tempo
    if (this.semNivel[m]) return {};
    return { thinkingConfig: /^gemini-2/.test(m) ? { thinkingBudget: 0 } : { thinkingLevel: /lite/.test(m) ? 'minimal' : 'low' } };
  },
  async chamar(m, prompt, signal, onText) {
    let r, text = '', fim = '', bloqueio = false;
    try {
      r = await fetch(`${this.url}models/${encodeURIComponent(m)}:streamGenerateContent?alt=sse`, { method: 'POST', signal, headers: { 'content-type': 'application/json', 'x-goog-api-key': this.chave() },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 8192, ...this.pensar(m) } }) });
      if (!r.ok) {
        const e = JSON.stringify(await r.json().catch(() => ''));
        if (r.status === 401 || r.status === 403 && !/model/i.test(e) || /API_KEY_INVALID|API key/i.test(e)) throw { code: 'chave' };
        if (/location is not supported/i.test(e)) throw { code: 'regiao' };
        if (r.status === 400 && /thinking/i.test(e) && !this.semNivel[m]) { this.semNivel[m] = true; return this.chamar(m, prompt, signal, onText); }
        return { falha: r.status === 429 ? 'limite' : 'ocupada' };
      }
      const le = r.body.getReader(), dec = new TextDecoder(); let resto = '';
      const linha = x => {
        if (!x.startsWith('data:')) return; let j; try { j = JSON.parse(x.slice(5)); } catch { return; }
        const c = j.candidates?.[0], novo = (c?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
        if (j.promptFeedback?.blockReason) bloqueio = true; if (c?.finishReason) fim = c.finishReason;
        if (novo) { text += novo; onText({ text }); }
      };
      for (;;) { const { done, value } = await le.read(); resto += dec.decode(value || new Uint8Array(), { stream: !done }); const ls = resto.split(/\r?\n/); resto = done ? '' : ls.pop(); ls.forEach(linha); if (done) break; }
    } catch (e) { throw e?.code && typeof e.code === 'string' ? e : { code: e?.name === 'AbortError' ? 'cancelled' : 'rede' }; }
    if (bloqueio || /SAFETY|PROHIBITED|BLOCKLIST|RECITATION/.test(fim)) throw { code: 'refused' };
    if (!text.trim()) throw { code: 'empty_completion' };
    if (!fim) throw { code: 'rede' };
    return { text, truncated: fim === 'MAX_TOKENS' };
  },
};
const ERROS = { sem_chave: 'Falta a chave da IA gratuita. O resto do jogo funciona sem ela.', chave: 'O Google recusou a chave. Confira se ela foi copiada inteira.', limite: 'O uso gratuito acabou por enquanto. Espere um minuto ou tente amanhã.', lenta: 'A IA gratuita demorou demais. Tente de novo.', parou: 'A IA parou no meio. Tente de novo.', ocupada: 'A IA gratuita está cheia agora. Espere um pouco.', regiao: 'O Google diz que o uso gratuito não vale na região desta conexão.', sem_modelo: 'Sua chave não mostrou nenhum modelo gratuito de texto.', rede: 'A conexão com a IA falhou. Nada mudou.', refused: 'A IA não quis responder isso. Tente com outras palavras.', cancelled: 'Você parou a resposta.', empty_completion: 'A IA respondeu vazio. Tente de novo.' };
