// Fauna nova: duas espécies só de cada região, cada uma com um golpe que nenhuma outra tem.
// Golpe novo: uma linha em AT_NOVO (nome no admin e o que faz). Jeito é o que a criatura faz o tempo todo, no campo `jeito`.
Object.assign(SPR, {
  apontador: g('....c ...cc ..ccs bbbbb bllbb bwwww bwxxw bwxww bbbbb bbbbb sssss .xx.. .xx..', '#d9a05a'),
  clipe: g('..bbbbbb... .bb....bb.. .b.bbbb.b.. .b.b..b.bb. .b.b..bwxb. .b.bb.bbbb. .bb.b..bb.. ..b.bbbb... ..bb....... ...bbbbbb..', '#fff', { cheio: 1 }),
  ouricoalf: g('...c..c..c... .c.s.s.s.s.c. ..sbsbsbsbs.. cssbsbsbsbss. .sbsbsbsbswww cssbsbsbswxww .sbsbsbsbwwwx ..sbsbsbwwww. ...xx...xx...', '#ff5a6a', { cheio: 1 }),
  lagartac: g('...........cc ..........bc.. .........bbbb ...bb....blxb ..bllb..bbbbb .bbbbbbbbbbb. bbssbbssbbs.. .x.x.x.x.x...', '#ffd23f', { cheio: 1 }),
  flamingosal: g('.......bbb. ......bbxbc .....bb..cx .....bb.... ......bb... .......bb.. ..bbbbbbb.. .bblllbbb.. wbbllbbbb.. .wbbbbbb... ....s...... ....s...... ....s...... ...ss......', '#4a4f7a', { cheio: 1 }),
  estrelasal: g('.....l .....b ....bl ....bb ccbbbb .cbbxb ..bbxb ..bbbb ..bbbc .bbbbb .bb..b bb....', '#e0f2fa'),
  salamandra: g('..........cc.. ....c..c.bbbb. ..bbbbbbbblxbb .bbcbbcbbbbbbb bb.bbbbbbbbcc. b..ss...ss.... bb.x....x..... .bbb..........', '#ffb03a', { cheio: 1 }),
  tambor: g('.cc.... ..cc... ..wwwww .wwwwww .ccwwww .bbcccc .bbbbbb .bbxxbb .bbwxbb .bbbbbb .bbbbxx .cccccc ..ssss. ..xx...', '#e8c36a'),
  morcegov: g('.b........ .bb..b.b.. bbbb.bbb.. bbbbbbbbbb blbbbwwwww blbbwbwwww b.bbwwbwwx b..bwwwbwc ....wwwwww .....x.x..', '#d9364a'),
  cuco: g('.....cc ....ccc ...cccc ..ccccc .bbbbbb .bbwwww .bbwxww .bbwwww .bbbbbb .bbxxbb .bbwxbb .bbbbcc .bssssc ...c... ...c...', '#8a3a4a'),
  tatu: g('....bbbbb.... ..bbsbsbsbb.. .bbbsbsbsbbb. .blbsbsbsbbbb bbbbsbsbsbbww bbbbsbsbsbwxw b.bbsbsbsbwww ....ww.ww..c.', '#d98a6a', { cheio: 1 }),
  cacto: g('....cc ...ccc ...bbb ..cbbl bb.bbb bb.bxb bbbbxb .bbbbb ..cbbb ...bbx ...bbb ..ssss ..ssss ...sss', '#ff6f9a'),
  portaperdida: g('...bbbb ..bbbbb .bbbbbb .bssssb .bsbbsb .bswxsb .bswwsb .bssssb .bbbbbb .bssccb .bsbbsb .bswwww .bssssb .bbbbbb .xx....', '#ffd23f'),
  comoda: g('.bbbbbb bbbbbbb bllllll bbbbbbb bswxwsb bssssss wwwwwww bssscsb bssssss bbbbbbb bssscsb bssssss .xx....', '#ffd23f'),
  ima: g('.bbb..... bbbbb.... bbbbb.... bblbb.... cclcc.... wwwww.... bbxbb.... bbxbbb... .bbbbbbbb ..bbbbbbb', '#dfe5f0'),
  datilografa: g('....wwww ....wxxw ....wwww ..ssssss .bbbbbbb .bbwxbbb .bbwwbbb bbbbbbbb bcbcbcbc bbcbcbcb bbbbbbbb .xx..xx.', '#e8dcc0'),
  alfineteira: g('...c...r..c... ...s.c.s..s... ....s.s.s..... ...bbbbbbb.... ..bblbbbbbb... .bblbbbbbbbb.. .bbbbbbbbbbwww bbsbsbsbsbbwxw .ssssssssswwww ..ww....ww....', '#ffd23f', { cheio: 1 }),
  mariposaf: g('.bb....c bbbb..c. bcbbb..s bbcbbbss .bbbbbsx ..bbbbss .bbbbbss bbcbb.ss bcbb...s .bb....s', '#ffd98a'),
  cerzideira: g('.x....... x.x...sss x..x.sbbb .x.xsbbcb ..xxbbccc .x..bbbcb x.xxbbbbb x.x.sbbbb ...x.wxbw ..x..wwbw ..x...bbb', '#ff6fa8'),
  dedal: g('....bbb ...bbbb ..bslsl ..bbsls ..bslsl ..bbbbb ..bxxxx ..bxexx ..bbbbb .cbbbbb ccsbbbb .c.bbbb ...ss.s ...xx.x', '#c9973a', { olho: '#8ff0ff' }),
  caldeirinho: g('.....l. ...l... ..l..ll .cccccc ccllccc xxxxxxx .bbbbbb bbbbbbb bbwxbbb bbwwbbb bbbbxxx .bbbbbb ..bbbbb ..x....', '#7ee05a'),
  vassoura: g('.....s .....s .....s ....ss .....s .....s ...ccc ..bbbb ..bwxb .bbwwb .bbbbb .bsbbx bbsbsb bsbbsb b.b.b.', '#c0344a'),
  garca: g('.........ww.. ........wwxc. .......wws.cc ......wws.... ww...wws..... wwww.wwws.... .wsswwwwws... ..wwsswwww... ....wwwww.... .....c.c..... .....c.c..... ....cc.cc....', '#f0a03a', { cheio: 1 }),
  caramujo: g('.....bbbb.... ....bbsssb... c..bbsbbsb... cc.bsbsbsb..x .cbbsbssbb.xl ..cbbsbbbb.ll ...bbbbbb.lll .lllllllllllx .llllllllllll ..xxxxxxxxx..', '#9fb6c9', { cheio: 1 }),
  peixeflauta: g('....ccc....... b..bbbbbbbb... bb.blbblbblbbb .bbbbbbbbbbxbb bb.bbxbxbxbbbx b..bbbbbbbbb.. .....cc.......', '#ffe08a', { cheio: 1 }),
  harpaconcha: g('.cc.... cbbc... .b.bbcc .bw.ww. .bw.w.w .bw.w.w bbw.w.w bbbw.ww bsbbbww bbsbxbb .bsbbbb ..bbssb ...xx..', '#ffd76a'),
  beijaflor: g('....ll....... ...lllb...... ..llllbb..... ...llbbbbb... ....bbbbxbccc .c.bbbbbb.... .cbbbbcc..... ccbb..c...... cc...........', '#c22d6a', { cheio: 1 }),
  topiario: g('...bb.. ...bb.. ..bbb.. ..bbbb. ..blbbb .bbbbbb .bbxbbb .bbbbbx ..bbbbb ...cbbb ..bbbbc ..bbbbb ...sss. ...ss..', '#ff8fc0'),
  bonecocinza: g('....xxx ....xxx ..xxxxx ...bbbb ...bxbb ...bbbc ...bbbb ..ccccc s.bbbbb .sbbbxb ..bbbbb .bbbbxb .bbbbbb .bbbbbb ..bbbbb', '#c0344a'),
  foca: g('...........bb. ..........bbbb .........bbxbx ........bbbbww b......bbbbb.. bbb..bbbbbbb.. .bbbbbbbbbbb.. ..bbbllbbbb... ....bb..bb....', '#fff', { cheio: 1 }),
  escudeiro: g('....cc. ...cccc ..bbbbb ..bbbbb ..bxxxx ..bxexx ..bbbbb .ssssss sssssss sslcccs ssscscs sssscss .sssscs ..ssss. ...x...', '#d9b45a', { olho: '#ffd23f' }),
  catapulta: g('.xx........... xsx.......cc.. .xxbb.....cc.. ....bbb..bb... ......bbbb.... .....bbbbb.... ..bbbbbbbbbbb. ..bwxbbbbbwxb. .xxxx....xxxx. xxcxx...xxcxx .xxx.....xxx..', '#8a8fa8', { cheio: 1 }),
  coroavazia: g('.c...... .cc...cc .bb..bbc .bbbbbbb .bcbbbcb .bbbbbbb .sssssss ..xxxxxx ..xxexxx ...xxxxx ....xxxx .....xxx ......x.', '#ff4d6e', { olho: '#ffe27a' }),
  bobo: g('.cc..... cbbc.ccc .bbbcbbb .bbbbbbb ....wwww ....wxww ....wwxx ..cbwwwc .cbbbccc .bbcbbcb w.bbbbbb ..bbcbbb ...bb.bb ...cc.cc', '#ffd23f'),
});

