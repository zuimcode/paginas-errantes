// Tudo fica só neste aparelho.
const Banco = {
  ler(k) { try { return JSON.parse(localStorage.getItem('paginas:' + k)); } catch { return null; } },
  por(k, v) { try { v == null ? localStorage.removeItem('paginas:' + k) : localStorage.setItem('paginas:' + k, JSON.stringify(v)); return true; } catch { return false; } },
  saves() { try { return Object.keys(localStorage).filter(k => k.startsWith('paginas:save/')).map(k => this.ler(k.slice(8))).filter(s => s?.id && s.attrs).sort((a, b) => b.em - a.em); } catch { return []; } },
};
// Sons curtos, gerados na hora e limitados para não virar barulho.
const Som = {
  ctx: null, ult: {}, get mudo() { return !!Banco.ler('mudo'); },
  nota(f, t, dur, tipo = 'triangle', vol = .05, f2) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(), a = c.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, a); if (f2) o.frequency.exponentialRampToValueAtTime(f2, a + dur); g.gain.setValueAtTime(vol, a); g.gain.exponentialRampToValueAtTime(.0001, a + dur); o.connect(g).connect(c.destination); o.start(a); o.stop(a + dur); },
  toca(q) {
    const ag = performance.now(); if (ag - (this.ult[q] || 0) < 70 || this._m) return; this.ult[q] = ag;
    try {
      this.ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); const n = this.nota.bind(this);
      ({ tiro() { n(620, 0, .05, 'triangle', .018, 380); }, corte() { n(210, 0, .09, 'sawtooth', .03, 90); }, acerto() { n(240, 0, .05, 'square', .014, 130); }, tique() { n(1500, 0, .03, 'square', .012); n(980, .035, .04, 'square', .012); }, ferro() { n(150, 0, .1, 'square', .03, 60); n(1900, 0, .09, 'triangle', .02, 1300); }, osso() { n(720, 0, .04, 'square', .02, 420); n(300, .02, .06, 'triangle', .035, 120); }, vidro() { n(2100, 0, .09, 'triangle', .02, 2900); n(1400, .02, .08, 'sine', .02, 800); }, estrela() { n(1250, 0, .1, 'sine', .028, 2100); n(1850, .04, .1, 'sine', .018); }, pena() { n(420, 0, .05, 'triangle', .04, 190); n(900, .01, .03, 'square', .01); }, grande() { n(75, 0, .5, 'sawtooth', .06, 38); n(260, 0, .4, 'triangle', .06, 1400); n(1500, .06, .3, 'sine', .02, 300); }, transforma() { n(48, 0, .9, 'sawtooth', .07, 120); [196, 294, 392, 587].forEach((f, i) => n(f, .12 + i * .1, .5, 'triangle', .06)); n(2400, .5, .5, 'sine', .02, 600); }, morte() { n(190, 0, .16, 'sawtooth', .03, 50); }, dano() { n(150, 0, .18, 'square', .055, 48); }, magia() { n(330, 0, .24, 'triangle', .07, 1150); }, ordem() { n(98, 0, .4, 'sawtooth', .06, 60); n(196, 0, .3, 'triangle', .06); }, item() { n(660, 0, .06); n(990, .06, .1); }, lenha() { n(170, 0, .07, 'square', .03, 80); }, pedra() { n(480, 0, .05, 'square', .02, 190); }, agua() { n(520, 0, .16, 'sine', .05, 230); }, ouro() { n(1250, 0, .05, 'triangle', .022); }, nivel() { [392, 494, 587, 784, 988].forEach((f, i) => n(f, i * .08, .2, 'triangle', .07)); }, cura() { [523, 659, 784].forEach((f, i) => n(f, i * .06, .13)); }, rasgo() { n(70, 0, .7, 'sawtooth', .05, 210); }, chefe() { [147, 139, 131, 98].forEach((f, i) => n(f, i * .13, .24, 'sawtooth', .055)); }, erro() { n(230, 0, .1, 'triangle', .04, 160); }, ok() { n(560, 0, .05, 'triangle', .035); }, parar() { n(900, 0, .6, 'triangle', .06, 70); } })[q]?.();
    } catch { }
  },
};
Som._m = Som.mudo;
