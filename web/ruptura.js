// Códice Estilhaçado, o grimório da Ruptura: livro de obsidiana, golpes de perto, seis magias e a transformação Colapso.
const RUBRO = '#ff3b30', OBSID = '#16111f', BRASA = '#ffd9c9';
LIVROS.obsidiana = 'Obsidiana rachada'; ATAQUES.push(['lamina', 'Lâminas que cortam de perto']);
DADOS.grimorios.ruptura = { n: 'Códice Estilhaçado', el: 'Ruptura', cor: '#c22433', ataque: 'lamina', ritmo: 2.8, dano: 1.5, alcance: 42, livro: 'obsidiana', d: 'Luta de perto. As lâminas do livro anulam a magia inimiga, e cada terceiro golpe abre um corte mais longo. Lutar corpo a corpo enche a barra do Colapso.',
  heroi: { nome: 'Dalva Rocha', d: 'Lapidadora de pedras. Um dia, a pedra rachou de volta.', v: { corte: 3, cabelo: '#2a3f5f', pele: '#b87a52', roupa: '#5b5f73', manto: '#d9c7a0' } }, at: { poder: 3, agil: 2 },
  magias: [mg('Corte Através', 'atraves', 14, 4, 2.8, 'Um corte reto e instantâneo que atravessa tudo e apaga os projéteis no caminho.'), mg('Raio Avesso', 'avesso', 20, 5.5, 2.3, 'Você avança dentro de um raio preto e vermelho, que ainda salta para três inimigos.'), mg('Fenda Aberta', 'fenda', 30, 12, .65, 'Uma fenda fica aberta por 8 segundos. Corta quem atravessar e engole projéteis.'), mg('Terra Muda', 'terramuda', 42, 24, .6, 'Por 6 segundos, a magia inimiga não funciona dentro deste campo.'), mg('Outro Lado', 'outrolado', 36, 11, 5, 'Entra por uma fenda e sai em outro ponto, com um corte duplo na chegada.'), mg('Mundo em Pedaços', 'pedacos', 76, 44, 2.4, 'Oito cortes dividem a tela inteira. No fim, tudo se parte de uma vez.')] };
Object.assign(DADOS.grimorios.ruptura, CAMPOS_FORMA, { forma: 'colapso', fnome: 'Colapso', fvel: 35, fgolpes: 72 });

/* Colapso: a transformação deste livro */
FORMAS.colapso = {
  n: 'Colapso', cor: RUBRO, perto: true, dano: .6, ritmo: .2, frase: 'Projéteis somem perto de você', acabou: 'A obsidiana se desfez.', enche: 'Encha a barra lutando de perto.', faz: 'seu corpo vira obsidiana rachada, projéteis próximos somem e cada golpe abre uma pequena fenda', cores: { pele: '#2c2338', cabelo: '#17111f', roupa: '#221a2d', manto: '#3a2f4a' },
  acerto(e, mult, f) { if (f.racha > 0) return; f.racha = .14; zona({ tipo: 'racha', x: e.x + entre(-7, 7), y: e.y + entre(-7, 7), a: Math.random() * Math.PI, r: 20, dur: .5, d: .55 * G().fforca }); },
  passo(dt, f, p) { if (f.tique <= 0) { f.tique = .12; ganhaMana(apagar(p.x, p.y, 27) * .5); } },
  comeca(p) { zona({ tipo: 'estilhaco', x: p.x, y: p.y, r: 90, dur: .6 }); for (let i = 0; i < 7; i++) zona({ tipo: 'relampago', x: p.x, y: p.y, x2: p.x + Math.cos(i * TAU / 7) * 85, y2: p.y + Math.sin(i * TAU / 7) * 85, dur: .35, atraso: i * .03 }); },
  fim(p) { zona({ tipo: 'estilhaco', x: p.x, y: p.y, r: 72, dur: .55 }); golpeForma(p.x, p.y, 72, 4, { empurra: 35 }); Som.toca('ordem'); },
  pele: (r, v, lado) => fissuras(r, v, lado), aura: (q, frente) => auraColapso(q, frente),
};

