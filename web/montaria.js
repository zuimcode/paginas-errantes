// Pets míticos: poderes, evolução e montaria. A forma final é desenhada parte por parte, para o corpo acompanhar o caminho.
const retratoPet = p => { const e = petEsp(p); if (!evoluido(p)) return copia(pinta(e.arte, e.cor)); if (mutDe(p)) return retratoMut(p.esp, p.mut); const c = document.createElement('canvas'); c.width = 72; c.height = 60; const q = c.getContext('2d'), longo = ['p_dragao', 'p_cobra'].includes(e.arte), a = longo || e.monta === 'voo' && !DESENHO_FERA[e.arte], o = e.arte === 'p_fenix' ? { x: 36, y: 25, ang: 1.2, anda: 0, tr: [] } : { x: a ? 45 : 32, y: 30, ang: 0, anda: 0, tr: a ? [[40, 33], [30, 37], [20, 32], [14, 22], [22, 13]] : [] }; desenhaMontaria(q, o, p, 1); return c; };

/* evolução */
function festaPet(p) { const e = petEsp(p); folha(h('div.centro', null, h('div.grande', null, retratoPet(p)), h('h2', null, `${p.nome} evoluiu!`), h('p', null, `Agora é ${e.evo || e.n}. ${e.monta === 'voo' ? 'Monte nele para voar por cima do mapa.' : 'Monte e atravesse o mapa mais rápido.'}`), h('p.nota', null, PC ? 'A tecla F monta e desmonta.' : 'O botão da patinha monta e desmonta.'), bt('Vamos', fecharFolha, '.pri'))); }
function petEvoluiu(p) { Som.toca('nivel'); if ($('painel')) return; J.lampejo = .4; const c = petsAtivos().includes(p) ? corpoPet(p) : J.p.pet; c.tr = []; zona({ tipo: 'onda', x: c.x, y: c.y, r: 70, dur: .8, cor: COR_MITICO }); faisca(c.x, c.y, COR_MITICO, 40, 120); hudTudo(); festaPet(p); }
const poeSobre = () => { const c = corpoPet(petMonta()); c.x = J.p.x; c.y = J.p.y; };
function montar() { const pt = petMonta() || petAtivo() || petsAtivos()[0]; if (J.pausa || J.p.morto || !pt) return; if (!evoluido(pt)) return toast(mitico(pt) ? `${pt.nome} vira montaria no nível ${capPet(pt)}.` : 'Só pets míticos que evoluíram servem de montaria.'); S.monta = !S.monta; if (S.monta) { S.voo = false; poeSobre(); } Som.toca('ok'); faisca(J.p.x, J.p.y + 6, '#fbf7ea', 10, 60); hudTudo(); }
// com dois pets que servem de montaria, passa para o outro
function trocarMontaria() { const l = montaveis(); if (J.pausa || J.p.morto || l.length < 2 || J.p.fundo > 0) return; S.montaPet = l.find(p => p !== petMonta()).id; if (S.monta) poeSobre(); Som.toca('ok'); toast(`Montaria: ${petMonta().nome}.`); faisca(J.p.x, J.p.y + 6, '#fbf7ea', 10, 60); hudTudo(); }
// Roda a cada passo: segura na borda do mapa quem voa e põe no chão livre mais próximo quem parou de voar.
function montariaPasso() { const p = J.p, m = J.m, noAr = passaTudo() || sobrevoa(); if (noAr) { p.x = lim(p.x, 10, m.w * T - 10); p.y = lim(p.y, 10, m.h * T - 10); } else if (p.voava && !p.barco) pousar(p); p.voava = noAr; }

