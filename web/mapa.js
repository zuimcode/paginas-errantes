// Mapas: o mundo aberto (gerado por semente) e as masmorras (geradas na hora).
// Cada reino é um disco: a cidade fica no centro e as regiões são anéis em volta dela, cada vez mais difíceis até a beira.
const T = 16, LARG = 660, ALT = 660, RAIO = 322, CENTRO = 330, CID = { x: 316, y: 319, w: 28, h: 22 }, DENTRO = 18, ALCANCE = RAIO - 10 - DENTRO; // DENTRO: onde o primeiro anel começa; ALCANCE: distância dividida entre os anéis
// 0 chão, 1 enfeite, 2 estrada, 3 tinta (não anda, projétil passa), 4 planta, 5 pedra, 6 parede, 7 piso, 8 fora, 9 piso da cidade, 10 água rasa, 11 minério, 12 toco, 13 cascalho
const SOLIDO = new Set([3, 4, 5, 6, 8, 11, 14, 20]), TAPA = new Set([4, 5, 6, 8, 11, 14]); // 14: prédio ou móvel, só no Frontispício
const TILES_ED = [[0, 'Chão'], [1, 'Enfeite'], [2, 'Estrada'], [3, 'Tinta'], [4, 'Planta'], [5, 'Pedra'], [11, 'Minério'], [6, 'Parede'], [9, 'Calçada'], [10, 'Água rasa']];
const sorte = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const ruido = (x, y, s) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, f = t => t * t * (3 - 2 * t), m = (p, q, t) => p + (q - p) * t; return m(m(hash(a, b, s), hash(a + 1, b, s), f(u)), m(hash(a, b + 1, s), hash(a + 1, b + 1, s), f(u)), f(v)); };
// jeito de cada reino: limites de água e mata, pedras e árvores soltas, ruínas e rios
const RELEVO = { atlas: { agua: .76, mata: .72, pedra: .022, arvore: .023 }, branco: { agua: .84, mata: .84, pedra: .04, arvore: .014, ruinas: 90 }, fiandeiras: { agua: .82, mata: .6, pedra: .012, arvore: .07 }, orvalho: { agua: .75, mata: .74, pedra: .012, arvore: .03, rios: true }, nanquim: { agua: .79, mata: .76, pedra: .035, arvore: .03, ruinas: 110 } };
const ESTILO = { branco: 5, fiandeiras: 6, orvalho: 7, nanquim: 8 }; // 0 a 4 são as regiões do Atlas
const longeC = (x, y) => Math.hypot(x - CENTRO, y - CENTRO); // distância do centro, em quadrados
const regiaoEm = (m, x, y) => m.regs[m.rg[y * m.w + x] ?? m.regs.length - 1] ?? m.regs.at(-1);
const sementeDe = r => S.semente + Object.keys(DADOS.reinos).indexOf(r) * 7919;
const nivelEm = (m, x, y) => { const d = longeC(x / T, y / T) - DENTRO, r = lim(d / m.faixa | 0, 0, m.regs.length - 1), [a, b] = nvReg(W.regioes[m.regs[r]]); return Math.max(1, Math.round(a + (b - a) * lim((d - r * m.faixa) / m.faixa, 0, 1))); };
// quatro estradas saem dos portões: 0 norte, 1 leste, 2 sul, 3 oeste. viaP dá o ponto da estrada a uma distância do centro; lado afasta dela
const VIAS = [[0, -1], [1, 0], [0, 1], [-1, 0]], desvioVia = (s, k, d) => (ruido(1 + k * 19, d / 28, s + 3) - .5) * 90 * lim((d - 16) / 30, 0, 1);
const viaP = (s, k, d, lado = 0) => { const [u, v] = VIAS[k], l = desvioVia(s, k, d) + lado, x = u * d - v * l, y = v * d + u * l, r = Math.hypot(x, y), f = Math.min(1, (RAIO - 12) / r); return { x: Math.round(CENTRO + x * f), y: Math.round(CENTRO + y * f) }; };
const distAnel = (m, i, frac) => DENTRO + (i + frac) * m.faixa; // i: anel, frac: 0 na entrada, 1 no fim
// cada anel tem também uma trilha que dá a volta nele
const raioTrilha = (m, i, a) => distAnel(m, i, .5) + (ruido(8 + Math.cos(a) * 3, 8 + Math.sin(a) * 3, m.s + 41 + i) - .5) * 16, trilhaP = (m, i, a) => { const r = raioTrilha(m, i, a); return { x: Math.round(CENTRO + Math.cos(a) * r), y: Math.round(CENTRO + Math.sin(a) * r) }; };
const portaDentro = k => [{ x: CENTRO + 2, y: CID.y + 2 }, { x: CID.x + CID.w - 3, y: CENTRO + 2 }, { x: CENTRO + 2, y: CID.y + CID.h - 3 }, { x: CID.x + 2, y: CENTRO + 2 }][k];
// o mesmo que ruido(x / e, y / e, s) para o mapa todo, sorteando cada canto uma vez só
function campoRuido(e, s, w = LARG, h = ALT) {
  const n = Math.ceil(w / e) + 2, k = Math.ceil(h / e) + 2, g = new Float32Array(n * k), f = new Float32Array(w * h), px = new Int32Array(w), pu = new Float32Array(w), t = v => v * v * (3 - 2 * v); for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) g[j * n + i] = hash(i, j, s);
  for (let x = 0; x < w; x++) { px[x] = Math.floor(x / e); pu[x] = t(x / e - px[x]); } for (let y = 0; y < h; y++) { const b = Math.floor(y / e), v = t(y / e - b), l = b * n, o = y * w; for (let x = 0; x < w; x++) { const c = l + px[x], u = pu[x], p = g[c] + (g[c + 1] - g[c]) * u, q = g[c + n] + (g[c + n + 1] - g[c + n]) * u; f[o + x] = p + (q - p) * v; } } return f;
}