/* ataque comum e magias */
const apagarLinha = (x, y, a, L, larg) => { const c = Math.cos(a), s = Math.sin(a); let n = 0; for (const b of J.t2) { if (b.fim) continue; const dx = b.x - x, dy = b.y - y, l = dx * c + dy * s; if (l > -6 && l < L && Math.abs(-dx * s + dy * c) < larg + b.r) { b.fim = true; n++; faisca(b.x, b.y, RUBRO, 2); } } return n; };
function talho(x, y, a, L, larg, d, o = {}) { ganhaMana(apagarLinha(x, y, a, L, larg) * 2); naLinha(x, y, a, L, larg, e => ferir(e, d, o)); zona({ tipo: 'talho', x, y, a, L, r: larg, dur: .32 }); }
function golpeLamina(a, d, alc, n) {
  const p = J.p, R = alc * (1 + (n - 1) * .18), k = p.lamina = ((p.lamina ?? -1) + 1) % 3; let q = 0;
  for (const b of J.t2) if (!b.fim && Math.hypot(b.x - p.x, b.y - p.y) < R + b.r && Math.abs(dAng(Math.atan2(b.y - p.y, b.x - p.x), a)) < 1.25) { b.fim = true; q++; faisca(b.x, b.y, RUBRO, 2); } ganhaMana(q * 2.5);
  if (k === 2) talho(p.x, p.y - 2, a, comprimento(p.x, p.y, a, R * 1.9), 9, d * 1.25, { empurra: 14 }); else for (const e of perto(p.x, p.y, R)) if (Math.abs(dAng(Math.atan2(e.y - p.y, e.x - p.x), a)) < 1.3 || dist(e, p) < e.r + 8) ferir(e, d, { empurra: 8 });
  for (const l of [.45, .9]) baterCenario(p.x + Math.cos(a) * R * l, p.y + 3 + Math.sin(a) * R * l); if (k < 2) zona({ tipo: 'laminas', segue: true, a, r: R, dur: .2, lado: k ? -1 : 1 }); Som.toca('corte');
}
Object.assign(ACOES, {
  atraves: ['Corte reto que apaga', (m, a) => { const p = J.p; talho(p.x, p.y - 2, a, comprimento(p.x, p.y, a, 185), 12, m.poder, { empurra: 12 }); J.treme = Math.max(J.treme, .12); }],
  avesso: ['Avanço em raio', (m, a) => { const p = J.p, x = p.x, y = p.y, g = J.andando ?? a; saltar(g, 92); p.inv = Math.max(p.inv, .35); const L = Math.hypot(p.x - x, p.y - y), b = L ? Math.atan2(p.y - y, p.x - x) : g, foi = new Set(); apagarLinha(x, y, b, L, 14); naLinha(x, y, b, L + 6, 14, e => { foi.add(e); ferir(e, m.poder); }); zona({ tipo: 'relampago', x, y, x2: p.x, y2: p.y, dur: .4, w: 2 }); let o = p; for (let i = 0; i < 3; i++) { const n = perto(o.x, o.y, 85).filter(e => !foi.has(e) && !e.morto).sort((u, v) => dist(u, o) - dist(v, o))[0]; if (!n) break; foi.add(n); zona({ tipo: 'relampago', x: o.x, y: o.y, x2: n.x, y2: n.y, dur: .35, atraso: i * .05 }); ferir(n, m.poder * .7); if (!n.chefe) n.tonto = Math.max(n.tonto || 0, .6); o = n; } Som.toca('corte'); }],
  fenda: ['Fenda que fica aberta', (m, a, e) => { const q = mirado(a, e, 48); zona({ tipo: 'fenda', ...q, a: a + Math.PI / 2, r: 42, dur: 8, cada: .3, d: m.poder }); Som.toca('rasgo'); }],
  terramuda: ['Campo sem magia', m => { zona({ tipo: 'terramuda', x: J.p.x, y: J.p.y, r: 76, dur: 6, cada: .5, d: m.poder, vistos: new Set() }); Som.toca('parar'); }],
  outrolado: ['Salto por uma fenda', (m, a, e) => {
    const p = J.p, x = p.x, y = p.y, g = e && J.mirando == null && !J.rato.usa ? Math.atan2(e.y - y, e.x - x) : a, quer = J.rato.usa ? Math.hypot(J.rato.x - x, J.rato.y - y) : e ? dist(e, p) + e.r + 14 : 120; let L = comprimento(x, y, g, Math.min(150, Math.max(40, quer))); while (L > 4 && bate(x + Math.cos(g) * L, y + Math.sin(g) * L, 5)) L -= 4; if (L < 4) L = 0;
    zona({ tipo: 'portal', x, y, r: 20, dur: .6 }); p.x = x + Math.cos(g) * L; p.y = y + Math.sin(g) * L; p.inv = Math.max(p.inv, .5); J.rastro = []; zona({ tipo: 'portal', x: p.x, y: p.y, r: 24, dur: .6 }); apagar(p.x, p.y, 52);
    for (const s of [.78, -.78]) zona({ tipo: 'talho', x: p.x - Math.cos(g + s) * 52, y: p.y - Math.sin(g + s) * 52, a: g + s, L: 104, r: 10, dur: .4, atraso: s < 0 ? .08 : 0 }); ferirArea(p.x, p.y, 54, m.poder, { empurra: 25 }); J.treme = Math.max(J.treme, .2); Som.toca('corte'); }],
  pedacos: ['Cortes na tela inteira', m => { J.partes = []; zona({ tipo: 'pedacos', segue: true, r: 210, dur: 2, cada: .17, d: m.poder, n: 0 }); Som.toca('rasgo'); }],
});