/* o que a criatura está fazendo quando sai do movimento comum; e.acao = { t, dur, passo(e, A, dt), fim, des } */
function acaoPasso(e, dt) { const A = e.acao; A.t += dt; if (A.passo(e, A, dt) || A.t >= A.dur) { e.acao = null; e.alto = 0; e.manso = A.manso0; A.fim?.(e, A); } }
const agirF = (e, dur, passo, o = {}) => { e.acao = { t: 0, dur, passo, manso0: e.manso, ...o }; };
const AF = (e, k = 1.15) => ({ d: danoIni(e.nv) * e.b.dano * k / 1.4 }), andaA = (e, a, v, dt) => andarIni(e, Math.cos(a) * v, Math.sin(a) * v, dt), logoE = (e, s, f) => e.fila.push([s, f]), olhaP = (o, p = J.p) => Math.atan2(p.y - o.y, p.x - o.x);
const rumoT = (b, a, v) => { b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; };
const AT_NOVO = {
  salto: ['Salto com aparas', (e, a, p, m) => { const d = Math.min(95, dist(e, p)), u = { x: e.x + Math.cos(m) * d, y: e.y + Math.sin(m) * d }; if (bateE(u.x, u.y, e.r)) return; const X = e.x, Y = e.y; perigo(e, AF(e, 1.2), { ...u, r: 19, av: .8 }); agirF(e, .8, (e, A) => { const k = lim((A.t - .2) / .6, 0, 1); e.manso = true; e.x = X + (u.x - X) * k; e.y = Y + (u.y - Y) * k; e.alto = Math.sin(k * Math.PI) * 26; }, { fim: () => { for (let i = 0; i < a.n; i++) chuta(e, m + i * TAU / a.n, a.v, { vida: 1.1 }); } }); }],
  volta: ['Vai e volta', (e, a, p, m) => { for (let i = 0; i < a.n; i++) { const g1 = m + (i - (a.n - 1) / 2) * .5; chuta(e, g1, a.v, { vida: 2.3, passo(b) { rumoT(b, g1, a.v * Math.cos(b.t / 2.3 * Math.PI)); } }); } }],
  aneisd: ['Dois anéis desencontrados', (e, a) => { const g0 = Math.random() * TAU; for (const k of [0, 1]) logoE(e, k * .4, () => { for (let i = 0; i < a.n; i++) chuta(e, g0 + (i + k / 2) * TAU / a.n, a.v * (1 + k * .35)); }); }],
  rastro: ['Rastro que estoura', (e, a) => { for (let i = 0; i < a.n; i++) logoE(e, i * .3, () => perigo(e, AF(e), { x: e.x, y: e.y + e.r * .5, r: 14, av: .75, dur: .25 })); }],
  bicada: ['Bicadas em linha', (e, a, p) => { for (let i = 0; i < a.n; i++) logoE(e, i * .42, () => perigo(e, AF(e, 1.2), { f: 'linha', a: olhaP(e), comp: 105, larg: 13, av: .62, dur: .14 })); }],
  pausa: ['Param no ar e partem', (e, a) => { const g0 = Math.random() * TAU; for (let i = 0; i < a.n; i++) chuta(e, g0 + i * TAU / a.n, 74, { vida: 3.4, passo(b) { if (b.t < .55) return; if (b.t < 1.15) rumoT(b, 0, 0); else if (!b.foi) { b.foi = 1; rumoT(b, olhaP(b) + (i % 2 ? .12 : -.12), a.v); } } }); }],
  lacre: ['Poças quentes', (e, a, p) => { for (let i = 0; i < a.n; i++) { const u = i ? lugarMec(p, 30, 62) : { x: p.x, y: p.y }; perigo(e, AF(e, .75), { ...u, r: 19, av: .95, dur: 3, cada: .7, cor: '#d9402f' }); } }],
  batida: ['Ondas com brecha', (e, a, p, m) => { for (let i = 0; i < a.n; i++) logoE(e, i * .75, () => perigo(e, AF(e, 1.1), { f: 'anel', r: e.r + 5, larg: 8, vao: .62, va: olhaP(e) + entre(-.9, .9), av: .55, dur: 1.5, cada: 9, cor: '#ff7a5a', anda(z, dt) { if (z.t > z.av) z.r += a.v * dt; } })); }],
  rasante: ['Rasante com selos', (e, a, p, m) => { const L = dist(e, p) + 75, v = L / .8; perigo(e, AF(e, .9), { f: 'linha', a: m, comp: L, larg: 12, av: .5, dur: .1 }); agirF(e, 1.3, (e, A, dt) => { e.alto = 9; if (A.t < .5) return; e.manso = true; if (!andaA(e, m, v, dt)) return true; if ((A.n = (A.n || 0) - dt) < 0) { A.n = .8 / a.n; for (const s of [-1, 1]) chuta(e, m + s * 1.57, a.v, { vida: 1.3 }); } }); }],
  zigue: ['Tiros em ziguezague', (e, a, p, m) => { for (let i = 0; i < a.n; i++) logoE(e, i * .16, () => { const g1 = olhaP(e), s = i % 2 ? 1 : -1; chuta(e, g1, a.v, { passo(b) { rumoT(b, g1 + s * (Math.floor(b.t / .32) % 2 ? .75 : -.75), a.v); } }); }); }],
  rola: ['Rola e ricocheteia', (e, a, p, m) => { let vx = Math.cos(m) * a.v, vy = Math.sin(m) * a.v; agirF(e, .5 + a.n * .7, (e, A, dt) => { e.gT = A.t; if (A.t < .5) return; const x = e.x, y = e.y; J.movE = e; if (bateE(x + vx * dt, y, e.r)) vx = -vx; if (bateE(e.x, y + vy * dt, e.r)) vy = -vy; J.movE = null; andarIni(e, vx, vy, dt); if (dist(e, J.p) > 115 && !(A.vira > A.t)) { A.vira = A.t + .5; const g1 = olhaP(e); vx = Math.cos(g1) * a.v; vy = Math.sin(g1) * a.v; } }, { gira: 1 }); }],
  raiz: ['Espinhos em rodas', (e, a) => { for (let i = 0; i < a.n; i++) perigo(e, AF(e, 1.1), { f: 'banda', r0: e.r + i * 26, r1: e.r + 24 + i * 26, av: .7 + i * .4, dur: .16, cor: '#9fd05a' }); }],
  portas: ['Tiros de portas em volta', (e, a, p) => { const g0 = Math.random() * TAU; for (let i = 0; i < a.n; i++) { const g1 = g0 + i * TAU / a.n, u = { x: p.x + Math.cos(g1) * 82, y: p.y + Math.sin(g1) * 82 }; if (TAPA.has(tile(J.m, u.x, u.y))) continue; faisca(u.x, u.y, e.b.cor, 8, 40); for (let k = 0; k < 2; k++) chuta(e, 0, 0, { ...u, r: 4, passo(b) { if (b.t < .8 + k * .18) { b.vx = b.vy = 0; b.r = 2.4 + b.t * 1.8; } else if (!b.foi) { b.foi = 1; rumoT(b, olhaP(b), a.v); } } }); } }],
  cruz: ['Cruz e xis', (e, a) => { for (let r = 0; r < a.n; r++) logoE(e, r * .38, () => { for (let i = 0; i < 4; i++) for (const v of [1, .72]) chuta(e, i * TAU / 4 + (r % 2 ? TAU / 8 : 0), a.v * v); }); }],
  ima: ['Puxa e estoura', (e, a) => { perigo(e, AF(e, 1.25), { r: 34, av: 1.7, dur: .18, anda(z) { z.x = e.x; z.y = e.y; } }); agirF(e, 1.7, (e, A, dt) => { if (dist(e, J.p) < 150) { const g1 = olhaP(J.p, e); empurraMec(Math.cos(g1) * a.v, Math.sin(g1) * a.v, dt); } }, { puxa: 1, fim: () => { for (let i = 0; i < a.n; i++) chuta(e, i * TAU / a.n, 74); } }); }],
  datilo: ['Linhas de letras', (e, a, p, m) => { for (let r = 0; r < 2; r++) for (let i = 0; i < a.n; i++) logoE(e, r * .6 + i * .07, () => { const l = (i - (a.n - 1) / 2) * 15 * (r ? -1 : 1); chuta(e, m, a.v, { x: e.x - Math.sin(m) * l, y: e.y + Math.cos(m) * l, r: 3 }); }); }],
  alfinetes: ['Alfinetes em caracol', (e, a) => { const g0 = olhaP(e); for (let i = 0; i < a.n; i++) { const g1 = g0 + i * .72, r = e.r + 8 + i * 6.5; perigo(e, AF(e), { x: e.x + Math.cos(g1) * r, y: e.y + Math.sin(g1) * r, r: 10, av: .5 + i * .085, dur: .15 }); } }],
  po: ['Nuvem que segue', (e, a, p) => { for (let i = 0; i < a.n; i++) perigo(e, AF(e, .55), { x: e.x + (i ? 24 : -24), y: e.y, r: 22, av: .8, dur: 3.6, cada: .8, cor: '#b9a0d9', aoBater() { J.mq.lento = 1.1; }, anda(z, dt) { if (z.t < z.av) return; const g1 = olhaP(z); z.x += Math.cos(g1) * a.v * dt; z.y += Math.sin(g1) * a.v * dt; } }); }],
  xis: ['Fios cruzados', (e, a, p) => { const g0 = Math.random() * TAU, u = { x: p.x, y: p.y }; for (let i = 0; i < a.n; i++) perigo(e, AF(e, 1.15), { ...u, f: 'linha', a: g0 + i * Math.PI / a.n, comp: 95, larg: 9, dois: true, av: .85 + i * .12, dur: .3 }); }],
  estocada: ['Estocada longa', (e, a, p, m) => { perigo(e, AF(e, 1.35), { f: 'linha', a: m, comp: 74, larg: 24, av: .6, dur: .16 }); e.prep = .6; e.inv = { a: m, v: a.v }; }],
  bolhas: ['Bolhas que estouram', (e, a, p, m) => { for (let i = 0; i < a.n; i++) chuta(e, m + (i - (a.n - 1) / 2) * .7, 36, { r: 6.5, vida: 9, passo(b) { b.r = 6 + Math.sin(b.t * 9) * .9; if (b.t < 1.25 + i * .14) return; b.fim = true; for (let k = 0; k < 6; k++) chuta(e, k * TAU / 6 + i, a.v, { x: b.x, y: b.y, vida: 1.5, r: 3 }); } }); }],
  varre: ['Varrida', (e, a, p, m) => { const s = e.dir = -e.dir; for (let i = 0; i < a.n; i++) logoE(e, i * .055, () => { const k = i / (a.n - 1 || 1) * 2, u = k < 1 ? k : 2 - k; chuta(e, m + s * (u - .5) * 1.7, a.v * (k < 1 ? 1 : .8)); }); }],
  aviao: ['Aviõezinhos que seguem', (e, a, p, m) => { for (let i = 0; i < a.n; i++) chuta(e, m + (i - (a.n - 1) / 2) * .9, a.v, { vida: 3.3, passo(b, f) { if (b.t > 2.1) return; const g1 = Math.atan2(b.vy, b.vx); rumoT(b, g1 + lim(dAng(olhaP(b), g1), -1.7 * f, 1.7 * f), a.v); } }); }],
  marcha: ['Jatos que caminham', (e, a, p, m) => { for (let j = 0; j < a.n; j++) for (let i = 0; i < 7; i++) { const g1 = m + (j - (a.n - 1) / 2) * .6, r = e.r + 14 + i * 21; perigo(e, AF(e), { x: e.x + Math.cos(g1) * r, y: e.y + Math.sin(g1) * r, r: 12, av: .5 + i * .13, dur: .16, cor: '#6fc4f0' }); } }],
  senoide: ['Notas que ondulam', (e, a, p, m) => { for (let i = 0; i < a.n; i++) logoE(e, i * .2, () => { for (const s of [-1, 1]) chuta(e, m, a.v, { passo(b) { const l = Math.cos(b.t * 6) * 95 * s; b.vx = Math.cos(m) * a.v - Math.sin(m) * l; b.vy = Math.sin(m) * a.v + Math.cos(m) * l; } }); }); }],
  cordas: ['Cordas paralelas', (e, a, p, m) => { const s = e.dir = -e.dir; for (let i = 0; i < a.n; i++) { const l = (i - (a.n - 1) / 2) * 29; perigo(e, AF(e, 1.15), { x: p.x - Math.sin(m) * l, y: p.y + Math.cos(m) * l, a: m, f: 'linha', comp: 110, larg: 7, dois: true, av: .8 + (s > 0 ? i : a.n - 1 - i) * .16, dur: .2, cor: '#ffe08a' }); } }],
  botes: ['Botes seguidos', (e, a) => { agirF(e, a.n * .55, (e, A, dt) => { const k = A.t % .55, q = A.t / .55 | 0; if (A.q !== q) { A.q = q; A.a = olhaP(e); e.carga = 0; } if (k > .27) { andaA(e, A.a, a.v, dt); if (Math.random() < .5) faisca(e.x, e.y, e.b.cor, 1, 20); } }, { mira: 1 }); }],
  semeia: ['Sementes que brotam', (e, a, p) => { for (let i = 0; i < a.n; i++) { const u = lugarMec(p, 26, 70); perigo(e, AF(e, .9), { ...u, r: 9, av: 1.2 + i * .25, dur: .2, cor: '#8fd96a', anda(z) { if (z.t < z.av || z.deu) return; z.deu = 1; const g0 = Math.random() * TAU; for (let k = 0; k < 5; k++) chuta(e, g0 + k * TAU / 5, a.v, { x: z.x, y: z.y, vida: 1.6, r: 3 }); } }); } }],
  bolona: ['Bola que cresce', (e, a, p, m) => { chuta(e, m, a.v, { r: 4, vida: 9, d: danoIni(e.nv) * e.b.dano * 1.5, passo(b) { b.r = Math.min(13, 4 + b.t * 5.5); if (b.t < 1.9) return; b.fim = true; for (let k = 0; k < a.n; k++) chuta(e, k * TAU / a.n, 70, { x: b.x, y: b.y, vida: 1.4 }); } }); }],
  sopro: ['Sopro em cone', (e, a, p, m) => { e.esq = p.x < e.x; perigo(e, AF(e, .8), { f: 'cone', r: 60 + a.n * 3, a: m, ab: .5, av: .75, dur: .8, cada: .3, cor: '#9aa3b8', aoBater() { J.mq.lento = .8; } }); agirF(e, 1.5, () => {}); }],
  muralha: ['Muro que avança', (e, a, p, m) => { for (let i = 0; i < a.n; i++) { const g1 = m + (i - (a.n - 1) / 2) * .27; chuta(e, 0, 0, { x: e.x + Math.cos(g1) * 27, y: e.y + Math.sin(g1) * 27, r: 4, vida: 4, passo(b) { if (b.t < .25 + (i % 2) * .45 + .5) b.vx = b.vy = 0; else rumoT(b, m, a.v); } }); } }],
  pedrada: ['Pedrada com lascas', (e, a, p) => { const u = { x: p.x + (J.mq.x || 0) * 34, y: p.y + (J.mq.y || 0) * 34 }; perigo(e, AF(e, 1.5), { ...u, r: 30, av: 1.1, dur: .18, anda(z) { if (z.t < z.av || z.deu) return; z.deu = 1; J.treme = Math.max(J.treme, .2); for (let k = 0; k < a.n; k++) chuta(e, k * TAU / a.n, a.v, { x: z.x, y: z.y, vida: 1.3 }); } }); }],
  orbe: ['Giram em volta e se soltam', (e, a) => { const g0 = Math.random() * TAU, s = e.dir; for (let i = 0; i < a.n; i++) chuta(e, 0, 0, { vida: 4.4, passo(b, f) { const g1 = g0 + i * TAU / a.n + s * b.t * 3.2; if (b.t < 1.3 + i * .12 && !e.morto) { b.x = e.x + Math.cos(g1) * 27; b.y = e.y + Math.sin(g1) * 27; b.vx = b.vy = 0; } else if (!b.foi) { b.foi = 1; rumoT(b, olhaP(b), a.v); } } }); }],
  truque: ['Troca de lugar com bomba', (e, a, p, m) => { const u = { x: p.x + Math.cos(m) * 72, y: p.y + Math.sin(m) * 72 }; J.movE = e; const ruim = bateE(u.x, u.y, e.r); J.movE = null; perigo(e, AF(e, 1.25), { x: e.x, y: e.y, r: 27, av: .85, dur: .18 }); faisca(e.x, e.y, e.b.cor, 14, 70); if (!ruim) { e.x = u.x; e.y = u.y; e.nasce = .3; } logoE(e, .45, () => { const g1 = olhaP(e); for (let i = 0; i < a.n; i++) chuta(e, g1 + (i - (a.n - 1) / 2) * .28, a.v); }); }],
};
for (const [k, [n]] of Object.entries(AT_NOVO)) TIPOS_AT.push([k, n]);

