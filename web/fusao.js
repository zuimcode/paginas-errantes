// Fusão com o dragão Apócrifo: sem tempo limite. S.apo.fus guarda o id do pet fundido; ele some do lado e o personagem ganha asas, chifres, escamas, cauda, voo e força.
// J.fusC é a cena de entrar ou sair. Os números ficam nas regras `fus…`; as formas do dragão mudam o desenho.
Object.assign(DADOS.regras, { fusDano: 20, fusVida: 4, fusDef: 60, fusBase: 20, fusAsa: 100, fusLonge: 1.25, fusMer: 12, fusCena: 1, fusCau: 8, fusCauT: 3.2 });
const REGRAS_FUS = [['fusDano', 'Dano fundido, com ele no nível máximo (vezes)', 9999], ['fusVida', 'Vida fundido, no nível máximo (vezes)', 999], ['fusDef', 'Dano que deixa de chegar, no nível máximo (%)', 95], ['fusBase', 'Parte desse ganho já no nível 1 (%)', 100], ['fusMer', 'Queda do céu fundido: dano (vezes o seu)', 999], ['fusCau', 'Cauda fundido: dano (vezes o seu)', 999], ['fusCauT', 'Cauda fundido: espera (s)', 600], ['fusLonge', 'Distância da câmera voando fundido (vezes)', 3], ['fusAsa', 'Tamanho das asas (%)', 300]];
function limparFus(w) { const R = w.regras; for (const [k, , mx] of REGRAS_FUS) R[k] = lim(num(R[k], DADOS.regras[k]), 0, mx); R.fusDano = Math.max(1, R.fusDano); R.fusVida = Math.max(1, R.fusVida); R.fusLonge = Math.max(1, R.fusLonge); R.fusAsa = Math.max(20, R.fusAsa); R.fusCena = R.fusCena ? 1 : 0; }
const fusao = () => S?.apo?.fus && petsAtivos().find(p => p.id === S.apo.fus && ehApo(p)) || null, semDragao = p => p.id !== S.apo?.fus && p.id !== J.fusC?.id, voaFus = () => !!S?.voo && !!fusao();
const ganhoFus = p => { const b = W.regras.fusBase / 100; return b + (1 - b) * lim(p.nv / Math.max(1, W.regras.apoCap), 0, 1); };
const danoFus = (p = fusao()) => p && !J.semFus ? 1 + (W.regras.fusDano - 1) * ganhoFus(p) : 1, vidaFus = (p = fusao()) => p && !J.semFus ? 1 + (W.regras.fusVida - 1) * ganhoFus(p) : 1, defFus = (p = fusao()) => p && !J.semFus ? W.regras.fusDef / 100 * ganhoFus(p) : 0;
// quem mede a força do jogador para acompanhar mede sem a fusão, senão ela não valeria nada ali
const semFusao = f => { const a = J.semFus; J.semFus = true; try { return f(); } finally { J.semFus = a; } };
MAIS_DANO.push(() => danoFus());
AO_SOFRER.push(d => d * (1 - defFus()));
const mantemVida = f => { const k = S.hp / hpMax(); f(); S.hp = Math.max(1, Math.min(hpMax(), hpMax() * k)); };