/* zonas que agem com o tempo */
const metades = (z, f) => [z.x - Math.cos(z.a) * z.r * f, z.y - Math.sin(z.a) * z.r * f];
Object.assign(PASSO_ZONA, {
  racha(z) { if (z.t > .14 && !z.bateu) { z.bateu = true; for (const e of perto(z.x, z.y, z.r)) ferir(e, z.d, { racha: true, cor: '#ff9d92' }); } },
  fenda(z, dt, bate1) { const [x, y] = metades(z, 1); apagarLinha(x, y, z.a, z.r * 2, 5); if (bate1) naLinha(x, y, z.a, z.r * 2, 9, e => ferir(e, z.d)); },
  terramuda(z, dt, bate1) { apagar(z.x, z.y, z.r); for (const e of perto(z.x, z.y, z.r)) { if (!e.chefe) e.mudo = Math.max(e.mudo || 0, .3); else if (!z.vistos.has(e)) { z.vistos.add(e); e.mudo = Math.max(e.mudo || 0, 2.5); } if (bate1) ferir(e, z.d); } },
  pedacos(z, dt, bate1) {
    if (bate1 && z.n < 8) { const l = J.ini.filter(e => !e.fora && dist(e, z) < z.r), e = l.length && z.n % 4 < 3 ? sorteio(l) : null, a = z.n * 2.4 + entre(-.3, .3), c = e || { x: z.x + entre(-50, 50), y: z.y + entre(-40, 40) }, x = c.x - Math.cos(a) * 300, y = c.y - Math.sin(a) * 300; z.n++; apagarLinha(x, y, a, 600, 18); naLinha(x, y, a, 600, 18, v => { if (dist(v, z) < 280) ferir(v, z.d); }); zona({ tipo: 'talho', x, y, a, L: 600, r: 13, dur: .5 }); J.partes.push({ x: c.x, y: c.y, a, ate: J.t + 2.1 - z.t }); J.treme = Math.max(J.treme, .1); Som.toca('corte'); }
    if (z.t > 1.75 && !z.bateu) { z.bateu = true; apagar(z.x, z.y, 280); for (const e of perto(z.x, z.y, 230)) ferir(e, z.d * 1.6); zona({ tipo: 'estilhaco', x: z.x, y: z.y, r: 190, dur: .5 }); J.partes = []; J.treme = .5; Som.toca('ordem'); }
  },
});

