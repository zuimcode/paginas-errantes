// Quatro distâncias da câmera, guardadas nas opções deste aparelho.
const ZOOMS = [['Perto', 1.25], ['Normal', 1], ['Longe', .75], ['Muito longe', .5]];
Op.zoom = lim(Math.round(num(Op.zoom, 1)), 0, 3);
const PERTO_MAX = 290; // até onde as criaturas nascem no zoom normal
function medeTela() {
  const w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1, min = Math.min(w, h) * dpr, f = ZOOMS[Op.zoom][1], fino = dpr >= 2;
  const lado = fino ? Math.min(min, 420 * (Op.efeitos === 'leves' ? J.telaLonga ? 1.25 : 1 : f === .5 || J.telaLonga ? 1.5 : f === .75 ? 4 / 3 : 1)) : min, base = fino ? lado / 210 : Math.max(1, Math.round(min / 235)), e = min / lado;
  const k0 = J.telaLonga && J.Rb ? J.Rc / J.Rb : 1; J.R = J.Rb = Math.max(1, Math.round(base * f * 2) / 2); J.Rc = J.Rb * k0; J.R0 = fino ? Math.max(1, base) : base; J.zt = Math.max(1, (J.R0 / J.R) ** .7);
  tela.width = Math.ceil(w * dpr / e); tela.height = Math.ceil(h * dpr / e); tela.style.width = w + 'px'; tela.style.height = h + 'px'; J.vw = tela.width / J.R; J.vh = tela.height / J.R; J.porCss = J.vw / w;
  J.folga = Math.max(0, Math.min(540, Math.hypot(J.vw, J.vh) * .5 + 40) - PERTO_MAX); if (J.telaLonga) poeCamApo();
}
function mudaZoom(n, volta) {
  n = volta ? (n + 4) % 4 : lim(n, 0, 3); if (n === Op.zoom) return; Op.zoom = n; guardaOp(); tamanho(); J.rato.usa = false; toast(`Zoom: ${ZOOMS[n][0].toLowerCase()} (${n + 1} de 4)`); vesteZoom();
}
function vesteZoom() { const b = $('zoom'); if (b) { b.lastChild.textContent = Op.zoom + 1; b.setAttribute('aria-label', `Zoom: ${ZOOMS[Op.zoom][0]}`); } for (const b1 of document.querySelectorAll('.zooms button')) b1.classList.toggle('on', +b1.dataset.z === Op.zoom); }
const botaoZoom = () => h('button', { type: 'button', id: 'zoom', 'aria-label': `Zoom: ${ZOOMS[Op.zoom][0]}`, onclick: () => mudaZoom(Op.zoom + 1, true) }, ico('lupa'), h('i', null, Op.zoom + 1));
const opcoesZoom = () => h('div.cart', null, h('h3', null, 'Zoom do personagem'), h('div.zooms', null, ZOOMS.map(([n], i) => h('button' + (i === Op.zoom ? '.on' : ''), { type: 'button', 'data-z': i, onclick: () => mudaZoom(i) }, n))), h('p.nota', null, PC ? 'No jogo, use a roda do mouse, as teclas + e − ou o botão da lupa.' : 'No jogo, toque no botão da lupa para trocar.'));
let rodaEm = 0; tela.addEventListener('wheel', e => { e.preventDefault(); if (!S || J.pausa || J.ed || !e.deltaY || performance.now() - rodaEm < 220) return; rodaEm = performance.now(); mudaZoom(Op.zoom + Math.sign(e.deltaY)); }, { passive: false });