function mundoAberto(reino) {
  const s = sementeDe(reino), F = RELEVO[reino], regs = regioesDe(reino), m = { tipo: 'mundo', reino, regs, faixa: ALCANCE / regs.length, s, w: LARG, h: ALT, t: new Uint8Array(LARG * ALT).fill(8), rg: new Uint8Array(LARG * ALT), n: W.reinos[reino].n, blocos: new Map() }, em = (x, y) => y * LARG + x, ult = regs.length - 1;
  const V = campoRuido(9, s), U = campoRuido(5, s + 5), B = campoRuido(6, s + 2), O = campoRuido(14, s + 9), A1 = F.rios && campoRuido(24, s + 11), A2 = F.rios && campoRuido(7, s + 13);
  for (let y = 0; y < ALT; y++) for (let x = 0; x < LARG; x++) {
    const k = y * LARG + x, dx = x - CENTRO, dy = y - CENTRO, d = Math.sqrt(dx * dx + dy * dy); const a = (d - DENTRO + (O[k] - .5) * 16) / m.faixa; m.rg[k] = a < 0 ? 0 : a > ult ? ult : a; if (d > RAIO) continue;
    const beira = RAIO - d, v = V[k], u = U[k], h = hash(x, y, s); let t = h > .93 ? 1 : 0;
    if (v > F.agua) t = 3; else if (u > F.mata && h > .3) t = 4; else if (h < F.pedra) t = 5; else if (h < F.pedra + F.arvore) t = 4;
    if (F.rios) { const rio = Math.abs(A1[k] - .5); if (v > F.agua - .04 && v <= F.agua || rio < .05) t = rio < .032 && A2[k] > .45 ? 3 : 10; }
    if (beira < 3 + B[k] * 5) t = 3; if (t === 5 && hash(x, y, s + 91) < .28) t = 11; m.t[k] = t;
  }
  // restos de casas: paredes com falhas em volta de um piso
  const R = sorte(s + 21), limpa = (x, y) => { const k = em(x, y); if (SOLIDO.has(m.t[k])) m.t[k] = 0; }; for (let i = 0; i < (F.ruinas || 0) * 5; i++) { const w = 5 + (R() * 6 | 0), h = 4 + (R() * 5 | 0), a = R() * Math.PI * 2, d = 34 + Math.sqrt(R()) * (RAIO - 60), x0 = CENTRO + Math.cos(a) * d | 0, y0 = CENTRO + Math.sin(a) * d | 0; for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) m.t[em(x, y)] = x === x0 || y === y0 || x === x0 + w - 1 || y === y0 + h - 1 ? R() < .62 ? 6 : 0 : 2; }
  // as trilhas em volta, gastas em alguns trechos, e as quatro estradas
  for (let i = 0; i <= ult; i++) { const passo = .6 / distAnel(m, i, .5); for (let a = 0; a < Math.PI * 2; a += passo) { const p = trilhaP(m, i, a), gasta = ruido(20 + Math.cos(a) * 9, 20 + Math.sin(a) * 9, s + 61 + i) > .58; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) if (gasta) limpa(p.x + x, p.y + y); else m.t[em(p.x + x, p.y + y)] = 2; } }
  for (let k = 0; k < 4; k++) for (let d = 8; d < RAIO - 14; d++) { const [u, v] = VIAS[k], a = Math.round(desvioVia(s, k, d)), b = Math.round(desvioVia(s, k, d + 1)), i = Math.min(a, b), f = Math.max(a, b), em2 = l => [CENTRO + u * d - v * l, CENTRO + v * d + u * l]; for (let l = i - 1; l <= f + 1; l++) { const [x, y] = em2(l); m.t[em(x, y)] = 2; } limpa(...em2(i - 2)); limpa(...em2(f + 2)); }
  const clareira = (cx, cy, r, chao, borda) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y), k = em(cx + x, cy + y); if (d <= r + .3 && m.t[k] !== 8) m.t[k] = d > r - 1 ? borda : chao; } }, pt = (p, o) => ({ ...o, x: p.x * T + 8, y: p.y * T + 8 });
  m.guardas = regs.map((r, i) => { const p = viaP(s, i % 4, distAnel(m, i, 1) - 16); clareira(p.x, p.y, 9, 2, 1); return pt(p, { r }); });
  porCampos(m, clareira, pt, limpa); porPortais(m, clareira, pt); porRaids(m, clareira, pt, limpa);
  for (let y = CID.y; y < CID.y + CID.h; y++) for (let x = CID.x; x < CID.x + CID.w; x++) { const b = x === CID.x || y === CID.y || x === CID.x + CID.w - 1 || y === CID.y + CID.h - 1, porta = Math.abs(x - CENTRO) < 3 || Math.abs(y - CENTRO) < 3; m.t[em(x, y)] = b && !porta ? 6 : 9; }
  // tudo que não se alcança a pé vira tinta, para nenhum rasgo nascer isolado
  const anda = new Uint8Array(256).fill(1); for (const t of SOLIDO) anda[t] = 0; const viu = new Uint8Array(m.t.length), fila = new Int32Array(m.t.length); let topo = 1; fila[0] = em(CENTRO, CENTRO); viu[fila[0]] = 1; while (topo) { const k = fila[--topo]; for (const n of [k + 1, k - 1, k + LARG, k - LARG]) if (n >= 0 && n < viu.length && !viu[n] && anda[m.t[n]]) { viu[n] = 1; fila[topo++] = n; } }
  for (let i = 0; i < viu.length; i++) if (!viu[i] && anda[m.t[i]]) m.t[i] = 3;
  for (const [k, t] of Object.entries(S.tiles[reino] || {})) if (+k < m.t.length) m.t[k] = int(t);
  m.ini = { x: CENTRO * T + 8, y: (CID.y + 13) * T }; const P = (id, n, x, y, cor, d) => ({ id, n, d, cor, x: (CID.x + x) * T + 8, y: (CID.y + y) * T + 8 });
  m.postos = [P('fonte', 'Fonte', 14, 9, '#3f8fd6', 'Recupera tudo'), P('loja', 'Loja', 5, 7, '#d9853b', 'Comprar e vender'), P('forja', 'Forja', 22, 7, '#c04a3a', 'Melhorar equipamentos'), P('viveiro', 'Viveiro', 5, 15, '#4a9a6a', 'Cuidar dos pets'), P('atlas', 'Atlas', 22, 15, '#6474ff', 'Viajar entre regiões'), P('portao', 'Portão', 14, 4, W.reinos[reino].cor, 'Viajar entre reinos'), P('torre', 'Torre infinita', 25, 19, '#8f97c4', 'Subir sem fim')]; if (reino === 'atlas') m.postos.push(P('final', 'Rasgo negro', 14, 18, '#221d3d', 'A Última Página'));
  return m;
}

