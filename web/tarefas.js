// As missões de defesa, caçada, mistério, entrega relâmpago e reconstrução. As outras ficam em missoes.js.
const ONDE = { escolta: [.55, 0], area: [.4, 15], carroca: [.7, 6], defesa: [.5, 12], cacada: [.3, 8], misterio: [.3, 10], entrega: [.6, 0], obra: [.45, 9] }, NOVAS = new Set(['defesa', 'cacada', 'misterio', 'entrega', 'obra']);
const PODERES_CACA = [['solta anéis de tinta', { t: 'anel', n: 14, v: 72, cd: 2.6 }], ['avança como uma flecha', { t: 'investida', n: 1, v: 210, cd: 2.4 }], ['faz chover do céu', { t: 'chuva', n: 5, v: 60, cd: 3 }], ['gira em espiral', { t: 'espiral', n: 3, v: 78, cd: .35, giro: .5 }]];
const poderCaca = id => PODERES_CACA[int(hash(id.charCodeAt(0), id.charCodeAt(id.length - 1) + id.length, 5) * 100) % 4], materiaisObra = M => ({ madeira: M.q * 2, pedra: M.q * 2, [M.alvo]: M.q });
const segundos = n => `${Math.max(0, Math.ceil(n))} s`;

function objetivoNovo(M, id) {
  return { defesa: `Segure ${M.q} ondas de inimigos e proteja o lugar (${M.quem}) em`, cacada: `Siga os rastros e derrote ${M.quem}, que ${poderCaca(id)[0]}, em`, misterio: `Descubra quem levou ${M.quem}. Há duas pistas em`, entrega: `Leve ${M.quem} em ${M.q} segundos, sem apanhar, até`, obra: `Com ${Object.entries(materiaisObra(M)).filter(([k]) => W.materiais[k]).map(([k, q]) => `${q} de ${W.materiais[k].n}`).join(', ')}, reconstrua ${M.quem} em` }[M.tipo] + ` ${W.regioes[M.reg].n}`;
}
function andamentoNovo(a, M) {
  const g = J.gente.find(g => g.id === a.id);
  if (M.tipo === 'defesa') return !g?.ativo ? `Vá até: ${M.quem}` : `${M.quem}: onda ${Math.max(1, g.k)}/${M.q}`;
  if (M.tipo === 'cacada') { const n = rastros(M); return a.n >= n ? `Derrote ${M.quem}` : `Rastros de ${M.quem}: ${a.n}/${n}`; }
  if (M.tipo === 'misterio') { const c = caso(a), n = [1, 2, 4].filter(b => a.n & b).length; return `Pistas: ${n}/3${(a.n & 3) === 3 && c.testemunha ? `. Pergunte a ${W.npcs[c.testemunha].n}` : ''}`; }
  if (M.tipo === 'entrega') return a.pego ? `Entrega: ${segundos(a.tempo)}, carga ${Math.round(a.carga)}%` : 'Pegue a encomenda na cidade';
  return podeObra(M) ? `Reconstrua ${M.quem}` : `Junte material para ${M.quem}`;
}
const rastros = M => lim(M.q, 1, 8), podeObra = M => Object.entries(materiaisObra(M)).every(([k, q]) => !W.materiais[k] || qtdMat(k) >= q);

