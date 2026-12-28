// Efeitos sonoros curtos, gerados na hora.
const Som = {
  ctx: null, get mudo() { return !!Banco.ler('mudo'); },
  nota(f, t, dur, tipo = 'square', vol = .05, f2) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(), a = c.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, a); if (f2) o.frequency.exponentialRampToValueAtTime(f2, a + dur); g.gain.setValueAtTime(vol, a); g.gain.exponentialRampToValueAtTime(.0001, a + dur); o.connect(g).connect(c.destination); o.start(a); o.stop(a + dur); },
  toca(q) {
    if (this.mudo) return; try {
      this.ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); const n = this.nota.bind(this);
      ({ passo() { }, fala() { n(420 + Math.random() * 90, 0, .03, 'triangle', .03); }, ok() { n(520, 0, .06); n(780, .06, .09); }, golpe() { n(180, 0, .12, 'sawtooth', .07, 60); }, magia() { n(300, 0, .22, 'triangle', .09, 1100); }, dano() { n(140, 0, .2, 'square', .06, 45); }, erro() { n(260, 0, .1, 'triangle', .05, 180); }, cura() { [523, 659, 784].forEach((f, i) => n(f, i * .07, .14, 'triangle', .07)); }, nivel() { [392, 494, 587, 784, 988].forEach((f, i) => n(f, i * .09, .2, 'square', .05)); }, bau() { [330, 440, 660].forEach((f, i) => n(f, i * .08, .12)); }, luta() { [220, 208, 196, 330].forEach((f, i) => n(f, i * .07, .12, 'sawtooth', .05)); }, porta() { n(130, 0, .12, 'triangle', .1, 90); } })[q]?.();
    } catch { }
  },
};