/* fundir e separar */
let puloFus = -1e9;
const dragaoPerto = () => petsAtivos().find(ehApo);
function fundir() {
  if (performance.now() - puloFus < 450) return; const p = J.p, on = fusao(); if (J.pausa || p.morto || J.fusC) return; const nega = t => { Som.toca('erro'); toast(t); };
  if (on) { J.apoMer = null; J.fusC = { id: on.id, sai: true, t: 0, g: p.esq ? Math.PI : 0 }; mantemVida(() => { S.apo.fus = ''; }); SOM_FUS.sai(); hudTudo(); if (!W.regras.fusCena) fimFus(); return; }
  const pt = dragaoPerto(); if (!pt) return nega(S.pets.some(ehApo) ? 'Leve o Azhkaryon com você para se fundir a ele.' : 'Você ainda não tem o dragão.'); if (p.barco) return nega('Saia do barco para se fundir.'); if (p.fundo > 0) return nega('Volte à superfície para se fundir.'); if (J.pesca) return nega('Recolha a linha antes.'); if (J.apoMer) return;
  const c = corpoPet(pt); S.monta = false; J.apoOn = false; J.fusC = { id: pt.id, t: 0, g: Math.atan2(c.y - p.y, c.x - p.x), r: lim(dist(c, p), 60, 150) }; SOM_FUS.entra(); hudTudo(); if (!W.regras.fusCena) fimFus();
}
const T_FUS = 1.25, FIM_FUS = 2.1, SAI_FUS = .85;
function uneFus(C) { // o instante em que os dois viram um
  const p = J.p, pt = S.pets.find(x => x.id === C.id); C.uniu = true; if (!pt || !petsAtivos().includes(pt)) return; mantemVida(() => { S.apo.fus = pt.id; }); S.voo = true; J.fusAb = 0; J.fusAv = 0; const cor2 = petEsp(pt).cor2; SOM_FUS.une(); treme(.8); quebraVidro(p.x, p.y - 12); letreiro('Fusão', `${S.nome} e ${pt.nome}, a mesma página`); fx('anel', p.x, p.y, { t: 150, v: .6, cor: cor2 }); fx('anel', p.x, p.y, { t: 90, v: .45, cor: '#ffffff' }); jorro('risco', p.x, p.y - 8, 26, 260, { cor: [cor2, '#ffffff', '#1b2352'], v: .6 }); hudTudo(); salvar();
}
function fimFus() { // chega ao fim da cena, tocada até o fim ou pulada
  const C = J.fusC; if (!C) return; const pt = S.pets.find(x => x.id === C.id); if (C.sai) { J.fusC = null; if (pt && petsAtivos().includes(pt)) { const c = corpoPet(pt), k = J.p.esq ? 1 : -1; Object.assign(c, { x: J.p.x + k * 62, y: J.p.y - 6, tr: [], ocupa: J.t + .6 }); } } else { if (!C.uniu) uneFus(C); J.fusC = null; J.fusAb = 1; J.fusAv = 0; } hudTudo();
}
function pulaFus(e) { const C = J.fusC; if (!C || J.pausa || C.t < .12 || e.repeat) return false; puloFus = performance.now(); fimFus(); return true; }
addEventListener('pointerdown', pulaFus, true);
addEventListener('keydown', e => { if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || !S || J.vitrine) return; if (pulaFus(e) || J.pausa || e.repeat) return; if (e.key.toLowerCase() === 'u' && (fusao() || dragaoPerto())) fundir(); }, true);
AO_PASSO.push((dt, p) => {
  const C = J.fusC, pt = fusao(); if (S.apo.fus && !pt) { mantemVida(() => { S.apo.fus = ''; }); hudTudo(); } // guardaram o dragão
  if (C) { C.t += dt; p.inv = Math.max(p.inv, .3); if (p.morto || C.m && C.m !== J.m) fimFus(); else { C.m = J.m; if (!C.sai && !C.uniu && C.t >= T_FUS) uneFus(C); if (C.t >= (C.sai ? SAI_FUS : FIM_FUS)) fimFus(); } }
  if (!pt) return; const q = corpoPet(pt); q.x = p.x; q.y = p.y; q.voo = null; if (S.monta && !petMonta()) S.monta = false; if (dt > 0) { J.fusAv = num(J.fusAv) + ((1 - num(J.fusAb)) * 190 - num(J.fusAv) * 13) * dt; J.fusAb = num(J.fusAb) + J.fusAv * dt; J.fusDb = num(J.fusDb) + ((voaFus() ? 0 : 1) - num(J.fusDb)) * Math.min(1, dt * 6); }
});
// a mesma varrida do dragão, com a cauda que cresce na hora do golpe
AO_PASSO.push((dt, p) => {
  const pt = fusao(); if (!pt) { J.cauF = null; return; } J.cauCd = num(J.cauCd) - dt; if (J.cauCd > 0 || J.fusC || J.apoMer || p.morto || p.barco || p.fundo > 0 || p.dsh?.oculta || J.m.paz || apertado() || J.pesca) return;
  const F = formaApo(pt), r = raioCauF(F); if (!cercadoPor(p.x, p.y, r * .85)) { J.cauCd = .15; return; } J.cauCd = W.regras.fusCauT; J.cauF = { ini: J.t, dir: Math.random() < .5 ? 1 : -1, a0: p.lado === 'cima' ? Math.PI / 2 : p.lado === 'lado' ? (p.esq ? 0 : Math.PI) : -Math.PI / 2 };
  const cor2 = petEsp(pt).cor2 || '#4f8dff'; varreCauda(J.cauF, { r, F, cor2, onde: () => [p.x, p.y, alturaVoo()], fere: e => { e.brabo = 5; ferir(e, W.regras.fusCau, { cor: mistura(cor2, '#ffffff', .4) }); } });
});
const raioCauF = F => 88 + F * 12;
function quedaFus(p) { const pt = fusao(); if (!pt) return; const f = X_APO(pt, true).f || 1; impactoApo(pt, p.x, p.y, 200 + formaApo(pt) * 20, W.regras.fusMer / f, true); }