/* mistério: o culpado é sorteado ao aceitar e fica guardado em a.c */
const CORES_CABELO = ['preto', 'cor de vinho', 'castanho', 'loiro', 'grisalho', 'azul', 'verde', 'rosa'], CORES_ROUPA = ['verde-água', 'cinza', 'lilás', 'laranja', 'azul', 'verde-escuro', 'cor de vinho', 'creme'];
const corPerto = (c, l, n) => { const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)), a = p(c); return n[l.map((x, i) => [p(x).reduce((s, v, k) => s + (v - a[k]) ** 2, 0), i]).sort((x, y) => x[0] - y[0])[0][1]]; };
const corCabelo = v => corPerto(v.cabelo, PALETA.cabelo, CORES_CABELO), corRoupa = v => corPerto(v.roupa, PALETA.roupa, CORES_ROUPA);
function caso(a) {
  const M = missao(a), R = sorte(a.c), l = Object.keys(W.npcs).filter(k => k !== M.npc && W.npcs[k].reino === W.npcs[M.npc].reino).map(k => [R(), k]).sort((x, y) => x[0] - y[0]).map(x => x[1]); if (!l.length) l.push(M.npc); const c = l[0], v = W.npcs[c].v;
  // os outros suspeitos precisam ser diferentes do culpado no cabelo ou na roupa, senão não daria para saber
  const outros = l.slice(1).filter(k => corCabelo(W.npcs[k].v) !== corCabelo(v) || corRoupa(W.npcs[k].v) !== corRoupa(v)), sus = [c, ...outros.slice(0, 2)], testemunha = l.find(k => !sus.includes(k)) || null, livre2 = sus[1]; sus.sort();
  return { culpado: c, sus, testemunha, inocente: livre2, pistas: [`Um fio de cabelo ${corCabelo(v)} preso num espinho.`, `Um pedaço de pano ${corRoupa(v)}, rasgado às pressas.`, livre2 ? `${testemunha ? W.npcs[testemunha].n : 'Alguém'} garante: ${W.npcs[livre2].n} não saiu da cidade naquela noite.` : 'Ninguém mais saiu da cidade naquela noite.'] };
}
const pistasDe = a => caso(a).pistas.filter((_, i) => a.n & 1 << i);
function achouPista(a, i) { a.n |= 1 << i; Som.toca('item'); pausar(true); telaPausa(h('h2', null, 'Pista encontrada'), h('p', null, caso(a).pistas[i]), h('p.nota', null, andamento(a) + '. As pistas ficam guardadas na aba Missões.'), bt('Anotar', soltaPausa, '.pri')); salvar(); }
function acusar(a, volta) {
  const M = missao(a), c = caso(a); telaPausa(h('h2', null, 'Quem foi?'), pistasDe(a).map(p => h('p', null, '• ' + p)), h('div.sus', null, c.sus.map(k => h('button', { type: 'button', onclick: () => { const certo = k === c.culpado; soltaPausa(); concluir(a, certo ? 1 : .35, !certo); letreiro(certo ? 'Caso resolvido' : 'Não foi essa pessoa', certo ? `${W.npcs[k].n} devolveu ${M.quem}` : `Quem levou foi ${W.npcs[c.culpado].n}. Recompensa menor.`); } }, copia(pessoa(W.npcs[k].v, 'baixo')), h('b', null, W.npcs[k].n)))), h('p.nota', null, 'Repare no cabelo e na roupa. Errar encerra o caso, com recompensa menor.'), bt('Ainda não sei', volta, '.sec'));
}
// botões a mais na conversa: perguntar sobre o mistério, dizer quem foi, comprar do mercador
function assuntos(q, volta) {
  const l = [q.id === 'xrainha' && bt(S.meu ? `Ir para ${S.meu.n}` : 'Pedir terras para fundar um reino', () => { if (S.meu) { soltaPausa(); irMeu(); } else telaFundar(volta); }, '.pri'), lembranca(q, volta)], lj = W.npcs[q.id].loja; if (lj && J.m.paz) l.push(bt(`Ver: ${NOMES_LOJA[lj]}`, () => { soltaPausa(); servico(lj); }, '.pri')); if (W.npcs[q.id].anda === 'mercador') l.push(bt('Ver mercadorias', () => { soltaPausa(); servico('mercador'); }, '.pri'));
  for (const a of S.miss.at) { const M = missao(a); if (M.tipo !== 'misterio') continue; const c = caso(a), diz = t => telaPausa(h('div.lin', null, h('div.casa.npc', { c: '#5fe0d0' }, rosto(W.npcs[q.id].v)), h('h2', null, W.npcs[q.id].n)), h('p', null, `"${t}"`), bt('Voltar', volta, '.pri'));
    if (q.id === c.testemunha && !(a.n & 4)) l.push(bt(`Perguntar sobre ${M.quem}`, () => achouPista(a, 2), '.pri')); else if (c.sus.includes(q.id) && q.id !== M.npc) l.push(bt(`Perguntar sobre ${M.quem}`, () => diz(sorteio(q.id === c.inocente ? ['Eu nem saí de casa! Pergunte por aí.', 'Dormi cedo. Tenho testemunha, viu?'] : ['Eu? Que ideia! Estava… contando nuvens.', 'Não sei de nada. E, se soubesse, também não saberia.', 'Por que todo mundo olha para mim?'])), '.sec')); }
  return l;
}

