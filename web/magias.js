// As magias. Cada ação recebe a magia (m), a direção da mira (a) e o alvo mais próximo (e, pode ser nulo).
const VERMELHO = '#ff2f5e';
const zona = o => { J.zonas.push({ t: 0, dur: 1, r: 20, cada: 0, prox: 0, cor: G().cor, ...(o.tipo === 'onda' && !o.cor ? { livro: tipoLivro(G()) } : {}), ...o, ...(J.ampl > 1 && o.r ? { r: o.r * J.ampl } : {}) }); };
const perto = (x, y, r) => J.ini.filter(e => !e.fora && (e.x - x) ** 2 + (e.y - y) ** 2 < (r + e.r) ** 2);
const apagar = (x, y, r) => { let n = 0; for (const b of J.t2) if (!b.fim && (b.x - x) ** 2 + (b.y - y) ** 2 < (r + b.r) ** 2) { b.fim = true; n++; faisca(b.x, b.y, '#fbf7ea', 2); } if (n && J.m.livroP) J.m.livroP.n += J.m.livroP.L.t === 'silenciar' ? n : 0; return n; };
const ganhaMana = n => { S.mp = Math.min(mpMax(), S.mp + n * alem(S.nivel, .01)); };
const curar = (n, q = true) => { if (J.m?.torre && temVento('ferida')) n *= .5; if (J.m?.abismo) n *= curaAb(); const a = S.hp; S.hp = Math.min(hpMax(), S.hp + n); if (q && S.hp - a >= 1) numero(J.p.x, J.p.y - 16, '+' + mil(S.hp - a), '#4fd07a'); };
const mirado = (a, e, d) => e ? { x: e.x, y: e.y } : { x: J.p.x + Math.cos(a) * d, y: J.p.y + Math.sin(a) * d };
const ferirArea = (x, y, r, d, o) => { const l = perto(x, y, r * (J.ampl || 1)); for (const e of l) ferir(e, d, o); return l; };
const naLinha = (x, y, a, comp, larg, f) => { const c = Math.cos(a), s = Math.sin(a); for (const e of J.ini) { if (e.fora) continue; const dx = e.x - x, dy = e.y - y, l = dx * c + dy * s; if (l > -e.r && l < comp && Math.abs(-dx * s + dy * c) < larg + e.r) f(e); } };
const comprimento = (x, y, a, max) => { max *= J.ampl || 1; if (voa() && ceuAberto()) return max; const l = voa() ? barraVoo() : TAPA; let d = 0; while (d < max && !l.has(tile(J.m, x + Math.cos(a) * d, y + Math.sin(a) * d))) d += 6; return d; };
const aliado = o => { J.aliados.push({ x: J.p.x + entre(-14, 14), y: J.p.y + entre(-14, 14), t: 0, cd: .4, ...o }); };
const saltar = (a, dist) => { const p = J.p, passos = dist / 4 | 0; for (let i = 0; i < passos; i++) { const x = p.x + Math.cos(a) * 4, y = p.y + Math.sin(a) * 4; if (bate(x, y, 4)) break; p.x = x; p.y = y; } };