/* poderes: usam o seu dano, então acompanham você em qualquer nível */
function miticoPasso(dt, pt, q) {
  const M = mutDe(pt); if (M && PODER_MUT[M.dom]) return PODER_MUT[M.dom](dt, pt, q, M, forcaFera(pt) * M.forca); if (['renasce', 'veneno', 'forja'].includes(petEsp(pt).dom)) return feraPasso(dt, pt, q); const e = petEsp(pt), evo = evoluido(pt), k = Math.min(1, pt.nv / capPet(pt)), a = alvoPet(evo ? 300 : 240), cor = e.cor;
  if (e.dom === 'fogo') {
    if (q.cd <= 0 && a) { q.cd = evo ? 2.4 : 1.9; q.sopro = evo ? .9 : .3; q.gota = 0; }
    if (!(q.sopro > 0)) return; q.sopro -= dt; if (a) q.mira = Math.atan2(a.y - q.y, a.x - q.x); if (q.mira == null) return;
    for (q.gota -= dt; q.gota <= 0; q.gota += .06) { const g = q.mira + entre(-.2, .2), v = evo ? 185 : 150, b = evo ? 20 : 5; J.t1.push({ x: q.x + Math.cos(q.mira) * b, y: q.y - 3 + Math.sin(q.mira) * b, vx: Math.cos(g) * v, vy: Math.sin(g) * v, r: evo ? 7 : 4, vida: (evo ? .75 : .6) * longeTiro(a, q), pet: true, t: 0, fura: evo ? 4 : 1, d: (evo ? 1 : .4 + .3 * k) * e.valor * petRaca(), cor: '#ff8a2a', forma: 'chama', queima: true, alto: tiroAlto(), hits: new Set() }); }
  } else if (q.cd <= 0) {
    const tem = J.aliados.filter(x => x.filhote).length, max = evo ? 8 : 2; if (!a || tem >= max) { q.cd = .3; return; } q.cd = evo ? 2 : 3;
    for (let i = 0; i < Math.min(evo ? 3 : 1, max - tem); i++) J.aliados.push({ x: q.x + entre(-10, 10), y: q.y + entre(-6, 8), t: 0, cd: .3, arte: e.arte, cor: mistura(cor, '#ffffff', .15), escala: .6, vida: 12, d: (evo ? .45 : .4 + .3 * k) * e.valor * petRaca(), vel: 96, alc: 14, rit: .7, filhote: true }); faisca(q.x, q.y, '#ffffff', 6, 40);
  }
}