/* cena */
function trilha(id, M, n) { // pontos espalhados pela região, sempre em lugar aberto
  const l = regioesDe(reinoDaMissao(M)), i0 = l.indexOf(M.reg), via = viaMissao(id), k = id.charCodeAt(0) * 31 + id.charCodeAt(id.length - 1) + id.length, pts = []; for (let i = 0; i < n; i++) { const h1 = hash(k, i, S.semente), h2 = hash(i, k, S.semente + 3), { x, y } = viaP(J.m.s, via, distAnel(J.m, i0, .14 + .62 * (i + .2 + h2 * .6) / n), (i % 2 ? 1 : -1) * (8 + h1 * 16 | 0)); pts.push(livre(x * T + 8, y * T + 8, 80)); } return pts;
}
function prepararNova(a, M) {
  a.pego = false; if (M.tipo === 'misterio') { a.pts = trilha(a.id, M, 2); a.pt = a.pts[0]; return; } if (M.tipo === 'cacada') { a.pts = trilha(a.id, M, rastros(M)); a.pt = a.pts[Math.min(a.n, a.pts.length - 1)]; return; } a.pt = pontoMissao(a.id, M); if (M.tipo === 'obra') return;
  const e = M.tipo === 'entrega', v = k => PALETA[k][hash(a.id.charCodeAt(0) + 7, a.id.charCodeAt(a.id.length - 1), k.length) * PALETA[k].length | 0], max = Math.round(danoIni(nivelMissao(M)) * 60); J.gente.push({ id: a.id, k: 0, tipo: M.tipo, n: e ? 'Quem espera' : M.quem, obra: M.obra, v: { corte: a.id.length % CORTES_ANTIGOS, cabelo: v('cabelo'), pele: v('pele'), roupa: v('roupa'), manto: v('manto') }, x: a.pt.x, y: a.pt.y, r: e ? 6 : 14, hp: max, max, inv: 0, trilha: [], prox: 7, lado: 'baixo', passo: 0 });
}
const juntarObras = () => { J.obras = J.m.tipo !== 'mundo' ? [] : Object.entries(W.missoes).filter(([id, M]) => M.tipo === 'obra' && reinoDaMissao(M) === S.reino && (S.obras[id] || ativa(id))).map(([id, M]) => ({ id, M, ...pontoMissao(id, M), feita: !!S.obras[id] })); };
// criatura maior e mais forte que as comuns, com nome
function especial(tipo, x, y, nv, nome, vezes, esc, o = {}) { const e = criarIni(tipo, x, y, nv, o); if (!e) return null; e.nomeP = nome; e.peso = vezes * .7; e.hp = e.max = Math.round(e.max * vezes); e.esc *= esc; e.r *= esc; e.b = { ...e.b, n: nome, vel: e.b.vel * .9, dano: e.b.dano * 1.15 }; return e; }
function missaoNova(a, M, dt, vivos) {
  const p = J.p, g = J.gente.find(x => x.id === a.id);
  if (M.tipo === 'defesa') {
    if (!g) return; const d = dist(g, p); if (!g.ativo) { if (d < 130 && !g.espera) { g.ativo = true; g.k = 0; g.prox = 1.5; letreiro('Defenda: ' + g.n, `${M.q} ondas a caminho`); } return; }
    if (d > 430) { limparOnda(a.id); prepararMissao(a); return toast(`Você se afastou de ${M.quem}. A defesa recomeça quando voltar.`); }
    // onda demorando demais: quem ficou preso longe reaparece perto do lugar defendido
    if ((g.demora = (g.demora || 0) + dt) > 45) { g.demora = 25; for (const e of J.ini) if (e.onda === a.id && !e.morto && dist(e, g) > 60) { const q = livre(g.x + entre(-70, 70), g.y + entre(-70, 70), 40); e.x = q.x; e.y = q.y; } }
    if (vivos() || (g.prox -= dt) > 0) return;
    if (g.k >= M.q) { zona({ tipo: 'onda', ...a.pt, r: 90, dur: .7, cor: '#ffd23f' }); return concluir(a); } g.k++; g.demora = 0; g.prox = 2; atacarPonto(a.id, g, 2 + Math.min(6, g.k), g); if (g.k === M.q) { const q = livre(g.x + (p.x > g.x ? -120 : 120), g.y, 40); especial(M.alvo, q.x, q.y, nivelMissao(M), 'Líder: ' + W.inimigos[M.alvo].n, 6, 1.6, { onda: a.id, foco: g, tesouro: 'raro' }); letreiro('Última onda', 'O líder chegou'); } else toast(`Onda ${g.k} de ${M.q}.`); return;
  }
  if (M.tipo === 'cacada') {
    const n = a.pts.length; if (a.n < n) { a.pt = a.pts[a.n]; if (dist(a.pt, p) > 30) return; a.n++; Som.toca('item'); if (a.n < n) { a.pt = a.pts[a.n]; toast(sorteio(['Rastro fresco! Siga a seta.', 'Passou por aqui há pouco.', 'As pegadas estão mais fundas. Está perto.'])); return; } }
    a.pt = a.pts[n - 1]; if (dist(a.pt, p) > 170 || J.ini.some(e => e.caca === a.id && !e.morto && !e.sumiu)) return; const q = livre(a.pt.x + (p.x > a.pt.x ? -90 : 90), a.pt.y - 30, 40), e = especial(M.alvo, q.x, q.y, nivelMissao(M), M.quem, 20, 1.9, { caca: a.id, tesouro: 'raro', nasce: .9 }); if (e && !e.b.fases) { e.b.at = [...e.b.at, limparAt(poderCaca(a.id)[1])]; e.cds.push(2); } Som.toca('chefe'); letreiro(M.quem, 'Procurado'); return;
  }
  if (M.tipo === 'misterio') { for (let i = 0; i < 2; i++) if (!(a.n & 1 << i) && dist(a.pts[i], p) < 24) return achouPista(a, i); if (!caso(a).testemunha) a.n |= 4; a.pt = a.pts[a.n & 1 ? 1 : 0]; return; }
  if (M.tipo === 'entrega') {
    if (naCidade(p.x, p.y)) { a.pego = true; a.tempo = M.q; a.carga = 100; return; } if (!a.pego) return; a.tempo -= dt; if (a.tempo <= 0) { a.pego = false; Som.toca('erro'); return toast('O tempo acabou. Volte à cidade para pegar outra encomenda.'); }
    if (dist(a.pt, p) < 46) { const f = .5 + .5 * a.carga / 100 + .5 * Math.min(1, a.tempo / M.q * 2); toast(`Entregue com ${Math.round(a.carga)}% inteiro e ${segundos(a.tempo)} de sobra!`); concluir(a, f); }
  }
}
function cargaFerida() { for (const a of S.miss.at) if (a.pego && missao(a).tipo === 'entrega' && J.m.tipo === 'mundo') { a.carga -= 12; if (a.carga <= 0) { a.pego = false; toast('A encomenda quebrou. Volte à cidade para pegar outra.'); } } }
function operacaoNova(p) {
  for (const o of J.obras || []) if (dist(o, p) < 40) { if (!o.feita) return { r: 'Reconstruir', k: 'obra', q: o }; if (!(J.descanso > J.t) && (S.hp < hpMax() || S.mp < mpMax())) return { r: 'Descansar', k: 'descanso', q: o }; } return null;
}
function verObra(o) {
  const M = o.M, a = ativa(o.id); if (!a) return; pausar(true); telaPausa(h('h2', null, M.n), h('p', null, `Falta isto para reconstruir ${M.quem}:`), h('div.pede', null, Object.entries(materiaisObra(M)).filter(([k]) => W.materiais[k]).map(([k, q]) => h('span' + (qtdMat(k) >= q ? '.bom' : ''), null, copia(pinta(W.materiais[k].arte, W.materiais[k].cor)), `${W.materiais[k].n} ${mil(qtdMat(k))}/${mil(q)}`))), h('p.nota', null, 'Madeira vem das árvores, pedra e minério vêm das rochas. Depois de pronta, a construção fica no mapa e serve para descansar.'), h('div.lin', null, bt('Agora não', soltaPausa, '.sec.cresce'), bt('Reconstruir', () => { if (!podeObra(M)) return; for (const [k, q] of Object.entries(materiaisObra(M))) if (W.materiais[k]) tirarMat(k, q); S.obras[o.id] = 1; soltaPausa(); faisca(o.x, o.y - 10, '#ffd23f', 40, 90); concluir(a); juntarObras(); }, '.pri.cresce', { disabled: !podeObra(M) })));
}
const descansar = o => { J.descanso = J.t + 60; S.hp = hpMax(); S.mp = mpMax(); Som.toca('cura'); faisca(o.x, o.y, '#4fd07a', 16, 60); toast('Vida e mana recuperadas. Daqui a um minuto dá para descansar de novo.'); };

