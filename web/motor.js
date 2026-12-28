// Motor: tempo real, inimigos, projéteis, masmorras e desenho.
const TAU = Math.PI * 2, dAng = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b)), dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const J = { m: null, mundo: null, p: null, ini: [], t1: [], t2: [], zonas: [], aliados: [], chao: [], nums: [], part: [], ecos: [], rastro: [], portais: [], pausa: true, parado: 0, treme: 0, lampejo: 0, t: 0, tecla: {}, rato: { x: 0, y: 0, on: false, usa: false }, mov: null, mirando: null, chefe: null };
const novoP = (x, y) => ({ x, y, cd: [0, 0, 0, 0], tiro: 0, inv: 1.5, lado: 'baixo', esq: false, passo: 0, repete: 0, regen: 0, cova: 0, pet: { x, y, cd: 1 } });
const limpaCena = () => { for (const k of ['ini', 't1', 't2', 'zonas', 'aliados', 'chao', 'nums', 'part', 'ecos', 'rastro']) J[k] = []; J.chefe = null; J.parado = 0; J.naborda = null; };

/* efeitos pequenos */
const numero = (x, y, t, cor = '#fff', g = 1) => { if (J.nums.length > 50) J.nums.shift(); J.nums.push({ x: x + entre(-4, 4), y, t: String(t), cor, g, v: .8 }); };
const faisca = (x, y, cor, n = 4, f = 50) => { for (let i = 0; i < n && J.part.length < 220; i++) { const a = Math.random() * TAU, v = Math.random() * f; J.part.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, v: entre(.2, .55), cor }); } };

/* colisão */
const bate = (x, y, r = 4) => !(S.adm.atravessa) && (SOLIDO.has(tile(J.m, x - r, y + 1)) || SOLIDO.has(tile(J.m, x + r, y + 1)) || SOLIDO.has(tile(J.m, x - r, y + 6)) || SOLIDO.has(tile(J.m, x + r, y + 6)));
const bateE = (x, y, r) => { r = Math.min(r, 14) * .7; return SOLIDO.has(tile(J.m, x - r, y)) || SOLIDO.has(tile(J.m, x + r, y)) || SOLIDO.has(tile(J.m, x, y + r)) || SOLIDO.has(tile(J.m, x, y - r)) || J.zonas.some(z => z.tipo === 'muro' && z.t > 0 && Math.hypot(z.x - x, z.y - y) < z.r + r) || (J.m.tipo === 'mundo' && naCidade(x, y)); };
const livre = (x, y) => { for (let r = 0; r < 14; r++) for (let k = 0; k < 8; k++) { const a = k * TAU / 8, i = x + Math.cos(a) * r * 8, j = y + Math.sin(a) * r * 8; if (![[-5, 0], [5, 0], [0, 6], [0, -4]].some(([u, v]) => SOLIDO.has(tile(J.m, i + u, j + v)))) return { x: i, y: j }; } return { ...J.m.ini }; };

/* mudança de lugar */
function irMundo(x, y) { limpaCena(); J.m = J.mundo ||= mundoAberto(S.semente); const q = x == null ? J.m.ini : livre(x, y); J.p = Object.assign(novoP(q.x, q.y), { cd: J.p?.cd || [0, 0, 0, 0], cova: J.p?.cova || 0 }); J.dentro = null; J.cam = null; J.mapaImg = null; J.lugar = ''; hudTudo?.(); }
function irMasmorra(tipo, nv) { const v = J.m.tipo === 'mundo' ? { x: J.p.x, y: J.p.y } : J.dentro?.volta || J.mundo.ini, cd = J.p.cd, cova = J.p.cova; limpaCena(); J.m = masmorra(tipo, nv, Math.random() * 1e9 | 0); J.p = Object.assign(novoP(J.m.ini.x, J.m.ini.y), { cd, cova }); J.dentro = { volta: v, tipo, nv }; J.cam = null; J.mapaImg = null; Som.toca('rasgo'); letreiro(J.m.n, `Nível ${nv}`); hudTudo(); }
function sairMasmorra() { const v = J.dentro?.volta; irMundo(v?.x, v?.y); letreiro('De volta ao Atlas', ''); }
function irCidade() { irMundo(); letreiro('Lombada', 'A cidade na dobra do livro'); }
function abrirRasgo(tipo, nv, x, y, dura) {
  const l = Object.keys(W.masmorras).filter(k => !W.masmorras[k].final); if (!W.masmorras[tipo]) tipo = sorteio(l.length ? l : Object.keys(W.masmorras)); const m = J.mundo;
  if (x == null) for (let i = 0; i < 80; i++) { const pert = Math.random() < .55, py = J.m === m ? J.p.y : J.dentro?.volta?.y ?? J.p.y; const a = entre(6, LARG - 6) * T, b = pert ? py + entre(-26, 26) * T : entre(8, CID.y - 4) * T; if (b < 8 * T || b > (CID.y - 4) * T || SOLIDO.has(tile(m, a, b)) || J.portais.some(q => Math.hypot(q.x - a, q.y - b) < 200)) continue; x = a; y = b; break; }
  if (x == null) return null; nv = nv || Math.max(1, nivelEm(m, y) + (Math.random() * 4 | 0) - 1); const p = { x, y, tipo, nv, fim: dura || W.regras.duraRasgo * entre(.7, 1.2) }; J.portais.push(p); return p;
}

