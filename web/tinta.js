// Tinta e papel nos menus: a página que vira, a tinta que se abre, os desenhos à pena e a capa do começo. As cores e as formas ficam em tinta.css.
// Op.anima: 2 tudo, 1 pouco (sem páginas em três dimensões nem movimento contínuo), 0 nada. Nada aqui segura um toque: o menu já está pronto por baixo.
// A escolha vale sobre a do aparelho: com os efeitos do Windows desligados, os menus continuam se movendo. Quem ficou em zero por causa disso volta para tudo, uma vez só.
if (Op.animaV !== 2) { Op.anima = 2; Op.animaV = 2; }
const nivelAnima = () => !cheio() ? Math.min(1, Op.anima) : Op.anima;
const vesteAnima = () => { for (const n of [0, 1, 2]) document.body.classList.toggle('an' + n, nivelAnima() === n); };
const toqueT = { x: innerWidth / 2, y: innerHeight / 2, t: 0 }; addEventListener('pointerdown', e => { toqueT.x = e.clientX; toqueT.y = e.clientY; toqueT.t = performance.now(); }, { capture: true, passive: true });

/* tinta que se abre em volta do toque: uma tela pequena, em pontos grandes como os do jogo */
let tintaV = null;
function abreTinta(x, y, cor, cor2, dur = 520, r0 = 0) {
  if (nivelAnima() < 1) return; tintaV?.remove(); const P = innerWidth > 1000 ? 6 : 4, c = tintaV = h('canvas', { id: 'tintaveu', 'aria-hidden': 'true' }), w = c.width = Math.ceil(innerWidth / P), a = c.height = Math.ceil(innerHeight / P), q = c.getContext('2d'), s = Math.random() * 99, X = x / P, Y = y / P, fim = Math.hypot(Math.max(X, w - X), Math.max(Y, a - Y)) * 1.35; let t0 = 0; document.body.append(c);
  const N = 44, borda = (R, k) => { q.beginPath(); for (let i = 0; i < N; i++) { const g1 = i * TAU / N, d = 1 + .13 * Math.sin(g1 * 3 + s) + .09 * Math.sin(g1 * 7 + s * 2 + k * 3) + .17 * (acaso(i + s) - .5); q.lineTo(X + Math.cos(g1) * R * d, Y + Math.sin(g1) * R * d); } q.closePath(); };
  const passo = t => { if (t) t0 ||= t; const k = t0 ? lim((t - t0) / dur, 0, 1) : 0; if (k >= 1 || tintaV !== c) return void c.remove(); const e = r0 + (1 - r0) * (k * k * (1.6 - .6 * k)), R = 3 + fim * e; q.globalCompositeOperation = 'source-over'; q.fillStyle = cor; q.fillRect(0, 0, w, a); q.fillStyle = cor2; borda(R * 1.05 + 4, k); q.fill(); q.globalCompositeOperation = 'destination-out'; q.fillStyle = '#000'; borda(R, k); q.fill(); for (let i = 0; i < 12; i++) { const g1 = acaso(i * 7 + s) * TAU, d = R * (1.12 + acaso(i * 3 + s) * .32); q.beginPath(); q.arc(X + Math.cos(g1) * d, Y + Math.sin(g1) * d, 1.5 + acaso(i + s) * R * .06, 0, TAU); q.fill(); } requestAnimationFrame(passo); }; passo(0); setTimeout(() => c.remove(), dur + 2500);
}

/* a folha que vira: leva o conteúdo antigo junto e mostra o novo por baixo */
function viraFolha(velho, rolagem, volta) {
  if (nivelAnima() < 2 || !velho) return; const novo = $('painel')?.querySelector('.corpo'); if (!novo) return; const r = novo.getBoundingClientRect(), f = h('div.folhavira' + (volta ? '.volta' : ''), { 'aria-hidden': 'true', style: `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px` }); velho.onscroll = null; velho.inert = true; for (const e of velho.querySelectorAll('[id]')) e.removeAttribute('id'); f.append(velho, h('i')); $('painel').append(f); velho.scrollTop = rolagem; const some = () => f.remove(); f.addEventListener('animationend', e => { if (e.target === f) some(); }); setTimeout(some, 2500);
}

/* a cena que vira página quando o lugar muda */
let mapaT = null, viraC = null;
function viraCena() {
  viraC?.remove(); const k = Math.min(1, 900 / tela.width), c = document.createElement('canvas'); c.width = Math.max(1, tela.width * k | 0); c.height = Math.max(1, tela.height * k | 0); const q = c.getContext('2d'); q.imageSmoothingEnabled = false; q.drawImage(tela, 0, 0, c.width, c.height); const f = viraC = h('div.cenavira', { 'aria-hidden': 'true' }, h('div', null, c, h('i'))); tela.after(f); const some = () => { f.remove(); if (viraC === f) viraC = null; }; f.firstChild.addEventListener('animationend', some); setTimeout(some, 1100);
}