/* sons */
const SOM_FUS = {
  entra: () => somApo((n, c) => { n(49, 0, 1.3, 'sawtooth', .1, 147); n(147, .1, 1.15, 'triangle', .07, 587); c(260, 0, 1.25, .2, 3200, .9); [392, 523, 698, 932].forEach((f, i) => n(f, .25 + i * .24, .3, 'sine', .035, f * 1.5)); }),
  une: () => somApo((n, c) => { n(73, 0, 1.3, 'triangle', .28, 27); n(110, 0, 1.5, 'sawtooth', .1, 41); c(700, 0, 1, .34, 70, .7, 'lowpass'); c(3600, .02, .5, .12, 700, 1); [294, 440, 587, 880].forEach((f, i) => n(f, .06 + i * .03, 1.4, 'triangle', .045)); c(380, .35, .35, .2, 1500, .8); c(380, .72, .35, .15, 1300, .8); }),
  sai: () => somApo((n, c) => { n(587, 0, .7, 'triangle', .06, 147); n(98, .05, .8, 'triangle', .14, 40); c(2600, 0, .6, .16, 300, .8); }),
};

/* desenho no corpo: chifres, escamas, garras, olhos e marcas acesas, por cima de qualquer raça, roupa ou forma */
function tracosFusao(r, o, lado) {
  const F = o.f, perfil = lado === 'lado', costas = lado === 'cima', c = mistura(o.cor, '#2b3a8c', .5), cl = mistura(o.cor, '#6f8ae8', .62), b = o.cor2, lu = mistura(b, '#ffffff', .55), par = (x, y, w, h, k) => { r(x, y, w, h, k); if (!perfil) r(16 - x - w, y, w, h, k); };
  // chifres, para trás de perfil
  par(3, 0, 2, 2, c); par(2, -2, 2, 3, cl); par(1, -4, 2, 3, c); par(1, -5, 1, 2, lu); if (F > 0) { par(1, 2, 2, 1, cl); par(0, 1, 1, 1, lu); } if (F > 1) { par(5, -1, 1, 2, cl); par(5, -2, 1, 1, lu); } if (F > 2) { r(7, -2, 2, 3, cl); r(7, -3, 2, 1, lu); }
  // rosto
  if (!costas) { par(4, 5, 1, 4, c); par(4, 6, 1, 1, cl); par(5, 9, 1, 1, c); if (perfil) r(5, 6, 1, 2, cl); for (const x of perfil ? [8, 11] : [6, 9]) { r(x, 6, 1, 1, '#f2fbff'); r(x, 7, 1, 1, b); } if (F > 0) { r(perfil ? 9 : 7, 4, 2, 1, b); r(perfil ? 9 : 7, 3, 1, 1, lu); } }
  // ombros, braços e garras
  par(2, 10, 3, 2, c); par(2, 10, 2, 1, cl); if (F > 0) par(1, 9, 1, 2, lu); par(2, 12, 2, 3, c); par(2, 13, 1, 1, b); par(2, 15, 2, 1, cl); par(1, 16, 1, 1, lu); par(3, 16, 1, 1, lu);
  // peito ou espinha
  if (costas) { for (let y = 10; y < 18; y += 2) { r(7, y, 2, 1, lu); r(6, y + 1, 4, 1, c); } } else if (perfil) { r(9, 12, 2, 1, b); r(8, 13, 1, 1, lu); r(9, 14, 2, 1, b); if (F > 1) r(8, 15, 1, 2, lu); } else { r(5, 12, 1, 1, b); r(10, 12, 1, 1, b); r(6, 13, 1, 1, lu); r(9, 13, 1, 1, lu); r(7, 14, 2, 1, '#f2fbff'); if (F > 1) { r(6, 16, 4, 1, b); r(7, 17, 2, 1, lu); } }
  // pés
  for (const x of [5, 9]) { r(x, 17, 2, 2, c); r(x - 1, 19, 1, 1, lu); r(x + 1, 19, 1, 1, lu); }
}