/* criaturas */
function criarIni(tipo, x, y, nv, o = {}) {
  const b = W.inimigos[tipo]; if (!b) return null; const esc = num(b.escala, 1), s = pinta(b.arte, b.cor), hp = Math.max(1, Math.round(vidaIni(nv) * b.vida));
  const e = { tipo, b, x, y, x0: x, y0: y, nv, hp, max: hp, r: Math.max(6, s.width * esc * .4), esc, chefe: !!b.chefe, t: 0, nasce: b.chefe ? .9 : .5, cds: [], fase: 0, gira: Math.random() * TAU, dir: Math.random() < .5 ? 1 : -1, flash: 0, tonto: 0, fogo: 0, frio: 0, kx: 0, ky: 0, fila: [], ...o };
  e.cds = ataques(e).map(a => a.cd * entre(.4, 1)); J.ini.push(e); return e;
}
const ataques = e => { const f = e.b.fases; if (!f) return e.b.at; const h = e.hp / e.max; let k = 0; f.forEach((x, i) => { if (h <= x.ate) k = i; }); if (k !== e.fase) { e.fase = k; e.cds = f[k].at.map(a => a.cd * entre(.3, .8)); if (e.t > 1) { zona({ tipo: 'onda', x: e.x, y: e.y, r: 60, dur: .5, cor: VERMELHO }); numero(e.x, e.y - e.r - 8, 'Fase ' + (k + 1), '#ffb938', 1.5); } } return f[k].at; };
const chuta = (e, a, v, o = {}) => { if (J.t2.length < 600) J.t2.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: e.chefe ? 4.2 : 3.4, d: danoIni(e.nv) * e.b.dano * (e.chefe ? 1.35 : 1.1), nv: e.nv, t: 0, vida: e.chefe ? 4.2 : 2.8, ...o }); };
function disparar(e, a) {
  const p = J.p, m = Math.atan2(p.y - e.y, p.x - e.x), n = a.n;
  if (a.t === 'mira') for (let i = 0; i < n; i++) e.fila.push([i * .11, () => chuta(e, Math.atan2(p.y - e.y, p.x - e.x), a.v)]);
  else if (a.t === 'leque') for (let i = 0; i < n; i++) chuta(e, m + (n > 1 ? (i / (n - 1) - .5) * a.abre : 0), a.v);
  else if (a.t === 'anel') { const g0 = Math.random() * TAU; for (let i = 0; i < n; i++) chuta(e, g0 + i * TAU / n, a.v); }
  else if (a.t === 'espiral') { e.gira += a.giro; for (let i = 0; i < n; i++) chuta(e, e.gira + i * TAU / n, a.v); }
  else if (a.t === 'teia') { const s = e.dir = -e.dir; for (let i = 0; i < n; i++) chuta(e, i * TAU / n, a.v, { curva: s * .75 }); }
  else if (a.t === 'parede') { const vao = 1 + Math.random() * Math.max(1, n - 3) | 0; for (let i = 0; i < n; i++) if (n < 4 || i !== vao && i !== vao + 1) { const l = (i - (n - 1) / 2) * 13; chuta(e, m, a.v, { x: e.x - Math.sin(m) * l, y: e.y + Math.cos(m) * l }); } }
  else if (a.t === 'chuva') for (let i = 0; i < n; i++) zona({ tipo: 'aviso', x: p.x + (i ? entre(-75, 75) : 0), y: p.y + (i ? entre(-75, 75) : 0), r: 19, dur: 1.05, atraso: i * .12, d: danoIni(e.nv) * e.b.dano * 1.25, nv: e.nv, cor: VERMELHO });
  else if (a.t === 'investida') { e.prep = .55; e.inv = { a: m, v: a.v }; }
  else if (a.t === 'invoca' && J.ini.filter(x => x.dono === e).length < 6) for (let i = 0; i < n; i++) { const q = livre(e.x + entre(-40, 40), e.y + entre(-40, 40)); criarIni(a.q, q.x, q.y, e.nv, { dono: e, sala: e.sala, pouco: true }); }
}
function andarIni(e, vx, vy, dt) { const nx = e.x + vx * dt, ny = e.y + vy * dt; let ok = false; if (!bateE(nx, e.y, e.r)) { e.x = nx; ok = true; } if (!bateE(e.x, ny, e.r)) { e.y = ny; ok = true; } return ok; }
function moverIni(e, dt) {
  const p = J.p, d = Math.hypot(p.x - e.x, p.y - e.y) || 1, ux = (p.x - e.x) / d, uy = (p.y - e.y) / d; let vx = 0, vy = 0, v = e.b.vel; const mv = e.b.mov, alc = e.chefe ? 72 : 62;
  if (e.fora) { const h = Math.hypot(e.x0 - e.x, e.y0 - e.y); if (h > 12 && !e.chefe) { vx = (e.x0 - e.x) / h * v * .6; vy = (e.y0 - e.y) / h * v * .6; } }
  else if (mv === 'segue') { if (d > e.r + 7) { vx = ux * v; vy = uy * v; } }
  else if (mv === 'orbita') { const k = d > alc + 14 ? 1 : d < alc - 14 ? -.8 : 0; vx = ux * v * k - uy * v * e.dir * .8; vy = uy * v * k + ux * v * e.dir * .8; }
  else if (mv === 'foge') { const k = d > 95 ? 1 : d < 68 ? -1 : 0; vx = ux * v * k; vy = uy * v * k; if (!k) { vx = -uy * v * .5 * e.dir; vy = ux * v * .5 * e.dir; } }
  else if (mv === 'vaga') { e.gv = (e.gv ?? Math.random() * TAU) + entre(-2, 2) * dt; const h = Math.hypot(e.x0 - e.x, e.y0 - e.y); vx = Math.cos(e.gv) * v + (h > 45 ? (e.x0 - e.x) / h * v : 0); vy = Math.sin(e.gv) * v + (h > 45 ? (e.y0 - e.y) / h * v : 0); }
  else if (mv === 'pisca') { vx = ux * v * (d > 70 ? 1 : 0); vy = uy * v * (d > 70 ? 1 : 0); e.pc = (e.pc ?? entre(2, 4)) - dt; if (e.pc < 0) { e.pc = entre(2.6, 4.4); for (let i = 0; i < 8; i++) { const a = Math.random() * TAU, x = p.x + Math.cos(a) * 70, y = p.y + Math.sin(a) * 70; if (!bateE(x, y, e.r)) { faisca(e.x, e.y, e.b.cor, 8); e.x = x; e.y = y; e.nasce = .35; break; } } } }
  for (const o of J.ini) if (o !== e && Math.abs(o.x - e.x) < 14) { const q = dist(o, e), m = (o.r + e.r) * .75; if (q < m && q > .1) { vx += (e.x - o.x) / q * 22; vy += (e.y - o.y) / q * 22; } }
  if (!andarIni(e, vx, vy, dt)) e.dir = -e.dir; e.esq = p.x < e.x;
}
function ferir(e, mult, o = {}) {
  if (e.hp <= 0 || e.nasce > 0 && e.chefe && e.t < .5) return; const crit = Math.random() < critico(); let d = (o.fixo ?? danoBase() * mult) * entre(.92, 1.08) * (crit ? 1.8 : 1); if (mult >= 9999) d = e.hp;
  e.hp -= d; e.flash = .09; e.fora = false; J.cont = (J.cont || 0) + d; if (!o.quieto || d > 1) numero(e.x, e.y - e.r - 2, mil(Math.max(1, d)), crit ? '#ffd23f' : o.cor || '#ffffff', crit ? 1.35 : 1); Som.toca('acerto');
  if (o.empurra && !e.chefe) { const a = Math.atan2(e.y - J.p.y, e.x - J.p.x); e.kx += Math.cos(a) * o.empurra * 8; e.ky += Math.sin(a) * o.empurra * 8; } if (e.hp <= 0) morrerIni(e);
}
function morrerIni(e) {
  e.hp = 0; e.morto = true; faisca(e.x, e.y, e.b.cor, e.chefe ? 40 : 10, e.chefe ? 130 : 60); faisca(e.x, e.y, TINTA, 6); Som.toca('morte'); if (tem('fome')) curar(hpMax() * .04, false);
  const f = e.pouco ? .25 : 1, dg = J.m.tipo === 'masmorra', xp = xpIni(e.nv) * f * (e.chefe ? dg ? 26 : 14 : Math.max(.7, e.b.vida)) * (S.nivel > e.nv + 12 ? .25 : 1); S.feitos.mortes += e.pouco ? 0 : 1; premiar(xp, e.x, e.y); Historia();
  if (e.pouco) return; const pt = petAtivo(), faro = pt && petEsp(pt).dom === 'faro' ? petForca(pt) : 0, sx = () => entre(-10, 10), larga = o => J.chao.push({ x: e.x + sx(), y: e.y + sx(), t: 0, ...o }), ouro = Math.round((3 + e.nv * 1.1) * entre(.6, 1.4) * (e.chefe ? 12 : 1) * W.regras.ouro * (1 + faro * .2));
  if (ouro && (e.chefe || Math.random() < .6)) for (let i = 0; i < (e.chefe ? 6 : 1); i++) larga({ k: 'ouro', q: Math.max(1, Math.round(ouro / (e.chefe ? 6 : 1))) }); if (Math.random() < .09 || e.chefe) larga({ k: 'vida' }); if (Math.random() < .07 || e.chefe) larga({ k: 'mana' });
  const q = W.regras.achados * (1 + faro * .06); if (!e.chefe) { if (Math.random() < .085 * q) larga({ k: 'item', i: criarItem(e.nv) }); if (Math.random() < .006 * q) larga({ k: 'item', i: criarOvo() }); return; }
  for (let i = 0; i < Math.max(1, Math.round(2 * Math.min(q, 5))); i++) larga({ k: 'item', i: criarItem(e.nv + 1, { rar: Math.max(1, rarSorteada(1)) }) }); if (Math.random() < .3 * q) larga({ k: 'item', i: criarOvo() }); J.t2 = []; J.treme = .6; J.chefe = null; for (const x of J.ini) if (x.dono === e) x.hp = 0, x.morto = true;
  if (e.guarda != null) { const novo = !S.selos[e.guarda]; S.selos[e.guarda] = true; J.mundo.guardas[e.guarda].volta = 180; letreiro(novo ? 'Selo conquistado' : e.b.n + ' caiu', W.regioes[e.guarda].n); Historia(); }
  if (dg && e.sala?.chefe) { const M = W.masmorras[J.m.id]; S.feitos.rasgos++; if (Math.random() < Math.min(1, .28 * q) && W.unicos[M.premio]) larga({ k: 'item', i: criarItem(e.nv, { unico: M.premio }) }); if (M.final) S.feitos.final++; J.m.saida = { x: e.x, y: e.y + 24 }; Object.assign(J.m.saida, livre(e.x, e.y + 24)); letreiro(M.final ? 'A história está inteira' : 'Rasgo fechado', M.final ? 'A Rasura foi vencida. O mundo aberto continua.' : 'Pegue os achados e saia pelo portal'); Historia(); salvar(); }
}
function premiar(xp, x, y) { const n = ganharXp(xp); if (n) { numero(J.p.x, J.p.y - 24, 'Nível ' + S.nivel, '#ffd23f', 1.8); zona({ tipo: 'onda', x: J.p.x, y: J.p.y, r: 46, dur: .6, cor: '#ffd23f' }); Som.toca('nivel'); const k = CAPITULOS.findIndex(c => c > S.nivel - n && c <= S.nivel); toast(k > 0 ? `Nova magia: ${G().magias[k].n}!` : `Nível ${S.nivel}! Você tem ${S.pontos} pontos para distribuir.`); hudTudo(); } }
function machucar(d, nv, de) {
  const p = J.p; if (p.inv > 0 || p.morto || S.adm.imortal) return; d = Math.max(1, d * (1 - reduz(nv)) * S.adm.dif); S.hp -= d; p.inv = .22; p.dor = .25; J.treme = Math.max(J.treme, .12); numero(p.x, p.y - 14, '-' + mil(d), '#ff6b82', 1.1); Som.toca('dano');
  if (tem('revide')) for (let i = 0; i < 10; i++) tiro({ a: i * TAU / 10, v: 120, d: .8, vida: .6 });
  if (S.hp <= 0) { if (tem('cova') && !(p.cova > 0)) { p.cova = 60; S.hp = hpMax() * .35; p.inv = 2; toast('A Mortalha do Coveiro segurou o golpe.'); return; } cair(); }
}
function cair() { const p = J.p; S.hp = 0; p.morto = true; S.feitos.quedas++; faisca(p.x, p.y, G().cor, 30, 90); const perde = Math.round(S.ouro * W.regras.perdaOuro / 100); telaQueda(perde); }