/* jeitos */
const JEITOS = [['', 'Nenhum'], ['espinhoso', 'Solta espinhos ao apanhar'], ['escudo', 'Escudo na frente'], ['protege', 'Protege quem está perto'], ['divide', 'Vira dois ao cair'], ['estoura', 'Estoura ao cair'], ['some', 'Some quando está longe']];
const ESC_VEL = 1.5;
function jeitoGolpe(e) {
  let k = 1; if (e.b.jeito === 'escudo' && !(e.prep > 0 || e.carga > 0 || e.tonto > 0) && Math.abs(dAng(olhaP(e), e.frente ?? 0)) < 1) { k = .35; e.escB = J.t + .15; }
  if (e.b.jeito !== 'protege') for (const o of J.ini) if (o.b.jeito === 'protege' && !o.morto && !o.fora && dist(o, e) < 62) { k *= .6; break; } return k;
}
AO_FERIR.push((e, d, o) => { if (e.b.jeito !== 'espinhoso' || o.quieto || e.hp <= 0 || e.espT > J.t || Math.random() > .3) return; e.espT = J.t + 1; const g1 = olhaP(e); for (const s of [-.35, 0, .35]) chuta(e, g1 + s, 78, { vida: 1.4, r: 3 }); });
AO_MORRER.push(e => {
  if (e.b.jeito === 'estoura') zona({ tipo: 'aviso', x: e.x, y: e.y, r: 26, dur: .85, d: danoIni(e.nv) * e.b.dano * 1.1, nv: e.nv, cor: VERMELHO });
  if (e.b.jeito === 'divide' && !e.metade) for (const s of [-1, 1]) { const q = livre(e.x + s * 14, e.y), n = criarIni(e.tipo, q.x, q.y, e.nv, { metade: true, pouco: true, sala: e.sala, nasce: .3, esc: e.esc * .68, r: Math.max(5, e.r * .7) }); if (n) n.hp = n.max = Math.max(1, Math.round(e.max * .3)); }
});
AO_PASSO.push(dt => { for (const e of J.ini) { const j = e.b.jeito; if (j === 'escudo') { const a = olhaP(e, alvoDe(e)); e.frente ??= a; if (!(e.tonto > 0)) e.frente += lim(dAng(a, e.frente), -ESC_VEL * dt, ESC_VEL * dt); } else if (j === 'some') e.vista = e.fora || e.flash > 0 || e.fila.length || dist(e, J.p) < 58 ? Math.min(1, (e.vista ?? 1) + dt * 5) : Math.max(.16, (e.vista ?? 1) - dt * 1.6); } });
VER_CHAO.push((q, t) => { for (const e of J.ini) { if (e.morto || e.sumido) continue; if (e.b.jeito === 'protege' && !e.fora) { q.globalAlpha = .28 + Math.sin(t * 3) * .06; circ2(q, e.x, e.y, 62, '#ffd98a', 1.4, .22); q.globalAlpha = 1; } if (e.acao?.puxa) for (let i = 0; i < 3; i++) { const k = 1 - (t * 1.4 + i / 3) % 1; q.globalAlpha = (1 - k) * .8; circ2(q, e.x, e.y, 30 + k * 115, i % 2 ? '#7fb4ff' : '#ff7a7a', 1.6); q.globalAlpha = 1; } if (e.acao?.mira && e.acao.t % .55 < .27) { q.globalAlpha = .6; riscoM(q, e.x, e.y, e.x + Math.cos(e.acao.a || 0) * 60, e.y + Math.sin(e.acao.a || 0) * 60, VERMELHO, 1.6); q.globalAlpha = 1; } } });
VER_INI.push((q, e, t) => { if (e.b.jeito !== 'escudo' || e.sumido || e.nasce > 0) return; const a = e.frente ?? 0, aberto = e.prep > 0 || e.carga > 0 || e.tonto > 0; q.save(); q.globalAlpha = aberto ? .25 : 1; q.lineCap = 'round'; for (const [c, w] of [[TINTA, 6], [e.escB > t ? '#ffffff' : '#ffd98a', 3]]) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.arc(e.x, e.y, e.r + 6, a - .85, a + .85); q.stroke(); } q.restore(); });

