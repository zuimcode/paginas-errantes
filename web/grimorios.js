// O visual de cada grimório: o livro que flutua ao lado, o selo das magias e o anel dos golpes. Tudo original.
const LIVROS = { relogio: 'Relógio de bolso', ferro: 'Bloco acorrentado', costelas: 'Costelas', vitral: 'Vitral', mapa: 'Mapa celeste', pergaminho: 'Pergaminho', simples: 'Livro simples' };
for (const [k, a] of Object.entries({ tempo: 'relogio', vazio: 'ferro', osso: 'costelas', luz: 'vitral', estrela: 'mapa', palavra: 'pergaminho' })) DADOS.grimorios[k].livro = a;
const QUADROS = 24, VIDROS = ['#e2503f', '#ffc81f', '#4fb0e8', '#6fcf6a', '#f08a2c', '#b06fe0'];

const DESENHO_LIVRO = {
  relogio(d, t, cor) {
    const o = '#e8b04a', e = '#a8702c', papel = '#fbf7ea', roda = (x, y, r, a, c) => { for (let i = 0; i < 8; i++) d.r(Math.round(x + Math.cos(a + i * TAU / 8) * (r + 1)) - 1, Math.round(y + Math.sin(a + i * TAU / 8) * (r + 1)) - 1, 2, 2, c); d.o(x, y, r, c); d.o(x, y, r * .4, TINTA); };
    roda(6, 21, 4, t * TAU / 8 * 3, e); roda(25, 20, 3, -t * TAU / 8 * 3, e); d.o(15.5, 16.5, 10.4, mistura(papel, TINTA, .2)); d.o(15.5, 15.5, 10.4, papel); d.o(15, 14.5, 10.4, o); d.o(15, 14.5, 9, cor); d.o(15, 14.5, 7.4, papel); d.r(13, 1, 4, 3, o); d.r(14, 0, 2, 1, e);
    for (let i = 0; i < 12; i++) d.r(Math.round(14.5 + Math.cos(i * TAU / 12) * 6), Math.round(14 + Math.sin(i * TAU / 12) * 6), 1, 1, i % 3 ? mistura(cor, TINTA, .2) : TINTA); d.l(15, 14.5, 15 + Math.cos(t * TAU - 1.57) * 5.4, 14.5 + Math.sin(t * TAU - 1.57) * 5.4, TINTA); d.l(15, 14.5, 15 + Math.cos(-t * TAU + .6) * 3.4, 14.5 + Math.sin(-t * TAU + .6) * 3.4, '#c0392b'); d.r(14, 14, 2, 2, e);
  },
  ferro(d, t, cor) {
    const f = '#3c4256', c = '#aab2c8', b = Math.sin(t * TAU * 2) > .4 ? 1 : 0; d.r(6, 4, 19, 21, f); d.r(6, 4, 19, 2, mistura(cor, '#ffffff', .2)); d.r(6, 4, 3, 21, mistura(cor, '#ffffff', .05)); d.r(22, 7, 3, 18, '#252a3a'); d.r(9, 22, 16, 3, '#252a3a'); for (let y = 8; y < 22; y += 3) d.r(24, y, 1, 1, '#8088a0'); for (const [x, y] of [[8, 6], [21, 6], [8, 22], [21, 22]]) d.r(x, y, 2, 2, c);
    for (let i = 0; i <= 7; i++) for (const s of [0, 1]) { const x = 4 + i * 3, y = (s ? 24 - i * 3 : 3 + i * 3) + b * (i % 2); d.r(x, y, 3, 3, i % 2 ? c : '#737c96'); if (i % 2) d.r(x + 1, y + 1, 1, 1, TINTA); }
    d.r(11, 11, 9, 8, '#737c96'); d.r(12, 12, 7, 6, c); d.r(14, 13, 3, 2, TINTA); d.r(15, 15, 1, 2, TINTA);
  },
  costelas(d, t) {
    const m = '#f3ead0', s = '#cbbd95', a = Math.round((Math.sin(t * TAU) + 1) * 1.5); d.r(9 - a, 10, 12 + 2 * a, 13, '#8f3a4a'); d.r(10 - a, 10, 10 + 2 * a, 11, '#b8694f'); for (let y = 12; y < 21; y += 3) { d.r(11 - a, y + 1, 3, 1, '#6d2836'); d.r(16 + a, y + 1, 3, 1, '#6d2836'); }
    for (let i = 0; i < 4; i++) { const y = 10 + i * 4, w = (i === 3 ? 6 : 8) + a; for (const k of [-1, 1]) { const x = q => k < 0 ? 15 - q : 14 + q; for (let j = 1; j <= w; j++) d.r(x(j), y + (j > w - 3 ? j - w + 3 : 0) - (j < 4 ? 1 : 0), 1, 2, j > w - 2 ? s : m); d.r(x(w), y + 3, 1, 2, s); } }
    d.r(13, 9, 4, 17, s); for (let y = 10; y < 26; y += 3) d.r(13, y, 4, 2, m); d.r(10, 1, 10, 7, m); d.r(11, 8, 8, a > 1 ? 3 : 2, m); d.r(10, 1, 10, 1, '#fffbe8'); d.r(11, 4, 3, 3, TINTA); d.r(16, 4, 3, 3, TINTA); d.r(12, 5, 1, 1, '#ff8a5a'); d.r(17, 5, 1, 1, '#ff8a5a'); for (const x of [12, 14, 16]) d.r(x, 8, 1, 2, TINTA);
  },
  vitral(d, t, cor) {
    const o = '#b5721c', a = Math.round((Math.sin(t * TAU) + 1) / 2), br = (t * 40) % 40 - 6; for (const k of [0, 1]) { const X = (x, w) => k ? 15 + a + x : 15 - a - x - w; for (let x = 0; x < 12; x++) { const topo = 3 + Math.round((x > 5 ? x - 5 : 5 - x) ** 1.35 * .8); d.r(X(x, 1), topo, 1, 25 - topo, x === 0 || x === 11 ? '#fff3b8' : o); for (let y = topo + 2; y < 23; y++) if (x > 0 && x < 11 && x !== 5 && (y - 3) % 6 !== 0) { const p = VIDROS[(x > 5 ? 1 : 0) + ((y - 3) / 6 | 0) * 2 + k * 3 & 7] || cor; d.r(X(x, 1), y, 1, 1, Math.abs(X(x, 1) + y * .5 - br) < 2 ? '#ffffff' : mistura(p, '#ffffff', y % 6 === 4 ? .35 : .08)); } } }
    d.r(14, 4, 2, 21, '#fff3b8'); d.o(15, 13, 3.4, o); d.o(15, 13, 2.4, '#fffbe0');
  },
  mapa(d, t, cor) {
    const n = 6, w = 5, ab = 1 - (Math.sin(t * TAU) + 1) * .1, x0 = 15 - n * w * ab / 2, P = [[2, 9], [7, 5], [12, 10], [17, 4], [22, 9], [27, 5]], esc = mistura(cor, TINTA, .55), pos = ([x, y], i) => [x0 + x * ab, y + 5 + Math.round(Math.sin(t * TAU + i * 1.7) * 1.4)];
    for (let i = 0; i < n; i++) for (let x = Math.round(x0 + i * w * ab); x < Math.round(x0 + (i + 1) * w * ab); x++) { const k = (x - x0 - i * w * ab) / (w * ab), y = Math.round((i % 2 ? 1 - k : k) * 3); d.r(x, 5 + y, 1, 16, i % 2 ? esc : mistura(cor, TINTA, .3)); d.r(x, 5 + y, 1, 1, '#e8d9a8'); d.r(x, 20 + y, 1, 1, '#e8d9a8'); if ((x * 7 + i * 5) % 6 === 0) d.r(x, 14 + y + i % 3, 1, 1, '#aab4ff'); }
    P.forEach((p, i) => { if (i) d.l(...pos(P[i - 1], i - 1), ...pos(p, i), '#8f9bff'); }); P.forEach((p, i) => { const [x, y] = pos(p, i).map(Math.round), g = (Math.floor(t * QUADROS / 4) + i) % 3 === 0; d.r(x - 1, y, 3, 1, '#ffffff'); d.r(x, y - 1, 1, 3, '#ffffff'); if (g) { d.r(x - 2, y, 5, 1, '#fff2a8'); d.r(x, y - 2, 1, 5, '#fff2a8'); } }); const a = t * TAU, lx = 15 + Math.cos(a) * 13, ly = 13 + Math.sin(a) * 4 + 10; d.o(lx, Math.min(26, ly), 1.6, '#ffe27a');
  },
  pergaminho(d, t, cor) {
    const p = '#f6e7bd', s = '#d8bf84', v = y => Math.round(Math.sin(t * TAU + y * .35) * Math.max(0, y - 8) * .1), r = mistura(cor, TINTA, .2); for (let y = 5; y < 26; y++) { const x = 8 + v(y); d.r(x, y, 14, 1, p); d.r(x, y, 1, 1, s); d.r(x + 13, y, 1, 1, s); if (y % 3 === 1 && y > 7 && y < 24) { const L = [9, 7, 10, 5, 8, 6][(y / 3 | 0) % 6]; for (let j = 0; j < L; j++) if ((j * 3 + y) % 5) d.r(x + 2 + j, y, 1, 1, y === 13 ? cor : '#5b4a3a'); } }
    const b = 8 + v(26); d.r(b - 1, 25, 16, 3, s); d.r(b, 26, 14, 1, p); d.r(b - 2, 25, 2, 3, r); d.r(b + 14, 25, 2, 3, r); d.r(7, 2, 16, 4, s); d.r(7, 3, 16, 1, p); d.r(4, 1, 3, 6, r); d.r(23, 1, 3, 6, r); d.r(4, 2, 3, 1, cor); d.r(23, 2, 3, 1, cor);
  },
  simples(d, t, cor) { const f = t % .5 < .12 ? 1 : 0; d.r(4, 7, 22, 15, cor); d.r(6, 6 + f, 8, 13, '#fbf7ea'); d.r(16, 6 + f, 8, 13, '#fbf7ea'); for (const y of [9, 12, 15]) { d.r(8, y, 4, 1, '#9aa0b8'); d.r(18, y, 4, 1, '#9aa0b8'); } d.r(14, 6, 2, 15, cor); },
};
const tipoLivro = g => DESENHO_LIVRO[g.livro] ? g.livro : 'simples';
function livro(g, f = 0) {
  const tipo = tipoLivro(g), k = 'L' + tipo + g.cor + f; let c = memo.get(k); if (c) return c; c = document.createElement('canvas'); c.width = 32; c.height = 30; const q = c.getContext('2d');
  const d = { r: (x, y, w, h, z) => { q.fillStyle = z; q.fillRect(x + 1, y + 1, w, h); }, o(x, y, r, z) { for (let j = Math.floor(y - r); j <= y + r; j++) for (let i = Math.floor(x - r); i <= x + r; i++) if ((i + .5 - x) ** 2 + (j + .5 - y) ** 2 <= r * r) d.r(i, j, 1, 1, z); }, l(x, y, X, Y, z) { const n = Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y), 1)); for (let i = 0; i <= n; i++) d.r(Math.floor(x + (X - x) * i / n), Math.floor(y + (Y - y) * i / n), 1, 1, z); } };
  DESENHO_LIVRO[tipo](d, f / QUADROS, g.cor); const im = q.getImageData(0, 0, 32, 30), a = im.data.slice(); q.fillStyle = TINTA; for (let y = 0; y < 30; y++) for (let x = 0; x < 32; x++) if (!a[(y * 32 + x) * 4 + 3] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => x + i >= 0 && x + i < 32 && y + j >= 0 && y + j < 30 && a[((y + j) * 32 + x + i) * 4 + 3])) q.fillRect(x, y, 1, 1);
  memo.set(k, c); return c;
}
const quadroLivro = t => Math.floor(t * 7) % QUADROS;
// Livro animado dos menus.
function livroVivo(g) { const c = copia(livro(g)); c.className = 'livro'; c.livroDe = g; return c; }
setInterval(() => { if (document.readyState === 'loading' || Op.calmo || document.hidden) return; const f = quadroLivro(performance.now() / 1000); for (const c of document.querySelectorAll('canvas.livro')) if (c.livroDe) { const q = c.getContext('2d'); q.clearRect(0, 0, 32, 30); q.drawImage(livro(c.livroDe, f), 0, 0); } }, 140);

