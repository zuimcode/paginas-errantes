// Destino marcado no mapa, com seta na tela, e o tamanho e o zoom do minimapa.
const COR_MARCA = '#ff6ad5', CHEGA_MARCA = 30;
const chaveMarca = () => J.m?.tipo === 'mundo' ? S.reino : J.m?.tipo === 'paco' ? 'paco' : J.m?.tipo === 'exped' ? 'ex_' + J.m.exp : '';
const marcaAqui = () => { const m = J.m; if (!m || !S) return null; const k = chaveMarca(); return k ? S.marca?.k === k ? S.marca : null : m.marca || null; };
function poeMarca(x, y) { // procura chão firme por perto, para a chegada ser possível
  const m = J.m, anda = (a, b) => a > 0 && b > 0 && a < m.w * T && b < m.h * T && !SOLIDO.has(tile(m, a, b)); let q = null;
  for (let r = 0; r <= 14 && !q; r++) for (let i = 0, n = r ? r * 8 : 1; i < n; i++) { const a = i * TAU / n, u = x + Math.cos(a) * r * T, v = y + Math.sin(a) * r * T; if (anda(u, v)) { q = { x: Math.round(u), y: Math.round(v) }; break; } }
  if (!q) return toast('Aí não dá para chegar. Marque mais perto do caminho.'), false; const k = chaveMarca(); if (k) S.marca = { ...q, k, v: PACO.v }; else m.marca = q; Som.toca('ok'); return true;
}
function tiraMarca() { if (chaveMarca()) S.marca = null; else J.m.marca = null; }
const distMarca = o => `${mil(Math.max(1, Math.round(dist(o, J.p) / T)))} passos`;
function tocaMapa(x, y, perto1) { const o = marcaAqui(); if (o && Math.hypot(o.x - x, o.y - y) < perto1) { tiraMarca(); Som.toca('ok'); toast('Marca retirada.'); return true; } if (poeMarca(x, y)) { toast(`Destino marcado, a ${distMarca(marcaAqui())}. Toque nele de novo para tirar.`); return true; } return false; }
function marcaPasso() { const o = marcaAqui(); if (o && !J.vitrine && dist(o, J.p) < CHEGA_MARCA) { tiraMarca(); Som.toca('nivel'); toast('Você chegou ao destino marcado.'); faisca(o.x, o.y - 6, COR_MARCA, 22, 70); } }
function pinoMarca(q, x, y, k) { for (const [c, o] of [[TINTA, 1.6], [COR_MARCA, 0]]) { q.fillStyle = c; q.beginPath(); q.arc(x, y - 12 * k, (6 + o) * k, Math.PI * .85, Math.PI * .15); q.lineTo(x, y + o * 1.5 * k); q.closePath(); q.fill(); } q.fillStyle = '#fff'; q.beginPath(); q.arc(x, y - 12 * k, 2.4 * k, 0, TAU); q.fill(); }
const alvoMarca = () => { const o = marcaAqui(); return o ? [[o, COR_MARCA, distMarca(o)]] : []; };
function desenhaMarca(q) { // no chão, no próprio lugar marcado
  const o = marcaAqui(); if (!o || o.x < J.camx - 30 || o.y < J.camy - 30 || o.x > J.camx + J.vw + 30 || o.y > J.camy + J.vh + 50) return; const k = J.t * .8 % 1; q.save(); q.strokeStyle = COR_MARCA; q.lineWidth = 2; q.globalAlpha = 1 - k; q.beginPath(); q.ellipse(o.x, o.y, 6 + k * 20, (6 + k * 20) * .5, 0, 0, TAU); q.stroke(); q.globalAlpha = 1; pinoMarca(q, o.x, o.y - 2 - Math.abs(Math.sin(J.t * 3)) * 4, 1.1); J.des.rot(distMarca(o), o.x, o.y + 14, '#ffd3f3', 7); q.restore();
}
const mapaNaTela = () => !!$('pausa')?.querySelector('.mapao');
const limparFichaMarca = (o, s) => { const a = obj(s.marca); o.marca = (W.reinos[a.k] || a.k === 'paco' || W.expeds[txt(a.k, 40).slice(3)]) && Number.isFinite(a.x) && Number.isFinite(a.y) ? a.k === 'paco' && a.v !== PACO.v ? { x: a.x + RURAL.ox * T, y: a.y + RURAL.oy * T, k: a.k, v: PACO.v } : { x: a.x, y: a.y, k: a.k, v: PACO.v } : null; };

