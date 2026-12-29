// Moradores e missões: conversa, andamento, escoltas, áreas, carroças e recompensas.
const LUGARES = [[9, 11], [19, 12], [10, 18], [18, 18], [9, 4], [19, 4]], MAX_MISSOES = 6, RAIO_AREA = 62;
Object.assign(J, { gente: [], npcs: [] });
const missao = a => W.missoes[a.id], ativa = id => S.miss.at.find(a => a.id === id), reinoDaMissao = M => W.regioes[M.reg].reino;
const nivelMissao = M => { const [a, b] = nvReg(W.regioes[M.reg]); return lim(S.nivel, a, b); };
const acharMoradores = () => { J.npcs = J.m?.tipo === 'paco' ? Object.entries(W.npcs).filter(([, n]) => n.reino === 'paco' && agora(n)).map(([id, n]) => { const [x, y] = PACO_LUGARES[n.lugar]; return { lado: 'baixo', id, m: J.m, n: n.n, v: n.v, anda: n.anda && 'cidade', x: x * T + 8, y: y * T + 8 }; }) : J.m?.tipo === 'mundo' ? Object.entries(W.npcs).filter(([, n]) => (n.reino === S.reino || n.reino === 'todos') && agora(n)).map(([id, n]) => { const [x, y] = LUGARES[n.lugar], v = J.npcs.find(o => o.id === id && o.anda === n.anda && o.m === J.m), q = v || (n.anda === 'cidade' ? pontoCidade(J.m) : n.anda ? pontoEstrada(J.m, LONGE[n.anda] * .6) : { x: (CID.x + x) * T + 8, y: (CID.y + y) * T + 8 }); return { lado: 'baixo', ...v, id, m: J.m, n: n.n, v: n.v, anda: n.anda, via: q.via, x: n.anda ? q.x : (CID.x + x) * T + 8, y: n.anda ? q.y : (CID.y + y) * T + 8 }; }) : []; };
const pronta = a => { const M = missao(a); return M.tipo === 'matar' ? a.n >= M.q : M.tipo === 'misterio' ? (a.n & 7) === 7 : M.tipo === 'trazer' && qtdMat(M.alvo) >= M.q; };
const dasPessoa = id => Object.keys(W.missoes).filter(k => W.missoes[k].npc === id);
const nomeRegiao = M => `${W.regioes[M.reg].n} (${W.reinos[reinoDaMissao(M)].n})`;
function objetivo(M) {
  if (NOVAS.has(M.tipo)) return objetivoNovo(M, Object.keys(W.missoes).find(k => W.missoes[k] === M));
  if (M.tipo === 'matar') return `Derrote ${M.q}: ${W.inimigos[M.alvo].n}`; if (M.tipo === 'trazer') return `Traga ${M.q}: ${W.materiais[M.alvo].n}`;
  return `${{ escolta: `Leve ${M.quem} em segurança até`, area: 'Domine a área marcada em', carroca: `Socorra ${M.quem} em` }[M.tipo]} ${W.regioes[M.reg].n}`;
}
function andamento(a) {
  const M = missao(a), g = J.gente.find(g => g.id === a.id); if (pronta(a)) return `Volte e fale com ${W.npcs[M.npc].n}${temQuando(W.npcs[M.npc]) && !agora(W.npcs[M.npc]) ? ` (aparece ${textoQuando(W.npcs[M.npc])})` : ''}`;
  if (M.tipo === 'matar') return `${W.inimigos[M.alvo].n}: ${Math.min(a.n, M.q)}/${M.q}`; if (M.tipo === 'trazer') return `${W.materiais[M.alvo].n}: ${Math.min(qtdMat(M.alvo), M.q)}/${M.q}`;
  if (reinoDaMissao(M) !== S.reino) return `Vá para ${W.reinos[reinoDaMissao(M)].n}`; if (NOVAS.has(M.tipo)) return andamentoNovo(a, M); if (M.tipo === 'area') return `Área dominada: ${Math.floor(a.n * 100)}%`;
  if (M.tipo === 'escolta') return !g ? `${M.quem} espera na cidade` : g.segue ? `Proteja ${M.quem}` : 'Busque ' + M.quem; return !g || !g.ativo ? `Encontre ${M.quem}` : g.salvo ? 'Conserte a carroça' : `Defenda a carroça: onda ${Math.max(1, g.k)}/${M.q}`;
}
const premioTexto = M => { const p = premio(M); return [`${mil(p.xp)} de XP`, p.ouro && `${mil(p.ouro)} de ouro`, M.rar >= 0 && `equipamento ${RARIDADES[M.rar][0].toLowerCase()}`].filter(Boolean).join(', '); };
function premio(M) { const nv = nivelMissao(M), id = Object.keys(W.missoes).find(k => W.missoes[k] === M), f = S.miss.ok[id] ? .5 : 1; return { nv, xp: Math.round(M.xp * xpIni(nv) * f), ouro: Math.round(M.ouro * ouroNv(nv) * f) }; }