/* o livro no mapa: acompanha pelo lado para onde você vira e brilha ao lançar magia */
function desenhaLivro(q, alt) {
  if (S.ver.livro === false) return;
  const p = J.p, g = G(), tipo = tipoLivro(g), t = J.t, larga = voaRaca() || ['anjo', 'demonio', 'eclipse'].includes(J.r.forma) || montado() || fusao(), alvoX = (p.esq ? -1 : 1) * (larga ? 27 : 18), dt = Math.min(.05, Math.max(0, t - (p.livT ?? t))); p.livT = t; p.livX = (p.livX ?? alvoX) + (alvoX - (p.livX ?? alvoX)) * Math.min(1, dt * 7); p.livG = Math.max(0, (p.livG || 0) - dt * 1.6);
  const x = p.x + p.livX, y = p.y - 6 - alt + Math.sin(t * 2.4) * 2 - p.livG * 5, e = .62 + p.livG * .16, br = p.livG, C = g.cor;
  if (tipo === 'ferro') { const G1 = q.createRadialGradient(x, y, 3, x, y, 21); G1.addColorStop(0, 'rgba(10,8,24,.62)'); G1.addColorStop(1, 'rgba(10,8,24,0)'); q.fillStyle = G1; q.beginPath(); q.arc(x, y, 21, 0, TAU); q.fill(); for (let i = 0; i < 6; i++) { const k = 1 - (t * .7 + i / 6) % 1, a = i * 2.4 + t * .8; q.fillStyle = i % 2 ? '#dfe5f5' : '#6d7690'; q.fillRect(x + Math.cos(a) * k * 20 - .8, y + Math.sin(a) * k * 17 - .8, 1.6, 1.6); } }
  else if (tipo === 'vitral') { q.save(); q.translate(x, y); q.rotate(t * .4); q.globalAlpha *= .3 + br * .4; for (let i = 0; i < 6; i++) { q.rotate(TAU / 6); q.fillStyle = VIDROS[i]; q.beginPath(); q.moveTo(0, 0); q.lineTo(-3, -16 - br * 12); q.lineTo(3, -16 - br * 12); q.fill(); } q.restore(); }
  else if (tipo === 'obsidiana') { if (emColapso()) return; lascasDoLivro(q, x, y, br); }
  else if (br > 0) { q.save(); q.globalAlpha *= br * .5; q.fillStyle = mistura(C, '#ffffff', .4); q.beginPath(); q.arc(x, y, 15, 0, TAU); q.fill(); q.restore(); }
  const c = livro(g, quadroLivro(t * (1 + (br > 0 ? 1 : 0)))); q.drawImage(c, x - 16 * e, y - 15 * e, 32 * e, 30 * e); pedraDoLivro(q, x, y, e, br);
  if (tipo === 'pergaminho') for (let i = 0; i < 4; i++) { const k = (t * .45 + i / 4) % 1; q.save(); q.globalAlpha *= Math.sin(k * Math.PI); J.des.rot('AÇOVERSI'[(i * 3 + Math.floor(t * .45 + i / 4)) % 8], x + Math.sin(k * 5 + i * 2) * 5 + (i - 1.5) * 4, y - 5 - k * 15, mistura(C, '#ffffff', .6), 6.5); q.restore(); }
  else if (tipo === 'mapa') for (let i = 0; i < 3; i++) { const a = t * 1.6 + i * TAU / 3, sx = x + Math.cos(a) * 13, sy = y + Math.sin(a) * 7; q.fillStyle = TINTA; estrelaPt(q, sx, sy, 2.8, a); q.fill(); q.fillStyle = '#fff2a8'; estrelaPt(q, sx, sy, 1.9, a); q.fill(); }
}