/* desenho no mundo: asas gigantes, cauda e o que cerca as formas maiores */
const meioP = (p, r, k) => [p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k];
// uma asa que nasce em (0, 0) e se abre para +x; b é a batida (-1 a 1) e d o quanto está dobrada
function asaFus(q, o, b, d, sombra, simples) {
  const F = o.f, rico = cheio() && !simples, preto = '#04050d', cor = o.cor, b2 = o.cor2, lado = mistura(cor, '#2b3a8c', .4), claro = mistura(cor, '#6f8ae8', .5), t = J.t, P = (x, y) => { x *= 1 - d * .38; const k = Math.hypot(x, y) / 90, g = b * .16 + b * .3 * k * k; return [x * Math.cos(g) - y * Math.sin(g), x * Math.sin(g) + y * Math.cos(g) + d * k * 10]; };
  const el = P(20, -17), pu = P(39, -46), T1 = [P(88, -56), P(96, -20), P(74, 10), P(43, 21)], rt = P(5, 13), garra = P(45, -62), pele = () => { q.beginPath(); q.moveTo(0, 0); q.lineTo(...el); q.lineTo(...pu); q.lineTo(...T1[0]); for (let i = 1; i < 5; i++) { const p = T1[i - 1], r = T1[i] || rt; q.quadraticCurveTo(...meioP(meioP(p, r, .5), pu, .32), ...r); } q.closePath(); };
  if (sombra) { pele(); q.fill(); return; } q.lineJoin = q.lineCap = 'round'; pele(); q.fillStyle = mistura(cor, '#000000', .12); q.globalAlpha = .86; q.fill(); q.save(); pele(); q.clip(); for (let i = 0; i < 4; i += 2) poli(q, lado, [pu, T1[i], T1[i + 1] || rt]);
  const m = (rico ? 3 : 2) + (F > 1 ? 1 : 0); for (let i = 0; i < 4; i++) { const p = T1[i], r = T1[i + 1] || rt; for (let j = 0; j < m; j++) { const k = .36 + j * .54 / m, x = meioP(pu, p, k), y = meioP(pu, r, k), u = meioP(x, y, .13), v = meioP(x, y, .87), br = .5 + .5 * Math.sin(t * 2.8 - i * 1.3 - j * 1.1); q.setLineDash([6, 2.4, 3, 2.4, 9, 3]); q.lineDashOffset = j * 7 + i * 5; if (rico) { q.globalAlpha = .15 + .2 * br; risca(q, ...u, ...v, b2, 5); } q.globalAlpha = .5 + .5 * br; risca(q, ...u, ...v, mistura(b2, '#ffffff', br > .5 ? .3 : 0), 1.6); } } q.setLineDash([]); q.globalAlpha = 1; q.restore();
  pele(); q.strokeStyle = preto; q.lineWidth = 2.6; q.stroke(); q.strokeStyle = mistura(cor, b2, .75); q.lineWidth = 1; q.stroke(); linhas(q, T1.map(p => [pu, p]), [[preto, 3.6], [claro, 1.6]]); linhas(q, [[[0, 0], el, pu]], [[preto, 9], [cor, 6.2], [claro, 2.2]]); poli(q, preto, [meioP(pu, garra, -.3), [garra[0] + 1, garra[1] - 4], [pu[0] + 5, pu[1] + 2]]); poli(q, mistura(b2, '#ffffff', .55), [pu, garra, [pu[0] + 3, pu[1] + 1]]); roda(q, ...pu, 3.2, claro, preto, 1.4);
  if (F > 1) for (let i = 0; i < 4; i++) { const p = T1[i], g = Math.atan2(p[1] - pu[1], p[0] - pu[0]); poli(q, preto, [[p[0] + Math.cos(g + 1.6) * 3, p[1] + Math.sin(g + 1.6) * 3], [p[0] + Math.cos(g) * 12, p[1] + Math.sin(g) * 12], [p[0] + Math.cos(g - 1.6) * 3, p[1] + Math.sin(g - 1.6) * 3]]); roda(q, ...p, 2, b2); }
}
function caudaFus(q, x, y, o, dir, cima, K) { // sai da cintura e balança
  const F = o.f, n = 11, l = [], preto = '#04050d', cl = mistura(o.cor, '#6f8ae8', .5), L = (3.5 + F * .5) * K; let px = x, py = y, g = cima ? 1.2 * dir : .75; for (let i = 0; i < n; i++) { l.push([px, py]); g += (cima ? -.1 : -.17) + Math.sin(J.t * 3 - i * .55) * .13; px += Math.cos(g) * L * dir; py += Math.sin(g) * L * .85; } const G1 = giroDe(J.cauF); if (G1) giraCauda(l, 0, G1, raioCauF(F) * .082); const R = i => (3.4 - i * .2) * Math.max(.8, K) * (G1 ? 1 + .9 * G1.w : 1);
  l.forEach(([a, b], i) => roda(q, a, b, R(i) + 1.2, preto)); l.forEach(([a, b], i) => { roda(q, a, b, R(i), i % 2 ? o.cor : mistura(o.cor, '#2b3a8c', .5)); if (i % 3 === 1) { if (cheio()) luz(q, a, b, 7, o.cor2, .5); roda(q, a, b - .6, 1.1, mistura(o.cor2, '#ffffff', .4)); } });
  const A = l[n - 1], B = l[n - 3], a = Math.atan2(A[1] - B[1], A[0] - B[0]), E = eixo(A[0], A[1], a, 1), m = (1 + F * .25) * K * (G1 ? 1 + .5 * G1.w : 1); poli(q, preto, [E(-3, 0), E(3 * m, -7 * m), E(17 * m, 0), E(3 * m, 7 * m)]); poli(q, cl, [E(0, 0), E(4 * m, -5 * m), E(14.5 * m, 0), E(4 * m, 5 * m)]); poli(q, mistura(o.cor2, '#ffffff', .35), [E(5 * m, 0), E(6 * m, -2.4 * m), E(14 * m, 0), E(6 * m, 2.4 * m)]);
}
const verFus = p => { const E = petEsp(p); return { f: formaApo(p), cor: E.cor, cor2: E.cor2 || '#4f8dff' }; };
const tamFus = o => [.72, .84, .95, 1.06][o.f] * W.regras.fusAsa / 100 * (apertado() ? .5 : J.m?.paz || J.p && naCidade(J.p.x, J.p.y) ? .66 : 1) * lim(num(J.fusAb, 1), 0, 1.25);
function pintaFus(q, x, y, lado, esq, o, K, alt, semCauda) { // tudo o que fica atrás de quem olha para baixo
  const d = num(J.fusDb), v = 1 - d, b = Math.sin(J.t * (J.andando != null ? 6.2 : 4)) * (.25 + .75 * v), dir = esq ? 1 : -1, ox = lado === 'lado' ? dir * 2 : 0, asa = (s, k, g, fase, u = 0, w = 0, som) => { q.save(); q.translate(x + u, y - 1 + w); q.scale(s * K * k, K * k); q.rotate(g); asaFus(q, o, Math.sin(J.t * (J.andando != null ? 6.2 : 4) + fase) * (.25 + .75 * v), d, som, k < .7); q.restore(); };
  if (K <= .02) return; const pares = lado === 'lado' ? [[dir, .86, -.42, -.35, ox + dir * 2, -2], ...(o.f > 2 ? [[dir, .6, 1, -1, ox, 3]] : []), [dir, 1, -.02, 0, ox, 0]] : [...(o.f > 2 ? [[-1, .62, .95, -1, -2, 4], [1, .62, .95, -1, 2, 4]] : []), [-1, 1, 0, 0, -3, 0], [1, 1, 0, 0, 3, 0]];
  if (alt > 3 && cheio()) { q.save(); q.translate(0, alt + 12); q.fillStyle = 'rgba(8,9,28,.22)'; for (const a of pares.filter(a => a[1] === 1)) asa(...a, true); q.restore(); }
  if (cheio()) luz(q, x, y - 4, 34 + o.f * 7, o.cor2, .34 + .1 * b);
  if (o.f > 2 && !apertado()) { q.save(); q.translate(x, y + 6 + alt); q.scale(1, .5); q.rotate(J.t * .3); q.strokeStyle = o.cor2; q.globalAlpha = .55; q.lineWidth = 1.6; q.setLineDash([10, 3, 4, 3, 15, 5]); for (const r of [44, 51]) { q.beginPath(); q.arc(0, 0, r, 0, TAU); q.stroke(); } q.restore(); }
  if (lado === 'cima') { for (const a of pares) asa(...a); if (!semCauda) caudaFus(q, x, y + 7, o, esq ? -1 : 1, true, Math.min(1, K)); } else { for (const a of pares) asa(...a); if (!semCauda) caudaFus(q, x + ox, y + 6, o, lado === 'lado' ? dir : esq ? -1 : 1, false, Math.min(1.1, K)); luz(q, x, y - 1, 22, mistura(o.cor2, '#ffffff', .35), .75); }
  if (o.f > 1 && cheio()) for (let i = 0; i < 2 + o.f; i++) { const g = i * TAU / (2 + o.f) - J.t * .8, a = x + Math.cos(g) * 40, c = y + Math.sin(g) * 20 - 6; q.save(); q.translate(a, c); q.rotate(Math.sin(J.t * 1.6 + i) * .7); q.fillStyle = '#04050d'; q.fillRect(-3.6, -4.8, 7.2, 9.6); q.fillStyle = i % 2 ? '#1b2352' : '#dfe8ff'; q.fillRect(-2.8, -4, 5.6, 8); q.fillStyle = i % 2 ? o.cor2 : '#38488e'; for (let j = 0; j < 3; j++) q.fillRect(-1.9, -2.6 + j * 2, j === 2 ? 2 : 3.8, .8); q.restore(); }
}
// em volta do personagem: atrás dele, ou na frente quando ele está de costas
function fusEu(q, frente, lado, esq) { const pt = fusao(); if (!pt || J.fusBaixo) return; const p = J.p, g = giroDe(J.cauF), o = verFus(pt), K = tamFus(o); q.save(); if (frente === (lado === 'cima')) pintaFus(q, p.x, p.y, lado, esq, o, K, alturaVoo(), !!g); if (g && frente === Math.sin(g.th) > 0) caudaFus(q, p.x, p.y + 6, o, 1, false, Math.min(1.1, K)); q.restore(); }
// em luta de chefe as asas vão para baixo dos avisos no chão, como o corpo do dragão
function fusNoChao(q) { const pt = fusao(), p = J.p; J.fusBaixo = false; if (!pt || p.morto || p.barco || p.fundo > 0 || p.dsh?.oculta || J.m.paz || !J.perigos?.length && !(J.chefe && !J.chefe.morto && !J.chefe.fora)) return; const o = verFus(pt), alt = alturaVoo(); q.save(); q.translate(0, -alt); pintaFus(q, p.x, p.y, p.lado, p.lado === 'lado' && p.esq, o, tamFus(o), alt); q.restore(); J.fusBaixo = true; }