/* mira e controles */
function alvo(max) { let m = null, d = max; for (const e of J.ini) { if (e.fora || e.nasce > .3) continue; const q = dist(e, J.p) - e.r; if (q < d) { d = q; m = e; } } return m; }
function mira(e) { if (J.mirando != null) return J.mirando; if (J.rato.usa) return Math.atan2(J.rato.y - J.p.y + 3, J.rato.x - J.p.x); return e ? Math.atan2(e.y - J.p.y + 3, e.x - J.p.x) : J.p.ult ?? Math.PI / 2; }
function pocao(k) { const max = k === 'vida' ? hpMax() : mpMax(), at = k === 'vida' ? S.hp : S.mp; if (J.p.morto || J.pausa) return; if (!S.poc[k]) { Som.toca('erro'); return toast('Suas poções acabaram. A Loja vende mais.'); } if (at >= max) return; S.poc[k]--; if (k === 'vida') curar(max * .45); else { S.mp = Math.min(max, S.mp + max * .55); numero(J.p.x, J.p.y - 16, 'mana', '#6fa8ff'); } Som.toca('cura'); }

/* um passo do tempo */
function atualizar(dt) {
  J.t += dt; const p = J.p, m = J.m; for (const k of ['treme', 'lampejo', 'parado']) J[k] = Math.max(0, J[k] - dt); for (const k of ['inv', 'dor', 'repete', 'regen', 'cova', 'tiro']) p[k] = Math.max(0, (p[k] || 0) - dt); for (let i = 0; i < 4; i++) p.cd[i] = Math.max(0, p.cd[i] - dt);
  for (const n of J.nums) { n.v -= dt; n.y -= 22 * dt; } J.nums = J.nums.filter(n => n.v > 0); for (const f of J.part) { f.v -= dt; f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .94; f.vy *= .94; } J.part = J.part.filter(f => f.v > 0); if (p.morto) return;
  // jogador
  const K = J.tecla; let mx = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0), my = (K.s || K.arrowdown ? 1 : 0) - (K.w || K.arrowup ? 1 : 0); if (J.mov) { mx = J.mov.x; my = J.mov.y; } const ml = Math.hypot(mx, my); if (ml > 1) { mx /= ml; my /= ml; } J.andando = ml > .15 ? Math.atan2(my, mx) : null;
  if (p.corre) { const c = p.corre; for (let i = 0; i < 3; i++) { const x = p.x + Math.cos(c.a) * 340 * dt / 3, y = p.y + Math.sin(c.a) * 340 * dt / 3; if (!bate(x, y)) { p.x = x; p.y = y; } } faisca(p.x, p.y, '#dfe5f5', 2, 20); ganhaMana(apagar(p.x, p.y, 16) * 2.5); for (const e of perto(p.x, p.y, 16)) if (!c.hits.has(e)) { c.hits.add(e); ferir(e, c.m.poder, { empurra: 25 }); } if ((c.t -= dt) <= 0) p.corre = null; }
  else if (ml > .15) { const v = passo() * dt; if (!bate(p.x + mx * v, p.y)) p.x += mx * v; if (!bate(p.x, p.y + my * v)) p.y += my * v; if (S.adm.atravessa) { p.x = lim(p.x, 10, m.w * T - 10); p.y = lim(p.y, 10, m.h * T - 10); } p.passo += dt * 8 * S.adm.vel ** .3; if (Math.abs(mx) > Math.abs(my) * .9) { p.lado = 'lado'; p.esq = mx < 0; } else p.lado = my < 0 ? 'cima' : 'baixo'; p.ult = Math.atan2(my, mx); } else p.passo = 0;
  J.rastroT = (J.rastroT || 0) - dt; if (J.rastroT <= 0) { J.rastroT = .1; J.rastro.push({ x: p.x, y: p.y, hp: S.hp }); if (J.rastro.length > 30) J.rastro.shift(); }
  const cid = naCidade(p.x, p.y), calmo = !J.ini.some(e => !e.fora); S.hp = Math.min(hpMax(), S.hp + dt * (hpMax() * .004 + attr('vigor') * .06) * (tem('broto') ? 4 : 1) * (calmo ? 3 : 1) + (p.regen > 0 ? hpMax() * .03 * dt : 0)); S.mp = Math.min(mpMax(), S.mp + dt * (3.2 + attr('espirito') * .16) * (calmo ? 1.6 : 1));
  // ataque
  const e0 = alvo(G().alcance * arma().alcance * (G().ataque === 'corte' ? 1.1 : 1)), quer = J.mirando != null || J.rato.on || (Op.auto && e0 && !J.rato.usa) || K[' ']; if (quer && p.tiro <= 0 && !cid) { const a = mira(e0); p.tiro = 1 / ritmo(); p.ult2 = a; p.golpe = .12; atacar(a); if (tem('dobro') && Math.random() < .2) J.ecos.push({ t: .08, x: p.x, y: p.y, a }); } p.golpe = Math.max(0, (p.golpe || 0) - dt);
  for (const c of J.ecos) if ((c.t -= dt) <= 0) { c.fim = true; const x = p.x, y = p.y; if (G().ataque === 'eco') { p.x = c.x; p.y = c.y; } atacar(c.a, .55); p.x = x; p.y = y; } J.ecos = J.ecos.filter(c => !c.fim);
  tirosMeus(dt); zonasPasso(dt); aliadosPasso(dt); petPasso(dt); if (J.parado <= 0) { inimigosPasso(dt); tirosDeles(dt); } J.ini = J.ini.filter(e => !e.morto && !e.sumiu); achadosPasso(dt); lugarPasso(dt, cid);
}
function tirosMeus(dt) {
  for (const b of J.t1) {
    b.t += dt; const p = J.p; if (b.volta && b.t > b.volta) { if (!b.voltou) { b.voltou = true; b.hits.clear(); } const a = Math.atan2(p.y - b.y, p.x - b.x), v = 210; b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; if (dist(b, p) < 9) b.fim = true; }
    if (b.guia) { let m = null, d = 90; for (const e of J.ini) if (!e.fora && !b.hits.has(e)) { const q = dist(e, b); if (q < d) { d = q; m = e; } } if (m) { const v = Math.hypot(b.vx, b.vy), a = Math.atan2(b.vy, b.vx), n = a + lim(dAng(Math.atan2(m.y - b.y, m.x - b.x), a), -b.guia * dt, b.guia * dt); b.vx = Math.cos(n) * v; b.vy = Math.sin(n) * v; } }
    b.x += b.vx * dt; b.y += b.vy * dt; if (b.t > b.vida * (b.volta ? 2 : 1) || !b.volta && b.forma !== 'lua' && TAPA.has(tile(J.m, b.x, b.y + 3))) { b.fim = true; faisca(b.x, b.y, b.cor, 1, 20); if (b.palavra) explodeLetra(b); } if (b.apaga) ganhaMana(apagar(b.x, b.y, b.r) * 1.5); if (b.fim) continue;
    for (const e of J.ini) if (!e.fora && !e.morto && !b.hits.has(e) && (e.x - b.x) ** 2 + (e.y - b.y) ** 2 < (e.r + b.r) ** 2) { b.hits.add(e); ferir(e, b.d, { fixo: b.fixo }); faisca(b.x, b.y, b.cor, 2); if (b.palavra) explodeLetra(b); if (b.fura-- <= 0) { b.fim = true; break; } }
  } J.t1 = J.t1.filter(b => !b.fim);
}
function explodeLetra(b) { const [n, f] = b.palavra; b.palavra = null; const cor = { FOGO: '#ff7a2f', GELO: '#5ac8ff', RAIO: '#ffd23f' }[n]; zona({ tipo: 'palavrinha', texto: n, x: b.x, y: b.y, r: 30, dur: .6, cor }); const l = ferirArea(b.x, b.y, 30, b.d * .7, { cor }); if (f) l.forEach(f); else raio(b.x, b.y, Math.random() * TAU, b.d, 10, 3, new Set(l)); if (!f) for (const e of perto(b.x, b.y, 75).slice(0, 4)) if (!l.includes(e)) { ferir(e, b.d * .7, { cor }); zona({ tipo: 'fio', x: b.x, y: b.y, x2: e.x, y2: e.y, dur: .2, cor }); } }
function lentidao(x, y) { for (const z of J.zonas) if (z.tipo === 'lenta' && Math.hypot(z.x - x, z.y - y) < z.r) return .22; return 1; }
function tirosDeles(dt) {
  const p = J.p, muros = J.zonas.filter(z => z.tipo === 'muro' && z.t > 0), pt = petAtivo(), escudo = pt && petEsp(pt).dom === 'escudo';
  for (const b of J.t2) {
    const f = lentidao(b.x, b.y) * dt; b.t += f; if (b.curva) { const c = Math.cos(b.curva * f), s = Math.sin(b.curva * f), vx = b.vx; b.vx = vx * c - b.vy * s; b.vy = vx * s + b.vy * c; } b.x += b.vx * f; b.y += b.vy * f;
    if (b.t > b.vida || TAPA.has(tile(J.m, b.x, b.y)) || J.m.tipo === 'mundo' && naCidade(b.x, b.y)) { b.fim = true; continue; } if (muros.some(z => Math.hypot(z.x - b.x, z.y - b.y) < z.r + b.r)) { b.fim = true; faisca(b.x, b.y, '#efe6cf', 2); continue; }
    if (escudo && !(p.pet.cd > 0) && Math.hypot(b.x - p.pet.x, b.y - p.pet.y) < 15) { b.fim = true; p.pet.cd = Math.max(.12, .9 / petForca(pt)); faisca(b.x, b.y, petEsp(pt).cor, 4); continue; }
    if ((b.x - p.x) ** 2 + (b.y - p.y - 1) ** 2 < (b.r + 3.6) ** 2) { if (p.inv <= 0) machucar(b.d, b.nv); if (!p.corre) b.fim = true; }
  } J.t2 = J.t2.filter(b => !b.fim);
}
function inimigosPasso(dt) {
  const p = J.p; for (const e of [...J.ini]) {
    if (e.morto) continue; e.flash = Math.max(0, e.flash - dt); if (e.nasce > 0) { e.nasce -= dt; e.t += dt; continue; } const d = dist(e, p); if (!e.chefe && J.m.tipo === 'mundo' && d > 380) { e.sumiu = true; continue; }
    const longe = e.chefe ? J.m.tipo === 'mundo' ? 210 : 999 : 200; if (S.adm.invisivel || d > longe || e.fora && d > (e.chefe ? 120 : 150)) { e.fora = true; if (e.chefe) { e.hp = Math.min(e.max, e.hp + e.max * .05 * dt); if (J.chefe === e) J.chefe = null; } } else if (e.fora) e.fora = false; if (e.chefe && !e.fora && J.chefe !== e) { J.chefe = e; Som.toca('chefe'); letreiro(e.b.n, `Nível ${e.nv}`); }
    if (e.fogo > 0) { e.fogo -= dt; e.ft = (e.ft || 0) - dt; if (e.ft <= 0) { e.ft = .5; ferir(e, .22, { cor: '#ff9a4a' }); if (e.morto) continue; } } if (e.frio > 0) e.frio -= dt; if (e.tonto > 0) { e.tonto -= dt; continue; }
    const f = dt * lentidao(e.x, e.y) * (e.frio > 0 ? .55 : 1); e.t += f; if (Math.abs(e.kx) + Math.abs(e.ky) > 4) { andarIni(e, e.kx, e.ky, dt); e.kx *= .84; e.ky *= .84; }
    if (e.prep > 0) { e.prep -= f; if (e.prep <= 0) e.carga = .5; } else if (e.carga > 0) { e.carga -= f; if (!andarIni(e, Math.cos(e.inv.a) * e.inv.v, Math.sin(e.inv.a) * e.inv.v, f)) e.carga = 0; faisca(e.x, e.y + e.r * .6, '#fbf7ea', 1, 20); } else moverIni(e, f); if (e.fora) continue;
    if (d < e.r + 4) machucar(danoIni(e.nv) * e.b.dano * (e.carga > 0 ? 1.5 : .8), e.nv);
    for (const q of e.fila) if ((q[0] -= f) <= 0) { q[1](); q.fim = true; } if (e.fila.length) e.fila = e.fila.filter(q => !q.fim); if (!(e.prep > 0 || e.carga > 0)) { const at = ataques(e); at.forEach((a, i) => { e.cds[i] = (e.cds[i] ?? a.cd) - f; if (e.cds[i] <= 0) { e.cds[i] = a.cd * entre(.9, 1.15); disparar(e, a); } }); }
  }
}
function zonasPasso(dt) {
  const p = J.p; for (const z of [...J.zonas]) {
    if (z.atraso > 0) { z.atraso -= dt; continue; } if (z.tipo === 'aviso' && J.parado > 0) continue; z.t += dt; if (z.segue) { z.x = p.x; z.y = p.y; }
    if (z.tipo === 'redoma') ganhaMana(apagar(z.x, z.y, z.r)); if (z.tipo === 'orbita') for (let i = 0; i < 6; i++) { const a = z.t * 3.4 + i * TAU / 6; apagar(z.x + Math.cos(a) * z.r, z.y + Math.sin(a) * z.r, 6); } if (z.tipo === 'poco') for (const e of perto(z.x, z.y, z.r)) { const d = dist(e, z) || 1; if (d > 5) andarIni(e, (z.x - e.x) / d * (e.chefe ? 12 : 85), (z.y - e.y) / d * (e.chefe ? 12 : 85), dt); }
    if (z.cada && (z.prox -= dt) <= 0) { z.prox = z.cada; if (z.tipo === 'redoma' || z.tipo === 'poco') ferirArea(z.x, z.y, z.r * (z.tipo === 'poco' ? .6 : 1), z.d * (z.tipo === 'redoma' ? .5 : 1)); if (z.tipo === 'orbita') { const l = perto(z.x, z.y, z.r + 7); for (const e of l) ferir(e, z.d * .7); } if (z.tipo === 'aurora') { curar(hpMax() * .009, false); const l = new Set(); for (let i = 0; i < 6; i++) naLinha(z.x, z.y, z.t * 1.5 + i * TAU / 6, z.r, 5, e => l.add(e)); for (const e of l) ferir(e, z.d); } if (z.tipo === 'constelacao') { const l = new Set(); z.pts.forEach((a, i) => { const b = z.pts[(i + 1) % 5]; naLinha(a.x, a.y, Math.atan2(b.y - a.y, b.x - a.x), Math.hypot(b.x - a.x, b.y - a.y), 5, e => l.add(e)); }); for (const e of l) ferir(e, z.d); } }
    if (z.pancada && !z.bateu && z.t >= (z.tipo === 'espinhos' ? .15 : z.dur * .8)) { z.bateu = true; ferirArea(z.x, z.y, z.r, z.pancada); if (z.tipo !== 'espinhos') { faisca(z.x, z.y, z.cor, 10, 90); J.treme = Math.max(J.treme, .12); Som.toca('morte'); } }
    if (z.t >= z.dur) { z.fimz = true; if (z.tipo === 'aviso') { faisca(z.x, z.y, VERMELHO, 8, 70); if (Math.hypot(p.x - z.x, p.y - z.y) < z.r + 2) machucar(z.d, z.nv); } if (z.tipo === 'poco') { ferirArea(z.x, z.y, z.r, z.fim); zona({ tipo: 'onda', x: z.x, y: z.y, r: z.r, dur: .4, cor: z.cor }); J.treme = .25; } }
  } J.zonas = J.zonas.filter(z => !z.fimz);
}
function aliadosPasso(dt) {
  for (const a of J.aliados) { a.t += dt; a.cd -= dt; let m = null, d = 170; for (const e of J.ini) if (!e.fora) { const q = dist(e, a) - e.r; if (q < d) { d = q; m = e; } } const q = m || J.p, k = dist(q, a) || 1; if (a.vel && k > (m ? a.alc * .7 + m.r : 24)) { const nx = a.x + (q.x - a.x) / k * a.vel * dt, ny = a.y + (q.y - a.y) / k * a.vel * dt; if (!TAPA.has(tile(J.m, nx, a.y))) a.x = nx; if (!TAPA.has(tile(J.m, a.x, ny))) a.y = ny; a.esq = q.x < a.x; } if (m && d < a.alc && a.cd <= 0) { a.cd = a.rit; if (a.raio) raio(a.x, a.y - 5, Math.atan2(m.y - a.y, m.x - a.x), a.d, a.alc + 20, 1); else if (a.area) { ferirArea(m.x, m.y, a.area, a.d); zona({ tipo: 'onda', x: m.x, y: m.y, r: a.area, dur: .3 }); J.treme = .1; } else { ferir(m, a.d); zona({ tipo: 'onda', x: m.x, y: m.y, r: 10, dur: .15 }); } } if (dist(a, J.p) > 230 && a.vel) { a.x = J.p.x; a.y = J.p.y; } }
  J.aliados = J.aliados.filter(a => a.t < a.vida);
}
function petPasso(dt) {
  const pt = petAtivo(); if (!pt) return; const p = J.p, q = p.pet, k = Math.hypot(p.x - q.x, p.y - q.y); if (k > 160) { q.x = p.x; q.y = p.y; } else if (k > 18) { q.x += (p.x - q.x) * dt * 3; q.y += (p.y - q.y) * dt * 3; q.esq = p.x < q.x; } q.cd -= dt; if (q.cd > 0) return; const dom = petEsp(pt).dom, f = petForca(pt), e = alvo(130);
  if (dom === 'ataque') { if (e) { q.cd = 1; const a = Math.atan2(e.y - q.y, e.x - q.x); J.t1.push({ x: q.x, y: q.y, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, r: 4, vida: 1, t: 0, fura: 0, d: 0, fixo: (6 + pt.nv * 1.9) * f, cor: petEsp(pt).cor, forma: pt.esp === 'estrelim' ? 'estrela' : 'gota', guia: pt.esp === 'estrelim' ? 6 : 0, hits: new Set() }); } else q.cd = .2; }
  else if (dom === 'cura') { q.cd = 4; if (S.hp < hpMax()) { curar(hpMax() * .025 * f); faisca(q.x, q.y, '#4fd07a', 5, 30); } } else if (dom === 'mana') { q.cd = 3; if (S.mp < mpMax()) { ganhaMana(mpMax() * .045 * f); faisca(q.x, q.y, '#6fa8ff', 5, 30); } }
}
function achadosPasso(dt) {
  const p = J.p, pt = petAtivo(), ima = pt && petEsp(pt).dom === 'faro' ? 60 + 15 * petForca(pt) : 34; for (const c of J.chao) { c.t += dt; const d = dist(c, p), quer = c.k !== 'item' || !cheia(); if (quer && d < ima && c.t > .35) { c.x += (p.x - c.x) / d * 150 * dt; c.y += (p.y - c.y) / d * 150 * dt; } if (d < 11 && c.t > .3) { if (c.k === 'ouro') { S.ouro += c.q; numero(c.x, c.y - 8, '+' + c.q, '#ffd23f', .8); Som.toca('ouro'); } else if (c.k === 'item') { if (!quer) { if (!(J.avisoCheio > J.t)) { J.avisoCheio = J.t + 5; toast('Mochila cheia.'); } continue; } S.mochila.push(c.i); numero(p.x, p.y - 20, c.i.n, RARIDADES[c.i.rar][1], .9); Som.toca('item'); J.novo = true; hudTudo(); } else { if (S.poc[c.k] >= 9) { if (c.t < 40) continue; } else { S.poc[c.k]++; Som.toca('item'); } } c.fim = true; } else if (c.t > 90) c.fim = true; } J.chao = J.chao.filter(c => !c.fim);
}
function lugarPasso(dt, cid) {
  const m = J.m, p = J.p; for (const q of J.portais) q.fim -= dt; J.portais = J.portais.filter(q => q.fim > 0); J.rt = (J.rt ?? 2) - dt; if (J.rt <= 0) { J.rt = 3; if (J.portais.length < W.regras.rasgos) { const n = abrirRasgo(); if (n && m.tipo === 'mundo' && J.t > 20 && dist(n, p) < 500) toast(`Um rasgo se abriu por perto: ${W.masmorras[n.tipo].n}, nível ${n.nv}.`); } }
  if (m.tipo === 'mundo') {
    for (const q of m.guardas) { if (q.volta > 0) { q.volta -= dt; continue; } const d = dist(q, p); if (d < 300 && !J.ini.some(e => e.guarda === q.r)) { const R = W.regioes[q.r]; criarIni(R.guarda, q.x, q.y, R.nv[1], { guarda: q.r, fora: true, chefe: true }); } }
    const r = cid ? -1 : regiaoEm(m, p.x / T | 0, p.y / T | 0), nome = cid ? 'Lombada' : W.regioes[r].n; if (nome !== J.lugar) { if (J.lugar !== '') letreiro(nome, cid ? 'Aqui ninguém fere você' : `Níveis ${W.regioes[r].nv.join(' a ')}`); J.lugar = nome; if (r >= 0 && !S.viagem.includes(r)) S.viagem.push(r); }
    J.st = (J.st || 0) - dt; if (!cid && J.st <= 0) { J.st = .6; const perto2 = J.ini.filter(e => !e.chefe && dist(e, p) < 330).length; if (perto2 < W.regras.inimigos) for (let i = 0; i < 12; i++) { const a = Math.random() * TAU, d = Math.hypot(Math.cos(a) * J.vw, Math.sin(a) * J.vh) * .5 + entre(20, 70), x = p.x + Math.cos(a) * Math.min(d, 290), y = p.y + Math.sin(a) * Math.min(d, 290); if (y < 60 || y > (CID.y - 3) * T || bateE(x, y, 8) || m.guardas.some(g => dist(g, { x, y }) < 130)) continue; const R = W.regioes[regiaoEm(m, x / T | 0, y / T | 0)], n = 1 + Math.random() * 3 | 0, tp = sorteio(R.bichos), nv = nivelEm(m, y); for (let k = 0; k < n; k++) { const u = x + entre(-22, 22), v = y + entre(-22, 22); if (!bateE(u, v, 7)) criarIni(tp, u, v, Math.max(1, nv + (Math.random() * 3 | 0) - 1), { fora: true }); } break; } }
  } else for (const s of m.salas) if (!s.viu || s.chefe && !s.nasceu) {
    const dx = p.x / T, dy = p.y / T, marg = s.chefe ? -3 : 1; if (dx < s.x - marg || dy < s.y - marg || dx > s.x + s.w + marg || dy > s.y + s.h + marg) continue; s.viu = true; J.mapaImg = null; const M = W.masmorras[m.id], cx = (s.x + s.w / 2) * T, cy = (s.y + s.h / 2) * T;
    if (s.chefe) { s.nasceu = true; criarIni(M.chefe, cx, cy, m.nv, { sala: s, chefe: true }); continue; } if (s.bau) J.chao.push({ x: cx, y: cy, t: 0, k: 'item', i: criarItem(m.nv + 1, { rar: rarSorteada(1.5) }) }, { x: cx + 12, y: cy, t: 0, k: 'ouro', q: Math.round(15 + m.nv * 5) });
    const n = (s.bau ? 2 : 4) + (Math.random() * 4 | 0); for (let i = 0; i < n; i++) for (let k = 0; k < 10; k++) { const x = (s.x + entre(1, s.w - 1)) * T, y = (s.y + entre(1, s.h - 1)) * T; if (!bateE(x, y, 8) && Math.hypot(x - p.x, y - p.y) > 62) { criarIni(sorteio(M.bichos), x, y, m.nv, { nasce: .8 }); break; } }
  }
  // o que dá para fazer aqui
  let op = null; if (m.tipo === 'mundo') { for (const q of J.portais) if (dist(q, p) < 24) op = { r: 'Entrar', k: 'rasgo', q }; for (const q of m.postos) if (dist(q, p) < 26) op = { r: q.n, k: q.id }; } else { if (m.saida && dist(m.saida, p) < 20) op = { r: 'Sair', k: 'sair' }; } if (J.op?.r !== op?.r || J.op?.q !== op?.q) { J.op = op; botaoAgir(); }
}
function Historia() { const h = PASSOS_HIST[S.hist]; if (h && h[2](S) >= h[3]) { S.hist++; const p = xpProx(S.nivel) * .6; toast(`${h[0]}: concluído!`); S.ouro += 50 * S.hist; premiar(p); hudTudo(); } }