/* começar, entregar, largar */
function aceitar(id) { if (ativa(id)) return; if (S.miss.at.length >= MAX_MISSOES) return toast(`Você já tem ${MAX_MISSOES} missões. Termine ou largue uma.`); if (!missaoAberta(id)) return; const a = { id, n: 0, c: Math.random() * 1e9 | 0 }; S.miss.at.push(a); prepararMissao(a); juntarObras(); Som.toca('item'); salvar(); }
function largar(id) { limparOnda(id); S.miss.at = S.miss.at.filter(a => a.id !== id); J.gente = J.gente.filter(g => g.id !== id); juntarObras(); salvar(); }
const limparOnda = id => { for (const e of J.ini) if (e.onda === id) e.sumiu = true; };
function concluir(a, f = 1, semItem = false) { // f: parte da recompensa, para quem errou o culpado ou entregou melhor
  const M = missao(a), p = premio(M); p.xp = Math.round(p.xp * f); p.ouro = Math.round(p.ouro * f); if (M.tipo === 'trazer' && !tirarMat(M.alvo, M.q)) return; largar(a.id); S.miss.ok[a.id] = (S.miss.ok[a.id] || 0) + 1; S.ouro += p.ouro; let extra = '';
  if (M.rar >= 0 && !semItem) { const i = criarItem(p.nv, { rar: M.rar }); extra = ', ' + i.n; if (!guardar(i)) J.chao.push({ k: 'item', i, x: J.p.x, y: J.p.y + 14, t: 0 }); }
  Som.toca('nivel'); premiar(p.xp, J.p.x, J.p.y); letreiro('Missão cumprida', `+${mil(p.xp)} XP, +${mil(p.ouro)} de ouro${extra}`); jornadaPasso(); salvar();
}
function missaoMorte(e) { if (e.pouco) return; if (e.caca) { const a = ativa(e.caca); if (a) concluir(a); } for (const a of S.miss.at) { const M = missao(a); if (M.tipo === 'matar' && M.alvo === e.tipo && a.n < M.q && ++a.n === M.q) toast(`${M.n}: feito! Fale com ${W.npcs[M.npc].n}.`); } }