const ACOES = {
  ponteiros: ['Ponteiros que giram', m => { zona({ tipo: 'ponteiros', segue: true, r: 78, dur: 7, cada: .15, d: m.poder * .4 }); }],
  adiantar: ['Magias voltam mais rápido', () => { J.p.pressa = 8; zona({ tipo: 'onda', segue: true, r: 50, dur: .5 }); }],
  sugar: ['Puxar e engolir projéteis', m => { const p = J.p, n = apagar(p.x, p.y, 120), l = perto(p.x, p.y, 120); for (const e of l) if (!e.chefe) { const a = Math.atan2(p.y - e.y, p.x - e.x), f = Math.min(9, dist(e, p) / 9); e.kx += Math.cos(a) * f * 60; e.ky += Math.sin(a) * f * 60; } zona({ tipo: 'onda', x: p.x, y: p.y, r: 120, dur: .4, cor: '#dfe5f5' }); zona({ tipo: 'golpe', segue: true, r: 48, dur: .4, pancada: m.poder * (1 + Math.min(1, n * .05)), cor: '#dfe5f5' }); }],
  calar: ['Impedir ataques', m => { const p = J.p; J.t2 = []; for (const e of ferirArea(p.x, p.y, 150, m.poder)) e.mudo = e.chefe ? 2 : 5; J.lampejo = .25; zona({ tipo: 'onda', x: p.x, y: p.y, r: 150, dur: .5, cor: '#ffffff' }); Som.toca('parar'); }],
  femur: ['Três ossos gigantes', (m, a) => { for (const s of [-.24, 0, .24]) tiro({ a: a + s, v: 210, d: m.poder, vida: 1.1, r: 11, fura: 99, forma: 'osso', tam: 2.1, empurra: 30 }); J.treme = Math.max(J.treme, .15); }],
  marfim: ['Escudo que estilhaça', m => { ganharEscudo(hpMax() * .5, 10); J.p.estilhaca = m.poder; zona({ tipo: 'onda', segue: true, r: 30, dur: .4, cor: '#efe6cf' }); }],
  colunas: ['Colunas de luz', m => { perto(J.p.x, J.p.y, 175).sort((a, b) => dist(a, J.p) - dist(b, J.p)).slice(0, 8).forEach((e, i) => zona({ tipo: 'coluna', x: e.x, y: e.y, r: 22, dur: .6, atraso: i * .07, pancada: m.poder })); }],
  sol: ['Sol que avança', (m, a) => { const p = J.p; zona({ tipo: 'sol', x: p.x + Math.cos(a) * 24, y: p.y + Math.sin(a) * 24, vx: Math.cos(a) * 17, vy: Math.sin(a) * 17, r: 48, dur: 8, cada: .3, d: m.poder, pancada: m.poder * 8 }); }],
  enxame: ['Estrelas para todo lado', m => { for (let i = 0; i < 16; i++) tiro({ a: i * TAU / 16, v: 130, d: m.poder, vida: 2.2, r: 5, forma: 'estrela', guia: 5 }); }],
  supernova: ['Explosão enorme', (m, a, e) => { zona({ tipo: 'supernova', ...mirado(a, e, 40), r: 125, dur: 1.4, pancada: m.poder }); }],
  venha: ['Três livros vivos', m => { ordem('VENHA'); for (let i = 0; i < 3; i++) aliado({ arte: 'livro', cor: ['#2f9e57', '#c04a3a', '#4f63c9'][i], escala: .8, vida: 12, d: m.poder, vel: 80, alc: 90, rit: .7, raio: true }); }],
  cresca: ['Dano maior por um tempo', () => { ordem('CRESÇA'); J.p.furia = 8; }],
  bolha: ['Área lenta', (m, a, e) => { const q = mirado(a, e, 45); zona({ tipo: 'lenta', ...q, r: 52, dur: 5 }); }],
  rebobinar: ['Voltar 3 segundos', () => { const h = J.rastro[0]; if (!h) return; const p = J.p; for (const q of J.rastro) faisca(q.x, q.y, G().cor, 1); p.x = h.x; p.y = h.y; S.hp = Math.max(S.hp, h.hp); p.inv = .8; J.rastro = []; numero(p.x, p.y - 18, 'de volta', G().cor); }],
  repetir: ['Tiros repetidos', () => { J.p.repete = 6; }],
  parar: ['Parar o tempo', () => { J.parado = 4; Som.toca('parar'); J.lampejo = .3; }],
  investir: ['Investida', (m, a) => { const p = J.p; p.corre = { a, t: .2, m, hits: new Set() }; p.inv = .45; }],
  rasgo: ['Meia-lua que apaga', (m, a) => { tiro({ a, v: 170, d: m.poder, vida: 1.3, r: 17, fura: 99, forma: 'lua', apaga: true, cor: '#dfe5f5' }); }],
  redoma: ['Redoma que apaga', m => { zona({ tipo: 'redoma', segue: true, r: 40, dur: 4, cada: .25, d: m.poder }); }],
  pontofinal: ['Golpe com toda a mana', (m, a, e, mpAntes) => { const p = J.p, f = .5 + mpAntes / mpMax(); apagar(p.x, p.y, 78); ferirArea(p.x, p.y, 70, m.poder * f, { empurra: 60 }); zona({ tipo: 'onda', x: p.x, y: p.y, r: 74, dur: .45, cor: '#dfe5f5' }); if (!S.adm.manaInf) S.mp = 0; J.treme = .4; Som.toca('ordem'); }],
  muralha: ['Muro que bloqueia', (m, a) => { const p = J.p, x = p.x + Math.cos(a) * 26, y = p.y + Math.sin(a) * 26; for (let i = -3; i <= 3; i++) zona({ tipo: 'muro', x: x - Math.sin(a) * i * 10, y: y + Math.cos(a) * i * 10, r: 7, dur: 6, atraso: Math.abs(i) * .04 }); }],
  ajudantes: ['Dois esqueletos', m => { for (let i = 0; i < 2; i++) aliado({ arte: 'ossada', cor: '#efe6cf', vida: 14, d: m.poder, vel: 78, alc: 16, rit: .6 }); }],
  espinhos: ['Espinhos no chão', (m, a, e) => { const q = mirado(a, e, 50); for (let i = 0; i < 4; i++) zona({ tipo: 'espinhos', ...q, r: 18 + i * 10, dur: 1.1 + i * .12, atraso: i * .14, pancada: m.poder * .55, s: i }); }],
  colosso: ['Gigante aliado', m => { aliado({ arte: 'ossada', cor: '#efe6cf', escala: 3, vida: 16, d: m.poder, vel: 52, alc: 34, rit: 1, area: 38 }); J.treme = .3; }],
  clarao: ['Salto de luz', (m, a) => { const p = J.p, x = p.x, y = p.y; saltar(J.andando ?? a, 74); p.inv = .3; ferirArea(x, y, 34, m.poder); zona({ tipo: 'onda', x, y, r: 36, dur: .35 }); for (let i = 0; i < 8; i++) faisca(x + (p.x - x) * i / 8, y + (p.y - y) * i / 8, '#fff2a8', 1); }],
  lanca: ['Feixe longo', (m, a) => { const p = J.p, L = comprimento(p.x, p.y, a, 260); naLinha(p.x, p.y, a, L, 9, e => ferir(e, m.poder)); zona({ tipo: 'feixe', x: p.x, y: p.y, a, L, r: 9, dur: .4 }); J.treme = .15; }],
  prisma: ['Cristal que atira', m => { aliado({ x: J.p.x, y: J.p.y - 4, arte: 'cristal', cor: '#ffd84d', vida: 12, d: m.poder, vel: 0, alc: 125, rit: .45, raio: true }); }],
  aurora: ['Feixes giratórios', m => { zona({ tipo: 'aurora', segue: true, r: 82, dur: 5, cada: .2, d: m.poder * .5 }); }],
  constelacao: ['Estrelas ligadas', (m, a, e) => { const q = mirado(a, e, 55), g0 = Math.random() * 6; zona({ tipo: 'constelacao', ...q, r: 42, dur: 6, cada: .35, d: m.poder, pts: [0, 2, 4, 1, 3].map(i => ({ x: q.x + Math.cos(g0 + i * 1.2566) * 42, y: q.y + Math.sin(g0 + i * 1.2566) * 42 })) }); }],
  orbita: ['Estrelas em volta', m => { zona({ tipo: 'orbita', segue: true, r: 27, dur: 9, cada: .25, d: m.poder }); }],
  poco: ['Puxar e colapsar', (m, a, e) => { const q = mirado(a, e, 60); zona({ tipo: 'poco', ...q, r: 66, dur: 3.2, cada: .3, d: m.poder, fim: 4 }); }],
  cometas: ['Chuva de cometas', (m, a, e) => { for (let i = 0; i < 12; i++) { const l = J.ini.filter(v => !v.fora && Math.hypot(v.x - J.p.x, v.y - J.p.y) < 170), v = l.length ? sorteio(l) : null, x = v ? v.x + entre(-14, 14) : J.p.x + entre(-90, 90), y = v ? v.y + entre(-14, 14) : J.p.y + entre(-90, 90); zona({ tipo: 'cometa', x, y, r: 24, dur: .55, atraso: i * .16, pancada: m.poder }); } }],
  pare: ['Imobilizar', m => { ordem('PARE'); for (const e of ferirArea(J.p.x, J.p.y, 105, m.poder)) e.tonto = Math.max(e.tonto || 0, e.chefe ? 1 : 3.2); }],
  cure: ['Curar', () => { ordem('CURE'); curar(hpMax() * .34); J.p.regen = 6; }],
  caia: ['Palavra que despenca', (m, a, e) => { zona({ tipo: 'palavra', texto: 'CAIA', ...mirado(a, e, 50), r: 40, dur: .6, pancada: m.poder }); }],
  fim: ['Executar os feridos', m => { ordem('FIM'); J.treme = .5; for (const e of perto(J.p.x, J.p.y, 150)) ferir(e, !e.chefe && e.hp < e.max / 3 ? 9999 : m.poder); }],
};
const ordem = t => { zona({ tipo: 'grito', texto: t, segue: true, r: 100, dur: 1 }); Som.toca('ordem'); };