/* a cena: o dragão dá voltas cada vez mais curtas em torno de você, entra, e as asas se abrem */
VER_CHAO.push(q => { const C = J.fusC; if (!C) return; const k = C.sai ? 1 - C.t / SAI_FUS : C.t < T_FUS ? Math.min(1, C.t / .4) : 1 - (C.t - T_FUS) / (FIM_FUS - T_FUS); q.save(); q.globalAlpha = lim(k, 0, 1) * .55; q.fillStyle = '#03041a'; q.fillRect(J.camx - 4, J.camy - 4, J.vw + 8, J.vh + 8); q.restore(); });
VER_CAMPO.push(q => {
  const C = J.fusC, p = J.p; if (!C) return; const pt = S.pets.find(x => x.id === C.id); if (!pt) return; const o = verFus(pt), u = C.sai ? 1 - C.t / SAI_FUS : C.t / T_FUS, y0 = p.y - alturaVoo() - 4;
  if (u < 1 && u >= 0) {
    const em = k => { k = lim(k, 0, 1); const g = C.g + k * k * TAU * (C.sai ? .8 : 2.1), r = (C.r || 90) * (1 - k ** 1.5) + 3; return [p.x + Math.cos(g) * r, y0 + Math.sin(g) * r * .66 - Math.sin(Math.PI * k) * 26]; }, s = C.sai ? -1 : 1, a = em(u), b = em(u + .02 * s), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), K = Math.max(.05, tamApo(pt, false) * (1 - u * .82)), tr = []; for (let i = 1; i < 15; i++) tr.push(em(u - i * .028 * s)); q.save(); if (u > .85) q.globalAlpha = lim((1 - u) / .15, 0, 1);
    if (cheio()) { q.lineCap = 'round'; for (let i = 0; i < 9; i++) { const g = i * TAU / 9 + u * 3, d = (1 - (u * 2.4 + i * .27) % 1) * 95 + 8; q.globalAlpha = .5 * u; risca(q, p.x + Math.cos(g) * d, y0 + Math.sin(g) * d * .7, p.x + Math.cos(g) * (d + 13), y0 + Math.sin(g) * (d + 13) * .7, i % 2 ? '#dfeaff' : o.cor2, 1.6); } q.globalAlpha = u > .85 ? lim((1 - u) / .15, 0, 1) : 1; }
    desApo(q, { x: a[0], y: a[1], ang, tr }, o.cor, o.cor2, null, { f: o.f, K, rapido: true, semSombra: true, simples: K < .16 }); q.restore(); luz(q, p.x, y0, 20 + 46 * u, o.cor2, .8 * u);
  } else if (!C.sai) { const k = (C.t - T_FUS) / (FIM_FUS - T_FUS); q.save(); const f = Math.max(0, 1 - k * 2.6); if (f > 0) { luz(q, p.x, y0, 150 * (1.2 - f * .4), '#dcebff', f); q.globalAlpha = f; const w = 26 * f; for (const [c, m] of [[o.cor2, 1], ['#ffffff', .45]]) { q.fillStyle = c; q.fillRect(p.x - w * m, J.camy - 5, w * 2 * m, y0 - J.camy + 16); } } q.globalAlpha = (1 - k) * .8; q.strokeStyle = o.cor2; for (let i = 0; i < 2; i++) { const e = lim(k * 1.5 - i * .2, 0, 1); q.lineWidth = 6 * (1 - e) + .5; q.beginPath(); q.ellipse(p.x, y0 + 8, 190 * e, 130 * e, 0, 0, TAU); q.stroke(); } q.restore(); }
});