/* desenho */
// Raio quebrado: contorno preto grosso e miolo vermelho. Muda de forma várias vezes por segundo.
function raioRubro(q, x, y, X, Y, sem = 0, w = 1.4) {
  const n = Math.max(3, Math.round(Math.hypot(X - x, Y - y) / 9)), dx = X - x, dy = Y - y, L = Math.hypot(dx, dy) || 1, s = sem * 31 + Math.floor(J.t * (Op.calmo ? 5 : 16)), P = [[x, y]]; for (let i = 1; i < n; i++) { const k = i / n, d = (acaso(s + i) - .5) * Math.min(13, L * .35); P.push([x + dx * k - dy / L * d, y + dy * k + dx / L * d]); } P.push([X, Y]);
  const risca = (c, l) => { q.strokeStyle = c; q.lineWidth = l; q.beginPath(); P.forEach((p, i) => i ? q.lineTo(...p) : q.moveTo(...p)); q.stroke(); }; q.lineJoin = 'miter'; q.lineCap = 'butt'; risca('#0a0710', w * 2 + 2); risca(RUBRO, w); if (w > 1.6) risca(BRASA, w * .4);
  if (n > 4) { const [a, b] = P[n >> 1], g = Math.atan2(dy, dx) + (acaso(s) > .5 ? .9 : -.9), l = 5 + acaso(s + 9) * 9; for (const [c, e] of [['#0a0710', w + 1.6], [RUBRO, w * .7]]) { q.strokeStyle = c; q.lineWidth = e; q.beginPath(); q.moveTo(a, b); q.lineTo(a + Math.cos(g) * l, b + Math.sin(g) * l); q.stroke(); } }
}
// Fenda: lasca preta de bordas irregulares e vermelhas, deitada no ângulo a.
function lascaAberta(q, x, y, a, r, larg, sem = 0) {
  q.save(); q.translate(x, y); q.rotate(a); const faz = (o, c) => { q.fillStyle = c; q.beginPath(); q.moveTo(-r - o, 0); for (const s of [-1, 1]) for (let i = 1; i < 7; i++) { const k = s < 0 ? i / 7 : 1 - i / 7, w = Math.sin(k * Math.PI) * larg * (.6 + acaso(sem + i * s) * .7) + o; q.lineTo(-r + 2 * r * k, s * w); if (i === 6 && s < 0) q.lineTo(r + o, 0); } q.closePath(); q.fill(); }; faz(2.6, '#0a0710'); faz(1.4, RUBRO); faz(0, '#05030a'); q.restore();
}
function caco(q, x, y, a, t, luz) { const c = Math.cos(a), s = Math.sin(a), pt = (u, v) => [x + (u * c - v * s) * t, y + (u * s + v * c) * t], f = (cor, l) => { q.fillStyle = cor; q.beginPath(); l.forEach((p, i) => i ? q.lineTo(...pt(...p)) : q.moveTo(...pt(...p))); q.closePath(); q.fill(); }; f(luz || '#0a0710', [[6.4, 0], [.5, 3], [-5.4, .8], [-2.6, -3]]); f('#3a3148', [[5, 0], [.4, 1.9], [-4, .4], [-2, -1.9]]); f('#8d82a6', [[4.4, 0], [-1.8, -1.6], [-.6, 0]]); }
function talhoReto(q, z, k) { const ab = Math.sin(Math.min(1, k * 1.15) * Math.PI) ** .6 * z.r * .55 + .4, L = z.L * Math.min(1, k * 7); q.translate(z.x, z.y); q.rotate(z.a); for (const [c, o] of [['#0a0710', 2.4], [RUBRO, 1.2], ['#05030a', -.2]]) { q.fillStyle = c; q.beginPath(); q.moveTo(-o, 0); q.lineTo(L * .35, -ab - o); q.lineTo(L + o * 2, 0); q.lineTo(L * .6, ab + o); q.closePath(); q.fill(); } q.fillStyle = BRASA; q.fillRect(L * .08, -.5, L * .8 * (1 - k), 1); }
Object.assign(DESENHO_ZONA, {
  talho(q, z, k) { q.globalAlpha = Math.min(1, (1 - k) * 2.5); talhoReto(q, z, k); },
  racha(q, z, k) { q.globalAlpha = Math.min(1, (1 - k) * 3); lascaAberta(q, z.x, z.y, z.a, z.r * Math.min(1, k * 5), 4.5 * Math.sin(Math.min(1, k * 1.1) * Math.PI), z.a); },
  relampago(q, z, k) { q.globalAlpha = 1 - k * k; raioRubro(q, z.x, z.y, z.x2, z.y2, z.x2, (z.w || 1.4) * (1.5 - k)); },
  laminas(q, z, k) { q.translate(z.x, z.y - 2); q.rotate(z.a); q.scale(1, z.lado); const g = -1.35 + 2.7 * Math.min(1, k * 1.5); q.globalAlpha = 1 - k * k * .7; for (const [c, o] of [['#0a0710', 2], ['#7d1420', .6], [OBSID, -1]]) { q.fillStyle = c; q.beginPath(); q.arc(0, 0, z.r + o, -1.35, g); q.arc(-3, 0, z.r * .7 - o, g, -1.35, true); q.fill(); } q.strokeStyle = RUBRO; q.lineWidth = 1.4; q.beginPath(); q.arc(0, 0, z.r - 1, -1.35, g); q.stroke(); for (const r of [.55, .78, 1]) caco(q, Math.cos(g) * z.r * r, Math.sin(g) * z.r * r, g + 1.2, 1 + r * .5); },
  fenda(q, z, k) { const ab = Math.min(1, z.t * 5, (z.dur - z.t) * 4); lascaAberta(q, z.x, z.y, z.a, z.r * ab, (7 + Math.sin(z.t * 6)) * ab, 3); const [x, y] = metades(z, 1), [X, Y] = metades(z, -1); q.globalAlpha = ab; raioRubro(q, x, y, X, Y, 5, 1.1); for (let i = 0; i < 6; i++) { const u = (z.t * .5 + i / 6) % 1, m = (i % 2 ? 1 : -1) * (4 + u * 15), s = (acaso(i) - .5) * z.r * 1.5; q.globalAlpha = ab * (1 - u); caco(q, z.x + Math.cos(z.a) * s - Math.sin(z.a) * m, z.y + Math.sin(z.a) * s + Math.cos(z.a) * m, z.t * 2 + i, .55); } },
  terramuda(q, z, k) { const ab = Math.min(1, z.t * 5), some = Math.min(1, (z.dur - z.t) * 3), R = z.r * ab; q.globalAlpha = some * .5; q.fillStyle = '#120c1b'; q.beginPath(); q.arc(z.x, z.y, R, 0, TAU); q.fill(); q.globalAlpha = some; for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + acaso(i) * .5, m = R * (.4 + acaso(i + 20) * .25), g = a + (acaso(i + 40) - .5) * .7; q.strokeStyle = i % 2 ? '#7d1420' : '#0a0710'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(z.x + Math.cos(a) * R * .12, z.y + Math.sin(a) * R * .12); q.lineTo(z.x + Math.cos(g) * m, z.y + Math.sin(g) * m); q.lineTo(z.x + Math.cos(a) * R, z.y + Math.sin(a) * R); q.stroke(); } anelGrimorio(q, 'obsidiana', z.x, z.y, R, z.t * .25, RUBRO, 1.6); for (let i = 0; i < 3; i++) { const a = Math.floor(z.t * 4 + i * 1.3) * 2.1 + i; raioRubro(q, z.x + Math.cos(a) * R, z.y + Math.sin(a) * R, z.x + Math.cos(a + .8) * R, z.y + Math.sin(a + .8) * R, i, 1); } },
  portal(q, z, k) { const ab = Math.sin(Math.min(1, k * 1.05) * Math.PI) ** .5; lascaAberta(q, z.x, z.y - 3, Math.PI / 2, z.r * ab, 9 * ab, 11); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + z.t * 3; caco(q, z.x + Math.cos(a) * z.r * (.5 + k * .7), z.y - 3 + Math.sin(a) * z.r * (.5 + k * .7), a, .8 * (1 - k)); } },
  estilhaco(q, z, k) { const n = Math.min(30, 10 + z.r / 9 | 0); q.globalAlpha = 1 - k; q.lineWidth = 5 * (1 - k) + 1; for (const [c, l] of [['#0a0710', 5], [RUBRO, 2]]) { q.strokeStyle = c; q.lineWidth = l * (1 - k) + .6; q.beginPath(); for (let i = 0; i <= n; i++) { const a = i * TAU / n, r = z.r * (.25 + .75 * k ** .5) * (.88 + acaso(i % n) * .22); q.lineTo(z.x + Math.cos(a) * r, z.y + Math.sin(a) * r); } q.stroke(); } for (let i = 0; i < n; i++) { const a = i * TAU / n + acaso(i) * .3, r = z.r * k ** .5 * (.5 + acaso(i + 7) * .6); caco(q, z.x + Math.cos(a) * r, z.y + Math.sin(a) * r, a + k * 4, 1.5 - k); } },
  pedacos() { },
});
for (const t of ['terramuda']) BAIXO.add(t);
// A tela se parte: cada lado do corte desliza um pouco. Fica parada quando "Não tremer a tela" está ligado.
function telaPartida(q) {
  const l = (J.partes || []).filter(c => c.ate > J.t); if (!l.length || Op.calmo) return; const R = J.R, w = tela.width, h = tela.height; q.setTransform(1, 0, 0, 1, 0, 0);
  for (const c of l.slice(-3)) { const x = (c.x - J.camx) * R, y = (c.y - J.camy) * R, u = Math.cos(c.a), v = Math.sin(c.a), D = w + h, d = 4 * R * Math.min(1, (c.ate - J.t) * 2); q.save(); q.beginPath(); q.moveTo(x - u * D, y - v * D); q.lineTo(x + u * D, y + v * D); q.lineTo(x + u * D - v * D, y + v * D + u * D); q.lineTo(x - u * D - v * D, y - v * D + u * D); q.closePath(); q.clip(); q.drawImage(tela, u * d, v * d); q.restore(); }
}

