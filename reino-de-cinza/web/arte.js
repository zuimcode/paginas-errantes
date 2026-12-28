// Pixel art original, desenhada por código: chão, objetos, construções, pessoas e criaturas.
const Q = 16, TINTA = '#231a2e';
const tela0 = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.g = c.getContext('2d'); c.g.imageSmoothingEnabled = false; return c; };
const hex = c => { const n = parseInt(/^#[0-9a-f]{6}$/i.test(c) ? c.slice(1) : '888888', 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const escuro = (c, t = .3) => mix(c, '#2a1b45', t), claro = (c, t = .3) => mix(c, '#fff0c8', t);
const ruido = (x, y, s = 0) => { let n = (x * 374761393 + y * 668265263 + s * 982451653) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
const Rt = g => (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
function contorno(c, cor = TINTA) { // risco escuro em volta do desenho
  const { width: w, height: h } = c, d = c.g.getImageData(0, 0, w, h), a = d.data, s = new Uint8Array(w * h), t = hex(cor);
  for (let i = 0; i < w * h; i++) s[i] = a[i * 4 + 3] > 100;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (s[i]) continue; if ((x && s[i - 1]) || (x < w - 1 && s[i + 1]) || (y && s[i - w]) || (y < h - 1 && s[i + w])) { a[i * 4] = t[0]; a[i * 4 + 1] = t[1]; a[i * 4 + 2] = t[2]; a[i * 4 + 3] = 255; } }
  c.g.putImageData(d, 0, 0); return c;
}
function bola(g, cx, cy, rx, ry, c, luz = .3, som = .34) { // elipse com luz vinda do alto à esquerda, em três tons
  const cs = [claro(c, luz), c, escuro(c, som)];
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const a = (x + .5 - cx) / rx, b = (y + .5 - cy) / ry; if (a * a + b * b > 1) continue;
    const l = a * .55 + b * .85; g.fillStyle = cs[l < -.42 ? 0 : l < .38 ? 1 : 2]; g.fillRect(x, y, 1, 1);
  }
}
/* ---------- chão ---------- */
const TOM = { '.': ['#6fae5a', '#7fbe63', '#5b9a55'], ',': ['#a3a45a', '#b4b266', '#8d9152'], t: ['#c49a6a', '#d2aa78', '#ad8458'], p: ['#a39bb0', '#b5adc0', '#857d96'], P: ['#cfc3bd', '#ddd3ca', '#b0a4a6'], c: ['#9b92a3', '#aba3b1', '#878093'], h: ['#8a5c42', '#9c6b4c', '#734a38'],
  n: ['#a8764a', '#bb8958', '#7e5438'], g: ['#5c5272', '#685e80', '#4c4362'], q: ['#7d7796', '#8b85a4', '#686282'], v: ['#9c3345', '#b0404f', '#7e2739'], a: ['#3f82b8', '#5b9fd0', '#33699e'], l: ['#e2602c', '#ffb23e', '#a83420'], m: ['#6a5d7c', '#7d7090', '#4d4260'], W: ['#9a92a8', '#b0a8bb', '#716a84'], '#': ['#140f1f', '#140f1f', '#140f1f'] };
const NIVEL = { a: 0, l: 0, n: 1, p: 2, P: 2, q: 2, v: 2, g: 2, t: 3, h: 3, c: 4, ',': 5, '.': 6 };
function ladrilho(R, m, x, y) {
  const c = m.chao[y][x], [b, l, s] = TOM[c] || TOM['.'], X = x * Q, Y = y * Q, n = k => ruido(x, y, k), at = (a, d) => m.chao[y + d]?.[x + a] ?? c;
  R(b, X, Y, Q, Q);
  if (c === '.' || c === ',') { for (let k = 0; k < 5; k++) { const a = n(k) * 14 | 0, d = n(k + 9) * 13 | 0; R(k < 3 ? l : s, X + a, Y + d, 1, 2); if (n(k + 20) < .5) R(k < 3 ? l : s, X + a + 1, Y + d + 1); } }
  else if (c === 't' || c === 'c' || c === 'g') for (let k = 0; k < 6; k++) R(k % 2 ? l : s, X + (n(k) * 14 | 0), Y + (n(k + 9) * 15 | 0), 1 + (n(k + 5) * 3 | 0), 1);
  else if (c === 'p') { for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const o = j % 2 ? 3 : 0, w = i === 2 ? 4 : 5, px = X + ((i * 6 + o) % 16), v = ruido(x * 3 + i, y * 4 + j); R(v < .3 ? l : v < .8 ? b : mix(b, s, .5), px, Y + j * 4, Math.min(w, X + 16 - px), 3); R(s, px, Y + j * 4 + 3, Math.min(w + 1, X + 16 - px), 1); if (px + w < X + 16) R(s, px + w, Y + j * 4, 1, 4); } }
  else if (c === 'P') { R(s, X, Y + 15, 16, 1); R(s, X + 15, Y, 1, 16); R(l, X, Y, 15, 1); if ((x + y) % 2) R(mix(b, l, .5), X + 1, Y + 1, 13, 13); if ((x % 4 === 0) && (y % 4 === 0)) { R(s, X + 6, Y + 6, 3, 3); R('#c98a38', X + 7, Y + 7, 1, 1); } }
  else if (c === 'q') { R(s, X, Y + 7, 16, 1); R(s, X, Y + 15, 16, 1); R(s, X + (y % 2 ? 4 : 10), Y, 1, 7); R(s, X + (y % 2 ? 12 : 2), Y + 8, 1, 7); if (n(1) < .4) R(l, X + 1, Y, 6, 1); if (n(2) < .12) R(escuro(s), X + 5, Y + 3, 4, 1); }
  else if (c === 'v') { if (at(-1, 0) !== 'v') { R('#d6a54a', X + 1, Y, 1, 16); R(s, X, Y, 1, 16); } if (at(1, 0) !== 'v') { R('#d6a54a', X + 14, Y, 1, 16); R(s, X + 15, Y, 1, 16); } R(l, X + 7, Y + 7, 2, 2); R(s, X + 3, Y + (y % 2 ? 3 : 11), 10, 1); }
  else if (c === 'h') for (let j = 1; j < 16; j += 5) { R(s, X, Y + j + 2, 16, 2); R(l, X, Y + j, 16, 1); }
  else if (c === 'n') { const vert = at(0, -1) === 'n' || at(0, 1) === 'n'; for (let j = 0; j < 16; j += 4) { R(j % 8 ? b : l, X, Y + j, 16, 3); R(s, X, Y + j + 3, 16, 1); R(s, X + 2 + ((j + x * 5) % 11), Y + j + 1, 1, 1); } if (vert) { if (at(-1, 0) !== 'n') { R(escuro(s), X, Y, 2, 16); R(l, X, Y, 1, 16); } if (at(1, 0) !== 'n') { R(escuro(s), X + 14, Y, 2, 16); R(l, X + 14, Y, 1, 16); } } }
  else if (c === 'a') { for (let k = 0; k < 2; k++) R(l, X + (n(k) * 10 | 0), Y + 3 + (n(k + 4) * 11 | 0), 4, 1); if (at(0, -1) !== 'a' && at(0, -1) !== 'n') { R('#6d5a5c', X, Y, 16, 4); R('#54434e', X, Y + 3, 16, 1); R('#9fd0ea', X, Y + 4, 16, 1); } }
  else if (c === 'l') { R(l, X + 3, Y + 4, 6, 2); R(l, X + 8, Y + 10, 5, 2); R('#fff0a0', X + 4, Y + 4, 3, 1); R(s, X, Y + 13, 5, 2); }
  else if (c === 'm') {
    if (!'m#'.includes(at(0, 1))) { R(b, X, Y, 16, 16); R(l, X, Y, 16, 2); for (let k = 0; k < 4; k++) { const a = k * 4 + (n(k) * 3 | 0); R(s, X + a, Y + 3 + (n(k + 3) * 5 | 0), 1, 6); R(l, X + a + 1, Y + 4, 1, 3); } R(s, X, Y + 12, 16, 4); R(escuro(s), X, Y + 15, 16, 1); }
    else { R(mix(b, s, .6), X, Y, 16, 16); for (let k = 0; k < 4; k++) R(k % 2 ? b : s, X + (n(k) * 12 | 0), Y + (n(k + 7) * 14 | 0), 4, 2); if (!'m#'.includes(at(0, -1))) R(l, X, Y, 16, 2); if (!'m#'.includes(at(-1, 0))) R(l, X, Y, 1, 16); if (!'m#'.includes(at(1, 0))) R(s, X + 14, Y, 2, 16); }
  } else if (c === 'W') {
    if (at(0, 1) !== 'W') { for (let j = 0; j < 4; j++) { R(j % 2 ? b : mix(b, l, .35), X, Y + j * 4, 16, 3); R(s, X, Y + j * 4 + 3, 16, 1); R(s, X + (j % 2 ? 3 : 11), Y + j * 4, 1, 4); } R(escuro(s, .3), X, Y + 14, 16, 2); }
    else { R(l, X, Y, 16, 16); R(b, X + 1, Y + 8, 14, 1); if (at(0, -1) !== 'W') { R(s, X, Y, 16, 3); R(l, X + 2, Y, 5, 3); R(l, X + 10, Y, 5, 3); } if (at(-1, 0) !== 'W') R(s, X, Y, 2, 16); if (at(1, 0) !== 'W') R(s, X + 14, Y, 2, 16); }
  }
  const nv = NIVEL[c]; if (nv == null) return;
  const lado = (a, d) => { const k = at(a, d), z = NIVEL[k]; return z != null && z > nv && k !== c && !(nv === 2 && z === 2) ? k : ''; };
  for (const [a, d] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { // a borda de cima invade a de baixo, em recorte irregular
    const k = lado(a, d); if (!k || c === 'n') continue; const [kb, kl, ks] = TOM[k];
    for (let i = 0; i < 16; i++) { const e = (c === 'a' ? 1 : 2) + (ruido(X + i, Y, a * 3 + d * 7) * 2.2 | 0); if (a) { R(kb, a < 0 ? X : X + 16 - e, Y + i, e, 1); R(ks, a < 0 ? X + e : X + 15 - e, Y + i, 1, 1); } else { R(kb, X + i, d < 0 ? Y : Y + 16 - e, 1, e); R(ks, X + i, d < 0 ? Y + e : Y + 15 - e, 1, 1); } if (i % 7 === 3) R(kl, a ? (a < 0 ? X : X + 15) : X + i, a ? Y + i : (d < 0 ? Y : Y + 15)); }
  }
  for (const a of [-1, 1]) for (const d of [-1, 1]) if (c !== 'n' && lado(a, 0) && lado(0, d)) { const kb = TOM[lado(a, 0)][0], ks = TOM[lado(a, 0)][2]; for (let i = 0; i < 6; i++) R(i ? kb : kb, a < 0 ? X : X + 16 - (6 - i), d < 0 ? Y + i : Y + 15 - i, 6 - i, 1); for (let i = 0; i < 6; i++) R(ks, a < 0 ? X + 6 - i : X + 9 + i, d < 0 ? Y + i : Y + 15 - i); }
}
function pintarChao(m) { const c = tela0(m.w * Q, m.h * Q), R = Rt(c.g); for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) ladrilho(R, m, x, y); return c; }
/* ---------- objetos soltos ---------- */
const guarda = {};
const cache = (k, f) => guarda[k] ||= f();
function copa(g, x, y, c, t) { bola(g, x, y + 3, 8, 6.5, escuro(c, .22)); bola(g, x - 4, y + 1, 5.5, 5, c); bola(g, x + 4, y, 5.5, 5, c); bola(g, x, y - 4, 6, 5, claro(c, .08)); const R = Rt(g); for (let k = 0; k < 9; k++) { const a = ruido(k, t, 1) * 14 - 7 | 0, b = ruido(k, t, 2) * 12 - 7 | 0; R(k % 3 ? claro(c, .35) : escuro(c, .4), x + a, y + b, 2, 1); } }
const DES = {
  A: () => { const c = tela0(22, 32), R = Rt(c.g); R('#6b4636', 9, 22, 4, 8); R('#8a5d44', 9, 22, 1, 8); R('#4a3030', 12, 23, 1, 7); copa(c.g, 11, 13, '#3f8f5c', 3); return contorno(c); },
  O: () => { const c = tela0(22, 32), R = Rt(c.g); R('#5f4a4c', 9, 22, 4, 8); R('#7c6462', 9, 22, 1, 8); copa(c.g, 11, 13, '#c97a45', 5); return contorno(c); },
  N: () => { const c = tela0(20, 34), R = Rt(c.g), v = '#2f7566'; R('#5a3d38', 8, 28, 4, 5); for (let k = 0; k < 4; k++) for (let j = 0; j < 9; j++) { const l = Math.min(9, 1 + j * .62 + k * 1.1), y = 2 + k * 6 + j; R(j > 6 ? escuro(v, .4) : v, Math.round(10 - l), y, Math.round(l * 2), 1); R(claro(v, .28), Math.round(10 - l), y, Math.max(1, Math.round(l * .6)), 1); } return contorno(c); },
  B: () => { const c = tela0(18, 16); bola(c.g, 9, 9.5, 8, 5.5, '#4a9a5e'); bola(c.g, 6, 7, 4, 3.5, '#5aab66'); const R = Rt(c.g); R('#e86a7a', 5, 8); R('#e86a7a', 11, 7); R('#e86a7a', 9, 11); return contorno(c); },
  H: () => { const c = tela0(16, 20), R = Rt(c.g), v = '#3a7d57'; R(v, 0, 3, 16, 16); R(claro(v, .25), 0, 3, 16, 5); for (let k = 0; k < 14; k++) R(k % 2 ? claro(v, .4) : escuro(v, .35), ruido(k, 1) * 15 | 0, 3 + ruido(k, 2) * 15 | 0, 2, 1); R(escuro(v, .5), 0, 18, 16, 2); R(TINTA, 0, 2, 16, 1); return c; },
  R: () => { const c = tela0(18, 15); bola(c.g, 9, 8, 7.5, 5.5, '#8d859c'); bola(c.g, 6, 6.5, 4, 3.5, '#a29ab0'); Rt(c.g)('#5e566f', 10, 9, 4, 1); return contorno(c); },
  C: () => { const c = tela0(16, 16), R = Rt(c.g); for (const x of [2, 11]) { R('#a9764c', x, 3, 3, 12); R('#c99566', x, 3, 1, 12); } R('#a9764c', 0, 6, 16, 2); R('#a9764c', 0, 11, 16, 2); R('#c99566', 0, 6, 16, 1); R('#c99566', 0, 11, 16, 1); R('#6b4636', 0, 8, 16, 1); R('#6b4636', 0, 13, 16, 1); return c; },
  Cv: () => { const c = tela0(16, 20), R = Rt(c.g); for (const x of [5, 8]) { R('#a9764c', x, 0, 2, 20); R('#c99566', x, 0, 1, 20); } R('#a9764c', 6, 2, 4, 12); R('#c99566', 6, 2, 4, 1); return contorno(c); },
  L: () => { const c = tela0(12, 32), R = Rt(c.g); R('#4d4660', 5, 11, 2, 19); R('#6d6684', 5, 11, 1, 19); R('#4d4660', 3, 28, 6, 3); R('#ffd66b', 3, 4, 6, 7); R('#fff3c0', 4, 5, 3, 4); R('#4d4660', 2, 2, 8, 2); R('#4d4660', 2, 10, 8, 1); return contorno(c); },
  X: () => { const c = tela0(16, 17), R = Rt(c.g); R('#b07f4e', 1, 3, 14, 13); R('#cd9a62', 1, 3, 14, 4); R('#7c5538', 1, 7, 14, 1); R('#7c5538', 1, 11, 14, 1); R('#7c5538', 4, 8, 1, 8); R('#7c5538', 11, 8, 1, 8); return contorno(c); },
  T: () => { const c = tela0(14, 18), R = Rt(c.g); R('#a39bb0', 2, 4, 10, 13); R('#a39bb0', 3, 2, 8, 2); R('#c0b8ca', 3, 3, 2, 13); R('#6f6782', 5, 6, 5, 1); R('#6f6782', 7, 5, 1, 6); R('#5b9a55', 1, 15, 3, 2); return contorno(c); },
  K: () => { const c = tela0(16, 24), R = Rt(c.g), p = (x, y, w, h, k) => { for (let j = 0; j < h; j++) { const l = Math.min(w, 1 + j); R(k, x + (w - l >> 1), y + j, l, 1); R(claro(k, .5), x + (w - l >> 1), y + j, Math.ceil(l / 3), 1); } }; p(5, 2, 6, 20, '#6fc4d8'); p(1, 10, 5, 12, '#5aa8c8'); p(11, 12, 4, 10, '#8f7fe0'); return contorno(c); },
  I: () => { const c = tela0(16, 36), R = Rt(c.g); R('#a79fb4', 3, 5, 10, 27); R('#c4bccd', 4, 5, 3, 27); R('#7f7792', 11, 5, 2, 27); R('#b8b0c2', 1, 1, 14, 4); R('#b8b0c2', 1, 31, 14, 4); R('#7f7792', 1, 34, 14, 1); return contorno(c); },
  e: () => { const c = tela0(16, 28), R = Rt(c.g); R('#6b4636', 0, 1, 16, 26); R('#8a5d44', 0, 1, 16, 2); for (let j = 0; j < 3; j++) { R('#3d2630', 1, 4 + j * 8, 14, 6); for (let i = 0; i < 6; i++) { const a = ruido(i, j, 4); R(['#b8483e', '#4f6fb0', '#c98a38', '#4a8a66', '#cfc3bd'][a * 5 | 0], 2 + i * 2, 5 + j * 8 + (a * 2 | 0), 2, 5 - (a * 2 | 0)); } } return c; },
  f: v => { const c = tela0(16, 16), R = Rt(c.g), cs = [['#ff8f9e', '#ffe08a'], ['#ffffff', '#ffc94a'], ['#b79af0', '#fff0c0']][v % 3]; for (const [x, y] of [[3, 4], [10, 7], [5, 11]]) { R('#4a8a50', x, y + 2, 1, 3); R(cs[0], x - 1, y, 3, 1); R(cs[0], x, y - 1, 1, 3); R(cs[1], x, y); } return c; },
  j: () => { const c = tela0(16, 16), R = Rt(c.g); for (const [x, h] of [[2, 5], [4, 8], [6, 6], [9, 8], [11, 5], [13, 7]]) { R('#4f8f50', x, 15 - h, 1, h); R('#93cc6d', x, 15 - h, 1, 2); } return c; },
  z: () => { const c = tela0(16, 22), R = Rt(c.g); for (let i = 0; i < 6; i++) { const x = 1 + i * 3 - (i % 2), y = 2 + (i % 3) * 2; R('#c99a3e', x, y + 5, 1, 21 - y - 5); R('#f0c95a', x - 1, y, 3, 6); R('#fff0a0', x, y + 1, 1, 2); R('#b07f2e', x + 1, y + 3, 1, 3); } return c; },
  o: () => { const c = tela0(16, 16), R = Rt(c.g); for (const [x, y] of [[4, 7], [10, 10]]) { R('#efe0cf', x, y + 2, 2, 3); R('#c8544c', x - 2, y, 6, 2); R('#c8544c', x - 1, y - 1, 4, 1); R('#fff', x - 1, y); R('#fff', x + 2, y + 1); } return c; },
  s: () => { const c = tela0(16, 16), R = Rt(c.g); for (const [x, y, w] of [[3, 5, 3], [10, 9, 4], [6, 12, 2]]) { R('#8d859c', x, y, w, 2); R('#b0a8bb', x, y, w - 1, 1); R('#5e566f', x, y + 2, w, 1); } return c; },
  i: () => { const c = tela0(10, 18), R = Rt(c.g); R('#efe6d8', 3, 9, 4, 7); R('#cfc0b4', 6, 9, 1, 7); R('#ffb23e', 4, 4, 2, 4); R('#fff3c0', 4, 6, 1, 2); R('#6d6684', 2, 15, 6, 2); return c; },
  u: () => { const c = tela0(16, 16), R = Rt(c.g); for (const [x, y] of [[2, 4], [9, 9]]) { R('#e9dfd0', x, y, 5, 4); R('#8d859c', x + 1, y + 1, 3, 1); R('#b3a79c', x, y + 4, 5, 1); } return c; },
  bau: a => { const c = tela0(16, 16), R = Rt(c.g); R('#8a5636', 1, 5, 14, 10); R('#a9704a', 1, a ? 1 : 3, 14, a ? 4 : 6); if (a) R('#3a2230', 2, 5, 12, 4); R('#e2b04a', 1, 9, 14, 1); R('#e2b04a', 7, 8, 2, 4); R('#6b4030', 1, 13, 14, 2); return contorno(c); },
};
const objeto = (k, v = 0) => cache('o' + k + v, () => DES[k](v));
/* ---------- construções ---------- */
function telhado(R, x, y, w, h, c) { for (let j = 0; j < h; j++) { const d = Math.max(0, 3 - (j >> 1)); R(c, x + d, y + j, w - d * 2, 1); if (j % 4 === 3) R(escuro(c, .32), x + d, y + j, w - d * 2, 1); if (j % 4 === 0) R(claro(c, .2), x + d, y + j, w - d * 2, 1); if (j % 4 !== 3) for (let i = (j >> 2) % 2 ? 2 : 6; i < w - d * 2; i += 8) R(escuro(c, .24), x + d + i, y + j, 1, 1); } R(claro(c, .4), x + 3, y, w - 6, 2); R(escuro(c, .55), x, y + h - 1, w, 2); }
function janela(R, x, y, w = 8, h = 8, acesa = 1) { R('#5c4038', x - 1, y - 1, w + 2, h + 2); R(acesa ? '#ffcf66' : '#54608a', x, y, w, h); R(acesa ? '#fff0b8' : '#8094bd', x, y, w / 2 | 0, h / 2 | 0); R('#5c4038', x + (w >> 1), y, 1, h); R('#5c4038', x, y + (h >> 1), w, 1); R('#8a6250', x - 2, y + h + 1, w + 4, 1); }
function porta(R, x, y, w = 12, h = 18) { R('#4b2f2c', x - 1, y - 1, w + 2, h + 1); R('#935f3e', x, y, w, h); for (let i = 3; i < w; i += 4) R('#744830', x + i, y, 1, h); R('#ffd66b', x + w - 3, y + (h >> 1), 1, 2); R('#b8aeb9', x - 2, y + h - 1, w + 4, 2); }
function casa(w, h, cor, alt = 0) {
  const W = w * Q, H = h * Q + 18 + alt * 6, c = tela0(W + 2, H + 2), R = Rt(c.g), py = H - (alt ? 36 : 24), pd = '#e8d5bb';
  R(pd, 4, py, W - 6, H - py); R(escuro(pd, .16), 4, py, W - 6, 4); R('#8f869c', 4, H - 4, W - 6, 4); R('#6f6782', 4, H - 1, W - 6, 1);
  for (const x of [4, W - 5]) R('#84573f', x, py, 3, H - py); if (alt) { R('#84573f', 4, py + 15, W - 6, 2); for (let i = 14; i < W - 16; i += 20) janela(R, i, py + 5, 8, 7, i % 40 < 20); } else R('#84573f', 4, py + 2, W - 6, 1);
  const px = (W >> 1) - 5; porta(R, px, H - 19); janela(R, 13, H - 17); janela(R, W - 21, H - 17); if (w > 5) { R('#4b2f2c', px - 12, H - 25, 1, 3); R('#c98a38', px - 16, H - 22, 9, 6); }
  R('#8f7480', W - 20, 2, 8, 12); R('#a98c94', W - 20, 2, 3, 12); R('#5c4a58', W - 21, 1, 10, 2);
  telhado(R, 1, 6, W, py - 5, cor); return contorno(c);
}
function torreP(R, x, y, w, h, cor, topo = 1) { const p = '#b4abc0'; R(p, x, y, w, h); R(claro(p, .3), x, y, w >> 2, h); R(escuro(p, .22), x + w - (w >> 2), y, w >> 2, h); for (let j = 4; j < h; j += 6) R(escuro(p, .16), x + ((j * 7) % (w - 5)), y + j, 5, 1); R(escuro(p, .3), x - 1, y, w + 2, 2); R('#3a3158', x + (w >> 1) - 1, y + 9, 3, 6); R('#ffcf66', x + (w >> 1) - 1, y + 11, 3, 4); if (topo) { const H = Math.round(w * 1.15); for (let j = 0; j < H; j++) { const l = Math.max(1, Math.round((j + 1) / H * (w + 4))), X = x + (w - l >> 1); R(cor, X, y - H + j, l, 1); R(claro(cor, .32), X, y - H + j, Math.ceil(l / 4), 1); R(escuro(cor, .3), X + l - Math.ceil(l / 4), y - H + j, Math.ceil(l / 4), 1); } R('#e2b04a', x + (w >> 1) - 1, y - H - 5, 2, 6); } }
const CONS = {
  casa: e => casa(e.w, e.h, e.cor || '#b8483e'), sobrado: e => casa(e.w, e.h, e.cor || '#4f6fb0', 1),
  forja: e => { const c = casa(e.w, e.h, e.cor || '#77658c'), R = Rt(c.g), H = c.height - 2; R('#3a2230', 10, H - 18, 15, 14); R('#ff7b3d', 12, H - 12, 11, 8); R('#ffd66b', 15, H - 9, 5, 5); return c; },
  torre: e => { const W = e.w * Q, H = e.h * Q + 46, c = tela0(W + 2, H + 2), R = Rt(c.g); torreP(R, 7, 40, W - 12, H - 40, e.cor || '#4f6fb0'); porta(R, (W >> 1) - 5, H - 18); return contorno(c); },
  castelo: e => {
    const W = e.w * Q, H = e.h * Q + 74, c = tela0(W + 2, H + 2), R = Rt(c.g), p = '#b4abc0', tz = '#5a6fae', cx = W >> 1, mu = (x, y, w, h) => { R(p, x, y, w, h); for (let j = 0; j < h; j += 7) for (let i = (j / 7) % 2 * 8; i < w; i += 16) { if (ruido(i, j, x) < .5) R(ruido(i, j) < .5 ? escuro(p, .14) : claro(p, .2), x + i, y + j, Math.min(9, w - i), 1); } for (let i = 0; i < w - 5; i += 11) { R(p, x + i, y - 6, 7, 6); R(claro(p, .35), x + i, y - 6, 7, 1); } R(escuro(p, .28), x, y, w, 2); };
    torreP(R, cx - 14, 34, 28, 80, tz); mu(cx - 62, 92, 124, H - 92); torreP(R, cx - 74, 72, 26, H - 72, tz); torreP(R, cx + 48, 72, 26, H - 72, tz); mu(10, 128, cx - 84, H - 128); mu(cx + 74, 128, cx - 84, H - 128); torreP(R, 4, 104, 24, H - 104, '#b8483e'); torreP(R, W - 28, 104, 24, H - 104, '#b8483e');
    for (let i = 0; i < 4; i++) { janela(R, 46 + i * 20, 146, 7, 12, i % 2); janela(R, W - 54 - i * 20, 146, 7, 12, i % 2); } for (const x of [cx - 40, cx - 22, cx + 14, cx + 32]) janela(R, x, 108, 8, 14, 1);
    R('#ffcf66', cx - 6, 52, 12, 18); R('#ff9a3d', cx - 4, 58, 8, 12); R('#fff3c0', cx - 2, 62, 4, 7); R('#3a3158', cx - 7, 51, 14, 1);
    for (const x of [cx - 30, cx + 20]) { R('#a83c48', x, 134, 10, 26); R('#c9535c', x, 134, 3, 26); R('#a83c48', x, 160, 4, 3); R('#a83c48', x + 6, 160, 4, 3); R('#ffd66b', x + 4, 142, 3, 7); }
    for (let j = 0; j < 40; j++) { const l = j < 12 ? Math.round(Math.sqrt(144 - (12 - j) ** 2) * 1.2) : 15; R('#4b2f2c', cx - l - 2, H - 40 + j, l * 2 + 4, 1); R(j % 6 ? '#8a5636' : '#6b4030', cx - l, H - 40 + j, l * 2, 1); } R('#4b2f2c', cx - 1, H - 40, 2, 40); R('#ffd66b', cx - 5, H - 18, 2, 3); R('#ffd66b', cx + 3, H - 18, 2, 3); return contorno(c);
  },
  portao: e => { const W = e.w * Q, H = e.h * Q + 34, c = tela0(W + 2, H + 2), R = Rt(c.g); torreP(R, 1, 24, 15, H - 24, '#5a6fae'); torreP(R, W - 15, 24, 15, H - 24, '#5a6fae'); R('#a79fb4', 16, 24, W - 31, 11); R('#c4bccd', 16, 24, W - 31, 2); for (let i = 18; i < W - 18; i += 9) R('#a79fb4', i, 20, 6, 4); R('#7f7792', 16, 33, W - 31, 2); R('#a83c48', (W >> 1) - 5, 26, 11, 12); R('#ffd66b', (W >> 1) - 1, 29, 3, 5); return contorno(c); },
  fonte: () => { const c = tela0(50, 54), R = Rt(c.g), g = c.g; bola(g, 25, 38, 23, 14, '#b4abc0'); bola(g, 25, 36, 19, 10, '#4a90c4', .3, .15); R('#b4abc0', 22, 14, 6, 24); R('#d4ccd9', 22, 14, 2, 24); bola(g, 25, 20, 10, 4, '#b4abc0'); R('#9fd8f0', 16, 21, 2, 14); R('#9fd8f0', 32, 21, 2, 14); R('#cdefff', 24, 6, 2, 9); R('#9fd8f0', 21, 9, 2, 6); R('#9fd8f0', 27, 9, 2, 6); return contorno(c); },
  poco: () => { const c = tela0(34, 44), R = Rt(c.g); bola(c.g, 17, 32, 14, 9, '#9a92a8'); bola(c.g, 17, 29, 10, 5, '#2f5a88', .1, .1); R('#84573f', 4, 10, 3, 22); R('#84573f', 27, 10, 3, 22); telhado(R, 1, 2, 32, 10, '#77658c'); R('#5c4038', 16, 12, 1, 12); R('#a9764c', 14, 22, 5, 5); return contorno(c); },
  estatua: () => { const c = tela0(34, 52), R = Rt(c.g); R('#8f869c', 3, 38, 28, 12); R('#b4abc0', 3, 38, 28, 3); R('#b8b0c2', 10, 14, 14, 24); R('#d4ccd9', 10, 14, 4, 24); R('#8f869c', 21, 16, 3, 22); bola(c.g, 17, 9, 6, 6, '#b8b0c2'); R('#b8b0c2', 24, 6, 3, 30); R('#d4ccd9', 22, 4, 7, 4); R('#6f6782', 8, 43, 18, 1); return contorno(c); },
  barraca: e => { const W = e.w * Q, c = tela0(W + 2, 44), R = Rt(c.g), k = e.cor || '#b8483e'; R('#84573f', 3, 14, 2, 28); R('#84573f', W - 4, 14, 2, 28); R('#a9764c', 2, 28, W - 3, 13); R('#c99566', 2, 28, W - 3, 3); for (let i = 0; i < 6; i++) bola(c.g, 8 + i * 6.5, 27, 3, 3, ['#d85a4a', '#e2b04a', '#7ab85a'][i % 3]); for (let i = 0; i < W; i += 6) { R(i % 12 ? '#efe6d8' : k, 1 + i, 3, Math.min(6, W - i), 13); R(i % 12 ? '#cfc0b4' : escuro(k), 1 + i, 14, Math.min(6, W - i), 3); } return contorno(c); },
  tenda: e => { const W = e.w * Q, c = tela0(W + 2, 42), R = Rt(c.g), k = e.cor || '#4f6fb0'; for (let j = 0; j < 36; j++) { const l = Math.round(3 + j * (W / 2 - 4) / 36); R(k, W / 2 - l, 4 + j, l * 2, 1); R(claro(k, .22), W / 2 - l, 4 + j, l * .7 | 0, 1); R(escuro(k, .25), W / 2 + (l * .6 | 0), 4 + j, l * .4 | 0, 1); } for (let j = 0; j < 20; j++) R('#33243c', W / 2 - (j * .4 | 0), 20 + j, (j * .8 | 0) + 1, 1); return contorno(c); },
  moinho: () => { const c = tela0(66, 88), R = Rt(c.g), p = '#e8d5bb'; for (let j = 0; j < 58; j++) { const l = 15 + (j * .2 | 0); R(p, 33 - l, 28 + j, l * 2, 1); R(claro(p, .4), 33 - l, 28 + j, 6, 1); R(escuro(p, .22), 33 + l - 7, 28 + j, 7, 1); } telhado(R, 14, 12, 38, 18, '#a8574a'); porta(R, 28, 67); janela(R, 29, 46); return contorno(c); },
  cripta: () => { const c = tela0(50, 66), R = Rt(c.g), p = '#8f869c'; R(p, 4, 22, 42, 42); R(claro(p, .3), 4, 22, 8, 42); R(escuro(p, .3), 38, 22, 8, 42); for (let j = 0; j < 16; j++) R(j % 5 ? '#6d6684' : '#57506e', 25 - j * 1.5 - 1, 6 + j, j * 3 + 2, 1); R('#241a35', 17, 36, 16, 28); R('#241a35', 19, 33, 12, 3); R('#5a6fae', 20, 60, 10, 4); R('#c4bccd', 24, 24, 2, 7); R('#c4bccd', 22, 26, 6, 2); return contorno(c); },
  boca: () => { const c = tela0(50, 46); bola(c.g, 25, 26, 24, 21, '#6a5d7c'); bola(c.g, 13, 18, 10, 9, '#7d7090'); const R = Rt(c.g); for (let j = 0; j < 26; j++) { const l = j < 9 ? Math.round(Math.sqrt(81 - (9 - j) ** 2)) : 9; R('#1a1226', 25 - l, 19 + j, l * 2, 1); } R('#ffcf66', 22, 34, 1, 1); R('#ffcf66', 27, 34, 1, 1); return contorno(c); },
  sino: () => { const c = tela0(34, 48), R = Rt(c.g); R('#6a5d7c', 2, 8, 4, 38); R('#6a5d7c', 28, 8, 4, 38); R('#7d7090', 1, 4, 32, 5); for (let j = 0; j < 22; j++) { const l = Math.round(5 + j * .28 + (j > 18 ? 2 : 0)); R('#b0803c', 17 - l, 11 + j, l * 2, 1); R('#e2b04a', 17 - l, 11 + j, 3, 1); R('#7e5438', 17 + l - 3, 11 + j, 3, 1); } R('#3a2230', 18, 14, 1, 12); R('#7e5438', 15, 33, 4, 3); return contorno(c); },
  trono: () => { const c = tela0(34, 48), R = Rt(c.g); R('#c98a38', 7, 4, 20, 40); R('#a83c48', 10, 8, 14, 22); R('#c9535c', 10, 28, 14, 6); R('#e2b04a', 5, 26, 4, 18); R('#e2b04a', 25, 26, 4, 18); return contorno(c); },
  chama: () => { const c = tela0(50, 60), R = Rt(c.g); R('#8f869c', 8, 46, 34, 12); R('#b4abc0', 8, 46, 34, 3); bola(c.g, 25, 44, 18, 6, '#b0803c'); bola(c.g, 25, 30, 11, 15, '#ff7b3d', .4, .1); bola(c.g, 25, 34, 7, 10, '#ffb23e'); bola(c.g, 25, 37, 4, 6, '#fff3c0'); return c; },
};
const construcao = e => cache('c' + e.t + e.w + e.h + e.cor, () => (CONS[e.t] || CONS.casa)(e));
/* ---------- pessoas ---------- */
const CORPO = {
  baixo: ['....kkkkkkkk....', '...khhhhhhhhk...', '..khIIIhhhhhhk..', '..khIhhhhhhhHk..', '..khhhhhhhhhHk..', '..khhsssssshHk..', '..khsessssesHk..', '..kssessssesSk..', '..ksbssssssbSk..', '...ksssssssSk...', '....kSSSSSSk....', '...kmaccccaMk...', '..kmmcCccCcMMk..', '..kmccccccccMk..', '..ksmccccccMsk..', '..kskaaaaaaksk..', '...kkcccccCkk...'],
  cima: ['....kkkkkkkk....', '...khhhhhhhhk...', '..khIIhhhhhhHk..', '..khIhhhhhhhHk..', '..khhhhhhhhhHk..', '..khhhhhhhhhHk..', '..khhhhhhhhhHk..', '..khhhhhhhhHHk..', '..kshhhhhhHHsk..', '...khHHHHHHHk...', '....kSSSSSSk....', '...kmmmmmmmMk...', '..kmmmmmmmmMMk..', '..kmmmmmmmmMMk..', '..kmmmmmmmMMMk..', '..kmmmmmmmMMMk..', '...kmmmmmMMMk...'],
  lado: ['....kkkkkkk.....', '...khhhhhhhk....', '..khIIhhhhhhk...', '..khIhhhhhhhk...', '..khhhhhhhhhk...', '..khhhhhsssk....', '..khhhhssessk...', '..kHhhsssesssk..', '..kHHhsSssbsk...', '...kHHssssSk....', '....kkSSSk......', '....kmccck......', '...kmmccCck.....', '...kmmscCck.....', '...kmMssCck.....', '...kmMaaaak.....', '...kMMccCk......'],
};
const PERNA = { // parado, passo 1, passo 2
  f: [['....kppkkpPk....', '....kppkkpPk....', '....kttkktTk....', '....kkk..kkk....'], ['....kppkkpPk....', '....kttkkpPk....', '....kkk.ktTk....', '.........kkk....'], ['....kppkkpPk....', '....kppkktTk....', '....kttk.kkk....', '....kkk.........']],
  l: [['....kppPk.......', '....kppPk.......', '....ktttTk......', '....kkkkkk......'], ['...kpPkppk......', '..kpPk.kppk.....', '..ktTk.kttTk....', '..kkk...kkkk....'], ['....kpPpk.......', '....kPppk.......', '....kTtttk......', '.....kkkkk......']],
};
function pessoa(v, dir, q = 0, tomo = '') {
  const lado = dir === 'esq' || dir === 'dir' ? 'lado' : dir;
  return cache(['p', v.pele, v.cabelo, v.corte, v.roupa, v.capa, v.traco, dir, q, tomo].join(), () => {
    const c = tela0(20, 26), R = Rt(c.g), pd = v.traco === 'pedra' ? mix(v.pele, '#9a94a8', .5) : v.pele, cb = v.cabelo, cp = v.capa || v.roupa, elmo = v.traco === 'elmo', cap = v.traco === 'capuz';
    const H = elmo ? '#aeb4c6' : cap ? cp : cb;
    const P = { k: TINTA, h: H, H: escuro(H), I: claro(H, .3), s: pd, S: escuro(pd, .2), e: '#2a1f3a', b: mix(pd, '#e0626a', .35), m: cp, M: escuro(cp), c: v.roupa, C: claro(v.roupa, .2), a: '#e2b04a', p: '#4b4260', P: '#38304c', t: '#6e4a3a', T: '#523530' };
    const L = [...CORPO[lado], ...PERNA[lado === 'lado' ? 'l' : 'f'][q]], X = 2, Y = 4; const px = (k, x, y, w = 1, h = 1) => R(P[k] || k, X + x, Y + y, w, h);
    L.forEach((l, y) => [...l].forEach((k, x) => { if (k !== '.') px(k, x, y); }));
    if (lado === 'lado' && q) px('s', q === 1 ? 7 : 5, 14, 2, 1);
    if (!elmo && !cap) {
      if (v.corte === 1) { for (const [x, h] of lado === 'lado' ? [[3, 2], [5, 3], [8, 3], [10, 2]] : [[3, 2], [5, 3], [8, 4], [11, 2]]) { px('k', x - 1, -h, 4, h + 1); px('h', x, -h + 1, 2, h + 1); } }
      if (v.corte === 2) { if (lado === 'baixo') { px('h', 2, 8, 2, 6); px('H', 12, 8, 2, 6); px('k', 1, 7, 1, 7); px('k', 14, 7, 1, 7); } else if (lado === 'cima') { px('h', 3, 9, 10, 5); px('H', 9, 10, 4, 4); px('k', 3, 14, 10, 1); } else { px('h', 2, 9, 4, 4); px('H', 2, 12, 4, 2); px('k', 1, 7, 1, 7); } }
      if (v.corte === 3) { if (lado === 'baixo') { px('h', 4, 5, 8, 1); px('h', 4, 6, 1, 2); px('H', 9, 5, 3, 1); px('h', 8, 6, 1, 1); } else if (lado === 'lado') px('h', 8, 5, 3, 1); }
      if (v.corte === 4) { px('k', 5, -3, 6, 4); px('h', 6, -2, 4, 3); px('I', 6, -2, 2, 1); }
      if (v.corte === 5) { const s2 = mix(pd, cb, .35); for (let y = 1; y < 6; y++) for (let x = 2; x < 14; x++) if ('hHI'.includes(CORPO[lado][y][x])) px(s2, x, y); }
    }
    if (elmo) { px('#e8ecf4', 7, 1, 1, 5); px('#a83c48', 6, -2, 3, 3); px('k', 5, -2, 1, 2); px('k', 9, -2, 1, 2); px('k', 6, -3, 3, 1); if (lado === 'baixo') px('#7f86a0', 4, 5, 8, 1); }
    if (cap && lado === 'baixo') { px('H', 4, 5, 8, 1); }
    if (v.traco === 'galhos') for (const s of [0, 1]) { const x = a => s ? 15 - a : a; for (const [a, y] of [[4, 0], [3, -1], [3, -2], [2, -3], [4, -3], [1, -4]]) { px('#8a5d44', x(a), y); } px('#ff9fb0', x(1), -4); px('#ff9fb0', x(4), -3); }
    if (v.traco === 'orelhas') { if (lado !== 'lado') { px('s', 0, 6, 2, 2); px('s', 14, 6, 2, 2); px('k', 0, 5, 2, 1); px('k', 14, 5, 2, 1); px('S', 1, 7); px('S', 14, 7); } else { px('s', 4, 6, 3, 1); px('s', 3, 5, 2, 1); } }
    if (v.traco === 'pedra' && lado !== 'cima') { px('#6f6a80', lado === 'lado' ? 8 : 4, 8, 2, 1); px('#6f6a80', 10, 9, 1, 1); px('#c4c0d0', 9, 5, 2, 1); }
    if (v.traco === 'barba' && lado !== 'cima') { if (lado === 'baixo') { px('h', 4, 9, 8, 2); px('H', 5, 11, 6, 1); px('s', 7, 9, 2, 1); } else { px('h', 7, 9, 5, 2); px('H', 7, 11, 4, 1); } }
    if (v.traco === 'chapeu') { px('k', 0, 3, 16, 3); px('#e0b95c', 1, 3, 14, 2); px('#e0b95c', 4, 0, 8, 3); px('#fbe08a', 4, 0, 3, 2); px('#a83c48', 4, 2, 8, 1); px('k', 4, -1, 8, 1); }
    if (v.traco === 'coroa') { px('#ffd66b', 4, 0, 8, 2); px('#ffd66b', 4, -2, 1, 2); px('#ffd66b', 7, -2, 2, 2); px('#ffd66b', 11, -2, 1, 2); px('#b0803c', 4, 2, 8, 1); px('#e0525c', 7, 0, 2, 1); }
    if (tomo && lado !== 'cima') { const x = lado === 'lado' ? 9 : 1; px('k', x - 1, 12, 5, 6); px(tomo, x, 13, 3, 4); px('#fff3c0', x + 1, 14, 1, 1); }
    if (dir !== 'esq') return c; const e = tela0(20, 26); e.g.translate(20, 0); e.g.scale(-1, 1); e.g.drawImage(c, 0, 0); return e;
  });
}
/* ---------- criaturas ---------- */
const BICHO = {
  lodo: (c, q) => { const t = tela0(24, 20), g = t.g, R = Rt(g), a = q ? 1 : 0; bola(g, 12, 13 + a * .5, 10 + a, 6.5 - a, c); bola(g, 11, 8 + a, 6, 5, c); R('#fff', 7, 9 + a, 3, 4); R('#fff', 13, 9 + a, 3, 4); R(TINTA, 8, 10 + a, 2, 3); R(TINTA, 14, 10 + a, 2, 3); R(claro(c, .7), 7, 5 + a, 3, 1); R('#ff8a3d', 5, 16); R('#ff8a3d', 18, 15); return t; },
  lobo: (c, q) => { const t = tela0(34, 26), g = t.g, R = Rt(g); bola(g, 18, 13, 10, 5.5, c); for (const [x, d] of [[9, q], [14, 0], [21, 0], [25, q]]) { R(escuro(c, .25), x, 16, 3, 7 - d); R(c, x, 16, 1, 6 - d); } bola(g, 7, 10, 5.5, 4.5, c); R(c, 1, 11, 5, 3); R(TINTA, 1, 11, 2, 1); R(c, 6, 3, 2, 4); R(c, 10, 3, 2, 4); R('#ffcf3e', 5, 9, 2, 1); for (let k = 0; k < 5; k++) { R(k % 2 ? '#ffb23e' : '#ff6a2d', 10 + k * 4, 6 - (k + q) % 2, 2, 4); } bola(g, 29, 9 - q, 3.5, 4, '#ff6a2d'); R('#ffd66b', 28, 8 - q, 2, 3); return t; },
  mariposa: (c, q) => { const t = tela0(32, 26), g = t.g, R = Rt(g), w = q ? 6 : 10; for (const s of [-1, 1]) { bola(g, 16 + s * (w * .7 + 1), 9, w * .7, 7, c); bola(g, 16 + s * (w * .55 + 1), 17, w * .5, 5, claro(c, .25)); bola(g, 16 + s * (w * .7 + 1), 9, 2.4, 2.6, '#ffe08a'); R(TINTA, 16 + s * (w * .7 + 1) | 0, 9, 1, 1); R(TINTA, 16 + s * 2, 1, 1, 4); } bola(g, 16, 13, 2.5, 8, '#efe0cf'); R('#e0525c', 14, 7, 1, 2); R('#e0525c', 17, 7, 1, 2); return t; },
  aranha: (c, q) => { const t = tela0(34, 26), g = t.g, R = Rt(g); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const x = 17 + s * (6 + k * 2), y = 9 + k * 2 - (q && k % 2 ? 1 : 0); R(escuro(c, .2), s < 0 ? x - 3 : x, y, 4, 1); R(escuro(c, .2), x + s * 4 - (s < 0 ? 0 : 1), y, 1, 9 - k); } bola(g, 17, 10, 8, 7.5, c); bola(g, 17, 18, 5, 4.5, claro(c, .15)); R('#eaffff', 13, 5, 3, 2); R('#eaffff', 19, 8, 2, 3); for (const x of [13, 15, 18, 20]) R('#e0525c', x, 17, 1, 2); return t; },
  armadura: (c, q) => { const t = tela0(30, 34), g = t.g, R = Rt(g); R(escuro(c, .3), 9, 25, 5, 8 - q); R(escuro(c, .3), 16, 25, 5, 7 + q); bola(g, 15, 19, 8, 8, c); bola(g, 6, 15, 4, 4, claro(c, .1)); bola(g, 24, 15, 4, 4, c); bola(g, 15, 8, 6, 6.5, c); R('#140f1f', 10, 8, 10, 3); R('#8fd0ff', 11, 9, 2, 1); R('#8fd0ff', 17, 9, 2, 1); R('#a83c48', 14, 0, 3, 5); R('#5a6fae', 11, 18, 8, 9); R('#e2b04a', 14, 20, 2, 4); R('#dfe4f0', 2, 4 + q, 2, 22); R('#e2b04a', 0, 22 + q, 6, 2); return t; },
  golem: (c, q) => { const t = tela0(38, 36), g = t.g, R = Rt(g), tj = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) R(j % 4 === 3 || (i + (j >> 2) * 3) % 6 === 5 ? escuro(c, .4) : i < 3 ? claro(c, .22) : c, x + i, y + j); }; tj(10, 8, 18, 18); tj(13, 1, 12, 8); tj(2, 11 + q, 8, 14); tj(28, 12 - q, 8, 14); tj(11, 26, 7, 8); tj(20, 26, 7, 8); R('#ffb23e', 15, 4, 3, 2); R('#ffb23e', 21, 4, 3, 2); R('#ff7b3d', 17, 14, 4, 5); R('#5b9a55', 10, 8, 5, 1); return t; },
  cervo: (c, q) => { const t = tela0(56, 56), g = t.g, R = Rt(g), os = '#e4d8c8'; for (const [x, h] of [[20, 16], [26, 14], [38, 14], [43, 16]]) { R(escuro(c, .25), x, 38, 3, h); R(c, x, 38, 1, h); R(TINTA, x, 38 + h - 2, 3, 2); } bola(g, 33, 33, 14, 9, c); for (let k = 0; k < 5; k++) { R(os, 25 + k * 4, 27, 2, 11); } R('#7fd8e8', 28, 31, 12, 3); R('#d4ffff', 31, 31 + q, 5, 2); bola(g, 19, 25, 6, 9, c); bola(g, 13, 19, 7, 5, os); R(os, 4, 20, 6, 4); R(TINTA, 12, 17, 4, 4); R('#7fd8e8', 13, 18 + q, 2, 2); R(TINTA, 5, 21, 1, 1); for (const s of [0, 1]) { const a = s ? 21 : 13; for (const [x, y, w, h] of s ? [[0, 6, 2, 9], [2, 3, 2, 7], [4, 6, 6, 2], [9, 1, 2, 6], [4, 0, 2, 4], [12, 4, 4, 2]] : [[0, 6, 2, 9], [-2, 3, 2, 7], [-8, 6, 6, 2], [-9, 1, 2, 6], [-4, 0, 2, 4], [-12, 5, 4, 2]]) R(os, a + x, y, w, h); } bola(g, 47, 28, 3, 4, os); return t; },
  arquivista: (c, q) => { const t = tela0(52, 58), g = t.g, R = Rt(g); for (let j = 0; j < 36; j++) { const l = 8 + (j * .36 | 0); R(c, 26 - l, 20 + j, l * 2, 1); R(claro(c, .2), 26 - l, 20 + j, 4, 1); R(escuro(c, .35), 26 + l - 6, 20 + j, 6, 1); } for (let i = 0; i < 9; i++) R('rgba(0,0,0,0)', 0, 0); bola(g, 26, 14, 9, 10, c); bola(g, 26, 16, 6, 7, '#140f1f', 0, 0); for (const [x, y] of [[23, 14], [28, 14], [25, 18]]) { R('#ffcf66', x, y + (q && x === 25 ? 1 : 0), 2, 2); } R('#e2b04a', 24, 26, 4, 26); for (let k = 0; k < 6; k++) R('#8c2f3c', 25, 28 + k * 4, 2, 2); const pg = (x, y) => { R('#f0e6d6', x, y, 7, 9); R('#8d859c', x + 1, y + 2, 5, 1); R('#8d859c', x + 1, y + 4, 4, 1); R('#8d859c', x + 1, y + 6, 5, 1); }; pg(2, 10 + q * 2); pg(43, 14 - q * 2); pg(5, 32 - q * 2); pg(42, 36 + q); bola(g, 12, 28, 4, 3, '#cfc0d8'); bola(g, 40, 27, 4, 3, '#cfc0d8'); return t; },
  gato: (c, q) => { const t = tela0(20, 18), g = t.g, R = Rt(g); bola(g, 11, 11, 5.5, 5, c); bola(g, 7, 7, 4.5, 4, c); R(c, 3, 2, 2, 3); R(c, 9, 2, 2, 3); R('#a8e06a', 5, 7, 1, 2); R('#a8e06a', 8, 7, 1, 2); R(c, 16, 5 - q, 2, 8); R('#fff', 5, 14, 3, 2); return t; },
};
const CORB = { lodo: '#8f86a0', lobo: '#5e4a62', mariposa: '#a88fd0', aranha: '#7fc0d0', armadura: '#9aa2ba', golem: '#b0644c', cervo: '#6a7c78', arquivista: '#54427a', gato: '#8a8496', pessoa: '#8c2f3c' };
function criatura(forma, cor, q = 0) {
  if (forma === 'pessoa' || !BICHO[forma]) return pessoa({ pele: '#c08558', cabelo: '#2c2433', corte: 0, roupa: '#4a4654', capa: cor || CORB.pessoa, traco: 'capuz' }, 'esq', q ? 1 : 0);
  return cache('b' + forma + cor + q, () => contorno(BICHO[forma](cor || CORB[forma], q)));
}
function limparArte() { for (const k in guarda) delete guarda[k]; }