/* as espécies */
const FAUNA = [
  ['apontador', 'clipe'], ['ouricoalf', 'lagartac'], ['flamingosal', 'estrelasal'], ['salamandra', 'tambor'], ['morcegov', 'cuco'], ['tatu', 'cacto'], ['portaperdida', 'comoda'], ['ima', 'datilografa'], ['alfineteira', 'mariposaf'],
  ['cerzideira', 'dedal'], ['caldeirinho', 'vassoura'], ['garca', 'caramujo'], ['peixeflauta', 'harpaconcha'], ['beijaflor', 'topiario'], ['bonecocinza', 'foca'], ['escudeiro', 'catapulta'], ['coroavazia', 'bobo'],
];
{
  const D = DADOS, a = (t, n, v, cd, o = {}) => ({ t, n, v, cd, ...o }), i = (n, arte, cor, vida, dano, vel, mov, mat, jeito, ...at) => ({ n, arte, cor, vida, dano, vel, mov, at, mat, jeito });
  Object.assign(D.inimigos, {
    apontador: i('Apontador Saltitante', 'apontador', '#5a9fd0', 1.1, 1, 22, 'segue', 'tinta', '', a('salto', 5, 62, 2.6)), clipe: i('Clipe Enroscado', 'clipe', '#8fa0b8', .9, .9, 40, 'orbita', 'tinta', '', a('volta', 2, 92, 2.4)),
    ouricoalf: i('Ouriço-Alfinete', 'ouricoalf', '#8a6a4f', 1.4, 1, 30, 'segue', 'folha', 'espinhoso', a('aneisd', 6, 50, 3)), lagartac: i('Lagarta-Acento', 'lagartac', '#7fbf4a', 1.2, 1, 48, 'segue', 'folha', '', a('rastro', 6, 60, 2.8)),
    flamingosal: i('Flamingo de Sal', 'flamingosal', '#f08aa8', 1.1, 1.1, 40, 'foge', 'sal', '', a('bicada', 2, 60, 2.6)), estrelasal: i('Estrela da Salina', 'estrelasal', '#5fb0c9', 1.3, 1, 18, 'vaga', 'sal', '', a('pausa', 5, 98, 2.9)),
    salamandra: i('Salamandra de Lacre', 'salamandra', '#d0382f', 1.3, 1.1, 50, 'orbita', 'brasa', '', a('lacre', 2, 60, 2.8)), tambor: i('Tambor de Guerra', 'tambor', '#a8323f', 1.8, 1.1, 22, 'segue', 'brasa', '', a('batida', 2, 78, 3.4)),
    morcegov: i('Morcego-Envelope', 'morcegov', '#5a4a86', 1, 1.1, 54, 'orbita', 'pagina', '', a('rasante', 4, 58, 2.8)), cuco: i('Cuco da Meia-Noite', 'cuco', '#7a5236', 1.6, 1.1, 20, 'foge', 'asa', '', a('zigue', 4, 92, 2.5)),
    tatu: i('Tatu de Barbante', 'tatu', '#c9a368', 1.8, 1.2, 30, 'segue', 'po', '', a('rola', 4, 135, 3)), cacto: i('Cacto-Percevejo', 'cacto', '#5fa05a', 1.7, 1.1, 0, 'parado', 'po', 'espinhoso', a('raiz', 4, 60, 2.9)),
    portaperdida: i('Porta Perdida', 'portaperdida', '#8a5a3a', 1.8, 1.1, 24, 'pisca', 'linha', '', a('portas', 3, 104, 3)), comoda: i('Cômoda Faminta', 'comoda', '#b0783f', 2, 1.1, 26, 'segue', 'linha', '', a('cruz', 3, 74, 2.8)),
    ima: i('Ímã Rabugento', 'ima', '#d0404a', 1.9, 1.2, 28, 'segue', 'lata', '', a('ima', 8, 52, 3.6)), datilografa: i('Datilógrafa Solitária', 'datilografa', '#4f6a6a', 1.7, 1.1, 22, 'foge', 'lata', '', a('datilo', 7, 76, 2.8)),
    alfineteira: i('Tartaruga-Alfineteira', 'alfineteira', '#d0506a', 2.1, 1.1, 24, 'segue', 'linha', 'espinhoso', a('alfinetes', 14, 60, 3)), mariposaf: i('Mariposa de Feltro', 'mariposaf', '#a888cf', 1, 1, 46, 'orbita', 'asa', '', a('po', 1, 30, 4), a('mira', 2, 78, 2.6)),
    cerzideira: i('Aranha Cerzideira', 'cerzideira', '#5a6a5f', 1.4, 1.15, 44, 'pisca', 'linha', '', a('xis', 2, 60, 2.5)), dedal: i('Cavaleiro de Dedal', 'dedal', '#b8c0d0', 1.7, 1.25, 34, 'segue', 'linha', 'escudo', a('estocada', 1, 190, 2.7)),
    caldeirinho: i('Caldeirinho', 'caldeirinho', '#4a4560', 1.9, 1.1, 24, 'segue', 'folha', 'estoura', a('bolhas', 3, 66, 2.9)), vassoura: i('Vassoura Rebelde', 'vassoura', '#d9a84a', 1.2, 1.1, 58, 'orbita', 'linha', '', a('varre', 13, 88, 2.6)),
    garca: i('Garça de Origami', 'garca', '#dfe8f0', 1.2, 1.1, 36, 'foge', 'orvalho', '', a('aviao', 3, 76, 2.8)), caramujo: i('Caramujo-Regador', 'caramujo', '#4fa08a', 2.2, 1.1, 16, 'segue', 'orvalho', '', a('marcha', 3, 60, 2.7)),
    peixeflauta: i('Peixe-Flauta', 'peixeflauta', '#3f9fc0', 1.1, 1.1, 52, 'orbita', 'orvalho', '', a('senoide', 3, 80, 2.4)), harpaconcha: i('Concha Harpista', 'harpaconcha', '#e8b0a0', 1.7, 1.1, 14, 'vaga', 'orvalho', '', a('cordas', 4, 60, 2.9)),
    beijaflor: i('Beija-Flor Carimbador', 'beijaflor', '#2fa07a', .9, 1.2, 66, 'orbita', 'asa', '', a('botes', 3, 215, 2.6)), topiario: i('Arbusto Podado', 'topiario', '#3f8f4f', 2, 1.1, 20, 'segue', 'folha', '', a('semeia', 3, 72, 3)),
    bonecocinza: i('Boneco de Cinza', 'bonecocinza', '#aab0c0', 1.7, 1.2, 26, 'segue', 'pelo', 'divide', a('bolona', 8, 58, 2.8)), foca: i('Foca de Carvão', 'foca', '#4a5064', 1.5, 1.2, 50, 'segue', 'pelo', '', a('sopro', 8, 60, 2.9)),
    escudeiro: i('Escudeiro de Chumbo', 'escudeiro', '#6a7288', 2.4, 1.15, 28, 'segue', 'ferro', 'protege', a('muralha', 7, 88, 2.9)), catapulta: i('Catapulta Andarilha', 'catapulta', '#7a5a42', 1.8, 1.3, 22, 'foge', 'ferro', '', a('pedrada', 7, 78, 2.7)),
    coroavazia: i('Coroa Vazia', 'coroavazia', '#d9a52f', 1.6, 1.25, 40, 'orbita', 'lasca', '', a('orbe', 6, 112, 2.9)), bobo: i('Bobo Partido', 'bobo', '#7a2f5a', 1.4, 1.2, 44, 'foge', 'lasca', 'some', a('truque', 5, 86, 3)),
  });
  FAUNA.forEach((l, k) => { const r = D.regioes[k]; r.bichos = [...r.bichos, ...l]; r.fauna = 1; });
}
// quem a missão pede aparece mais, já que agora há mais espécies por região
function sorteiaBicho(R) { const l = S.miss.at.map(missao).filter(M => M?.tipo === 'matar' && R.bichos.includes(M.alvo)); return l.length && Math.random() < .35 ? sorteio(l).alvo : sorteio(R.bichos); }
// mundos que o admin já tinha mexido recebem as espécies novas uma vez só
const faunaVelha = (r, i) => r.fauna ? r : { ...r, fauna: 1, bichos: [...new Set([...(Array.isArray(r.bichos) ? r.bichos : []), ...(FAUNA[i] || [])])] };
// como escapar de cada golpe, para o guia
const DICA_AT = {
  salto: 'Mira onde você está. Saia do círculo e cuidado com as aparas na queda.', volta: 'As argolas voltam. Não fique na linha delas depois que passam.', aneisd: 'O segundo anel vem nos espaços do primeiro. Dê um passo para o lado entre um e outro.', rastro: 'Os pingos que ela deixa estouram. Não corra atrás dela.', bicada: 'Cada bicada é uma linha. Ande de lado.',
  pausa: 'Os tiros param no ar e só então miram em você. Mova-se quando eles partirem.', lacre: 'As poças ficam no chão e queimam. Lute longe delas.', batida: 'Passe pela brecha de cada onda.', rasante: 'Saia da linha marcada. Ele larga selos para os lados enquanto passa.', zigue: 'Os tiros mudam de lado no caminho. De longe é mais fácil de ler.',
  rola: 'Bate nas paredes e volta. Espere cansar para atacar.', raiz: 'As rodas saem de dentro para fora. Entre na que já passou.', portas: 'Os tiros nascem em volta de você. Ande assim que crescerem.', cruz: 'Primeiro em cruz, depois em xis. Fique entre os braços e troque de lugar.', ima: 'Ande contra o puxão até sair do círculo.',
  datilo: 'A linha é escrita de um lado para o outro. Fuja para o lado em que ela começou.', alfinetes: 'O caracol sai de perto dele e abre. Fique colado ou bem longe.', po: 'A nuvem é lenta e deixa você lento. Dê a volta nela.', xis: 'Os fios se cruzam em você. Vá para o meio de dois deles.', estocada: 'O golpe é comprido e estreito. Desvie de lado e bata por trás do escudo.',
  bolhas: 'As bolhas estouram sozinhas. Não fique perto quando pararem.', varre: 'Vai e volta como uma vassoura. Atravesse logo depois que passar por você.', aviao: 'Os aviõezinhos fazem curva aberta. Vire rápido e eles passam.', marcha: 'Os jatos caminham na sua direção. Fique entre duas filas.', senoide: 'As notas se cruzam no meio. Fique longe da linha do centro.',
  cordas: 'As cordas tocam uma de cada vez. Fique no vão entre elas.', botes: 'São botes seguidos, e cada um mira de novo. Continue andando de lado.', semeia: 'As sementes brotam em tiros. Afaste-se delas.', bolona: 'A bola cresce e se parte no fim. Desvie cedo.', sopro: 'Curto e largo. Recue ou passe para trás dela.',
  muralha: 'Metade do muro sai antes da outra. Passe pelos buracos.', pedrada: 'Cai para onde você está indo. Mude de direção.', orbe: 'Os orbes giram antes de sair. Chegue perto só depois que soltar.', truque: 'Some, deixa uma bomba e aparece do outro lado. Vire-se logo.',
};
const DICA_JEITO = { espinhoso: 'Às vezes solta espinhos quando apanha.', escudo: 'O escudo segura mais da metade do dano. Dê a volta: ele gira devagar. Quando ataca, fica aberto.', protege: 'Quem está dentro do círculo dele leva menos dano. Comece por ele.', divide: 'Quando cai, vira dois menores.', estoura: 'Estoura pouco depois de cair. Afaste-se.', some: 'De longe quase não aparece. Chegue perto ou siga os tiros.' };
function textoGolpes(i) { const e = W.inimigos[i], l = (e.at || []).filter(a => DICA_AT[a.t]); return [...l.map(a => h('p', null, h('b', null, AT_NOVO[a.t][0] + '. '), DICA_AT[a.t])), DICA_JEITO[e.jeito] && h('p', null, DICA_JEITO[e.jeito])]; }