/* desenho */
const tela = document.getElementById('tela'), Q = tela.getContext('2d', { alpha: false });
function tamanho() { const w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1, min = Math.min(w, h) * dpr; J.R = dpr >= 2 ? 2 : Math.max(1, Math.round(min / 235)); const e = dpr >= 2 ? Math.max(1, min / 420) : 1; tela.width = Math.ceil(w * dpr / e); tela.height = Math.ceil(h * dpr / e); tela.style.width = w + 'px'; tela.style.height = h + 'px'; J.vw = tela.width / J.R; J.vh = tela.height / J.R; J.porCss = J.vw / w; }
const paraMundo = (cx, cy) => ({ x: J.camx + cx * J.porCss, y: J.camy + cy * J.porCss });
function desenhar() {
  const p = J.p, m = J.m, R = J.R, q = Q; if (!p || !m) return; let cx = p.x, cy = p.y; if (J.ed) { cx = J.ed.x; cy = J.ed.y; J.cam = { x: cx, y: cy }; } else if (J.rato.usa && !J.pausa) { cx += lim((J.rato.cx * J.porCss - J.vw / 2) * .12, -30, 30); cy += lim((J.rato.cy * J.porCss - J.vh / 2) * .12, -30, 30); } J.cam ||= { x: cx, y: cy }; J.cam.x += (cx - J.cam.x) * .18; J.cam.y += (cy - J.cam.y) * .18;
  let ox = J.cam.x - J.vw / 2, oy = J.cam.y - J.vh / 2; if (J.treme > 0 && !Op.calmo) { ox += entre(-3, 3) * J.treme * 3; oy += entre(-3, 3) * J.treme * 3; } ox = Math.round(ox * R) / R; oy = Math.round(oy * R) / R; J.camx = ox; J.camy = oy;
  q.setTransform(1, 0, 0, 1, 0, 0); q.fillStyle = m.tipo === 'mundo' ? '#25264d' : mistura(m.cor.parede, '#000000', .5); q.fillRect(0, 0, tela.width, tela.height); q.imageSmoothingEnabled = false; q.setTransform(R, 0, 0, R, -ox * R, -oy * R); const B = BLOCO * T;
  for (let by = Math.floor(oy / B); by <= Math.floor((oy + J.vh) / B); by++) for (let bx = Math.floor(ox / B); bx <= Math.floor((ox + J.vw) / B); bx++) if (bx >= 0 && by >= 0 && bx * BLOCO < m.w && by * BLOCO < m.h) q.drawImage(bloco(m, bx, by), bx * B, by * B);
  const ve = (o, f = 40) => o.x > ox - f && o.y > oy - f && o.x < ox + J.vw + f && o.y < oy + J.vh + f, sombra = (x, y, r) => { q.fillStyle = 'rgba(26,24,48,.28)'; q.beginPath(); q.ellipse(x, y, r, r * .38, 0, 0, TAU); q.fill(); }, spr = (c, x, y, e = 1, esq = false, sy = 1) => { const w = c.width * e, h = c.height * e * sy; if (esq) { q.save(); q.translate(x, 0); q.scale(-1, 1); q.drawImage(c, -w / 2, y - h, w, h); q.restore(); } else q.drawImage(c, x - w / 2, y - h, w, h); }, rot = (t, x, y, cor = '#fff', s = 7) => { q.font = `700 ${s}px Texto, sans-serif`; q.textAlign = 'center'; q.lineWidth = 2; q.lineJoin = 'round'; q.strokeStyle = TINTA; q.strokeText(t, x, y); q.fillStyle = cor; q.fillText(t, x, y); }; J.des = { q, sombra, spr, rot };
  for (const z of J.zonas) if (!(z.atraso > 0) && BAIXO.has(z.tipo)) desenhaZona(q, z);
  if (m.tipo === 'mundo') { for (const o of m.postos) if (ve(o)) posto(q, o); for (const o of J.portais) if (ve(o)) { rasgo(q, o.x, o.y, W.masmorras[o.tipo].cor, 1); rot(`Nv ${o.nv}`, o.x, o.y - 27, o.nv > S.nivel + 4 ? '#ff8a9a' : '#fff'); } } else if (m.saida) { rasgo(q, m.saida.x, m.saida.y, '#ffffff', 1); rot('Sair', m.saida.x, m.saida.y - 27); }
  for (const c of J.chao) if (ve(c)) { const y = c.y + Math.sin(J.t * 4 + c.x) * 1.2; sombra(c.x, c.y + 5, 4); if (c.k === 'ouro') { q.fillStyle = TINTA; q.fillRect(c.x - 3, y - 3, 6, 7); q.fillStyle = '#ffc81f'; q.fillRect(c.x - 2, y - 2, 4, 5); q.fillStyle = '#fff2a8'; q.fillRect(c.x - 1, y - 1, 1, 3); } else if (c.k === 'item') { const cor = RARIDADES[c.i.rar][1]; if (c.i.rar > 1) { q.globalAlpha = .4; q.fillStyle = cor; q.fillRect(c.x - 2, y - 32, 4, 32); q.globalAlpha = 1; } c.im ||= iconeItem(c.i); spr(c.im, c.x, y + 6); } else spr(pinta('pvida', c.k === 'vida' ? '#e23b57' : '#3f7ff0'), c.x, y + 6, .8); }
  const lista = [...J.ini.filter(e => ve(e, 60)).map(e => [e.y + e.r, () => desenhaIni(q, e)]), ...J.aliados.map(a => [a.y + 6, () => { sombra(a.x, a.y + 6, 6 * (a.escala || 1)); q.globalAlpha = Math.min(1, (a.vida - a.t) * 1.5); spr(pinta(a.arte, a.cor), a.x, a.y + 7 + Math.abs(Math.sin(a.t * 9)) * -1.5, a.escala || 1, a.esq); q.globalAlpha = 1; }]), [p.y + 8, () => desenhaEu(q)]]; const pt = petAtivo(); if (pt) lista.push([p.pet.y + 6, () => { sombra(p.pet.x, p.pet.y + 7, 5); spr(pinta(petEsp(pt).arte, petEsp(pt).cor), p.pet.x, p.pet.y + 6 - Math.abs(Math.sin(J.t * 5)) * 2, 1, p.pet.esq); }]); lista.sort((a, b) => a[0] - b[0]).forEach(l => l[1]());
  for (const z of J.zonas) if (!(z.atraso > 0) && !BAIXO.has(z.tipo)) desenhaZona(q, z);
  for (const b of J.t1) if (ve(b)) desenhaTiro(q, b);
  for (const b of J.t2) if (ve(b)) { q.fillStyle = TINTA; q.beginPath(); q.arc(b.x, b.y, b.r + 1.2, 0, TAU); q.fill(); q.fillStyle = J.parado > 0 ? '#9fb3bd' : VERMELHO; q.beginPath(); q.arc(b.x, b.y, b.r, 0, TAU); q.fill(); q.fillStyle = '#ffe3ea'; q.beginPath(); q.arc(b.x, b.y, b.r * .45, 0, TAU); q.fill(); }
  for (const f of J.part) { q.fillStyle = f.cor; q.fillRect(f.x - 1, f.y - 1, 2, 2); } for (const n of J.nums) { q.globalAlpha = Math.min(1, n.v * 3); rot(n.t, n.x, n.y, n.cor, 7 * n.g); } q.globalAlpha = 1;
  q.setTransform(1, 0, 0, 1, 0, 0); if (J.parado > 0) { q.fillStyle = 'rgba(25,179,162,.16)'; q.fillRect(0, 0, tela.width, tela.height); } if (p.dor > 0) { q.fillStyle = `rgba(255,47,94,${p.dor * .7})`; q.fillRect(0, 0, tela.width, tela.height); } if (J.lampejo > 0) { q.fillStyle = `rgba(255,255,255,${J.lampejo * 1.5})`; q.fillRect(0, 0, tela.width, tela.height); }
  setas(q);
}
function setas(q) { // aponta rasgos e o objetivo fora da tela
  if (J.pausa) return; const l = []; if (J.m.tipo === 'mundo' && !naCidade(J.p.x, J.p.y)) { const r = J.portais.map(o => [dist(o, J.p), o]).sort((a, b) => a[0] - b[0])[0]; if (r) l.push([r[1], W.masmorras[r[1].tipo].cor, `Nv ${r[1].nv}`]); const g0 = J.m.guardas.find(o => !S.selos[o.r]); if (g0 && S.hist >= 2) l.push([g0, '#ffc81f', 'Guardião']); }
  for (const [o, cor, t] of l) { const x = (o.x - J.camx) * J.R, y = (o.y - J.camy) * J.R, w = tela.width, h = tela.height; if (x > 0 && y > 0 && x < w && y < h) continue; const a = Math.atan2(y - h / 2, x - w / 2), k = Math.min((w / 2 - 22 * J.R) / Math.abs(Math.cos(a) || .001), (h / 2 - 74 * J.R) / Math.abs(Math.sin(a) || .001)), px = w / 2 + Math.cos(a) * k, py = h / 2 + Math.sin(a) * k; q.save(); q.translate(px, py); q.scale(J.R, J.R); q.save(); q.rotate(a); q.fillStyle = TINTA; q.beginPath(); q.moveTo(10, 0); q.lineTo(-5, -8); q.lineTo(-5, 8); q.fill(); q.fillStyle = cor; q.beginPath(); q.moveTo(7, 0); q.lineTo(-3, -5); q.lineTo(-3, 5); q.fill(); q.restore(); J.des.rot(t, 0, 16); q.restore(); }
}
function desenhaEu(q) {
  const p = J.p, D = J.des; if (p.morto) return; D.sombra(p.x, p.y + 8, 6); if (p.inv > 0 && p.inv < .25 && !p.corre && Math.sin(J.t * 60) > 0) q.globalAlpha = .5; const f = p.passo ? 1 + (Math.floor(p.passo) % 2) : 0; let lado = p.lado, esq = p.esq; if (p.golpe > 0 && p.ult2 != null) { const c = Math.cos(p.ult2), s = Math.sin(p.ult2); if (Math.abs(c) > .7) { lado = 'lado'; esq = c < 0; } else lado = s < 0 ? 'cima' : 'baixo'; } D.spr(pessoa(S.visual, lado, f), p.x, p.y + 9, 1, lado === 'lado' && esq);
  const a = J.t * 1.3, lx = p.x + Math.cos(a) * 13, ly = p.y - 4 + Math.sin(a * 2) * 2; D.spr(livro(G().cor, Math.sin(J.t * 9) > .3 ? 1 : 0), lx, ly + 5); q.globalAlpha = 1;
  if (J.rato.usa || J.mirando != null) { const m = mira(); q.fillStyle = TINTA; for (let i = 0; i < 3; i++) q.fillRect(p.x + Math.cos(m) * (16 + i * 5) - .8, p.y - 3 + Math.sin(m) * (16 + i * 5) - .8, 1.6, 1.6); }
}
function desenhaIni(q, e) {
  const D = J.des, b = e.b, nas = Math.max(0, e.nasce); if (nas > 0) { q.fillStyle = 'rgba(26,24,48,.6)'; q.beginPath(); q.ellipse(e.x, e.y + e.r * .7, e.r * 1.2 * Math.min(1, nas * 3 + .3), e.r * .5, 0, 0, TAU); q.fill(); q.globalAlpha = lim(1 - nas * 1.6, 0, 1); }
  D.sombra(e.x, e.y + e.r, e.r * .95); const c = pinta(b.arte, J.parado > 0 || e.tonto > 0 ? mistura(b.cor, '#8fa3ad', .7) : b.cor, { flash: e.flash > 0 }), pul = 1 + Math.sin(e.t * 6 + e.x0) * .05, x = e.x + (e.prep > 0 ? Math.sin(J.t * 70) : 0); if (e.prep > 0) { q.strokeStyle = VERMELHO; q.globalAlpha = .55; q.lineWidth = 2; q.beginPath(); q.moveTo(e.x, e.y); q.lineTo(e.x + Math.cos(e.inv.a) * e.inv.v * .5, e.y + Math.sin(e.inv.a) * e.inv.v * .5); q.stroke(); q.globalAlpha = 1; }
  D.spr(c, x, e.y + e.r + 1, e.esc, e.esq, pul); q.globalAlpha = 1; if (e.hp < e.max && !e.chefe) { const w = 16; q.fillStyle = TINTA; q.fillRect(e.x - w / 2 - 1, e.y + e.r + 3, w + 2, 4); q.fillStyle = '#e23b57'; q.fillRect(e.x - w / 2, e.y + e.r + 4, w * e.hp / e.max, 2); } if (e.fogo > 0) faisca(e.x, e.y, '#ff7a2f', 1, 25); if (e.frio > 0 && Math.random() < .2) faisca(e.x, e.y, '#8fdcff', 1, 15); if (e.nv > S.nivel + 4 && !e.chefe) D.rot(`Nv ${e.nv}`, e.x, e.y - e.r - 3, '#ff8a9a', 6);
}
function estrelaPt(q, x, y, r, a = 0) { q.beginPath(); for (let i = 0; i < 10; i++) { const k = i % 2 ? r * .45 : r, b = a + i * Math.PI / 5; q.lineTo(x + Math.cos(b) * k, y + Math.sin(b) * k); } q.closePath(); }
function desenhaTiro(q, b) {
  const a = Math.atan2(b.vy, b.vx); if (b.forma === 'letra') return J.des.rot(b.letra, b.x, b.y + 4, mistura(b.cor, '#ffffff', b.palavra ? .75 : .35), b.palavra ? 15 : 11); if (b.forma === 'estrela') { q.fillStyle = TINTA; estrelaPt(q, b.x, b.y, 6, b.t * 8); q.fill(); q.fillStyle = mistura(b.cor, '#ffffff', .35); estrelaPt(q, b.x, b.y, 4.4, b.t * 8); q.fill(); return; }
  q.save(); q.translate(b.x, b.y); if (b.forma === 'osso') { q.rotate(b.t * 16); for (const [c, o] of [[TINTA, 1], ['#fbf3dc', 0]]) { q.fillStyle = c; q.fillRect(-6 - o, -1 - o, 12 + 2 * o, 2 + 2 * o); q.fillRect(-7 - o, -3 - o, 3 + 2 * o, 6 + 2 * o); q.fillRect(4 - o, -3 - o, 3 + 2 * o, 6 + 2 * o); } } else if (b.forma === 'lua') { q.rotate(a); for (const [c, o] of [[TINTA, 2], ['#f4f6ff', 0]]) { q.fillStyle = c; q.beginPath(); q.arc(-10, 0, 24 + o, -.85, .85); q.arc(-19 - o, 0, 25, .72, -.72, true); q.fill(); } } else if (b.forma === 'ponteiro') { q.rotate(a); q.fillStyle = TINTA; q.fillRect(-6, -2.5, 12, 5); q.beginPath(); q.moveTo(9, 0); q.lineTo(3, -5); q.lineTo(3, 5); q.fill(); q.fillStyle = mistura(b.cor, '#ffffff', .45); q.fillRect(-5, -1.2, 10, 2.4); q.beginPath(); q.moveTo(7, 0); q.lineTo(3.6, -3); q.lineTo(3.6, 3); q.fill(); } else { q.rotate(a); q.fillStyle = TINTA; q.fillRect(-4.5, -3.5, 9, 7); q.fillStyle = mistura(b.cor, '#ffffff', .4); q.fillRect(-3.3, -2.3, 6.6, 4.6); } q.restore();
}
const BAIXO = new Set(['lenta', 'aviso', 'poco', 'espinhos', 'constelacao', 'redoma', 'aurora']);
function desenhaZona(q, z) {
  const k = z.t / z.dur, some = Math.min(1, (z.dur - z.t) * 4), circ = (r, enche, traco, l = 1.5) => { q.beginPath(); q.arc(z.x, z.y, Math.max(0, r), 0, TAU); if (enche) { q.fillStyle = enche; q.fill(); } if (traco) { q.strokeStyle = traco; q.lineWidth = l; q.stroke(); } }, linha = (x, y, X, Y, c, l) => { q.strokeStyle = c; q.lineWidth = l; q.beginPath(); q.moveTo(x, y); q.lineTo(X, Y); q.stroke(); }, ent = Math.min(1, z.t * 6); q.save();
  switch (z.tipo) {
    case 'lenta': q.globalAlpha = some * .3; circ(z.r * ent, z.cor); q.globalAlpha = some; circ(z.r * ent, null, mistura(z.cor, TINTA, .3), 2); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; linha(z.x + Math.cos(a) * z.r * .84 * ent, z.y + Math.sin(a) * z.r * .84 * ent, z.x + Math.cos(a) * z.r * .93 * ent, z.y + Math.sin(a) * z.r * .93 * ent, TINTA, 1.5); } linha(z.x, z.y, z.x + Math.cos(z.t) * z.r * .6, z.y + Math.sin(z.t) * z.r * .6, TINTA, 2); linha(z.x, z.y, z.x + Math.cos(z.t * .2) * z.r * .4, z.y + Math.sin(z.t * .2) * z.r * .4, TINTA, 2.5); break;
    case 'aviso': q.globalAlpha = .28; circ(z.r, VERMELHO); q.globalAlpha = .5; circ(z.r * k, VERMELHO); q.globalAlpha = 1; circ(z.r, null, '#8f1033', 1.5); break;
    case 'redoma': q.globalAlpha = some * .25; circ(z.r * ent, '#ffffff'); q.globalAlpha = some; circ(z.r * ent, null, TINTA, 3); circ(z.r * ent, null, '#ffffff', 1.4); break;
    case 'poco': q.globalAlpha = some * .35; circ(z.r, '#2a2560'); q.globalAlpha = some * .8; circ(z.r * .5, '#1a1740'); circ(13 + Math.sin(z.t * 12) * 2, '#000'); for (let i = 0; i < 9; i++) { const a = i * .7 - z.t * 5, r = z.r * ((i / 9 - z.t * .7) % 1 + 1) % z.r; q.fillStyle = '#c9d0ff'; q.fillRect(z.x + Math.cos(a) * r - 1, z.y + Math.sin(a) * r - 1, 2.4, 2.4); } break;
    case 'espinhos': { const n = 5 + z.s * 4, h = Math.min(1, z.t * 9) * some * 13; for (let i = 0; i < n; i++) { const a = i * TAU / n + z.s, x = z.x + Math.cos(a) * z.r * .8, y = z.y + Math.sin(a) * z.r * .65 + 4; q.fillStyle = TINTA; q.beginPath(); q.moveTo(x - 4, y + 1); q.lineTo(x, y - h - 2); q.lineTo(x + 4, y + 1); q.fill(); q.fillStyle = '#fbf3dc'; q.beginPath(); q.moveTo(x - 2.6, y); q.lineTo(x, y - h); q.lineTo(x + 2.6, y); q.fill(); } break; }
    case 'constelacao': q.globalAlpha = some; z.pts.forEach((a, i) => { const b = z.pts[(i + 1) % 5]; linha(a.x, a.y, b.x, b.y, TINTA, 3.5); linha(a.x, a.y, b.x, b.y, '#dfe3ff', 1.6); }); for (const a of z.pts) { q.fillStyle = TINTA; estrelaPt(q, a.x, a.y, 7.5, z.t); q.fill(); q.fillStyle = '#ffffff'; estrelaPt(q, a.x, a.y, 5.4, z.t); q.fill(); } break;
    case 'aurora': q.globalAlpha = some * .75; for (let i = 0; i < 6; i++) { const a = z.t * 1.5 + i * TAU / 6, c = ['#ffd23f', '#ff9a5a', '#ff7ac0', '#8f8cff', '#5ac8ff', '#6fe0a0'][i]; linha(z.x, z.y, z.x + Math.cos(a) * z.r, z.y + Math.sin(a) * z.r, c, 8); linha(z.x, z.y, z.x + Math.cos(a) * z.r, z.y + Math.sin(a) * z.r, '#fff', 2.5); } break;
    case 'orbita': for (let i = 0; i < 6; i++) { const a = z.t * 3.4 + i * TAU / 6, x = z.x + Math.cos(a) * z.r, y = z.y + Math.sin(a) * z.r; q.globalAlpha = some; q.fillStyle = TINTA; estrelaPt(q, x, y, 7, a); q.fill(); q.fillStyle = '#cdd3ff'; estrelaPt(q, x, y, 5, a); q.fill(); } break;
    case 'muro': { const h = Math.min(1, z.t * 8) * Math.min(1, (z.dur - z.t) * 5) * 20; for (const [c, o] of [[TINTA, 1], ['#f3ead0', 0]]) { q.fillStyle = c; q.fillRect(z.x - 3.5 - o, z.y + 6 - h - o, 7 + 2 * o, h + 2 * o); } q.fillStyle = '#cbbd95'; q.fillRect(z.x + 1, z.y + 6 - h, 2.5, h); break; }
    case 'feixe': q.globalAlpha = 1 - k; q.translate(z.x, z.y); q.rotate(z.a); for (const [c, w] of [[TINTA, 24], ['#ffc81f', 20], ['#fffbe0', 10]]) { q.fillStyle = c; const h = w * (1 - k * .6); q.fillRect(4, -h / 2, z.L, h); } break;
    case 'fio': q.globalAlpha = 1 - k * .7; linha(z.x, z.y, z.x2, z.y2, TINTA, 4.5); linha(z.x, z.y, z.x2, z.y2, z.cor, 3); linha(z.x, z.y, z.x2, z.y2, '#fff', 1.2); break;
    case 'corte': { q.translate(z.x, z.y); q.rotate(z.a); q.scale(1, z.lado); const a1 = -1.3, a2 = -1.3 + 2.6 * Math.min(1, k * 1.8); q.globalAlpha = 1 - k * .5; for (const [c, o] of [[TINTA, 1.5], ['#f4f6ff', 0]]) { q.fillStyle = c; q.beginPath(); q.arc(0, 0, z.r + o, a1, a2); q.arc(-5, 0, z.r * .74 - o, a2, a1, true); q.fill(); } break; }
    case 'onda': q.globalAlpha = 1 - k; circ(z.r * (.3 + k * .7), null, TINTA, 5 * (1 - k) + 1.5); circ(z.r * (.3 + k * .7), null, z.cor, 4 * (1 - k) + .5); break;
    case 'cometa': { const y = z.y - (1 - Math.min(1, k / .8)) * 150, x = z.x + (1 - Math.min(1, k / .8)) * 60; if (k < .8) { q.globalAlpha = .35; circ(z.r * k, '#6474ff'); q.globalAlpha = 1; linha(x, y, x + 12, y - 30, '#aab4ff', 5); q.fillStyle = TINTA; estrelaPt(q, x, y, 10, z.t * 9); q.fill(); q.fillStyle = '#fff'; estrelaPt(q, x, y, 7.5, z.t * 9); q.fill(); } else circ(z.r * k, null, '#aab4ff', 3); break; }
    case 'palavra': { const c = Math.min(1, k / .8); q.globalAlpha = .3; circ(z.r * c, TINTA); q.globalAlpha = 1; J.des.rot(z.texto, z.x, z.y + 8 - (1 - c * c) * 130, '#e7ffe9', 27); break; }
    case 'palavrinha': q.globalAlpha = 1 - k; circ(z.r * (.5 + k / 2), null, z.cor, 3); J.des.rot(z.texto, z.x, z.y - 6 - k * 12, z.cor, 13); break;
    case 'grito': q.globalAlpha = (1 - k) * .9; circ(z.r * Math.min(1, k * 2.4), null, z.cor, 3); q.globalAlpha = Math.min(1, (1 - k) * 2.5); J.des.rot(z.texto, z.x, z.y - 24, '#e7ffe9', 30 * Math.min(1, .6 + k * 3)); break;
  } q.restore();
}
function rasgo(q, x, y, cor, e) { const D = J.des, w = Math.sin(J.t * 3 + x) * 1.5; D.sombra(x, y + 8, 12); const forma = (o, c) => { q.fillStyle = c; q.beginPath(); q.moveTo(x, y - 21 - o); q.lineTo(x + 6 + o + w, y - 11); q.lineTo(x + 4 + o, y - 5); q.lineTo(x + 9 + o, y + 1); q.lineTo(x + 1, y + 10 + o); q.lineTo(x - 7 - o, y + 2); q.lineTo(x - 4 - o - w, y - 6); q.lineTo(x - 8 - o, y - 12); q.closePath(); q.fill(); }; forma(3.5, TINTA); forma(2, '#fbf7ea'); forma(0, cor); forma(-3, mistura(cor, TINTA, .6)); if (Math.random() < .12) faisca(x, y - 6, cor, 1, 25); }
function posto(q, o) {
  const D = J.des, r = (x, y, w, h, c) => { q.fillStyle = c; q.fillRect(o.x + x, o.y + y, w, h); }; if (o.id === 'final') { rasgo(q, o.x, o.y, '#221d3d', 1); D.rot(Object.keys(S.selos).length < 5 ? `${Object.keys(S.selos).length} de 5 selos` : 'A Última Página', o.x, o.y - 28); return; }
  D.sombra(o.x, o.y + 10, 17); if (o.id === 'fonte') { r(-17, -2, 34, 13, TINTA); r(-16, -1, 32, 11, '#cfd4e6'); r(-13, 0, 26, 7, '#3f8fd6'); r(-13, 0, 26, 2, '#8fc6f5'); r(-3, -14, 6, 16, TINTA); r(-2, -13, 4, 14, '#cfd4e6'); const k = Math.sin(J.t * 6) * 1.5; r(-7, -14 + k, 2, 9, '#8fc6f5'); r(5, -14 - k, 2, 9, '#8fc6f5'); }
  else { r(-19, -22, 38, 32, TINTA); r(-18, -9, 36, 18, '#efe6d6'); r(-18, 6, 36, 3, '#c9bda9'); for (let i = 0; i < 6; i++) r(-18 + i * 6, -21, 6, 12, i % 2 ? '#fbf7ea' : o.cor); r(-18, -11, 36, 2, mistura(o.cor, TINTA, .4)); r(-14, -4, 28, 8, '#4a3a4e'); const ic = { loja: ['pvida', '#e23b57'], forja: ['carimbo', '#8890aa'], viveiro: ['ovo', '#ffd23f'], atlas: ['luneta', '#6474ff'] }[o.id]; D.spr(pinta(...ic), o.x, o.y + 5, .9); }
  D.rot(o.n, o.x, o.y - 26);
}
let antesT = 0; function quadro(t) { requestAnimationFrame(quadro); const dt = Math.min(.05, (t - antesT) / 1000 || 0); antesT = t; if (!S || !J.p) return; if (!J.pausa && !$('folha')) { if (J.rato.usa) Object.assign(J.rato, paraMundo(J.rato.cx, J.rato.cy)); for (let r = dt; r > 0; r -= .025) atualizar(Math.min(r, .025)); hudPasso(dt); } if (!J.escondido) desenhar(); }