/* botões e admin */
function botaoFus() { const on = fusao(); return (on || dragaoPerto()) && h('button' + (on ? '.on' : ''), { type: 'button', id: 'fundir', 'aria-label': on ? 'Separar do dragão' : 'Fundir com o dragão', onclick: fundir }, seloApo(26)); }
const textoFus = p => `Fundido no nível ${mil(p.nv)}: dano ${(1 + (W.regras.fusDano - 1) * ganhoFus(p)).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} vezes, vida ${(1 + (W.regras.fusVida - 1) * ganhoFus(p)).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} vezes, ${Math.round(W.regras.fusDef * ganhoFus(p))}% menos dano recebido.`;
const cartaFus = (p, on) => [h('p.nota', null, textoFus(p)), on && bt(fusao() === p ? 'Separar' : 'Fundir', () => { fecharPainel(); fundir(); }, fusao() === p ? '.sec' : '.pri')];
const adminFus = () => [h('h3', null, 'Fusão com o personagem'), h('p.nota', null, 'Os ganhos crescem com o nível do dragão até o máximo dele. O Abismo mede a sua força sem a fusão.'), duas(REGRAS_FUS.map(([k, n, mx]) => campo(n, W.regras, k, 'num', mm({ min: 0, max: mx }))), campo('Cena da fusão', W.regras, 'fusCena', 'sel', mm({ ops: [[1, 'Sim'], [0, 'Não']], ok: () => { W.regras.fusCena = +W.regras.fusCena; mundoMudou(); } })))];