function usarMagia(i) {
  const m = G().magias[i], p = J.p; if (!m || J.pausa || p.morto || p.fundo > 0) return;
  if (!magiaAberta(i)) { Som.toca('erro'); return toast(`${m.n} se abre no nível ${nvMagia(i)}.`); }
  if (J.mq.apaga?.has(i)) { Som.toca('erro'); return toast('Esta magia foi apagada. Junte as letras no chão.'); }
  if (p.esferas && m.a === 'mg_roubahora') return desligaEsferas(); if (p.parada && m.a === 'mg_horaparada') return desligaZona();
  if (p.cd[i] > 0) return; const pv = vidaPaga(m), sangue = (pv != null || J.r.forma === 'demonio' || pagaSangue(m)) && !manaLivre(), custoVida = sangue ? pv != null ? hpMax() * pv : hpMax() * Math.min(.3, custoMagia(m) / mpMax() * .4) : 0; if (sangue ? S.hp <= custoVida + 1 : S.mp < custoMagia(m) && !manaLivre()) { Som.toca('erro'); return toast(sangue ? 'Vida insuficiente para esta magia.' : 'Mana insuficiente.'); }
  const antes = S.mp; if (sangue) S.hp -= custoVida; else if (!manaLivre()) S.mp -= custoMagia(m); const pet = petCom('pressa');
  p.cd[i] = S.adm.semEspera ? 0 : m.cd * (pet ? Math.max(.5, 1 - .1 * petForca(pet)) : 1) * (dom('elfo') ? .8 : 1) * recargaTp(m) * (1 - Math.min(.8, almaP('veloz')));
  const mg = mutGrim(); if (mg) { if (mg.ataque === 'verso') { p.rima = i > (p.ultSlot ?? 9) ? Math.min(5, (p.rima || 0) + 1) : 0; p.rimaT = 9; } p.ultSlot = i; } const e = alvo(170), a = mira(e), A = { x: p.x, y: p.y, rastro: J.rastro }; Som.toca('magia'); seloMagia(); J.ampl = dom('elfo') ? 1.2 : 1; try { ACOES[m.a][1](m, a, e, antes); } finally { J.ampl = 1; } if (mg && m.a !== 'mg_refrao') p.ultMg = m; conjura(m, i, a, A); formaMagia(m, a); inataMagia(m, i, e, antes); runaMagia(m, i, antes); almaEco(i); papagaio(m, i, a, e); magiaPas(m, i, sangue || manaLivre() ? 0 : custoMagia(m));
}

