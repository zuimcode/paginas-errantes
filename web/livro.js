// O visual de livro dos menus: papel, capa na cor do grimório, abas de fita, e o que se esconde e volta.
// Op.fitas: as fitas no alto do jogo. Op.abas: as abas do lado, dentro do menu. As cores ficam em livro.css.
Op.fitas ??= true; Op.abas ??= true; Op.claro ??= false;
Object.assign(ICO, { fita: 'M5 2h14v20l-7-6-7 6z', recolhe: 'M15 4l3 3-5 5 5 5-3 3-8-8z', solta: 'M9 4L6 7l5 5-5 5 3 3 8-8z' });
const FITAS = [['mochila', 'I'], ['ficha', 'C'], ['grimorio', ''], ['pets', ''], ['missoes', ''], ['mais', '']];
const fitasNaTela = () => Op.fitas || guiaOn(); // o começo guiado aponta para elas
function fitasHud() {
  document.body.classList.toggle('fitas', fitasNaTela()); if (!fitasNaTela()) return null;
  return h('div', { id: 'fitas' }, FITAS.map(([k, t]) => { const [, n, i] = ABAS.find(a => a[0] === k), novo = k === 'mochila' && J.novo || k === 'ficha' && S.pontos > 0; return h('button.fita' + (novo ? '.pt' : ''), { type: 'button', 'data-a': k, 'aria-label': n, title: t ? `${n} (${t})` : n, onclick: () => abrirPainel(k) }, ico(i), h('span', null, n)); }));
}
const botaoFitas = () => h('button' + (fitasNaTela() ? '.on' : J.novo || S.pontos > 0 ? '.pt' : ''), { type: 'button', id: 'puxafitas', 'aria-label': fitasNaTela() ? 'Esconder os menus' : 'Mostrar os menus', title: (fitasNaTela() ? 'Esconder os menus' : 'Mostrar os menus') + (PC ? ' (H)' : ''), 'aria-expanded': String(fitasNaTela()), onclick: alternaFitas }, ico('fita'));
function alternaFitas() { if (guiaOn() && Op.fitas) return toast('O começo guiado usa estes menus. Dá para esconder depois.'); Op.fitas = !Op.fitas; guardaOp(); hudTudo(); if (Op.fitas) $('fitas')?.classList.add('desce'); else toast(`Menus escondidos. ${PC ? 'A tecla H ou o' : 'O'} botão da fita traz de volta.`); }
const botaoAbas = () => h('button.sec', { type: 'button', id: 'puxaabas', 'aria-label': Op.abas ? 'Esconder as abas' : 'Mostrar as abas', title: (Op.abas ? 'Esconder as abas' : 'Mostrar as abas') + (PC ? ' (H)' : ''), 'aria-expanded': String(Op.abas), onclick: alternaAbas }, ico(Op.abas ? 'recolhe' : 'solta'), h('span', null, 'Abas'));
function alternaAbas() { Op.abas = !Op.abas; guardaOp(); painel(); $('puxaabas')?.focus({ preventScroll: true }); }
const opcoesMenus = () => h('div.cart', null, h('h3', null, 'Menus'), [['fitas', 'Mostrar as fitas dos menus durante o jogo'], ['abas', 'Mostrar as abas ao lado das páginas'], ['claro', 'Páginas claras, cor de papel']].map(([k, t]) => h('label.ck', null, h('input', { type: 'checkbox', checked: Op[k], onchange: e => { Op[k] = e.target.checked; guardaOp(); corCapa(); painel(); } }), t)), h('p.nota', null, PC ? 'A tecla H esconde e mostra. Tab abre o menu onde você parou.' : 'No jogo, o botão da fita esconde e mostra.'));

// Na tela larga, cada aba vira duas páginas. Os números são a posição de cada parte na lista que a aba devolve.
const PAGINAS = { mochila: [[0, 1, 4, 2, 3, 6, 7], [5, 11, 8, 9, 10]], ficha: [[0, 7, 2, 3, 4, 5], [1, 6, 8]], grimorio: [[0, 1, 3, 4], [2, 5, 6]], pets: [[0, 1], [2]], missoes: [[4], [0, 1, 2, 3, 5]], mais: [[0, 1, 9, 10], null] };
function paginas(k, l) {
  const P = PAGINAS[k]; if (!P) return l; const usa = new Set(P.flatMap(x => x || [])), resto = l.filter((_, i) => !usa.has(i)), parte = x => x.map(i => l[i]);
  return h('div.folhas.f' + k, null, h('div.pg', null, parte(P[0])), h('div.pg', null, P[1] ? [parte(P[1]), resto] : resto));
}
const rolaAba = {};
for (const [nome, risco, ponto] of [['--graoc', [120, 84, 40, .03, .06], [255, 250, 235, .08, .16]], ['--graoe', [190, 170, 230, .015, .035], [0, 0, 0, .08, .14]]]) { // grão do papel, desenhado uma vez para cada tema
  const c = document.createElement('canvas'), q = c.getContext('2d'), R = sorte(77); c.width = c.height = 96;
  for (let i = 0; i < 150; i++) { const [r, g, b, a, v] = R() < .5 ? risco : ponto; q.fillStyle = `rgba(${r},${g},${b},${a + R() * v})`; const f = R() < .25; q.fillRect(R() * 96 | 0, R() * 96 | 0, f ? 4 + R() * 7 | 0 : 2, f && R() < .5 ? 1 : 2); }
  document.documentElement.style.setProperty(nome, `url(${c.toDataURL()})`);
}
function corCapa() { // couro, títulos e botões na cor do grimório, para o tema em uso
  document.body.classList.toggle('claro', Op.claro); const s = document.documentElement.style, c = G().cor, luz = [1, 3, 5].reduce((a, i, j) => a + parseInt(c.slice(i, i + 2), 16) * [.3, .59, .11][j], 0), e = !Op.claro, p = (k, v) => s.setProperty(k, v);
  p('--couro', mistura(c, '#1c1226', e ? .76 : .66)); p('--couro2', mistura(c, '#120b19', e ? .88 : .8)); p('--fio2', mistura(c, e ? '#e8d3a2' : '#ffe9b0', .5));
  const forte = mistura(c, '#1c1024', luz > 140 ? .68 : .54), suave = mistura(c, '#fff3d6', luz > 140 ? .35 : luz > 90 ? .5 : .62);
  p('--gt', e ? suave : forte); const cheio = e && luz <= 100; p('--gb', cheio ? mistura(c, '#1c1024', .12) : e ? suave : forte); p('--gbt', e && !cheio ? '#1a1123' : '#fffaf0'); p('--gbb', e ? mistura(c, '#120b19', cheio ? .5 : .35) : mistura(c, '#150c1c', .8));
}