function masmorra(tipo, nv, semente) {
  const M = W.masmorras[tipo], R = sorte(semente), CW = 28, CH = 24, n = M.final ? 4 : Math.min(9, 4 + Math.floor(nv / 12) + (R() * 2 | 0)), usadas = new Map([['0,0', 0]]), salas = [{ cx: 0, cy: 0 }]; let a = salas[0];
  const vizinha = de => { const op = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => [de.cx + x, de.cy + y]).filter(p => !usadas.has(p + '')); return op.length ? op[R() * op.length | 0] : null; };
  const abre = de => { const v = vizinha(de); if (!v) return null; const s = { cx: v[0], cy: v[1], pai: de }; usadas.set(v + '', 1); salas.push(s); return s; };
  while (salas.length < n) { const s = abre(a); if (!s) break; a = s; } const chefe = a; chefe.chefe = true;
  const extras = M.final ? 0 : 1 + (R() * 3 | 0); for (let i = 0; i < extras; i++) { const de = salas[R() * (salas.length) | 0]; if (de.chefe) continue; const s = abre(de); if (s) s.bau = true; }
  const x0 = Math.min(...salas.map(s => s.cx)), y0 = Math.min(...salas.map(s => s.cy)), w = (Math.max(...salas.map(s => s.cx)) - x0 + 1) * CW + 4, h = (Math.max(...salas.map(s => s.cy)) - y0 + 1) * CH + 4;
  const m = { tipo: 'masmorra', id: tipo, nv, w, h, t: new Uint8Array(w * h).fill(8), n: M.n, cor: M, s: semente, blocos: new Map(), salas }, cava = (x, y, a2, b2) => { for (let j = y; j < y + b2; j++) for (let i = x; i < x + a2; i++) m.t[j * w + i] = 7; };
  for (const s of salas) { s.w = s.chefe ? 23 : 12 + (R() * 9 | 0); s.h = s.chefe ? 19 : 10 + (R() * 7 | 0); s.x = (s.cx - x0) * CW + 2 + (CW - s.w >> 1); s.y = (s.cy - y0) * CH + 2 + (CH - s.h >> 1); cava(s.x, s.y, s.w, s.h); }
  for (const s of salas) if (s.pai) { const p = s.pai, ax = s.x + (s.w >> 1), ay = s.y + (s.h >> 1), bx = p.x + (p.w >> 1), by = p.y + (p.h >> 1); cava(Math.min(ax, bx) - 1, ay - 1, Math.abs(ax - bx) + 3, 3); cava(bx - 1, Math.min(ay, by) - 1, 3, Math.abs(ay - by) + 3); }
  for (const s of salas) if (s.pai && !s.chefe && s.w > 13) { const q = R() * 3 | 0; for (const [i, j] of q === 0 ? [[3, 3], [s.w - 5, 3], [3, s.h - 5], [s.w - 5, s.h - 5]] : q === 1 ? [[(s.w >> 1) - 5, 3], [(s.w >> 1) + 4, 3]] : []) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) m.t[(s.y + j + b) * w + s.x + i + c] = 6; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (m.t[y * w + x] === 8) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) if (m.t[(y + b) * w + x + c] === 7 && x + c >= 0 && x + c < w) m.t[y * w + x] = 6;
  const s0 = salas[0]; m.ini = { x: (s0.x + s0.w / 2) * T, y: (s0.y + s0.h / 2) * T }; s0.viu = true; porBaus(m, M); return m;
}
const tile = (m, x, y) => { const i = Math.floor(x / T), j = Math.floor(y / T); if (i < 0 || j < 0 || i >= m.w || j >= m.h) return 8; const v = m.t[j * m.w + i]; return v === 21 && m.alta ? 20 : v; }; // 20: fundo (só de barco), 21: chão que a maré cobre; as duas só existem nas expedições
const naCidade = (x, y) => !!J.m.paz && !J.m.guerra || !!J.m.base && Math.hypot(x - J.m.base.x, y - J.m.base.y) < J.m.base.r || J.m.tipo === 'mundo' && x > CID.x * T && x < (CID.x + CID.w) * T && y > (CID.y - 1) * T && y < (CID.y + CID.h) * T;