/* corpo */
function corpoPasso(q, pt) { // guarda por onde passou, para o corpo do dragão seguir a cabeça
  if (!evoluido(pt)) return; q.tr ||= []; const u = q.tr[0], d = u ? Math.hypot(q.x - u[0], q.y - u[1]) : 99; if (d > 60) q.tr = [];
  if (d > 3) { if (u && d <= 60) q.ang = (q.ang ?? 0) + dAng(Math.atan2(q.y - u[1], q.x - u[0]), q.ang ?? 0) * .3; q.anda = (q.anda || 0) + Math.min(d, 8); q.tr.unshift([q.x, q.y]); if (q.tr.length > 40) q.tr.pop(); }
}
// Pontos a cada passo ao longo do caminho; onde o caminho acaba, continua em curva para trás.
function espinha(o, n, passo) {
  const l = [[o.x, o.y]], tr = o.tr || []; let k = 0, x = o.x, y = o.y, a = (o.ang ?? 0) + Math.PI;
  while (l.length < n) { let falta = passo; while (falta > 0 && k < tr.length) { const [u, v] = tr[k], d = Math.hypot(u - x, v - y); if (d <= falta) { if (d > .5) a = Math.atan2(v - y, u - x); x = u; y = v; falta -= d; k++; } else { a = Math.atan2(v - y, u - x); x += Math.cos(a) * falta; y += Math.sin(a) * falta; falta = 0; } } if (falta > 0) { a += .16; x += Math.cos(a) * falta; y += Math.sin(a) * falta; } l.push([x, y, a]); }
  return l.map(([x, y, a], i) => { const s = Math.sin(J.t * 4 - i * .75) * Math.min(4, i * .6), b = a ?? o.ang ?? 0; return [x - Math.sin(b) * s, y + Math.cos(b) * s]; });
}
const olhaPara = a => Math.abs(Math.cos(a)) > .55 ? ['lado', Math.cos(a) < 0] : [Math.sin(a) < 0 ? 'costas' : 'frente', false];
// quem: desenha quem está montado, entre o corpo e a cabeça
function desenhaMontaria(q, o, pt, e, quem) {
  const E = petEsp(pt), M = mutDe(pt); q.save(); q.translate(o.x, o.y); q.scale(e, e); q.translate(-o.x, -o.y); if (M && DESENHO_MUT[M.dom]) DESENHO_MUT[M.dom](q, o, M, quem); else (DESENHO_FERA[E.arte] || (E.monta === 'voo' ? desenhaDragao : desenhaAranha))(q, o, E.cor, quem); q.restore();
}
function desenhaDragao(q, o, cor, quem) {
  const ang = o.ang ?? 0, alt = 7, bola = (x, y, r, c) => { q.fillStyle = c; q.beginPath(); q.arc(x, y, Math.max(.5, r), 0, TAU); q.fill(); }, l = espinha(o, 15, 6).map(([x, y]) => [x, y + 4]), raio = i => i < 2 ? 7 : 7.4 - (i - 2) * .42, hx = o.x + Math.cos(ang) * 17, hy = o.y + Math.sin(ang) * (Math.sin(ang) < 0 ? 24 : 14) + 1, ouro = '#f4c542', ventre = '#f7dfa0', corpo = [[hx, hy + 3], [(hx + o.x) / 2, (hy + o.y) / 2 + 4], ...l], rr = i => i < 2 ? 6 : raio(i - 2);
  q.fillStyle = 'rgba(26,24,48,.22)'; corpo.forEach(([x, y], i) => { if (i % 2) return; q.beginPath(); q.ellipse(x, y + 12 + alt, rr(i), rr(i) * .4, 0, 0, TAU); q.fill(); });
  const [fx, fy] = l.at(-1), [gx, gy] = l.at(-3), ca = Math.atan2(fy - gy, fx - gx); // ponta da cauda em tufo
  for (const [c, m] of [[TINTA, 1.3], [ouro, 0]]) for (const d of [-.6, 0, .6]) { q.strokeStyle = c; q.lineWidth = 2 + m * 2; q.lineCap = 'round'; q.beginPath(); q.moveTo(fx, fy); q.lineTo(fx + Math.cos(ca + d) * 8, fy + Math.sin(ca + d) * 8); q.stroke(); }
  for (const i of [3, 10]) for (const s of [-1, 1]) { const [x, y] = l[i], b = Math.atan2(l[i - 1][1] - l[i + 1][1], l[i - 1][0] - l[i + 1][0]), px = x - Math.sin(b) * s * 9, py = y + Math.cos(b) * s * 7 + 4 + Math.sin(J.t * 4 + i) * 1.5; for (const [c, w] of [[TINTA, 5], [cor, 2.8]]) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(x, y); q.lineTo(px, py); q.stroke(); } q.fillStyle = ouro; for (const d of [-2, 0, 2]) q.fillRect(px + d - .5, py + 1, 1.4, 2.4); }
  corpo.forEach(([x, y], i) => bola(x, y, rr(i) + 1.3, TINTA)); for (let i = corpo.length - 1; i >= 0; i--) { const [x, y] = corpo[i], r = rr(i); bola(x, y, r, cor); bola(x, y + r * .45, r * .62, ventre); bola(x, y - r * .25, r * .78, cor); }
  for (let i = corpo.length - 1; i > 0; i--) { const [x, y] = corpo[i], r = rr(i); q.fillStyle = TINTA; q.beginPath(); q.moveTo(x - 3.4, y - r + 2); q.lineTo(x, y - r - 5); q.lineTo(x + 3.4, y - r + 2); q.fill(); q.fillStyle = ouro; q.beginPath(); q.moveTo(x - 2.2, y - r + 1.6); q.lineTo(x, y - r - 3); q.lineTo(x + 2.2, y - r + 1.6); q.fill(); }
  const [lado, esq] = olhaPara(ang), cab = () => { const c = pinta('d_' + lado, cor), w = c.width * 1.3, h = c.height * 1.3; q.save(); q.translate(hx + (lado === 'lado' ? (esq ? -3 : 3) : 0), hy + 8); if (esq) q.scale(-1, 1); q.drawImage(c, -w / 2, -h, w, h); q.restore(); };
  if (lado === 'costas') { cab(); quem?.(); } else { quem?.(); cab(); }
}
function desenhaAranha(q, o, cor, quem) {
  const ang = o.ang ?? 0, ux = Math.cos(ang), uy = Math.sin(ang), an = (o.anda || 0) * .22, es = mistura(cor, TINTA, .38), cl = mistura(cor, '#ffffff', .4), oval = (x, y, a, b, c) => { q.fillStyle = c; q.beginPath(); q.ellipse(x, y, a, b, 0, 0, TAU); q.fill(); };
  const ax = o.x - ux * 11, ay = o.y - uy * 8 + 3, cx = o.x + ux * 9, cy = o.y + uy * 7 + 6; oval(o.x, o.y + 13, 24, 9, 'rgba(26,24,48,.28)');
  const pernas = [-1, 1].flatMap(s => [0, 1, 2, 3].map(i => { const b = ang + s * (.55 + i * .58), f = Math.sin(an + i * 1.6 + (s > 0 ? Math.PI : 0)), x0 = o.x + ux * (6 - i * 4), y0 = o.y + uy * (5 - i * 3) + 5, x2 = x0 + Math.cos(b) * 25 + ux * f * 4, y2 = y0 + Math.sin(b) * 15 + 6 + uy * f * 3 - Math.max(0, f) * 2, x1 = (x0 + x2) / 2 + Math.cos(b) * 3, y1 = Math.min(y0, y2) - 8; return [x0, y0, x1, y1, x2, y2]; }));
  q.lineCap = q.lineJoin = 'round'; for (const [c, w] of [[TINTA, 5.4], [es, 3]]) for (const [a, b, d, f, g, h] of pernas) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(a, b); q.lineTo(d, f); q.lineTo(g, h); q.stroke(); } q.fillStyle = cl; for (const p of pernas) q.fillRect(p[2] - 1.5, p[3] - 1.5, 3, 3);
  const tras = () => { oval(ax, ay, 14.5, 12.5, TINTA); oval(ax, ay, 13, 11, cor); oval(ax, ay + 3.5, 10.5, 6.5, es); oval(ax, ay - 1.5, 11.5, 8, cor); q.strokeStyle = '#fbe3f1'; q.lineWidth = 1.2; for (const r of [3, 6.2]) { q.beginPath(); for (let i = 0; i <= 8; i++) { const a = i * TAU / 8; q.lineTo(ax + Math.cos(a) * r, ay - 2 + Math.sin(a) * r * .75); } q.stroke(); } q.beginPath(); for (let i = 0; i < 4; i++) { const a = i * TAU / 8; q.moveTo(ax - Math.cos(a) * 8, ay - 2 - Math.sin(a) * 6); q.lineTo(ax + Math.cos(a) * 8, ay - 2 + Math.sin(a) * 6); } q.stroke(); };
  const frente = () => { oval(cx, cy, 10.5, 9, TINTA); oval(cx, cy, 9, 7.6, cor); oval(cx - 2, cy - 3, 4, 2, cl); if (uy < -.75) return; const vx = ux * 3.5, vy = uy * 2 + 1; for (const [d, r] of [[-5, 1.4], [-2.2, 2], [2.2, 2], [5, 1.4]]) { const x = cx + vx + d * (1 - Math.abs(ux) * .35), y = cy + vy - (r < 2 ? 1 : 0); oval(x, y, r + .7, r + .7, TINTA); oval(x, y, r, r, '#ff5f7e'); q.fillStyle = '#fff'; q.fillRect(x - .9, y - 1, 1, 1); } for (const d of [-2.4, 2.4]) { q.fillStyle = TINTA; q.fillRect(cx + vx + d - 1.4, cy + vy + 4, 2.8, 5); q.fillStyle = '#fbf7ea'; q.fillRect(cx + vx + d - .7, cy + vy + 4, 1.4, 3.8); } };
  if (uy < -.3) { frente(); oval(o.x, o.y + 5, 7, 6, cor); quem?.(); tras(); } else { tras(); oval(o.x, o.y + 5, 7, 6, cor); quem?.(); frente(); }
}