/* anel de cada grimório: no chão, quando uma magia sai, e na borda dos golpes em área */
function anelGrimorio(q, tipo, x, y, r, giro, cor, l = 1.4) {
  const em = (a, k = 1) => [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k], risco = (a, b, c, w) => { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(...a); q.lineTo(...b); q.stroke(); }, volta = (k, c, w) => { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.arc(x, y, Math.max(0, r * k), 0, TAU); q.stroke(); }; if (r < 2) return; q.lineCap = 'round';
  if (tipo === 'relogio') { volta(1, TINTA, l + 1.6); volta(1, cor, l); volta(.72, cor, l * .6); for (let i = 0; i < 12; i++) { const a = giro + i * TAU / 12; risco(em(a, 1), em(a, 1.12), TINTA, l * 3); risco(em(a, i % 3 ? .9 : .8), em(a, .97), TINTA, l); } risco([x, y], em(giro * 5, .66), TINTA, l * 1.4); risco([x, y], em(-giro * 2, .42), TINTA, l * 1.8); }
  else if (tipo === 'ferro') { const n = Math.max(12, Math.round(r / 3)); for (let i = 0; i < n; i++) { const a = giro + i * TAU / n; for (const [c, w] of [[TINTA, l + 2], [i % 2 ? '#c3cadb' : '#737c96', l]]) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.ellipse(...em(a), r * 3.6 / n, i % 2 ? r * 1.7 / n : .4, a + Math.PI / 2, 0, TAU); q.stroke(); } } }
  else if (tipo === 'costelas') { for (let i = 0; i < 10; i++) { const a = giro + i * TAU / 10; for (const [c, w] of [[TINTA, l * 2 + 2], ['#f3ead0', l * 2]]) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(...em(a, .55)); q.quadraticCurveTo(...em(a + .12, .95), ...em(a + .42, 1)); q.stroke(); } } }
  else if (tipo === 'vitral') { const al = q.globalAlpha; for (let i = 0; i < 12; i++) { const a = giro + i * TAU / 12; q.globalAlpha = al * .6; q.fillStyle = VIDROS[i % 6]; q.beginPath(); q.arc(x, y, r, a, a + TAU / 12); q.arc(x, y, r * .68, a + TAU / 12, a, true); q.fill(); q.globalAlpha = al; risco(em(a, .68), em(a), '#fff3b8', l); } volta(1, '#fff3b8', l); volta(.68, '#fff3b8', l); }
  else if (tipo === 'mapa') { const P = Array.from({ length: 9 }, (_, i) => em(giro + i * TAU / 9, i % 2 ? .74 : 1)); P.forEach((a, i) => { risco(a, P[(i + 1) % 9], TINTA, l + 1.4); risco(a, P[(i + 1) % 9], '#cdd3ff', l * .7); }); for (const a of P) { q.fillStyle = TINTA; estrelaPt(q, ...a, l * 3 + 1.4, giro); q.fill(); q.fillStyle = '#ffffff'; estrelaPt(q, ...a, l * 3, giro); q.fill(); } }
  else if (tipo === 'pergaminho') { const s = 'VERSO·TINTA·PÁGINA·', n = s.length, t = lim(r * .3, 5, 12); volta(.78, cor, l * .7); for (let i = 0; i < n; i++) { const [a, b] = em(giro + i * TAU / n); J.des.rot(s[i], a, b + t * .35, mistura(cor, '#ffffff', .6), t); } }
  else if (tipo === 'obsidiana') ANEL_RUPTURA(q, x, y, r, giro, l);
  else if (ANEL_LIVRO[tipo]) ANEL_LIVRO[tipo](q, x, y, r, giro, cor, l);
  else { volta(1, TINTA, l + 1.6); volta(1, cor, l); }
}
const seloMagia = () => { J.p.livG = 1; zona({ tipo: 'selo', segue: true, r: 25, dur: .75, livro: tipoLivro(G()) }); };