/* cena no mundo */
const viaMissao = id => hash(id.charCodeAt(id.length - 1), id.length + id.charCodeAt(0), S.semente + 5) * 4 | 0;
function pontoMissao(id, M) {
  const l = regioesDe(reinoDaMissao(M)), h1 = hash(id.charCodeAt(0), id.charCodeAt(id.length - 1), S.semente), lado = h1 > .5 ? 1 : -1, { x, y } = viaP(J.m.s, viaMissao(id), distAnel(J.m, l.indexOf(M.reg), ONDE[M.tipo][0]), lado * ONDE[M.tipo][1]);
  if (M.tipo === 'escolta' || M.tipo === 'entrega') return livre(x * T + 8, y * T + 8, 80);
  // área e carroça precisam de espaço: entre vários pontos por perto, fica o mais aberto
  let bom = null, nota = -1; for (let i = 0; i < 60; i++) { const a = i * 2.4, r = Math.sqrt(i) * 2.2, u = lim(Math.round(x + Math.cos(a) * r), 8, LARG - 8), v = Math.round(y + Math.sin(a) * r); let n = SOLIDO.has(J.m.t[v * LARG + u]) ? -99 : -i * .15; for (let b = -4; b <= 4; b++) for (let c = -4; c <= 4; c++) if (!SOLIDO.has(J.m.t[(v + b) * LARG + u + c])) n++; if (n > nota) { nota = n; bom = { x: u * T + 8, y: v * T + 8 }; } }
  return bom || livre(x * T + 8, y * T + 8, 80);
}
function prepararMissao(a) {
  const M = missao(a); J.gente = J.gente.filter(g => g.id !== a.id); delete a.pt; if (J.m.tipo !== 'mundo' || reinoDaMissao(M) !== S.reino) return; if (NOVAS.has(M.tipo)) return prepararNova(a, M); if (!['escolta', 'area', 'carroca'].includes(M.tipo)) return; const pt = pontoMissao(a.id, M); a.pt = pt; if (M.tipo === 'area') return;
  const e = M.tipo === 'escolta', porta = portaDentro(viaMissao(a.id)), h2 = k => PALETA[k][hash(a.id.charCodeAt(0), a.id.charCodeAt(a.id.length - 1), k.length) * PALETA[k].length | 0], max = Math.round(danoIni(nivelMissao(M)) * (e ? 22 : 45));
  J.gente.push({ id: a.id, k: 0, tipo: M.tipo, n: M.quem, v: { corte: M.quem.length % CORTES_ANTIGOS, cabelo: h2('cabelo'), pele: h2('pele'), roupa: h2('roupa'), manto: h2('manto') }, x: e ? porta.x * T : pt.x, y: e ? porta.y * T : pt.y, r: e ? 6 : 13, hp: max, max, inv: 0, trilha: [], prox: 7, lado: 'baixo', passo: 0 });
}
function cenaMissoes() { J.gente = []; acharMoradores(); juntarObras(); if (J.vitrine || J.m.tipo !== 'mundo') return; for (const a of S.miss.at) prepararMissao(a); }
const alvoDe = e => e.foco && e.foco.hp > 0 && e.foco.ativo && !e.foco.salvo ? e.foco : J.isca && !e.prova ? J.isca : J.p;
function atacarPonto(id, c, n, foco) {
  const M = W.missoes[id], bichos = W.regioes[M.reg].bichos, nv = nivelMissao(M), g0 = Math.random() * TAU; let feitos = 0;
  for (let i = 0; i < n * 6 && feitos < n; i++) { const a = g0 + i * TAU / n + entre(-.3, .3), d = entre(105, 150), x = c.x + Math.cos(a) * d, y = c.y + Math.sin(a) * d; if (bateE(x, y, 8)) continue; criarIni(sorteio(bichos), x, y, nv, { onda: id, foco: foco && feitos % 3 !== 2 ? foco : null }); feitos++; }
  if (!feitos) { const q = livre(c.x + 60, c.y, 40); criarIni(sorteio(bichos), q.x, q.y, nv, { onda: id, foco }); }
}
function ferirGente(g, d) { if (g.meu) return feriMeu(g, d); if (!g.ativo || g.salvo || g.inv > 0 || g.hp <= 0) return; g.inv = .35; g.hp -= d; numero(g.x, g.y - 16, '-' + mil(d), '#ffb36b'); Som.toca('dano'); if (g.hp <= 0) g.raid ? caiuAliado(g) : falhar(g); }
function falhar(g) { const a = ativa(g.id); if (a) J.caiuTp = { g, a: { ...a }, em: J.t }; toast(g.tipo === 'defesa' ? `${g.n}: a defesa caiu. Volte daqui a pouco para tentar de novo.` : g.tipo === 'escolta' ? `${g.n} se feriu e voltou para a cidade. Busque de novo no portão.` : `${g.n} se escondeu. Volte daqui a pouco para tentar de novo.`); limparOnda(g.id); prepararMissao(a); const n = J.gente.find(x => x.id === g.id); if (n && g.tipo !== 'escolta') n.espera = 12; }
function missoesPasso(dt) {
  if (J.m.tipo !== 'mundo') return; const p = J.p;
  for (const g of J.gente) { g.inv = Math.max(0, g.inv - dt); g.hp = Math.min(g.max, g.hp + g.max * .012 * dt); g.espera = Math.max(0, (g.espera || 0) - dt); }
  for (const a of [...S.miss.at]) {
    const M = missao(a), g = J.gente.find(x => x.id === a.id); if (!a.pt) continue; const vivos = () => J.ini.filter(e => e.onda === a.id && !e.morto && !e.sumiu).length;
    if (NOVAS.has(M.tipo)) { missaoNova(a, M, dt, vivos); continue; }
    if (M.tipo === 'area') {
      if (dist(p, a.pt) > RAIO_AREA) { a.n = Math.max(0, a.n - dt * .01); continue; }
      const disputa = J.ini.some(e => !e.fora && dist(e, a.pt) < RAIO_AREA); a.n += dt / M.q * (disputa ? .4 : 1); a.prox = (a.prox ?? 1) - dt; if (a.prox <= 0) { a.prox = 7; if (vivos() < 7) atacarPonto(a.id, a.pt, 3); } if (a.n >= 1) { zona({ tipo: 'onda', ...a.pt, r: 90, dur: .7, cor: '#ffd23f' }); concluir(a); } continue;
    }
    if (!g) continue; const d = dist(g, p);
    if (M.tipo === 'escolta') {
      if (!g.segue) { g.passo = 0; if (d < 42) { g.segue = g.ativo = true; g.trilha = []; toast(`${g.n} vai seguir você. Não se afaste.`); } continue; }
      if (d > 260) { g.segue = false; toast(`${g.n} ficou para trás. Volte para buscar.`); continue; }
      const u = g.trilha.at(-1); if (!u || Math.hypot(u.x - p.x, u.y - p.y) > 6) g.trilha.push({ x: p.x, y: p.y });
      let anda = d > 30 ? Math.max(74, passo() * 1.1) * dt : 0; g.passo = anda ? g.passo + dt * 8 : 0; while (anda > 0 && g.trilha.length) { const c = g.trilha[0], q = Math.hypot(c.x - g.x, c.y - g.y); if (q <= anda) { g.x = c.x; g.y = c.y; anda -= q; g.trilha.shift(); } else { const dx = (c.x - g.x) / q, dy = (c.y - g.y) / q; g.x += dx * anda; g.y += dy * anda; anda = 0; if (Math.abs(dx) > Math.abs(dy) * .9) { g.lado = 'lado'; g.esq = dx < 0; } else g.lado = dy < 0 ? 'cima' : 'baixo'; } }
      if (!naCidade(g.x, g.y) && (g.prox -= dt) <= 0) { g.prox = 11; if (vivos() < 5) atacarPonto(a.id, g, 3, g); } if (dist(g, a.pt) < 52) { toast(`${g.n}: "Cheguei inteiro. Obrigado!"`); concluir(a); } continue;
    }
    if (!g.ativo) { if (d < 180 && !g.espera) { g.ativo = true; g.k = 0; g.prox = 1.5; letreiro('Defenda a carroça', `${g.n} precisa de você`); } continue; }
    if (g.salvo) continue; if (d > 430) { limparOnda(a.id); prepararMissao(a); toast(`Você se afastou de ${g.n}. A defesa recomeça quando voltar.`); continue; }
    if (!vivos() && (g.prox -= dt) <= 0) { if (g.k >= M.q) { g.salvo = true; g.hp = g.max; toast('Caminho livre! Conserte a carroça.'); } else { g.k++; g.prox = 2; atacarPonto(a.id, g, 2 + g.k, g); } }
  }
}
function operacaoMissao(p) { for (const q of J.npcs) if (dist(q, p) < 26) return { r: 'Falar com ' + q.n, k: 'npc', q }; for (const g of J.gente) if (g.salvo && dist(g, p) < 52) return { r: 'Consertar a carroça', k: 'conserto', q: g }; return null; }
const alvosMissao = () => S.miss.at.filter(a => a.pt && !(missao(a).tipo === 'misterio' && (a.n & 3) === 3)).map(a => { const g = J.gente.find(x => x.id === a.id); return [g && !g.segue && g.tipo === 'escolta' ? g : a.pt, '#5fe0d0', { area: 'Área', defesa: 'Defesa', cacada: 'Rastro', misterio: 'Pista', entrega: 'Entrega', obra: 'Obra' }[missao(a).tipo] || g?.n.split(' ')[0] || '']; });

