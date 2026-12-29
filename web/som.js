// Quem toca as músicas de musicas.js, os sons de cada grimório e o som do lugar. Tudo é gerado na hora, sem arquivos de áudio.
// Leve de propósito: cada música usa poucos osciladores que ficam ligados e só mudam de nota. Três volumes por aparelho: Op.vMus, Op.vEfe e Op.vAmb (0 a 100).
Op.vMus ??= 50; Op.vEfe ??= 80; Op.vAmb ??= 60;
DADOS.trilhas = Object.fromEntries(Object.entries(MUSICAS).map(([k, M]) => [k, { n: M.onde, usa: k, vel: 100, tom: 0, vol: 100 }]));
const INSTR = { // onda (harmônicos), ataque, queda, sustento, quanto da nota soa, fim
  pulso: [{ d: .25 }, .004, .18, .6, .9, .03], pulso2: [{ d: .125 }, .004, .14, .5, .85, .03], flauta: [[1, .22, .1, .03], .03, .5, .85, .95, .05], caixinha: [[1, 0, .28, 0, .12, 0, .05], .002, .26, .12, 1, .16], harpa: [[1, .5, .22, .14, .07, .04], .002, .17, .16, 1, .1], corda: [[1, .48, .3, .2, .12, .08, .05], .14, 1, .9, 1, .22], metal: [[1, .8, .62, .4, .26, .16, .1, .06], .018, .25, .72, .9, .05], orgao: [[1, .55, .1, .4, .05, .2, 0, .14], .012, .6, .9, .95, .04], baixo: [[1, .72, .42, .24, .14, .08], .004, .22, .55, .85, .03],
}, MIX = { voz: .105, harm: .042, arp: .038, bx: .085, nota: .017, k: .17, s: .055, h: .02 };
const ACERTO_VOL = { inicio: 0.94, atlas: 1.06, branco: 0.77, fiandeiras: 1, orvalho: 0.72, nanquim: 1, lombada: 1.26, remendo: 1.27, dedal: 1.26, gota: 0.76, vela: 0.8, frontispicio: 0.95, campo: 1.05, casa: 0.93, imperio: 0.93, mare: 0.83, deserto: 1.16, ceu: 0.72, raiz: 0.81, masmorra: 1.3, torre: 1.08, raid: 1.22, chefe: 1.08, mundial: 1.04, coroa: 1.05, final: 1.15 }; // correção medida, para nenhuma música sair mais alta que as outras
const hz = m => 440 * 2 ** ((m - 69) / 12);

