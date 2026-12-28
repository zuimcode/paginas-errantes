// Mapas: o mundo aberto (gerado por semente) e as masmorras (geradas na hora).
const T = 16, LARG = 104, ALT = 226, FAIXA = 38, CID = { x: 38, y: 197, w: 28, h: 22 };
// 0 chão, 1 enfeite, 2 estrada, 3 tinta (não anda, projétil passa), 4 planta, 5 pedra, 6 parede, 7 piso, 8 fora, 9 piso da cidade
const SOLIDO = new Set([3, 4, 5, 6, 8]), TAPA = new Set([4, 5, 6, 8]);
const TILES_ED = [[0, 'Chão'], [1, 'Enfeite'], [2, 'Estrada'], [3, 'Tinta'], [4, 'Planta'], [5, 'Pedra'], [6, 'Parede'], [9, 'Calçada']];
const sorte = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const ruido = (x, y, s) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, f = t => t * t * (3 - 2 * t), m = (p, q, t) => p + (q - p) * t; return m(m(hash(a, b, s), hash(a + 1, b, s), f(u)), m(hash(a, b + 1, s), hash(a + 1, b + 1, s), f(u)), f(v)); };
const regiaoEm = (m, x, y) => lim(((CID.y - 6 - y + (ruido(x / 14, y / 14, m.s + 9) - .5) * 12) / FAIXA) | 0, 0, 4);
const estradaX = (s, y) => Math.round(52 + (ruido(1, y / 17, s + 3) - .5) * 44 * lim((CID.y - y) / 20, 0, 1));
const nivelEm = (m, y) => { const yy = CID.y - 6 - y / T, r = lim(yy / FAIXA | 0, 0, 4), [a, b] = W.regioes[r].nv; return Math.max(1, Math.round(a + (b - a) * lim((yy - r * FAIXA) / FAIXA, 0, 1))); };

function mundoAberto(s) {
  const m = { tipo: 'mundo', s, w: LARG, h: ALT, t: new Uint8Array(LARG * ALT), n: 'Atlas', blocos: new Map() }, em = (x, y) => y * LARG + x;
  for (let y = 0; y < ALT; y++) for (let x = 0; x < LARG; x++) {
    const beira = Math.min(x, y, LARG - 1 - x, ALT - 1 - y), v = ruido(x / 9, y / 9, s), u = ruido(x / 5, y / 5, s + 5), h = hash(x, y, s); let t = h > .93 ? 1 : 0;
    if (v > .76) t = 3; else if (u > .72 && h > .3) t = 4; else if (h < .022) t = 5; else if (h < .045) t = 4;
    if (beira < 3 + ruido(x / 6, y / 6, s + 2) * 4) t = 3; if (beira < 1) t = 8; m.t[em(x, y)] = t;
  }
  m.guardas = [];
  for (let y = 8; y < CID.y + 2; y++) { const a = estradaX(s, y), b = estradaX(s, y + 1); for (let x = Math.min(a, b) - 1; x <= Math.max(a, b) + 1; x++) m.t[em(x, y)] = 2; for (const x of [Math.min(a, b) - 2, Math.max(a, b) + 2]) if (SOLIDO.has(m.t[em(x, y)])) m.t[em(x, y)] = 0; }
  for (let r = 0; r < 5; r++) { const cy = CID.y - 6 - (r + 1) * FAIXA + 7, cx = estradaX(s, cy); for (let y = -8; y <= 8; y++) for (let x = -10; x <= 10; x++) if (x * x / 100 + y * y / 64 <= 1) { const k = em(cx + x, cy + y); if (m.t[k] !== 8) m.t[k] = x * x / 100 + y * y / 64 > .78 ? 1 : 2; } m.guardas.push({ r, x: cx * T + 8, y: cy * T + 8 }); }
  for (let y = CID.y; y < CID.y + CID.h; y++) for (let x = CID.x; x < CID.x + CID.w; x++) { const b = x === CID.x || y === CID.y || x === CID.x + CID.w - 1 || y === CID.y + CID.h - 1, porta = y === CID.y && Math.abs(x - 52) < 3; m.t[em(x, y)] = b && !porta ? 6 : 9; }
  // tudo que não se alcança a pé vira tinta, para nenhum rasgo nascer isolado
  const viu = new Uint8Array(m.t.length), fila = [em(52, CID.y + 11)]; viu[fila[0]] = 1; while (fila.length) { const k = fila.pop(); for (const d of [1, -1, LARG, -LARG]) { const n = k + d; if (n >= 0 && n < viu.length && !viu[n] && !SOLIDO.has(m.t[n])) { viu[n] = 1; fila.push(n); } } }
  for (let i = 0; i < viu.length; i++) if (!viu[i] && !SOLIDO.has(m.t[i])) m.t[i] = 3;
  for (const [k, t] of Object.entries(S.tiles || {})) if (+k < m.t.length) m.t[k] = int(t);
  m.ini = { x: 52 * T + 8, y: (CID.y + 13) * T }; const P = (id, n, x, y, cor, d) => ({ id, n, d, cor, x: (CID.x + x) * T + 8, y: (CID.y + y) * T + 8 });
  m.postos = [P('fonte', 'Fonte', 14, 9, '#3f8fd6', 'Recupera tudo'), P('loja', 'Loja', 5, 7, '#d9853b', 'Comprar e vender'), P('forja', 'Forja', 22, 7, '#c04a3a', 'Melhorar equipamentos'), P('viveiro', 'Viveiro', 5, 15, '#4a9a6a', 'Cuidar dos pets'), P('atlas', 'Atlas', 22, 15, '#6474ff', 'Viajar entre regiões'), P('final', 'Rasgo negro', 14, 18, '#221d3d', 'A Última Página')];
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
  const s0 = salas[0]; m.ini = { x: (s0.x + s0.w / 2) * T, y: (s0.y + s0.h / 2) * T }; s0.viu = true; return m;
}
const tile = (m, x, y) => { const i = Math.floor(x / T), j = Math.floor(y / T); return i < 0 || j < 0 || i >= m.w || j >= m.h ? 8 : m.t[j * m.w + i]; };
const naCidade = (x, y) => J.m.tipo === 'mundo' && x > CID.x * T && x < (CID.x + CID.w) * T && y > (CID.y - 1) * T && y < (CID.y + CID.h) * T;