/* desenho */
const sinal = id => { if (S.miss.at.some(a => missao(a).npc === id && pronta(a))) return ['?', '#ffd23f']; const l = dasPessoa(id).filter(k => !ativa(k) && !S.obras[k] && missaoAberta(k)); return l.some(k => !S.miss.ok[k]) ? ['!', '#ffd23f'] : l.length ? ['!', '#aeb6c9'] : null; };
function desenhaAreas(q) { marcasMissao(q); for (const a of S.miss.at) if (a.pt) { const M = missao(a), r = M.tipo === 'area' ? RAIO_AREA : M.tipo === 'escolta' ? 46 : M.tipo === 'entrega' ? 46 : 0; if (!r) continue; q.globalAlpha = .18; q.fillStyle = '#5fe0d0'; q.beginPath(); q.arc(a.pt.x, a.pt.y, r, 0, TAU); q.fill(); q.globalAlpha = 1; q.lineWidth = 3.5; q.strokeStyle = TINTA; q.stroke(); q.lineWidth = 1.6; q.strokeStyle = '#5fe0d0'; q.stroke(); if (M.tipo === 'area') { q.lineWidth = 4; q.strokeStyle = '#ffd23f'; q.beginPath(); q.arc(a.pt.x, a.pt.y, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, a.n)); q.stroke(); } q.fillStyle = TINTA; q.fillRect(a.pt.x - 1.5, a.pt.y - 26, 3, 30); q.fillStyle = '#5fe0d0'; q.fillRect(a.pt.x + 1.5, a.pt.y - 25, 14, 9); } }
function listaGente() {
  const D = J.des; return [...listaPovo(), ...(J.obras || []).map(o => [o.y + 10, () => { desenhaObra(o.x, o.y, o.M.obra, o.feita); if (!o.feita) D.rot('Em ruínas', o.x, o.y - 24, '#bff5ee', 6); }]), ...J.npcs.map(o => [o.y + 8, () => { D.sombra(o.x, o.y + 8, 6); D.spr(pessoa(o.v, o.lado, o.passo ? 1 + (Math.floor(o.passo) % 2) : 0), o.x, o.y + 9, 1, o.lado === 'lado' && o.esq); if (o.anda === 'mercador') { D.spr(pinta('mochila', '#d9853b'), o.x + (o.lado === 'lado' ? o.esq ? 7 : -7 : 7), o.y + 8, .9); D.rot('Mercador', o.x, o.y - 22, '#ffd23f', 7); } D.rot(o.n, o.x, o.y - 14, '#fff', 6); const s = sinal(o.id); if (s) D.rot(s[0], o.x, o.y - 21 + Math.sin(J.t * 4) * 1.5, s[1], 14); }]),
    ...J.gente.filter(g => !g.est).map(g => [g.y + 8, () => { if (g.sol && !g.ativo) return; if (g.raid === 2) return desenhaObjR(J.des.q, g); let x = g.x; if (g.raid && !g.ativo) J.des.q.globalAlpha = .45; if (g.tipo === 'defesa') { desenhaObra(g.x, g.y, g.obra, true); D.rot(g.n, g.x, g.y - 50, '#bff5ee', 7); if (g.ativo) { const q = D.q; q.fillStyle = TINTA; q.fillRect(g.x - 21, g.y + 16, 42, 6); q.fillStyle = '#5fe0d0'; q.fillRect(g.x - 20, g.y + 17, 40 * Math.max(0, g.hp / g.max), 4); } return; } if (g.tipo === 'carroca') { D.sombra(g.x, g.y + 9, 18); D.spr(pinta('carroca', '#a5703c'), g.x, g.y + 11, 1.3); x += 24; } D.sombra(x, g.y + 8, 6); D.spr(pessoa(g.v, g.lado, g.passo ? 1 + (Math.floor(g.passo) % 2) : 0), x, g.y + 9, 1, g.lado === 'lado' && g.esq); D.rot(g.n, x, g.y - 14, '#bff5ee', 6); if (g.ativo && !g.salvo) { const q = D.q; q.fillStyle = TINTA; q.fillRect(g.x - 15, g.y + 13, 30, 5); q.fillStyle = '#5fe0d0'; q.fillRect(g.x - 14, g.y + 14, 28 * Math.max(0, g.hp / g.max), 3); } }])];
}