/* da partitura para notas */
function lerMusica(k) {
  const M = MUSICAS[k]; if (M.lida) return M.lida; const E = ESCALAS[M.esc], grau = n => E[(n % 7 + 7) % 7] + 12 * Math.floor(n / 7), dobraAte = (m, a) => { while (m < a) m += 12; while (m >= a + 12) m -= 12; return m; }, lista = s => s.split(/\s+/);
  const parte = P => ({ ac: P.ac.split(' ').map(a => { const n = a - 1, b = dobraAte(M.ton + grau(n), 52), t = [0, 2, 4].map(z => dobraAte(M.ton + grau(n + z), b)); return { bx: dobraAte(M.ton + grau(n), 38), quinta: grau(n + 4) - grau(n), t: [...t, t[0] + 12].sort((x, y) => x - y) }; }),
    m: P.m.split('|').flatMap((c, i) => { const l = lista(c.trim()), s = []; l.forEach((x, j) => { if (x === '-') { if (s.length) s.at(-1).d++; else s.push({ i: i * M.p + j, d: 1, m: null }); } else if (x !== '.') s.push({ i: i * M.p + j, d: 1, m: M.ton + grau(x[0] - 1) + (x[1] === "'" ? 12 : x[1] === ',' ? -12 : 0) }); }); return s; }) });
  const A = parte(M.A), B = parte(M.B); for (const P of [A, B]) { P.notas = new Map(); for (const n of P.m) if (n.m != null) { const ac = P.ac[Math.floor(n.i / M.p)].t; let h1 = null; for (const t of ac) for (const o of [-24, -12, 0, 12, 24]) if (t + o <= n.m - 3 && t + o >= n.m - 10 && (h1 == null || t + o > h1)) h1 = t + o; P.notas.set(n.i, { ...n, h: h1 }); } }
  return M.lida = { A, B, arp: lista(M.arp), bx: lista(M.bx) };
}
class Tocador {
  constructor(ctx, k, saida, eco, de = 0) {
    const M = MUSICAS[k], g = ctx.createGain(); Object.assign(this, { ctx, k, M, L: lerMusica(k), saida: g, eco, i: de, prox: ctx.currentTime + .08, canais: {}, vivos: [], noite: false, luta: false, T: W?.trilhas?.[k] || { vel: 100, tom: 0, vol: 100 } });
    g.gain.value = 0; g.connect(saida); this.meio = ctx.createGain(); this.meio.gain.value = .22; g2(this.meio, eco);
    this.forma = M.bravo ? 'AABAB' : 'AABAR'; this.total = [...this.forma].reduce((s, f) => s + this.tamParte(f), 0);
    const r = ctx.createBufferSource(); r.buffer = ruidoBuf(ctx); r.loop = true; for (const [n, tipo, f, q] of [['s', 'bandpass', 1700, .6], ['h', 'highpass', 6500, .7]]) { const F = ctx.createBiquadFilter(), G1 = ctx.createGain(); F.type = tipo; F.frequency.value = f; F.Q.value = q; G1.gain.value = 0; r.connect(F).connect(G1).connect(g); this[n] = G1; } r.start(); this.vivos.push(r);
    const o = ctx.createOscillator(), G1 = ctx.createGain(); o.frequency.value = 50; G1.gain.value = 0; o.connect(G1).connect(g); o.start(); this.vivos.push(o); this.bumbo = [o, G1];
  }
  tamParte(f) { return (f === 'R' ? 4 : 8) * this.M.p; }
  canal(nome, ins, eco) { const id = nome + ins; if (this.canais[id]) return this.canais[id]; const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.setPeriodicWave(ondaDe(c, ins)); g.gain.value = 0; o.connect(g).connect(this.saida); if (eco) g.connect(this.meio); o.start(); this.vivos.push(o); return this.canais[id] = { o, g, ins }; }
  nota(nome, ins, t, m, dur, vol, eco) { const { o, g } = this.canal(nome, ins, eco), [, a, d, s, l, r] = INSTR[ins]; o.frequency.setValueAtTime(hz(m + num(this.T.tom)), t); g.gain.setTargetAtTime(vol, t, a); g.gain.setTargetAtTime(vol * s, t + a * 4, d); g.gain.setTargetAtTime(0, t + Math.max(.03, dur * l), r); }
  bate1(g, t, vol, d) { g.gain.setTargetAtTime(vol, t, .001); g.gain.setTargetAtTime(0, t + .008, d); }
  sobe(v, tempo = .7) { this.saida.gain.setTargetAtTime(v, this.ctx.currentTime, tempo); }
  fim(tempo = .5) { if (this.morto) return; this.morto = true; const c = this.ctx.currentTime; this.saida.gain.cancelScheduledValues(c); this.saida.gain.setTargetAtTime(0, c, tempo); for (const v of this.vivos) v.stop(c + tempo * 7); this.vivos[0].onended = () => { this.saida.disconnect(); this.meio.disconnect(); }; }
  adianta(ate) { const c = this.ctx.currentTime; if (this.prox < c) this.prox = c + .05; while (this.prox < ate) this.passo(); }
  passo() {
    const M = this.M, L = this.L, p = M.p; let i = this.i % this.total, volta = 0, f = 'A'; for (const x of this.forma) { const n = this.tamParte(x); f = x; if (i < n) break; i -= n; volta++; }
    const j = i % p, P = f === 'B' ? L.B : L.A, ac = P.ac[Math.floor(i / p) % P.ac.length], giro = Math.floor(this.i / this.total), t = this.prox; if (j === 0) { this.vN = this.noite && !M.bravo; this.vL = this.luta && !M.bravo; }
    const N = this.vN, F = this.vL || M.bravo, seg = 60 / M.vel / (num(this.T.vel, 100) / 100) * (N && !this.vL ? 1.14 : 1) / (this.vL ? 1.07 : 1), [i1, i2, iA, iP] = M.ins, dir = N && !F ? 'caixinha' : this.vL ? 'pulso' : giro % 2 ? i2 : i1;
    const n = f === 'R' ? null : P.notas.get(i); if (n) { this.nota('voz', dir, t, n.m + (dir === 'baixo' ? 12 : 0), n.d * seg, MIX.voz * (N && !F ? .8 : 1), true); if (n.h != null && (volta === 1 || volta >= 3 || F) && !(N && !F)) this.nota('harm', i2 === dir ? i1 : i2, t, n.h, n.d * seg, MIX.harm); }
    const a = L.arp[j]; if (a !== '.' && !(N && j % 2)) this.nota('arp', iA, t, ac.t[+a] + 12, seg * 1.3, MIX.arp * (f === 'R' ? 1.35 : 1), true);
    let b = L.bx[j]; if (this.vL) b = 'rror5ror'[j % 8]; if (b === 'r' || b === '5' || b === 'o') { let d = 1; while (!this.vL && j + d < p && L.bx[j + d] === '-') d++; this.nota('bx', 'baixo', t, ac.bx + (b === 'o' ? 12 : b === '5' ? ac.quinta % 12 : 0), d * seg, MIX.bx * (N && !F ? .8 : 1)); }
    if (j === 0) ac.t.slice(0, 3).forEach((m, x) => this.nota('n' + x, iP, t, m, p * seg, MIX.nota));
    if (!(N && !F) && f !== 'R' || F) { let q = M.bat[j]; if (this.vL) q = p === 6 ? 'khhxhh'[j] : 'k.hks.hk'[j]; if (q === 'k') { const [o, g] = this.bumbo; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(48, t + .09); this.bate1(g, t, MIX.k, .05); } if (q === 's' || q === 'x') this.bate1(this.s, t, MIX.s, .05); if (q === 'h' || q === 'x' || F && j % 2 === 0 && q === '.') this.bate1(this.h, t, MIX.h, .018); }
    this.i++; this.prox += seg;
  }
}
const g2 = (a, b) => b && a.connect(b), ondas = new WeakMap(), ruidos = new WeakMap();
function ondaDe(c, ins) { let m = ondas.get(c); if (!m) ondas.set(c, m = {}); if (m[ins]) return m[ins]; const h1 = INSTR[ins][0], n = 14, re = new Float32Array(n), im = new Float32Array(n); for (let i = 1; i < n; i++) im[i] = h1.d ? 2 / (i * Math.PI) * Math.sin(i * Math.PI * h1.d) : h1[i - 1] || 0; return m[ins] = c.createPeriodicWave(re, im); }
function ruidoBuf(c) { let b = ruidos.get(c); if (b) return b; b = c.createBuffer(1, c.sampleRate * 1.5 | 0, c.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; ruidos.set(c, b); return b; }

/* a mesa: música, efeitos e ambiente, cada um com o seu volume, e um freio no fim para nada estourar */
const curvaVol = v => (lim(num(v), 0, 100) / 100) ** 1.6;
Object.assign(Som, {
  peso: 0, pesoEm: 0, atual: null, pos: {}, quer: '', querEm: 0, quente: 0, teste: '',
  abre() {
    if (this.ctx) { if (this.ctx.state === 'suspended' && !document.hidden) this.ctx.resume(); return true; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    const c = this.ctx = new C(), freio = c.createDynamicsCompressor(); this.mesa(c, freio); freio.connect(c.destination); this.volumes(); return true;
  },
  mesa(c, saida) { // separada para dar para medir fora do tempo real
    const f = saida; if (f.threshold) { f.threshold.value = -14; f.knee.value = 12; f.ratio.value = 6; f.attack.value = .004; f.release.value = .2; } for (const b of ['mus', 'efe', 'amb']) { this[b] = c.createGain(); if (b !== 'mus') this[b].connect(saida); }
    this.abafa = c.createBiquadFilter(); this.abafa.type = 'lowpass'; this.abafa.frequency.value = 9000; this.mus.connect(this.abafa).connect(saida); const d = this.eco = c.createDelay(1), r = c.createGain(); d.delayTime.value = .29; r.gain.value = .32; d.connect(r).connect(d); d.connect(this.mus);
  },
  volumes() { if (!this.ctx) return; const t = this.ctx.currentTime, m = this._m ? 0 : 1; this.mus.gain.setTargetAtTime(m * curvaVol(Op.vMus) * 1.5, t, .06); this.efe.gain.setTargetAtTime(m * curvaVol(Op.vEfe) * 2, t, .03); this.amb.gain.setTargetAtTime(m * curvaVol(Op.vAmb) * 1.5, t, .1); },
  cabe(n = 1) { const a = this.ctx.currentTime; const v = this.peso * Math.exp(-(a - this.pesoEm) / .22); this.pesoEm = a; if (v > 26 && !this.pri) { this.peso = v; return 0; } this.peso = v + n; return this.pri ? 1 : 1 / (1 + this.peso * .1); }, // muitos golpes juntos: cada um sai mais baixo, e os que sobram não saem
  nota(f, t, dur, tipo = 'triangle', vol = .05, f2, saida) {
    const k = saida ? 1 : this.cabe(); if (!k) return; const c = this.ctx, o = c.createOscillator(), g = c.createGain(), a = c.currentTime + Math.max(0, t), z = 1 + (Math.random() - .5) * .035; o.type = tipo; o.frequency.setValueAtTime(f * z, a); if (f2) o.frequency.exponentialRampToValueAtTime(f2 * z, a + dur);
    g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(vol * k, a + .004); g.gain.exponentialRampToValueAtTime(.0001, a + dur); o.connect(g).connect(saida || this.efe); o.start(a); o.stop(a + dur + .01);
  },
  chia(f, t, dur, vol, f2, q = 1, tipo = 'bandpass', saida) { const k = saida ? 1 : this.cabe(); if (!k) return; const c = this.ctx, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(), a = c.currentTime + Math.max(0, t); s.buffer = ruidoBuf(c); F.type = tipo; F.Q.value = q; F.frequency.setValueAtTime(f, a); if (f2) F.frequency.exponentialRampToValueAtTime(f2, a + dur); g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(vol * k, a + Math.min(.02, dur / 4)); g.gain.exponentialRampToValueAtTime(.0001, a + dur); s.connect(F).connect(g).connect(saida || this.efe); s.start(a, Math.random()); s.stop(a + dur + .01); },
});

/* cada grimório tem a sua voz: onda, tom, deslize, duração, chiado (tom e força), melodia da magia e ritmo dela */
const VOZ_LIVRO = {
  relogio: ['square', 980, .66, .035, 5000, .012, [0, -5, 0, -5, 7], .045], ferro: ['square', 170, .4, .1, 1900, .035, [0, 6.3, 11.4, -5], .03], costelas: ['triangle', 620, .6, .05, 2600, .03, [0, 3, 7, 10, 5, 12], .035], vitral: ['sine', 1560, 1.5, .12, 6500, .014, [0, 4, 7, 11, 14], .04], mapa: ['sine', 1250, 1.6, .14, 0, 0, [12, 7, 4, 0, -5], .06], pergaminho: ['triangle', 430, .5, .05, 3400, .05, [0, 2, -3, 5], .05], obsidiana: ['sawtooth', 210, .35, .1, 1200, .045, [0, 1, -6, 6], .03],
  faminto: ['square', 330, .5, .06, 2400, .03, [0, -2, -4, -7, 0], .05], partido: ['triangle', 1350, .45, .07, 7000, .025, [0, -1, 11, -13], .028], mandibula: ['sawtooth', 150, .6, .07, 900, .06, [0, 12, 0, 12], .04], sino: ['sine', 294, 1, .3, 0, 0, [0, 7, 15.9, 19], .02], cranio: ['square', 240, .5, .09, 700, .05, [0, -5, 3], .05], jardim: ['triangle', 780, 1.2, .1, 4200, .014, [0, 2, 7, 9, 12], .06], espelho: ['sine', 1760, .8, .12, 7600, .016, [0, 12, 1, 13], .045],
  solnegro: ['sawtooth', 110, 1.8, .16, 500, .06, [0, 1, 3, 6], .06], buraco: ['sine', 420, .2, .2, 300, .05, [12, 6, 0, -6, -12], .05], fera: ['triangle', 880, 1.9, .09, 3000, .018, [0, 5, 9, 14], .04], proibido: ['square', 260, .7, .08, 2200, .035, [0, 6, 1, 7], .045], poema: ['triangle', 587, 1, .16, 3800, .012, [0, 3, 7, 10, 14], .07], partespelho: ['sawtooth', 520, .5, .05, 5200, .03, [0, 8, -4, 4], .03], nuvem: ['sawtooth', 90, 3, .08, 3600, .06, [0, 13, -2, 17], .025],
  simples: ['triangle', 330, 1.4, .1, 2000, .02, [0, 4, 7], .05], ...VOZES_NOVAS,
}, FORCA_ONDA = { square: .82, sawtooth: .95, triangle: 1.15, sine: 1.25 };
Som.livro = function (que, i = 0) { // sai: ataque comum; acerto: quando pega; magia: uma por golpe, da primeira à sexta
  const a = performance.now(), id = 'l' + que; if (this._m || !Op.vEfe || a - (this.ult[id] || 0) < (que === 'acerto' ? 65 : 45) || !this.abre()) return; this.ult[id] = a; const [w, f, des, d, rf, rv, mel, rit] = VOZ_LIVRO[tipoLivro(G())] || VOZ_LIVRO.simples, v = FORCA_ONDA[w];
  if (que === 'sai') { this.saiu = a; this.nota(f * 1.5, 0, d * .8, w, .02 * v, f * 1.5 * des); if (rv) this.chia(rf * 1.2, 0, d * .7, rv * .35); }
  else if (que === 'acerto') { this.nota(f, 0, d * 1.3, w, .04 * v, f * des); this.nota(f * .5, .005, d, 'sine', .03, f * .3); if (rv) this.chia(rf, 0, d, rv); }
  else { const n = 3 + i, sobe = i % 2 ? -1 : 1; for (let k = 0; k < n; k++) { const g = mel[(sobe > 0 ? k : n - 1 - k) % mel.length] + 12 * Math.floor((k + i) / mel.length) - (i > 3 ? 5 : 0); this.nota(f * 2 ** (g / 12), k * rit, d * 2.2, w, .045 * v, des === 1 ? undefined : f * 2 ** (g / 12) * (1 + (des - 1) * .35)); } if (i > 2) { this.nota(82 - i * 5, 0, .35 + i * .06, 'sine', .11, 36); this.chia(300 + i * 90, 0, .3 + i * .05, .05, 2400, .8); } if (rv) this.chia(rf * .7, 0, .12 + i * .04, rv * 1.1, rf * 1.6); }
};
const SONS_X = {
  fogo(n, c) { c(900, 0, .26, .06, 260); n(160, 0, .2, 'sawtooth', .03, 60); c(2600, .04, .12, .02, 1200); }, gelo(n, c) { [1900, 2500, 3100].forEach((f, i) => n(f, i * .035, .12, 'sine', .022, f * 1.2)); c(5200, 0, .14, .03, 7600); }, folha(n, c) { c(3600, 0, .1, .035, 1800); n(660, .02, .1, 'triangle', .035, 990); n(990, .09, .12, 'triangle', .03, 1320); }, pagina(n, c) { c(4200, 0, .08, .05, 1500); c(1700, .05, .1, .04, 3600); }, trovao(n, c) { c(260, 0, .5, .1, 70); n(90, 0, .45, 'sawtooth', .05, 34); c(2400, 0, .07, .05, 700); }, vazio(n, c) { n(420, 0, .34, 'sine', .06, 60); n(70, .06, .4, 'triangle', .06, 40); c(500, 0, .3, .03, 120); },
  bau(n, c) { CENAS.arca.som(n, c); }, vitoria(n) { [[0, 0], [4, .1], [7, .2], [12, .3], [7, .42], [12, .5], [16, .6]].forEach(([g, t]) => { n(392 * 2 ** (g / 12), t, .28, 'square', .03); n(196 * 2 ** (g / 12), t, .3, 'triangle', .05); }); },
  roca_colher(n, c) { c(3200, 0, .09, .05, 1500); n(520, .03, .08, 'triangle', .05, 880); n(780, .09, .1, 'triangle', .045, 1170); }, roca_arar(n, c) { c(420, 0, .14, .09, 190); n(110, 0, .1, 'sine', .07, 60); }, roca_semear(n, c) { for (let i = 0; i < 4; i++) c(2600 + i * 300, i * .045, .03, .035); }, roca_regar(n, c) { c(1500, 0, .45, .045, 3200, .7); for (let i = 0; i < 4; i++) n(700 + Math.random() * 700, i * .09, .05, 'sine', .015, 1500); }, roca_adubar(n, c) { c(700, 0, .16, .06, 350); }, roca_mato(n, c) { c(2400, 0, .07, .05, 900); c(2000, .1, .08, .05, 700); }, roca_praga(n, c) { c(5200, 0, .3, .035, 2600, .5); },
}, SONS_PRI = new Set(['nivel', 'chefe', 'item', 'erro', 'ok', 'vitoria', 'cura', 'transforma', 'dano']), tocaAntes = Som.toca;
Som.toca = function (q) {
  if (this._m || !Op.vEfe) return; if ((q === 'tiro' || q === 'corte') && performance.now() - (this.saiu || 0) < 40) return; // o som do próprio livro já saiu
  try { if (!this.abre()) return; this.pri = SONS_PRI.has(q); if (SONS_X[q]) { const a = performance.now(); if (a - (this.ult[q] || 0) >= 70) { this.ult[q] = a; SONS_X[q](this.nota.bind(this), this.chia.bind(this)); } } else tocaAntes.call(this, q); } catch { } finally { this.pri = false; }
};

/* que música cabe agora */
const chefeVivo = () => J.chefe && !J.chefe.morto && J.chefe.hp > 0 ? J.chefe : null, naRoca = p => J.m.tipo === 'paco' && !naCidadeMapa(p.x / T, p.y / T);
function temaAgora() {
  if (!S || !J.m || !J.p) return ''; if (J.vitrine) return 'inicio'; const m = J.m, c = chefeVivo(), p = J.p;
  if (c) return c.mundial ? 'mundial' : m.rr === 'coroa' ? 'coroa' : m.id === 'final' || m.id === 'margem' || W.masmorras[m.id]?.final ? 'final' : 'chefe';
  if (m.trilha) return m.trilha; if (m.tipo === 'casa') return 'casa'; if (m.tipo === 'paco') return naRoca(p) ? 'campo' : 'frontispicio'; if (m.tipo === 'raid') return m.rr === 'coroa' ? 'coroa' : 'raid'; if (m.torre) return 'torre'; if (m.abismo) return m.abismo.et > 1 ? 'coroa' : 'torre'; if (m.tipo === 'exped') return MUSICAS[m.exp] ? m.exp : 'ceu'; if (m.tipo !== 'mundo') return 'masmorra';
  return naCidade(p.x, p.y) ? CIDADE_MUS[m.reino] || 'lombada' : MUSICAS[m.reino] ? m.reino : 'atlas';
}
const CIDADE_MUS = { atlas: 'lombada', branco: 'remendo', fiandeiras: 'dedal', orvalho: 'gota', nanquim: 'vela' }, musDe = k => { const u = W?.trilhas?.[k]?.usa; return MUSICAS[u] ? u : k; };
function musicaPasso() {
  const c = Som.ctx, a = c.currentTime; if (!Op.vMus) { if (Som.atual) { Som.atual.fim(.1); Som.atual = null; } return; }
  if (Som.teste && !$('painel')) Som.teste = '';
  let k = Som.teste || temaAgora(); if (k && !Som.teste) k = musDe(k); if (k !== Som.quer) { Som.quer = k; Som.querEm = a; } const bravo = MUSICAS[k]?.bravo, espera = !Som.atual || Som.teste || bravo ? 0 : 1.4;
  if (k && k !== Som.atual?.k && a - Som.querEm >= espera) { const v = Som.atual; if (v) { Som.pos[v.k] = [Math.floor(v.i / v.M.p) * v.M.p, a]; v.fim(bravo ? .25 : .6); } const g = Som.pos[k]; Som.atual = new Tocador(c, k, Som.mus, Som.eco, g && a - g[1] < 240 && !bravo ? g[0] : 0); Som.atual.sobe((ACERTO_VOL[k] || 1) * num(Som.atual.T.vol, 100) / 100, bravo ? .12 : .6); }
  const t = Som.atual; if (!t) return; const p = J.p; if (!J.pausa && p && !J.vitrine && J.ini?.some(e => !e.morto && e.nasce <= 0 && !e.b?.calmo && Math.abs(e.x - p.x) < 150 && Math.abs(e.y - p.y) < 120) && !naCidade(p.x, p.y)) Som.quente = Math.min(4, Som.quente + .3); else if (!J.pausa) Som.quente = Math.max(0, Som.quente - .1);
  t.luta = Som.quente > 1.2 && !Som.teste; t.noite = !Som.teste && !J.vitrine && (temCeu() || J.m.tipo === 'casa' || J.m.tipo === 'exped') && eNoite(); Som.abafa.frequency.setTargetAtTime(J.pausa && !J.vitrine && !Som.teste ? 1500 : t.noite && !t.luta ? 4200 : 9000, a, .25); t.adianta(a + .75);
}

/* o som do lugar */
const CAMADA = { chuva: ['highpass', 1900, .4, .05], poca: ['bandpass', 520, .7, .05], vento: ['bandpass', 340, 1.1, .16, .13, 170], mar: ['lowpass', 460, .5, .15, .11, 210], corrego: ['bandpass', 1050, 2.2, .035, .7, 260], fundo: ['lowpass', 120, 2, .2, .07, 30] }, camadas = {};
function camada(n, v) {
  const c = Som.ctx, a = c.currentTime; let o = camadas[n]; if (!o) { if (!(v > .01)) return; const [tipo, f, q, , ritmo, vai] = CAMADA[n], s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = ruidoBuf(c); s.loop = true; s.playbackRate.value = .9 + Math.random() * .2; F.type = tipo; F.frequency.value = f; F.Q.value = q; g.gain.value = 0; s.connect(F).connect(g).connect(Som.amb); s.start(); o = camadas[n] = { s, g, vivos: [s], em: a }; if (ritmo) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = ritmo; lg.gain.value = vai; l.connect(lg).connect(F.frequency); l.start(); o.vivos.push(l); } }
  if (v > .01) o.em = a; o.g.gain.setTargetAtTime(v * CAMADA[n][3], a, .9); if (a - o.em > 7) { for (const x of o.vivos) x.stop(); o.g.disconnect(); delete camadas[n]; }
}
const BICHO_SOM = {
  galinha(n) { const k = 2 + Math.random() * 4 | 0; for (let i = 0; i < k; i++) n(560, i * .13, .06, 'sawtooth', .02, 430); if (Math.random() < .4) n(500, k * .13, .28, 'sawtooth', .025, 760); }, vaca(n) { n(150, 0, .9, 'sawtooth', .035, 105); n(300, .03, .8, 'triangle', .03, 210); }, cabra(n) { for (let i = 0; i < 6; i++) n(470 - i * 12, i * .075, .07, 'sawtooth', .022, 430); }, ovelha(n) { for (let i = 0; i < 7; i++) n(345 - i * 8, i * .085, .08, 'sawtooth', .025, 320); }, porco(n, c) { for (let i = 0; i < 3; i++) { n(115, i * .16, .1, 'sawtooth', .035, 80); c(620, i * .16, .1, .04, 380, 2); } }, lhama(n) { n(300, 0, .5, 'triangle', .04, 420); n(420, .45, .35, 'triangle', .03, 330); }, abelha(n) { n(205, 0, 1.2, 'sawtooth', .012, 235); n(212, .1, 1.1, 'sawtooth', .01, 190); },
};
const VOZ_LUGAR = {
  passaro(n) { const f = 1900 + Math.random() * 1500, k = 2 + Math.random() * 4 | 0; for (let i = 0; i < k; i++) n(f * (1 + (i % 2) * .16), i * .12, .08, 'sine', .018, f * (1.25 - (i % 2) * .3)); }, grilo(n) { for (let i = 0; i < 5; i++) n(4100, i * .06, .035, 'triangle', .009); }, coruja(n) { n(410, 0, .22, 'sine', .035, 370); n(400, .42, .5, 'sine', .035, 340); }, gaivota(n) { for (let i = 0; i < 3; i++) n(1500 - i * 90, i * .24, .2, 'triangle', .02, 1050); }, gota(n) { const f = 900 + Math.random() * 900; n(f, 0, .06, 'sine', .03, f * 1.6); n(f, .22, .05, 'sine', .01, f * 1.6); }, trovao(n, c) { c(220, 0, 2.4, .5, 55, .5, 'lowpass'); c(1400, 0, .25, .06, 300); n(60, .05, 1.6, 'sine', .12, 30); }, sininho(n) { n(1400, 0, .6, 'sine', .012); n(2100, .15, .7, 'sine', .009); },
};
let olhaLugar = 0, climaSom = {}; const ruidoEm = {};
const canta = (n, l = VOZ_LUGAR) => { if (l[n]) l[n]((f, t, d, w, v, f2) => Som.nota(f, t, d, w, v, f2, Som.amb), (f, t, d, v, f2, q, tipo) => Som.chia(f, t, d, v, f2, q, tipo, Som.amb)); }, vezDe = (n, a, b) => { const t = Som.ctx.currentTime; if (!ruidoEm[n]) { ruidoEm[n] = t + entre(.3, 1) * a; return false; } if (t < ruidoEm[n]) return false; ruidoEm[n] = t + entre(a, b); return true; };
function arPasso() {
  const a = Som.ctx.currentTime, alvo = { chuva: 0, poca: 0, vento: 0, mar: 0, corrego: 0, fundo: 0 }, ouve = Op.vAmb && S && J.m && J.p && !J.vitrine;
  if (ouve) {
    if (a > olhaLugar) { // o que há em volta, uma vez por segundo
      olhaLugar = a + 1; const m = J.m, x = J.p.x / T | 0, y = J.p.y / T | 0, C = climaSom = { ceu: temCeu(), casa: m.tipo === 'casa', noite: eNoite(), des: '', agua: 0, bichos: [] }; if (C.ceu || C.casa) C.des = W.climas[climaAgora()]?.des || '';
      if (m.tipo === 'mundo' || m.tipo === 'paco') for (let i = -6; i <= 6; i += 2) for (let j = -6; j <= 6; j += 2) { const t = x + i >= 0 && y + j >= 0 && x + i < m.w && y + j < m.h ? tile(m, (x + i) * T, (y + j) * T) : 0; if (t === 10 || t === 3) C.agua = Math.max(C.agua, 1 - Math.hypot(i, j) / 9); }
      if (m.tipo === 'paco') for (const k of ORDEM_LOTES) if (temTerra(k)) { const P = planoDe(k).pasto; if (P && Math.abs(P[0] + P[2] / 2 - x) < P[2] / 2 + 9 && Math.abs(P[1] + P[3] / 2 - y) < P[3] / 2 + 7) C.bichos.push(...Object.keys(S.terras[k].b).filter(e => S.terras[k].b[e].n > 0)); }
    }
    const C = climaSom, m = J.m, d = C.des, chove = d === 'chuva' || d === 'raios' ? d === 'raios' ? 1 : .7 : 0; if (C.casa) { alvo.poca = chove * .6; } else if (C.ceu) { alvo.chuva = chove; alvo.poca = chove * .8; alvo.vento = { raios: .8, neve: .4, poeira: 1, petalas: .35, folhas: .55, neblina: .25 }[d] || (C.noite ? .14 : .08); alvo.corrego = C.agua; }
    if (m.tipo === 'exped') { alvo.vento = { deserto: .7, ceu: .75, mare: .25, raiz: 0 }[m.exp] ?? .3; alvo.mar = m.exp === 'mare' ? .9 : 0; alvo.fundo = m.exp === 'raiz' ? .8 : 0; if (m.exp === 'mare' && !C.noite && vezDe('gaivota', 6, 18)) canta('gaivota'); if (m.exp === 'raiz' && vezDe('gota', 1.5, 6)) canta('gota'); if (m.exp === 'ceu' && vezDe('sininho', 5, 14)) canta('sininho'); }
    else if (!C.ceu && !C.casa) { alvo.fundo = .5; if (vezDe('gota', 2, 8)) canta('gota'); }
    if (!J.pausa && C.ceu) { if (d === 'raios' && vezDe('trovao', 7, 20)) canta('trovao'); if (!chove && d !== 'neve' && d !== 'poeira') { if (!C.noite && J.m.reino !== 'nanquim' && vezDe('passaro', 2.5, 9)) canta('passaro'); if (C.noite && vezDe('grilo', .8, 2.6)) canta('grilo'); if (C.noite && vezDe('coruja', 14, 40)) canta('coruja'); } if (C.bichos?.length && vezDe('bicho', 1.8, 6)) canta(sorteio(C.bichos), BICHO_SOM); }
  }
  for (const n in alvo) camada(n, alvo[n] * (J.pausa ? .5 : 1));
}
let andou1 = 0, pxA = 0, pyA = 0;
function pegadas() { // passos conforme o chão, cascos quando montado, asas quando voando
  const p = J.p; if (!p || Som._m || !Som.ctx || !Op.vEfe) return; const d = Math.hypot(p.x - pxA, p.y - pyA); pxA = p.x; pyA = p.y; if (d > 30 || d < .05 || p.morto || p.corre) return; const voo = voa() && sobrevoaSom(), mont = montado(); andou1 += d; if (andou1 < (voo ? 62 : mont ? 34 : 23)) return; andou1 = 0; if (Som.peso > 9) return;
  const v = .8 + Math.random() * .4; Som.pe = !Som.pe; if (voo) return Som.chia(520, 0, .2, .03 * v, 240, .8); if (p.barco) return Som.chia(700, 0, .22, .03 * v, 380); const t = tile(J.m, p.x, p.y + 5), f = Som.pe ? 1 : 1.12;
  if (mont) { Som.nota(190 * f, 0, .05, 'triangle', .035 * v, 90); Som.nota(170 * f, .08, .05, 'triangle', .028 * v, 80); return; }
  if (t === 10) Som.chia(1100 * f, 0, .11, .035 * v, 2100); else if (climaSom.des === 'neve' && climaSom.ceu) Som.chia(2600 * f, 0, .08, .022 * v, 1500, .7); else if (J.m.tipo === 'casa') Som.nota(150 * f, 0, .05, 'triangle', .04 * v, 85); else if (t === 9 || t === 7) { Som.nota(240 * f, 0, .03, 'triangle', .028 * v, 130); Som.chia(1900 * f, 0, .025, .014 * v); } else if (t === 2 || t === 13) Som.chia(1300 * f, 0, .05, .024 * v, 800); else if (J.m.exp === 'deserto') Som.chia(800 * f, 0, .1, .024 * v, 420, .6); else Som.chia(700 * f, 0, .06, .02 * v, 380, .8);
}
const sobrevoaSom = () => montaVoa() || voaRaca() || voaTp();

/* o relógio do som, separado do desenho: se a tela engasgar, a música não engasga */
let chefeSom = null;
function somPasso() {
  if (Som._m || !Som.ctx || document.hidden || Som.ctx.state !== 'running') return; try { const c = J.chefe; if (chefeSom && (chefeSom.morto || chefeSom.hp <= 0)) { if (!J.p?.morto) Som.toca('vitoria'); chefeSom = null; } else chefeSom = c && !c.morto ? c : null; musicaPasso(); arPasso(); } catch (e) { if (!Som.falha) { Som.falha = 1; falhou('som', e); } }
}
setInterval(somPasso, 140);
for (const e of ['pointerup', 'keydown', 'touchend']) addEventListener(e, () => { if (!Som._m) Som.abre(); }, { passive: true }); // o navegador só deixa tocar depois do primeiro toque
document.addEventListener('visibilitychange', () => { if (!Som.ctx) return; if (document.hidden) Som.ctx.suspend(); else if (!Som._m) Som.ctx.resume(); });

/* os controles */
function opcoesSom() {
  const barra = (n, k, prova) => { const v = h('b', null, `${Op[k]}%`); return h('label.vol', null, h('span', null, n, v), h('input', { type: 'range', min: 0, max: 100, step: 5, value: Op[k], disabled: Som._m, 'aria-label': `Volume: ${n}`, oninput: e => { Op[k] = +e.target.value; v.textContent = `${Op[k]}%`; Som.volumes(); }, onchange: () => { guardaOp(); prova?.(); } })); };
  return h('div.cart.somop', null, h('h3', null, 'Som e música'), h('label.ck', null, h('input', { type: 'checkbox', checked: !Som._m, onchange: e => { Som._m = !e.target.checked; Banco.por('mudo', Som._m || null); if (!Som._m) Som.abre(); Som.volumes(); if (Som._m) { Som.teste = ''; Som.atual?.fim(.1); Som.atual = null; for (const n in camadas) { for (const x of camadas[n].vivos) x.stop(); delete camadas[n]; } } painel(); } }), 'Som ligado'), barra('Música', 'vMus'), barra('Efeitos', 'vEfe', () => Som.livro('magia', 1)), barra('Ambiente', 'vAmb'),
    dobra('Ouvir as músicas', () => [h('p.nota', null, 'Elas mudam sozinhas conforme o lugar, a hora e a luta. Aqui dá para ouvir cada uma.'), h('div.discos', null, Object.entries(MUSICAS).map(([k, M]) => h('button.sec' + (Som.teste === k ? '.on' : ''), { type: 'button', 'data-mus': k, 'aria-pressed': String(Som.teste === k), disabled: Som._m, onclick: e => { Som.teste = Som.teste === k ? '' : k; Som.abre(); for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b.dataset.mus === Som.teste)); if (Som.teste && !Op.vMus) toast('O volume da música está em zero.'); } }, h('b', null, M.n), h('small', null, W.trilhas?.[k]?.n || M.onde))))], 'discos'));
}
const limparTrilhas = w => { for (const [k, o] of Object.entries(w.trilhas)) { if (!MUSICAS[k]) { delete w.trilhas[k]; continue; } if (!MUSICAS[o.usa]) o.usa = k; o.vel = lim(num(o.vel, 100), 25, 300); o.tom = lim(Math.round(num(o.tom)), -12, 12); o.vol = lim(num(o.vol, 100), 0, 200); } };
const adminSom = () => [dobra('Músicas de cada lugar', () => [h('p.nota', null, 'Escolha qual música toca em cada lugar e mude a velocidade, o tom e a altura dela.'), Object.entries(W.trilhas).map(([k, o]) => dobra(o.n, () => { const ok = () => { mudou = true; if (Som.atual) { Som.atual.fim(.2); Som.atual = null; } }; return [campo('Música', o, 'usa', 'sel', mm({ ops: Object.entries(MUSICAS).map(([x, M]) => [x, M.n]), ok })), duas(campo('Velocidade (%)', o, 'vel', 'num', mm({ min: 25, max: 300, ok })), campo('Tom (semitons)', o, 'tom', 'num', mm({ min: -12, max: 12, ok })), campo('Altura (%)', o, 'vol', 'num', mm({ max: 200, ok })))]; }, 'tl' + k))], 'trilhas')];
