// Pedras mágicas: ficam encaixadas no grimório e mudam o ataque. Por dentro continuam sendo o tipo `arma` e a lista `armas`,
// para personagens e mundos salvos antes delas seguirem valendo.
Object.assign(SPR, {
  pd_quartzo: g('....w ...ww ..wbb .wbbb .wbbb .bbbb .bbbs .sbbs ..sbs ...ss ....s', '#fbf7ea'),
  pd_lasca: g('.......w. ......wb. .....wbb. ....wbbs. ...wbbs.. ..wbbbs.. .wbbbs... .bbbs.... .bss..... .s.......', '#fbf7ea', { cheio: 1 }),
  pd_gemeas: g('..w...... .wbs..... .wbs...w. .wbs..wbs .wbs..wbs .bbs..wbs .bbs..bbs .bbs..bbs ..s....s. .ccccccc.', '#6b5a86', { cheio: 1 }),
  pd_basalto: g('..ccc .cbbb cbbbw cbbwb cbwbb cbbwb cbbbw .cbbb ..sss', '#4a4460'),
  pd_opala: g('..ccc .cbbb cbbww cbwxx cbwxx cbbww .cbbb ..ccc', '#e8b04a'),
});
// nomes de antes das pedras: quem não renomeou o item recebe o nome novo
const NOME_ANTIGO = { pena: ['Pena', 'pena'], adaga: ['Corta-papel', 'adaga'], cajado: ['Cajado', 'cajado'], carimbo: ['Carimbo', 'carimbo'], luneta: ['Luneta', 'luneta'] };
const UNICO_ANTIGO = { ponteiro: 'Ponteiro Torto', lente: 'Lente Caída', virapagina: 'Vira-Página', cetro: 'Cetro de Tinta Fria', arpao: 'Arpão da Maré', penaguarda: 'Pena do Guardião' };
const CONJ_ANTIGO = { tempo: 'Ponteiro-Mor', vazio: 'Quebra-Selos', osso: 'Cetro de Vértebra', luz: 'Estilete Solar', estrela: 'Bastão do Cometa', palavra: 'Pena do Primeiro Nome' };
function viraPedra(i) {
  if (i.t !== 'arma') return i; if (i.unico) { if (i.n === UNICO_ANTIGO[i.unico] && W.unicos[i.unico]) i.n = W.unicos[i.unico].n; return i; } if (i.conj) { if (i.n === CONJ_ANTIGO[i.conj] && W.conjuntos[i.conj]) i.n = W.conjuntos[i.conj].pecas.arma; return i; }
  const v = NOME_ANTIGO[i.base]; if (v && W.armas[i.base] && (i.n === v[0] || i.n.startsWith(v[0] + ' '))) i.n = W.armas[i.base].n + i.n.slice(v[0].length); return i;
}
// mundo mudado no admin antes das pedras: troca só o que ainda tinha o nome ou o desenho original
function limparPedras(w) {
  const D = DADOS; for (const [k, [n, arte]] of Object.entries(NOME_ANTIGO)) { const a = w.armas[k]; if (!a || !D.armas[k]) continue; if (a.n === n) { a.n = D.armas[k].n; a.d = D.armas[k].d; } if (a.arte === arte) a.arte = D.armas[k].arte; }
  for (const k in UNICO_ANTIGO) if (w.unicos[k]?.n === UNICO_ANTIGO[k]) Object.assign(w.unicos[k], { n: D.unicos[k].n, d: D.unicos[k].d }); for (const k in CONJ_ANTIGO) if (w.conjuntos[k]?.pecas?.arma === CONJ_ANTIGO[k]) w.conjuntos[k].pecas.arma = D.conjuntos[k].pecas.arma;
  if (w.maestrias.arma?.n === 'Armaria') Object.assign(w.maestrias.arma, { n: D.maestrias.arma.n, d: D.maestrias.arma.d });
}
// Cor da pedra: a da raridade, ou a do conjunto mítico.
const corPedra = i => { const C = conjDe(i); return C ? (lum => lum < 90 ? mistura(C.cor2, C.cor, .25) : C.cor)(parseInt(C.cor.slice(1, 3), 16) * .3 + parseInt(C.cor.slice(3, 5), 16) * .59 + parseInt(C.cor.slice(5, 7), 16) * .11) : i.rar ? RARIDADES[i.rar][1] : '#dfe6ff'; };
const FACES = { // contorno e facetas claras, em volta do centro
  pena: [[[0, -6], [4, -2.5], [4, 2.5], [0, 6], [-4, 2.5], [-4, -2.5]], [[0, -6], [0, 6], [-4, 2.5], [-4, -2.5]]],
  adaga: [[[2.5, -7.5], [3, 0], [0, 7], [-3, 2]], [[2.5, -7.5], [0, 7], [-3, 2]]],
  carimbo: [[[-3, -4.6], [3, -4.6], [5.4, -1], [4.6, 4], [-4.6, 4], [-5.4, -1]], [[-3, -4.6], [3, -4.6], [1.6, -1.4], [-2.4, -1.4]]],
};
function poePedra(q, x, y, base, cor, t, br = 0, e = 1, rar = 0) {
  const cl = mistura(cor, '#ffffff', .6), es = mistura(cor, TINTA, .35), v = .5 + Math.sin(t * 3) * .5, pol = (l, c, k = 1, dx = 0) => { q.fillStyle = c; q.beginPath(); for (const [a, b] of l) q.lineTo((a * k) + dx, b * k); q.closePath(); q.fill(); };
  q.save(); q.translate(x, y); q.scale(e, e); const G1 = q.createRadialGradient(0, 0, 1, 0, 0, 13 + br * 9 + v * 2); G1.addColorStop(0, cl); G1.addColorStop(.35, cor); G1.addColorStop(1, 'rgba(0,0,0,0)'); const al = q.globalAlpha; q.globalAlpha = al * (.34 + rar * .05 + br * .4); q.globalCompositeOperation = 'lighter'; q.fillStyle = G1; q.beginPath(); q.arc(0, 0, 13 + br * 9 + v * 2, 0, TAU); q.fill(); q.globalCompositeOperation = 'source-over'; q.globalAlpha = al;
  if (base === 'luneta') { roda(q, 0, 0, 6.2, TINTA); roda(q, 0, 0, 5, es); roda(q, 0, 0, 3.8, cor); q.fillStyle = cl; q.beginPath(); q.ellipse(Math.sin(t * 1.3) * 1.1, 0, 1.2, 3.1, 0, 0, TAU); q.fill(); }
  else if (base === 'cajado') for (const [dx, k] of [[-3.1, .72], [3.1, .86]]) { pol(FACES.pena[0], TINTA, k * 1.28, dx); pol(FACES.pena[0], cor, k, dx); pol(FACES.pena[1], cl, k * .86, dx); }
  else { const F = FACES[base] || FACES.pena; pol(F[0], TINTA, 1.26); pol(F[0], base === 'carimbo' ? es : cor); pol(F[1], base === 'carimbo' ? cor : cl, .84); if (base === 'carimbo') { q.strokeStyle = cl; q.lineWidth = 1.1; q.beginPath(); q.moveTo(-1.5, -.2); q.lineTo(1.4, .9); q.lineTo(-1, 2.8); q.stroke(); } }
  q.fillStyle = '#ffffff'; const a = t * 1.1 % 1; q.globalAlpha = al * Math.sin(a * Math.PI); q.fillRect(-2.6, -3, 1.4, 1.4); if (rar > 2) for (let i = 0; i < rar - 1; i++) { const b = t * 1.7 + i * TAU / (rar - 1); q.globalAlpha = al * .9; q.fillStyle = cl; q.fillRect(Math.cos(b) * 10 - .8, Math.sin(b) * 5 - .8, 1.6, 1.6); } q.restore();
}
// no mapa, presa à capa do livro
function pedraDoLivro(q, x, y, e, br) { const i = S.eq.arma; if (!i || S.ver.arma === false) return; poePedra(q, x, y + 8.5 * e, i.base, corPedra(i), J.t, br, .78 + br * .2, i.rar); }
// nos menus, o livro com a pedra
function cartPedra() { const i = S.eq.arma, A = arma(); return h('div.cart', null, h('div.lin', null, h('div.casa', { c: i ? corItem(i) : '#7680a8' }, i && iconeItem(i)), h('div', null, h('b', null, i ? i.n : 'Nenhuma pedra encaixada'), h('small', null, i ? 'Pedra mágica encaixada no grimório' : 'Encaixe uma na Mochila'))), i && h('p', null, `${A.d}. Dano ${mil(i.dano)}, ritmo ${Math.round(A.ritmo * 100)}%, alcance ${Math.round(A.alcance * 100)}%.`)); }