/* conversa */
function conversar(q, fala) {
  const N = W.npcs[q.id]; if (!N) return; pausar(true); const f = fala ?? (q.fala = ((q.fala ?? -1) + 1) % Math.max(1, N.falas.length)), ids = dasPessoa(q.id).filter(id => !S.obras[id]), volta = () => conversar(q, q.fala ?? 0);
  telaPausa(h('div.lin', null, h('div.casa.npc', { c: '#5fe0d0' }, rosto(N.v)), h('h2', null, N.n)), h('p', null, N.falas[f] || '…'),
    ids.map(id => { const M = W.missoes[id], a = ativa(id), ok = a && pronta(a); if (!missaoAberta(id)) return h('button.op', { type: 'button', c: '#4a4f82', disabled: true }, h('b', null, M.n), h('small', null, fechadaMis(id))); return h('button.op', { type: 'button', c: ok ? '#ffd23f' : a ? '#5fe0d0' : '#6266a8', onclick: () => ok ? M.tipo === 'misterio' ? acusar(a, volta) : (soltaPausa(), concluir(a)) : verMissao(id, volta) }, h('b', null, M.n), h('small', null, ok ? M.tipo === 'misterio' ? 'Você já sabe quem foi? Toque para dizer' : 'Pronto! Toque para entregar' : a ? andamento(a) : `${TIPOS_MISSAO.find(t => t[0] === M.tipo)[1]}, a partir do nível ${mil(nvMis(id))}${S.miss.ok[id] ? ', já cumprida' : ''}`)); }),
    assuntos(q, volta), contarPassado(q, volta), h('div.lin', null, N.falas.length > 1 && bt('Conversar', () => conversar(q), '.sec.cresce'), bt('Até logo', soltaPausa, '.pri.cresce')));
}
function verMissao(id, volta) {
  const M = W.missoes[id], a = ativa(id), perigo = perigoso(nvReg(W.regioes[M.reg])[0]);
  telaPausa(h('h2', null, M.n), h('p', null, `"${M.d}"`), h('p', null, h('b', null, objetivo(M) + '.')), h('p.nota', null, `Onde: ${nomeRegiao(M)}, níveis ${nvReg(W.regioes[M.reg]).join(' a ')}.`), perigo && h('p.aviso', null, 'Este lugar é muito perigoso para o seu nível.'), h('p', null, 'Recompensa: ' + premioTexto(M) + '.'), S.miss.ok[id] && h('p.nota', null, 'Você já cumpriu esta missão. Repetir paga metade do XP e do ouro.'),
    h('div.lin', null, bt('Voltar', volta, '.sec.cresce'), a ? certeza('Largar missão', () => { largar(id); volta(); }) : bt('Aceitar', () => { aceitar(id); if (ativa(id)) { soltaPausa(); hudTudo(); toast(objetivo(M) + '.'); } }, '.pri.cresce')));
}
const pMissoes = () => [pJornada(), h('h3', null, 'Pedidos dos moradores'), S.miss.at.length ? S.miss.at.map(a => { const M = missao(a); return h('div.cart', null, h('h3', null, M.n), h('p', null, objetivo(M) + '.'), h('p.ef', null, andamento(a) + '.'), M.tipo === 'misterio' && pistasDe(a).map(t => h('p.nota', null, '• ' + t)), h('p.nota', null, `Pedido de ${W.npcs[M.npc].n}, em ${nomeCidade(W.npcs[M.npc].reino)}. Onde: ${nomeRegiao(M)}. Recompensa: ${premioTexto(M)}.`), certeza('Largar missão', () => { largar(a.id); painel(); })); }) : h('p', null, 'Você não tem missões agora. Fale com os moradores das cidades: quem tem um ! amarelo sobre a cabeça precisa de ajuda.'), h('p.nota', null, `Missões cumpridas: ${mil(Object.values(S.miss.ok).reduce((a, b) => a + num(b), 0))}. Diferentes: ${Object.keys(S.miss.ok).filter(k => W.missoes[k]).length} de ${Object.keys(W.missoes).length}.`)];