/* desenho das construções: inteira ou em ruína */
const artesObra = new Map();
function arteObra(tipo, feita) {
  const k = tipo + feita; if (artesObra.has(k)) return artesObra.get(k); const c = document.createElement('canvas'); c.width = 48; c.height = 60; const q = c.getContext('2d'), r = (x, y, w, h, cor) => { q.fillStyle = cor; q.fillRect(x, y, w, h); }, cx = (x, y, w, h, cor) => { r(x - 1, y - 1, w + 2, h + 2, TINTA); r(x, y, w, h, cor); }, P = '#e9dcbc', S2 = '#c2ae86', V = '#a5703c', E = '#6f4727', J2 = '#ffd45c';
  if (!feita) { cx(8, 48, 32, 9, '#8b90a6'); r(8, 54, 32, 3, '#5d6178'); cx(8, 34, 7, 14, P); cx(33, 40, 7, 8, P); r(8, 34, 7, 2, S2); q.save(); q.translate(26, 46); q.rotate(-.5); cx(-14, -2, 26, 4, V); q.restore(); cx(18, 44, 6, 4, '#8b90a6'); cx(27, 49, 8, 5, '#a9aec2'); r(20, 40, 1, 4, '#6fbf5a'); r(36, 36, 1, 4, '#6fbf5a'); }
  else if (tipo === 'moinho') { cx(14, 24, 20, 33, P); r(14, 24, 4, 33, '#fbf3dc'); r(30, 24, 4, 33, S2); for (let i = 0; i < 11; i++) cx(13 + i, 22 - i, 22 - 2 * i, 2, i % 3 ? '#b3443e' : '#d8665e'); cx(20, 45, 8, 12, E); r(26, 51, 1, 2, J2); cx(21, 33, 6, 6, '#7fb0c9'); }
  else if (tipo === 'farol') { cx(16, 18, 16, 39, P); for (const y of [22, 34, 46]) r(16, y, 16, 6, '#c04a3a'); r(28, 18, 4, 39, 'rgba(26,24,48,.18)'); cx(13, 15, 22, 3, '#6266a8'); cx(17, 6, 14, 9, J2); r(21, 7, 4, 7, '#fffbe0'); cx(15, 3, 18, 3, '#4a4f82'); cx(21, 50, 6, 7, E); }
  else if (tipo === 'poco') { cx(8, 42, 32, 15, '#a9aec2'); for (const [x, y] of [[10, 44], [20, 44], [30, 44], [14, 50], [25, 50]]) r(x, y, 8, 5, '#8b90a6'); cx(12, 38, 24, 5, '#2c78ae'); cx(9, 20, 4, 20, V); cx(35, 20, 4, 20, V); for (let i = 0; i < 8; i++) cx(5 + i * 2, 19 - i, 38 - 4 * i, 2, i % 3 ? '#7a5aa6' : '#9a7ac6'); r(23, 21, 2, 12, '#fbf7ea'); cx(20, 31, 8, 7, V); }
  else { cx(6, 30, 36, 27, P); r(6, 52, 36, 5, S2); for (let i = 0; i < 14; i++) cx(2 + i, 29 - i, 44 - 2 * i, 2, i % 3 ? '#4f6fb0' : '#6f8fd0'); cx(33, 9, 5, 9, '#8b90a6'); cx(20, 42, 9, 15, E); r(27, 49, 1, 2, J2); cx(10, 38, 7, 7, J2); cx(32, 38, 7, 7, J2); r(13, 38, 1, 7, E); r(35, 38, 1, 7, E); } artesObra.set(k, c); return c;
}
function desenhaObra(x, y, tipo, feita) { const D = J.des, q = D.q; D.sombra(x, y + 10, 22); D.spr(arteObra(tipo, feita), x, y + 13); if (feita && tipo === 'moinho') { q.save(); q.translate(x, y - 24); q.rotate(J.t * .8); for (let i = 0; i < 4; i++) { q.rotate(TAU / 4); q.fillStyle = TINTA; q.fillRect(-1.5, 0, 9, 25); q.fillStyle = '#a5703c'; q.fillRect(-.5, 0, 2, 24); q.fillStyle = '#fbf7ea'; q.fillRect(1.5, 6, 5, 17); } q.fillStyle = TINTA; q.fillRect(-3, -3, 6, 6); q.restore(); } }
function marcasMissao(q) { // pegadas da caçada e lupas do mistério
  for (const a of S.miss.at) { if (!a.pt) continue; const M = missao(a); if (M.tipo === 'cacada') a.pts.forEach((o, i) => { if (i > a.n) return; const b = a.pts[i + 1] || o, ang = Math.atan2(b.y - o.y, b.x - o.x); for (let k = 0; k < 5; k++) { const l = k % 2 ? 4 : -4, x = o.x + Math.cos(ang) * (k * 11 - 14) - Math.sin(ang) * l, y = o.y + Math.sin(ang) * (k * 11 - 14) + Math.cos(ang) * l; q.globalAlpha = i < a.n ? .35 : .9; q.fillStyle = TINTA; q.beginPath(); q.ellipse(x, y, 4, 3, ang, 0, TAU); q.fill(); for (const u of [-.6, 0, .6]) q.fillRect(x + Math.cos(ang + u) * 5.5 - 1, y + Math.sin(ang + u) * 5.5 - 1, 2, 2); } q.globalAlpha = 1; });
    if (M.tipo === 'misterio') a.pts.forEach((o, i) => { if (a.n & 1 << i) return; const y = o.y - 4 + Math.sin(J.t * 3 + i) * 2; q.fillStyle = 'rgba(95,224,208,.25)'; q.beginPath(); q.arc(o.x, o.y, 14, 0, TAU); q.fill(); for (const [c, l] of [[TINTA, 5], ['#ffd23f', 2.4]]) { q.strokeStyle = c; q.lineWidth = l; q.beginPath(); q.arc(o.x - 2, y - 2, 6, 0, TAU); q.moveTo(o.x + 2.5, y + 2.5); q.lineTo(o.x + 8, y + 8); q.stroke(); } }); }
}