/* desenho do chão, em blocos guardados */
const BLOCO = 16;
function pintaTile(q, m, x, y, px, py) {
  const t = x < 0 || y < 0 || x >= m.w || y >= m.h ? 8 : m.t[y * m.w + x], h = hash(x, y, m.s + 77), h2 = hash(y, x, m.s + 31), r = (a, b, c, d, cor) => { q.fillStyle = cor; q.fillRect(px + a, py + b, c, d); }; if (m.paz) return pintaPaz(q, m, x, y, px, py); if (m.exp) return pintaEx(q, m, x, y, px, py, r, h, h2);
  if (m.tipo === 'masmorra') {
    const P = m.cor.piso, Q = m.cor.parede;
    if (t === 7) { r(0, 0, 16, 16, h > .5 ? P : mistura(P, Q, .05)); r(0, 15, 16, 1, mistura(P, Q, .16)); r(15, 0, 1, 16, mistura(P, Q, .16)); if (h2 > .9) { r(4, 5, 5, 1, mistura(P, Q, .35)); r(4, 8, 7, 1, mistura(P, Q, .35)); } else if (h2 < .06) { r(6, 6, 3, 3, mistura(P, Q, .3)); r(8, 9, 1, 2, mistura(P, Q, .3)); } }
    else if (t === 3) { r(0, 0, 16, 16, TINTA); const c = mistura(Q, '#000000', .35); if (h > .5) { r(3, 5, 6, 1, c); r(7, 11, 5, 1, c); } if (m.t[(y - 1) * m.w + x] === 7) r(0, 0, 16, 4, mistura(P, Q, .55)); }
    else if (t === 6) { const frente = y + 1 < m.h && m.t[(y + 1) * m.w + x] === 7; r(0, 0, 16, 16, Q); r(0, 0, 16, frente ? 6 : 16, mistura(Q, '#ffffff', .1)); if (frente) { r(0, 6, 16, 10, mistura(Q, '#000000', .1)); for (let i = 1; i < 16; i += 4) r(i, 7, 2, 7, mistura(Q, i % 3 ? m.cor.cor : '#ffffff', .35)); r(0, 14, 16, 2, mistura(Q, '#000000', .45)); } }
    else r(0, 0, 16, 16, mistura(Q, '#000000', .5)); return;
  }
  const i2 = regiaoEm(m, x, y), g2 = ESTILO[m.reino] ?? m.regs.indexOf(i2), R = W.regioes[i2], B = corChao(R.cor), L = R.linha, X = W.reinos[m.reino], A = X.agua, A2 = mistura(A, '#ffffff', .2);
  if (t === 10) { const c = mistura(B, A, .5), c2 = mistura(c, '#ffffff', .4); r(0, 0, 16, 16, c); if (h > .45) r(2 + h2 * 5 | 0, 4, 6, 1, c2); if (h2 > .4) r(6 + h * 4 | 0, 11, 5, 1, c2); if (h > .95 && g2 === 7) { r(4, 5, 8, 6, '#2f8f5a'); r(5, 4, 6, 8, '#2f8f5a'); r(8, 4, 1, 4, c); r(5, 7, 3, 3, '#f3a6c8'); } return; }
  if (t === 8 || t === 3) { r(0, 0, 16, 16, A); const viz = (a, b) => { const k = (y + b) * m.w + x + a; return x + a >= 0 && x + a < m.w && y + b >= 0 && y + b < m.h && m.t[k] !== 3 && m.t[k] !== 8; }; if (viz(0, -1)) { r(0, 0, 16, 3, mistura(B, TINTA, .45)); r(0, 3, 16, 1, A2); } if (viz(0, 1)) r(0, 15, 16, 1, A2); if (viz(-1, 0)) r(0, 0, 1, 16, A2); if (viz(1, 0)) r(15, 0, 1, 16, A2); if (h > .8) { r(3, 7, 6, 1, mistura(A, '#ffffff', .13)); r(6, 9, 6, 1, mistura(A, '#ffffff', .13)); } return; }
  if (t === 9 || t === 6) {
    if (t === 9) { r(0, 0, 16, 16, (x + y) % 2 ? '#e4dfd3' : '#d8d2c6'); r(0, 15, 16, 1, '#bfb8ad'); r(15, 0, 1, 16, '#bfb8ad'); }
    else { r(0, 0, 16, 16, mistura(X.cor, TINTA, .3)); r(0, 0, 16, 7, X.cor); r(0, 7, 16, 1, mistura(X.cor, TINTA, .6)); r(2, 9, 2, 6, '#e8c25a'); r(8, 9, 5, 2, '#d8c9b8'); r(8, 12, 4, 1, '#d8c9b8'); } return;
  }
  // papel: cada região tem a sua pauta
  r(0, 0, 16, 16, B); if (g2 === 0) r(0, 11, 16, 1, L); if (g2 === 1) { r(3, 3, 1, 1, L); r(11, 3, 1, 1, L); r(3, 11, 1, 1, L); r(11, 11, 1, 1, L); } if (g2 === 2) { r(0, 0, 16, 1, L); r(0, 0, 1, 16, L); } if (g2 === 3) for (let i = 0; i < 16; i += 2) r(i, 15 - i, 1, 1, L); if (g2 === 4 && h > .55) { r(h2 * 13 | 0, h * 14 | 0, 1, 1, '#ffffff'); r(3, 9, 1, 1, L); }
  if (g2 === 5) { if (h > .72) { r(2 + h2 * 6 | 0, 5, 5, 1, L); r(6 + h2 * 6 | 0, 6, 1, 4, L); } if (h2 > .85) r(9, 12, 3, 1, mistura(B, '#ffffff', .4)); }
  if (g2 === 6) { for (let i = 1; i < 16; i += 6) r(i, 7, 3, 1, L); if (h > .75) { r(4, 2, 1, 1, L); r(6, 2, 1, 1, L); r(5, 3, 1, 1, L); r(4, 4, 1, 1, L); r(6, 4, 1, 1, L); } }
  if (g2 === 7) { r(0, 5, 4, 1, L); r(4, 4, 4, 1, L); r(8, 5, 4, 1, L); r(12, 6, 4, 1, L); if (h > .8) r(h2 * 12 | 0, 11, 2, 2, mistura(B, '#ffffff', .6)); }
  if (g2 === 8) { r(h * 14 | 0, h2 * 14 | 0, 2, 1, mistura(B, '#ffffff', .5)); if (h2 > .6) r(h2 * 12 | 0, h * 12 | 0, 1, 1, TINTA); if (h > .8) r(2, 12, 7, 1, L); }
  const tin = mistura(B, TINTA, .55), pl = corPlanta(R.planta), pe = mistura(pl, TINTA, .35), pc = mistura(pl, '#ffffff', .3);
  if (t === 2) { r(0, 0, 16, 16, mistura(B, '#ffffff', .4)); if (h > .6) r(4, 6, 3, 1, L); if (h2 > .7) r(9, 11, 4, 1, L); }
  if (t === 1) { if (g2 === 2) { r(5, 7, 2, 4, pc); r(8, 5, 2, 6, pl); r(11, 8, 1, 3, pc); } else { r(5, 9, 1, 3, pl); r(7, 7, 1, 5, pl); r(9, 9, 1, 3, pl); if (h2 > .5) r(6, 5, 3, 2, ['#e0705c', '#ffffff', '#6474ff', '#ffd25a', '#b9a8ff', '#efe6cf', '#ff8fb8', '#ff9ac4', '#c03a52'][g2]); } }
  if (t === TOCO) { r(3, 12, 10, 2, mistura(B, TINTA, .25)); r(4, 7, 8, 7, TINTA); r(5, 8, 6, 5, '#7a5238'); r(5, 7, 6, 3, '#d9ac74'); r(7, 8, 2, 1, '#a5703c'); }
  if (t === CASCALHO) { const c = mistura(B, '#6a6f86', .7); for (const [a, b, l] of [[3, 9, 4], [9, 7, 3], [8, 12, 4]]) { r(a - 1, b - 1, l + 2, 4, tin); r(a, b, l, 2, c); } }
  if (t === 5 || t === 11) { r(2, 5, 12, 9, TINTA); r(3, 4, 10, 1, TINTA); const c = mistura(B, '#6a6f86', .7); r(3, 5, 10, 8, c); r(4, 5, 6, 2, mistura(c, '#ffffff', .4)); r(3, 11, 10, 2, mistura(c, TINTA, .35)); if (t === 5) r(7, 8, 1, 3, tin); else { const o = W.materiais[X.minerio]?.cor || '#ffd23f', o2 = mistura(o, '#ffffff', .6); r(4, 1, 5, 5, TINTA); r(5, 2, 3, 5, o); r(5, 2, 1, 3, o2); r(9, 3, 4, 4, TINTA); r(10, 4, 2, 4, o); r(10, 4, 1, 1, o2); r(4, 9, 2, 2, o); r(9, 9, 3, 2, o); r(9, 9, 1, 1, o2); } }
  if (t === 4) { // copa sobe para o quadrado de cima
    r(2, 13, 12, 2, mistura(B, TINTA, .25)); r(6, 9, 4, 6, TINTA); r(7, 9, 2, 5, '#7a5238');
    if (g2 === 2) { r(3, -4, 10, 15, TINTA); r(4, -3, 8, 13, pl); r(4, -3, 3, 13, pc); r(10, -3, 2, 13, pe); r(6, -6, 4, 2, TINTA); r(6, -5, 4, 2, pc); }
    else if (g2 === 4) { r(7, -5, 2, 16, TINTA); r(3, -2, 2, 6, TINTA); r(4, 3, 4, 2, TINTA); r(11, -4, 2, 6, TINTA); r(8, 1, 4, 2, TINTA); r(2, -4, 2, 2, '#ffe9a8'); r(12, -6, 2, 2, '#ffe9a8'); }
    else if (g2 === 5) { r(7, -3, 2, 13, TINTA); r(4, 0, 2, 4, TINTA); r(5, 3, 3, 2, TINTA); r(10, -2, 2, 5, TINTA); r(8, 2, 3, 2, TINTA); r(7, 0, 1, 9, pl); if (h > .5) r(3, -1, 3, 2, pl); }
    else if (g2 === 6) { r(6, -7, 4, 3, TINTA); r(4, -4, 8, 5, TINTA); r(2, 0, 12, 5, TINTA); r(1, 4, 14, 6, TINTA); r(7, -6, 2, 3, pc); r(5, -3, 6, 4, pl); r(3, 1, 10, 4, pl); r(2, 5, 12, 4, pe); r(5, -2, 2, 2, pc); r(3, 2, 3, 1, pc); if (h2 > .5) { r(10, 2, 3, 3, '#ff8fb8'); r(11, 5, 1, 4, '#ff8fb8'); } }
    else if (g2 === 7) { r(1, -3, 14, 9, TINTA); r(3, -5, 10, 13, TINTA); r(2, -2, 12, 7, pl); r(4, -4, 8, 11, pl); r(4, -3, 5, 3, pc); r(3, 4, 10, 2, pe); const f = h > .5 ? '#ffffff' : '#ffd25a'; r(5, 1, 2, 2, f); r(10, -1, 2, 2, f); r(9, 4, 2, 2, f); }
    else if (g2 === 8) { r(7, -8, 2, 4, TINTA); r(5, -5, 6, 6, TINTA); r(3, -1, 10, 6, TINTA); r(1, 4, 14, 6, TINTA); r(6, -4, 4, 4, pl); r(4, 0, 8, 4, pl); r(2, 5, 12, 4, pe); r(6, -5, 4, 2, '#eef1f7'); r(4, 0, 4, 1, '#eef1f7'); r(2, 5, 6, 1, '#eef1f7'); }
    else { const k = h > .5 ? 1 : 0; r(2, -3 - k, 12, 13, TINTA); r(1, 0 - k, 14, 8, TINTA); r(3, -2 - k, 10, 11, pl); r(2, 1 - k, 12, 6, pl); r(3, 6 - k, 10, 3, pe); r(4, -1 - k, 5, 3, pc); r(9, 2 - k, 1, 1, pe); r(5, 4 - k, 1, 1, pe); r(11, 4 - k, 1, 1, pc); }
  }
}
function bloco(m, bx, by) {
  const k = by * 1000 + bx; let c = m.blocos.get(k); if (c && !perdida(c) && (!c.velho || J.trocou === J.quadroN)) return c; if (c?.velho) J.trocou = J.quadroN; if (!c && m.blocos.size > 60) m.blocos.delete(m.blocos.keys().next().value);
  c = document.createElement('canvas'); c.width = c.height = BLOCO * T; const q = c.getContext('2d'); for (let y = 0; y <= BLOCO; y++) for (let x = 0; x < BLOCO; x++) pintaTile(q, m, bx * BLOCO + x, by * BLOCO + y, x * T, y * T); m.blocos.set(k, vigia(c)); return c;
}
function mapaImagem(m) { if (m.exp) return imgEx(m); // um ponto por quadrado
  const c = document.createElement('canvas'); c.width = m.w; c.height = m.h; const q = c.getContext('2d'), im = q.createImageData(m.w, m.h), rgb = new Map(), n32 = new Uint32Array(im.data.buffer);
  const val = cor => { let v = rgb.get(cor); if (v == null) { const [r, g, b] = [1, 3, 5].map(k => parseInt(cor.slice(k, k + 2), 16)); rgb.set(cor, v = (255 << 24 | b << 16 | g << 8 | r) >>> 0); } return v; };
  if (m.tipo === 'mundo') { // fora do disco fica transparente
    const X = W.reinos[m.reino], tab = new Uint32Array(m.regs.length * 16); m.regs.forEach((r, i) => { const R = W.regioes[r], cores = { 2: mistura(R.cor, '#ffffff', .6), 3: X.agua, 4: corPlanta(R.planta), 6: X.cor, 9: '#fbf7ea', 10: mistura(R.cor, X.agua, .5), 11: W.materiais[X.minerio]?.cor || '#ffd23f' }; for (let t = 0; t < 16; t++) tab[i * 16 + t] = t === 8 ? 0 : val(cores[t] || R.cor); });
    for (let i = 0; i < n32.length; i++) n32[i] = tab[m.rg[i] * 16 + (m.t[i] & 15)];
  } else for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { const i = y * m.w + x, t = m.t[i]; if (m.paz) { const cor = corMapaPaz(m, x, y, t); if (cor) n32[i] = val(cor); continue; } if (t === 8 || !m.salas.some(s => s.viu && x >= s.x - 3 && x <= s.x + s.w + 2 && y >= s.y - 3 && y <= s.y + s.h + 2)) continue; n32[i] = val(t === 6 ? m.cor.cor : t === 3 ? TINTA : m.cor.piso); }
  q.putImageData(im, 0, 0); return c;
}