/* o livro: uma placa de obsidiana que se abre em lâminas */
const LASCAS = [[10, 7, -1, -1], [19, 6, 1, -1.2], [7, 16, -1.4, .2], [15, 14, 0, 0], [23, 15, 1.4, .1], [11, 23, -.7, 1.2], [20, 23, .8, 1.1]];
DESENHO_LIVRO.obsidiana = (d, t, cor) => {
  const a = (Math.sin(t * TAU) + 1) * 1.1, pulsa = Math.sin(t * TAU * 2) > 0; for (let y = 5; y < 25; y++) for (let x = 8; x < 23; x++) if (Math.abs(x - 15) + Math.abs(y - 15) * .8 < 14) d.r(x, y, 1, 1, pulsa ? '#ff5a45' : '#d8242c');
  for (let y = 1; y < 28; y++) for (let x = 4; x < 27; x++) { if (Math.abs(x - 15) > 9.4 || Math.abs(y - 14.5) > 12.4 || Math.abs(x - 15) + Math.abs(y - 14.5) > 18) continue; let m = 1e9, s = 1e9, k = 0; LASCAS.forEach(([i, j], n) => { const v = Math.hypot((x - i) * 1.15, (y - j) * .8); if (v < m) { s = m; m = v; k = n; } else if (v < s) s = v; }); if (s - m < .75) continue; const [i, j, u, v] = LASCAS[k], f = (x - i) + (y - j) * .6; d.r(Math.round(x + u * a), Math.round(y + v * a), 1, 1, f < -4 ? '#776b92' : f < -1.5 ? '#463b5a' : (x + y * 2) % 11 === 0 ? mistura(cor, OBSID, .45) : f > 3.5 ? '#0f0b17' : '#241c31'); }
};
const ANEL_RUPTURA = (q, x, y, r, giro, l) => { const n = 9; for (const [c, w] of [['#0a0710', l + 2.2], [RUBRO, l]]) { q.strokeStyle = c; q.lineWidth = w; for (let i = 0; i < n; i++) { const a = giro + i * TAU / n; q.beginPath(); for (let j = 0; j < 4; j++) { const b = a + j * TAU / n * .24, k = j % 2 ? .93 : 1.03; q.lineTo(x + Math.cos(b) * r * k, y + Math.sin(b) * r * k); } q.stroke(); } } for (let i = 0; i < n; i++) { const a = giro + (i + .86) * TAU / n; caco(q, x + Math.cos(a) * r, y + Math.sin(a) * r, a + .6, lim(r / 32, .5, 1.3)); } };
function lascasDoLivro(q, x, y, br) { if (br > 0) for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + J.t * 5, r = 9 + br * 13; caco(q, x + Math.cos(a) * r, y + Math.sin(a) * r, a + 1.5, .9); } if (acaso(Math.floor(J.t * 5)) > .55) { const a = Math.floor(J.t * 5) * 2.4; raioRubro(q, x, y, x + Math.cos(a) * 15, y + Math.sin(a) * 13, 2, .9); } }