/* desenhos à pena, um para cada assunto: o traço se desenha quando a página abre */
const VINHETAS = {
  mochila: 'M14 30V16q0-6 7-6h14q7 0 7 6v14zM20 10V7q0-4 8-4t8 4v3M14 19h28M25 19v5h6v-5M50 28q8-10 18-4t18-3 16 2M58 30q3-3 7-3',
  ficha: 'M20 13a7 7 0 1016 0 7 7 0 10-16 0M12 32q1-10 16-10t16 10M54 27q7-12 13 0t13 0 13 0 10-3M96 12l8-8q4 6-4 13l-7 4zM93 21l-5 7',
  grimorio: 'M10 8q12-5 20 1 8-6 20-1v21q-12-4-20 1-8-5-20-1zM30 9v21M15 14q6-2 11 0M15 19q6-2 11 0M35 14q5-2 10 0M35 19q5-2 10 0M60 25q6-16 14-6t-4 9 6-15 16 4 14 2',
  pets: 'M18 24q-3-6 3-9 6 0 8 6 3 8-4 8-6 1-7-5M14 13a3 4 0 106 0 3 4 0 10-6 0M26 11a3 4 0 106 0 3 4 0 10-6 0M46 28q4-4 8-1 4-6 8-3M68 20q3-3 6-1 4-5 8-2M90 12q3-3 6-1 3-4 7-1',
  missoes: 'M10 6h26l5 5v19H10zM36 6v5h5M16 13h13M16 18h19M16 23h10M52 28l6-7 7 5 8-12 7 9 9-15 12 5M98 9l5 4-6 4',
  admin: 'M12 28L9 10l10 7 9-13 9 13 10-7-3 18zM13 32h30M28 10v4M56 20h14l4-6 6 12 5-9 4 3h14',
  mais: 'M10 10h30M10 18h30M10 26h22M52 26q6-14 14-8t-2 9q-7 0-4-8t14-8q9 1 7 8t9 5 14-4',
  loja: 'M10 14l3-8h28l3 8q-4 5-8 0-4 5-9 0-4 5-9 0-4 5-8 0M13 17v14h28V17M22 31v-9h10v9M56 27a5 5 0 1010 0 5 5 0 10-10 0M70 22a5 5 0 1010 0 5 5 0 10-10 0M86 27a5 5 0 1010 0 5 5 0 10-10 0',
  forja: 'M8 14h30q0 8-10 9v4h6v4H16v-4h6v-4q-12 0-14-9M44 8l12 8M50 4l8 6-4 6-9-6zM68 26l4-9 2 9 9 3-9 2-2 4-2-4-6-2zM92 14l2-5 2 5 5 2-5 2-2 5-2-5-5-2z',
  viveiro: 'M20 32q-9 0-9-11Q11 6 20 6t9 15q0 11-9 11M14 20l4-4 3 4 4-4 3 4M40 32q2-7 8-7t8 7M66 26q7-14 13-2t14-4 10 3',
  runas: 'M14 4l12 5v14l-12 9-10-9V9zM14 10v14M14 12l6 4-6 4M42 6l10 5v12l-10 8-9-8V11zM38 14l8 8M46 14l-8 8M70 6l10 5v12l-10 8-9-8V11zM66 24V13l8 5M92 20h12',
  titulos: 'M14 10h34v14H14zM14 13L6 15l4 5-4 6 8-2M48 13l8 2-4 5 4 6-8-2M20 17h22M66 28q8-20 14-4t14-6 10 3',
  auras: 'M28 17a6 6 0 1012 0 6 6 0 10-12 0M34 4v4M34 27v4M20 17h4M44 17h4M24 7l3 3M41 24l3 3M44 7l-3 3M27 24l-3 3M60 24q7-14 14-6t14-2 14 3',
  torre: 'M16 32V12h20v20M13 12V6h5v3h5V6h6v3h5V6h5v6M23 32v-7q3-4 6 0v7M22 17h2M29 17h2M48 32h14v-6h12v-6h12v-6h14V8',
  abismo: 'M8 12q22-9 44 0-6 6-6 18M8 12q6 6 6 18M16 14q14-5 28 0M19 20q11-4 22 0M22 26q8-3 16 0M62 8l4 5M76 5l1 7M90 8l-4 6M66 22l3 4M82 20l-2 6M98 18l-3 5',
  portao: 'M10 32V16Q10 4 24 4t14 12v16M16 32V17q0-7 8-7t8 7v15M24 10v22M6 32h38M54 30l10-12 6 6 10-15 9 11 6-5 10 13',
  alma: 'M26 32q-14-2-12-13 1-6 7-9-1 6 3 7-1-9 7-14-1 7 5 12t2 11-12 6M58 24q5-12 12-3t-4 8q-5-5 6-12t14 2-4 9q-4-6 8-11h13',
  livre: 'M8 20q10-14 20-2t-5 9q-8-3 2-13t24-4 6 14-13-2 12-16 24 6-2 11-6-10 18-7 16 6M92 14l3-4 3 4-3 4z',
};
const vinheta = k => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), d = VINHETAS[k] || VINHETAS.livre; s.setAttribute('viewBox', '0 0 112 36'); s.setAttribute('class', 'vinheta'); s.setAttribute('aria-hidden', 'true'); for (const [i, x] of d.split(/(?=M)/).entries()) { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', x); p.setAttribute('pathLength', '1'); p.style.setProperty('--i', i); s.append(p); } return s; };
const RAMO = { raidmural: 'torre', provacoroa: 'torre', guilda: 'titulos', portais: 'portao', atlas: 'missoes', mercador: 'loja', roleta: 'auras', inatas: 'auras', almanaque: 'grimorio', estante: 'grimorio', album: 'mochila' };

/* os menus ganham a tinta, a página e o desenho */
let abaT = '';
{
  const painel0 = painel, servico0 = servico, folha0 = folha;
  painel = function (topo, volta) {
    const P = $('painel'), velho = P && !P.dataset.s ? P.querySelector('.corpo') : null, rol = velho?.scrollTop || 0, pad = velho ? getComputedStyle(velho).padding : '', mudou1 = velho && topo && abaT !== aba, ia = ABAS.findIndex(a => a[0] === abaT), ib = ABAS.findIndex(a => a[0] === aba); painel0(topo, volta); const N = $('painel'); if (!N) return; const v = vinheta(aba); if (P && !mudou1) v.classList.add('pronta'); N.querySelector('header h2').after(v);
    if (mudou1) { Som.toca('pagina'); velho.style.padding = pad; viraFolha(velho, rol, ib < ia); } else if (!P) entraMenu(); abaT = aba;
  };
  servico = function (k) { const P = $('painel'), mesmo = P?.dataset.s === k; servico0(k); const N = $('painel'); if (!N) return; const v = vinheta(VINHETAS[k] ? k : RAMO[k]); if (mesmo) v.classList.add('pronta'); N.querySelector('header h2')?.after(v); if (!P) entraMenu(); };
  folha = function (...f) { const havia = $('folha'); folha0(...f); if (havia) $('folha')?.classList.add('ja'); };
}
const corTinta = () => { const s = getComputedStyle(document.documentElement); return [s.getPropertyValue('--couro2').trim() || '#22121f', s.getPropertyValue('--fio2').trim() || '#e8c98a']; };
function entraMenu() { const perto = performance.now() - toqueT.t < 700; abreTinta(perto ? toqueT.x : innerWidth / 2, perto ? toqueT.y : innerHeight * .4, ...corTinta()); }
{ const desenhar0 = desenhar; desenhar = function () { if (J.m !== mapaT) { const troca = mapaT && J.m && !J.vitrine && S && !document.hidden; mapaT = J.m; if (troca && nivelAnima() > 1 && !$('capalivro')) try { viraCena(); } catch { } } return desenhar0(); }; }

/* a capa que se abre na primeira tela */
function capaLivro() {
  if (nivelAnima() < 1) return; const c = h('div', { id: 'capalivro', 'aria-hidden': 'true' }, h('div.capa', null, h('div.moldura', null, h('b', null, 'Páginas', h('br'), 'Errantes'), vinheta('livre')))); document.body.append(c); let foi = false; const abre = () => { if (foi) return; foi = true; c.classList.add('abre'); setTimeout(() => c.remove(), 1000); }; c.addEventListener('pointerdown', abre); setTimeout(abre, nivelAnima() > 1 ? 900 : 300);
}

const opcaoAnima = () => h('div.cart', null, h('h3', null, 'Animações dos menus'), h('div.zooms', { style: 'grid-template-columns:repeat(3,1fr)' }, [[2, 'Todas'], [1, 'Poucas'], [0, 'Nenhuma']].map(([n, t]) => h('button' + (Op.anima === n ? '.on' : ''), { type: 'button', 'aria-pressed': String(Op.anima === n), onclick: () => { Op.anima = n; guardaOp(); vesteAnima(); painel(); if (n) gesto('forja', { im: S?.eq.arma && iconeItem(S.eq.arma) }); } }, t))), h('p.nota', null, nivelAnima() < Op.anima ? '"Menos efeitos" está ligado, então vale no máximo "Poucas".' : 'Páginas que viram, tinta que se abre e cenas curtas, como o martelo na Forja. Esta escolha vale mesmo com os efeitos de animação do Windows ou do celular desligados. "Poucas" deixa só o mais leve.'));
vesteAnima();