/* ataque comum de cada grimório */
const FRASES = [['FOGO', e => { e.fogo = 3; }], ['GELO', e => { e.frio = 2.5; }], ['RAIO', null]];
function tiro(o) { const p = J.p, v = o.v ?? 150; J.t1.push({ x: p.x, y: p.y - 3, r: 4, vida: .8, fura: 0, cor: G().cor, forma: 'gota', t: 0, hits: new Set(), alto: tiroAlto(), ...o, vx: Math.cos(o.a) * v, vy: Math.sin(o.a) * v }); }
function atacar(a, eco = 1) {
  const g = G(), A = arma(), n = 1 + int(A.extra), d = g.dano * eco, alc = g.alcance * A.alcance * (dom('elfo') ? 1.2 : 1) * alcForma(), p = J.p, leque = (k, abre, f) => { for (let i = 0; i < k; i++) f(a + (i - (k - 1) / 2) * abre); }; disparo(a); formaAtaque(a, d);
  if (ATAQUE_MUT[g.ataque]) ATAQUE_MUT[g.ataque](a, d, alc, n, leque, eco);
  else if (g.ataque === 'corte') {
    const R = alc * (1 + (n - 1) * .18), apagados = J.t2.filter(b => !b.fim && Math.hypot(b.x - p.x, b.y - p.y) < R + b.r && Math.abs(dAng(Math.atan2(b.y - p.y, b.x - p.x), a)) < 1.25); for (const b of apagados) { b.fim = true; faisca(b.x, b.y, '#fbf7ea', 2); } ganhaMana(apagados.length * 2.5);
    for (const e of perto(p.x, p.y, R)) if (Math.abs(dAng(Math.atan2(e.y - p.y, e.x - p.x), a)) < 1.3 || Math.hypot(e.x - p.x, e.y - p.y) < e.r + 8) ferir(e, d, { empurra: 9 }); for (const l of [.45, .9]) baterCenario(p.x + Math.cos(a) * R * l, p.y + 3 + Math.sin(a) * R * l); zona({ tipo: 'corte', segue: true, a, r: R, dur: .17, lado: J.p.lado2 = -(J.p.lado2 || 1), cor: '#eef1fb' }); Som.toca('corte');
  } else if (g.ataque === 'lamina') golpeLamina(a, d, alc, n);
  else if (g.ataque === 'costela') { leque(n, .3, b => tiro({ a: b, v: 165, d, vida: alc / 165 * 2, volta: alc / 165, r: 6, fura: 99, forma: 'osso' })); Som.toca('tiro'); }
  else if (g.ataque === 'raio') { leque(n, .22, b => raio(p.x, p.y - 3, b, d, alc)); Som.toca('tiro'); }
  else if (g.ataque === 'estrela') { leque(n + 1, .7, b => tiro({ a: b, v: 125, d: d * .8, vida: alc / 105, r: 4, forma: 'estrela', guia: 5 })); Som.toca('tiro'); }
  else if (g.ataque === 'letra') { p.letra = (p.letra ?? -1) + 1; const f = FRASES[(p.letra / 4 | 0) % 3], k = p.letra % 4; leque(n, .24, b => tiro({ a: b, v: 155, d: k === 3 ? d * 1.5 : d, vida: alc / 155, r: k === 3 ? 6 : 4, forma: 'letra', letra: f[0][k], palavra: k === 3 ? f : null })); Som.toca('tiro'); }
  else { leque(n, .2, b => tiro({ a: b, v: 160, d, vida: alc / 160, r: 4, forma: 'ponteiro' })); if (eco === 1) { const v = p.repete > 0 ? 3 : 1; for (let i = 1; i <= v; i++) J.ecos.push({ t: i * (v > 1 ? .12 : .32), x: p.x, y: p.y, a }); } Som.toca('tiro'); }
}
function raio(x, y, a, d, alc, pulos = 2, ja = new Set()) {
  let melhor = null, m = 1e9; const L = comprimento(x, y, a, alc); naLinha(x, y, a, L, 6, e => { const q = Math.hypot(e.x - x, e.y - y); if (q < m && !ja.has(e)) { m = q; melhor = e; } });
  if (!melhor && L < alc) baterCenario(x + Math.cos(a) * L, y + Math.sin(a) * L);
  const fx = melhor ? melhor.x : x + Math.cos(a) * L, fy = melhor ? melhor.y : y + Math.sin(a) * L; zona({ tipo: 'fio', x, y, x2: fx, y2: fy, dur: .13, cor: '#ffc81f' });
  if (melhor) { ja.add(melhor); ferir(melhor, d); if (pulos) { const n = perto(fx, fy, 60).filter(e => !ja.has(e)).sort((p, q) => Math.hypot(p.x - fx, p.y - fy) - Math.hypot(q.x - fx, q.y - fy))[0]; if (n) raio(fx, fy, Math.atan2(n.y - fy, n.x - fx), d * .6, 80, pulos - 1, ja); } }
}