/* corpo em Colapso */
function fissuras(r, v, lado) { const R = v.q === 1 ? '#ff4a38' : '#ff8a6e', E = '#a3151f', costas = lado === 'cima', perfil = lado === 'lado'; for (const [x, y] of [[5, 11], [6, 12], [6, 13], [7, 14], [9, 11], [10, 12], [9, 14], [8, 15], [5, 16], [5, 18], [10, 17], [3, 13], [12, 12]]) r(x, y, 1, 1, (x + y) % 3 ? R : E); for (const [x, y] of [[6, 1], [7, 2], [10, 2], [4, 3]]) r(x, y, 1, 1, E); if (costas) { for (const [x, y] of [[8, 4], [7, 5], [7, 6], [9, 7]]) r(x, y, 1, 1, R); return; } for (const [x, y] of [[4, 5], [5, 8], [11, 4], [10, 8]]) r(x, y, 1, 1, E); for (const x of perfil ? [8, 11] : [6, 9]) r(x, 6, 1, 2, BRASA); }
function auraColapso(q, frente) {
  if (!emColapso()) return; const p = J.p, t = J.t, fim = J.f.t < 3 && Math.sin(t * 16) > 0; if (!frente) { q.save(); const R = 25 + Math.sin(t * 5) * 2, g = q.createRadialGradient(p.x, p.y, 4, p.x, p.y, R); g.addColorStop(0, 'rgba(194,24,34,.75)'); g.addColorStop(.45, 'rgba(60,8,24,.45)'); g.addColorStop(1, 'rgba(10,7,16,0)'); q.fillStyle = g; q.beginPath(); q.arc(p.x, p.y, R, 0, TAU); q.fill(); q.restore(); }
  for (let i = 0; i < 8; i++) { const a = t * 1.7 + i * TAU / 8, s = Math.sin(a); if (s > 0 !== frente || fim && i % 2) continue; caco(q, p.x + Math.cos(a) * 19, p.y - 3 + s * 8 + Math.sin(t * 3 + i * 2) * 1.5, a + 1.57 + Math.sin(t + i) * .4, .85 + s * .15, i % 3 ? null : RUBRO); }
  if (frente) for (let i = 0; i < 2; i++) { const k = Math.floor(t * 7 + i * .5) + i * 50; if (acaso(k) < .35) continue; const a = acaso(k + 3) * TAU, b = a + (acaso(k + 5) - .5) * 1.4; raioRubro(q, p.x + Math.cos(a) * 4, p.y + Math.sin(a) * 6, p.x + Math.cos(b) * 23, p.y + Math.sin(b) * 20, i, 1.1); }
}