/* desenho do chão, em blocos guardados */
const BLOCO = 16;
function pintaTile(q, m, x, y, px, py) {
  const t = x < 0 || y < 0 || x >= m.w || y >= m.h ? 8 : m.t[y * m.w + x], h = hash(x, y, m.s + 77), h2 = hash(y, x, m.s + 31), r = (a, b, c, d, cor) => { q.fillStyle = cor; q.fillRect(px + a, py + b, c, d); };
  if (m.tipo === 'masmorra') {
    const P = m.cor.piso, Q = m.cor.parede;
    if (t === 7) { r(0, 0, 16, 16, h > .5 ? P : mistura(P, Q, .05)); r(0, 15, 16, 1, mistura(P, Q, .16)); r(15, 0, 1, 16, mistura(P, Q, .16)); if (h2 > .9) { r(4, 5, 5, 1, mistura(P, Q, .35)); r(4, 8, 7, 1, mistura(P, Q, .35)); } else if (h2 < .06) { r(6, 6, 3, 3, mistura(P, Q, .3)); r(8, 9, 1, 2, mistura(P, Q, .3)); } }
    else if (t === 6) { const frente = y + 1 < m.h && m.t[(y + 1) * m.w + x] === 7; r(0, 0, 16, 16, Q); r(0, 0, 16, frente ? 6 : 16, mistura(Q, '#ffffff', .1)); if (frente) { r(0, 6, 16, 10, mistura(Q, '#000000', .1)); for (let i = 1; i < 16; i += 4) r(i, 7, 2, 7, mistura(Q, i % 3 ? m.cor.cor : '#ffffff', .35)); r(0, 14, 16, 2, mistura(Q, '#000000', .45)); } }
    else r(0, 0, 16, 16, mistura(Q, '#000000', .5)); return;
  }
  const g2 = regiaoEm(m, x, y), R = W.regioes[g2], B = R.cor, L = R.linha;
  if (t === 8 || t === 3) { r(0, 0, 16, 16, '#25264d'); const viz = (a, b) => { const k = (y + b) * m.w + x + a; return x + a >= 0 && x + a < m.w && y + b >= 0 && y + b < m.h && m.t[k] !== 3 && m.t[k] !== 8; }; if (viz(0, -1)) { r(0, 0, 16, 3, mistura(B, TINTA, .45)); r(0, 3, 16, 1, '#4b4f8c'); } if (viz(0, 1)) r(0, 15, 16, 1, '#4b4f8c'); if (viz(-1, 0)) r(0, 0, 1, 16, '#4b4f8c'); if (viz(1, 0)) r(15, 0, 1, 16, '#4b4f8c'); if (h > .8) { r(3, 7, 6, 1, '#3d4180'); r(6, 9, 6, 1, '#3d4180'); } return; }
  if (t === 9 || t === 6) {
    if (t === 9) { r(0, 0, 16, 16, (x + y) % 2 ? '#e4dfd3' : '#d8d2c6'); r(0, 15, 16, 1, '#bfb8ad'); r(15, 0, 1, 16, '#bfb8ad'); }
    else { r(0, 0, 16, 16, '#8a3d4b'); r(0, 0, 16, 7, '#b45465'); r(0, 7, 16, 1, '#5e2735'); r(2, 9, 2, 6, '#e8c25a'); r(8, 9, 5, 2, '#d8c9b8'); r(8, 12, 4, 1, '#d8c9b8'); } return;
  }
  // papel: cada região tem a sua pauta
  r(0, 0, 16, 16, B); if (g2 === 0) r(0, 11, 16, 1, L); if (g2 === 1) { r(3, 3, 1, 1, L); r(11, 3, 1, 1, L); r(3, 11, 1, 1, L); r(11, 11, 1, 1, L); } if (g2 === 2) { r(0, 0, 16, 1, L); r(0, 0, 1, 16, L); } if (g2 === 3) for (let i = 0; i < 16; i += 2) r(i, 15 - i, 1, 1, L); if (g2 === 4 && h > .55) { r(h2 * 13 | 0, h * 14 | 0, 1, 1, '#ffffff'); r(3, 9, 1, 1, L); }
  const tin = mistura(B, TINTA, .55), pl = R.planta, pe = mistura(pl, TINTA, .35), pc = mistura(pl, '#ffffff', .3);
  if (t === 2) { r(0, 0, 16, 16, mistura(B, '#ffffff', .4)); if (h > .6) r(4, 6, 3, 1, L); if (h2 > .7) r(9, 11, 4, 1, L); }
  if (t === 1) { if (g2 === 2) { r(5, 7, 2, 4, pc); r(8, 5, 2, 6, pl); r(11, 8, 1, 3, pc); } else { r(5, 9, 1, 3, pl); r(7, 7, 1, 5, pl); r(9, 9, 1, 3, pl); if (h2 > .5) r(6, 5, 3, 2, ['#e0705c', '#ffffff', '#6474ff', '#ffd25a', '#b9a8ff'][g2]); } }
  if (t === 5) { r(2, 5, 12, 9, TINTA); r(3, 4, 10, 1, TINTA); const c = mistura(B, '#6a6f86', .7); r(3, 5, 10, 8, c); r(4, 5, 6, 2, mistura(c, '#ffffff', .4)); r(3, 11, 10, 2, mistura(c, TINTA, .35)); r(7, 8, 1, 3, tin); }
  if (t === 4) { // copa sobe para o quadrado de cima
    r(2, 13, 12, 2, mistura(B, TINTA, .25)); r(6, 9, 4, 6, TINTA); r(7, 9, 2, 5, '#7a5238');
    if (g2 === 2) { r(3, -4, 10, 15, TINTA); r(4, -3, 8, 13, pl); r(4, -3, 3, 13, pc); r(10, -3, 2, 13, pe); r(6, -6, 4, 2, TINTA); r(6, -5, 4, 2, pc); }
    else if (g2 === 4) { r(7, -5, 2, 16, TINTA); r(3, -2, 2, 6, TINTA); r(4, 3, 4, 2, TINTA); r(11, -4, 2, 6, TINTA); r(8, 1, 4, 2, TINTA); r(2, -4, 2, 2, '#ffe9a8'); r(12, -6, 2, 2, '#ffe9a8'); }
    else { const k = h > .5 ? 1 : 0; r(2, -3 - k, 12, 13, TINTA); r(1, 0 - k, 14, 8, TINTA); r(3, -2 - k, 10, 11, pl); r(2, 1 - k, 12, 6, pl); r(3, 6 - k, 10, 3, pe); r(4, -1 - k, 5, 3, pc); r(9, 2 - k, 1, 1, pe); r(5, 4 - k, 1, 1, pe); r(11, 4 - k, 1, 1, pc); }
  }
}
function bloco(m, bx, by) {
  const k = by * 1000 + bx; let c = m.blocos.get(k); if (c) return c; if (m.blocos.size > 60) m.blocos.delete(m.blocos.keys().next().value);
  c = document.createElement('canvas'); c.width = c.height = BLOCO * T; const q = c.getContext('2d'); for (let y = 0; y <= BLOCO; y++) for (let x = 0; x < BLOCO; x++) pintaTile(q, m, bx * BLOCO + x, by * BLOCO + y, x * T, y * T); m.blocos.set(k, c); return c;
}
function mapaImagem(m) { // um ponto por quadrado
  const c = document.createElement('canvas'); c.width = m.w; c.height = m.h; const q = c.getContext('2d');
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { const t = m.t[y * m.w + x]; let cor; if (m.tipo === 'mundo') { const R = W.regioes[regiaoEm(m, x, y)]; cor = t === 3 || t === 8 ? '#25264d' : t === 6 ? '#b45465' : t === 9 ? '#fbf7ea' : t === 2 ? mistura(R.cor, '#ffffff', .6) : t === 4 ? R.planta : R.cor; } else { if (t === 8) continue; const s = m.salas.some(s => s.viu && x >= s.x - 3 && x <= s.x + s.w + 2 && y >= s.y - 3 && y <= s.y + s.h + 2); if (!s) continue; cor = t === 6 ? m.cor.cor : m.cor.piso; } q.fillStyle = cor; q.fillRect(x, y, 1, 1); }
  return c;
}