/* minimapa */
const MINI_T = [72, 260], MINI_Z = [.5, 4]; Op.miniT = lim(num(Op.miniT, 84), ...MINI_T); Op.miniZ = lim(num(Op.miniZ, 1), ...MINI_Z); Op.miniB ??= true;
const tamMini = () => Math.round(Math.max(72, Math.min(Op.miniT, innerWidth * .46, innerHeight * (innerHeight > innerWidth ? .22 : .5))));
function vesteMini() { const c = $('mini'), t = tamMini(); if (!c) return; Object.assign(c.parentNode.style, { width: t + 'px', height: t + 'px' }); if (c.width !== t - 4) c.width = c.height = t - 4; c.style.width = c.style.height = t - 4 + 'px'; const b = $('minib'); if (b) { b.hidden = !Op.miniB; b.style.width = t + 'px'; } miniMapa(); }
let guardaMini = 0; function mudaMini(k, v) { Op[k] = lim(Math.round(v * 100) / 100, ...(k === 'miniT' ? MINI_T : MINI_Z)); clearTimeout(guardaMini); guardaMini = setTimeout(guardaOp, 300); vesteMini(); }
const zoomMini = f => mudaMini('miniZ', Op.miniZ * f), PASSOS_MINI = [84, 120, 160, 210, 260];
function cresceMini() { const real = tamMini(), n = PASSOS_MINI.find(t => t > real + 4); mudaMini('miniT', n || PASSOS_MINI[0]); if (n && tamMini() <= real) mudaMini('miniT', PASSOS_MINI[0]); }
const botoesMini = () => h('div', { id: 'minib', hidden: !Op.miniB }, [['−', 'Afastar o minimapa', () => zoomMini(1 / 1.35)], ['+', 'Aproximar o minimapa', () => zoomMini(1.35)], ['⤢', 'Mudar o tamanho do minimapa', cresceMini]].map(([t, n, f]) => h('button', { type: 'button', 'aria-label': n, title: n, onclick: f }, t)));
function opcoesMini() {
  const c = h('canvas', { width: 150, height: 150, class: 'previa' }), ve = () => { miniMapa(c, Math.min(tamMini(), 220) - 4); }, ajuste = (n, k, [a, b], passo) => { const v = h('b', null, ''), diz = () => { v.textContent = k === 'miniT' ? `${tamMini()} pontos` : `${Math.round(Op[k] * 100)}%`; }; diz(); return h('label.faixa', null, h('span', null, n, ' ', v), h('input', { type: 'range', min: a, max: b, step: passo, value: Op[k], oninput: e => { mudaMini(k, +e.target.value); diz(); ve(); } })); };
  setTimeout(ve); return h('div.cart', null, h('h3', null, 'Minimapa'), c, ajuste('Zoom', 'miniZ', MINI_Z, .05), ajuste('Tamanho', 'miniT', MINI_T, 4), h('label.ck', null, h('input', { type: 'checkbox', checked: Op.miniB, onchange: e => { Op.miniB = e.target.checked; guardaOp(); vesteMini(); } }), 'Mostrar os botões de zoom e tamanho no jogo'), PC && h('p.nota', null, 'No jogo, a roda do mouse em cima do minimapa também muda o zoom.'));
}
addEventListener('resize', () => { if (S && !J.vitrine) vesteMini(); });
