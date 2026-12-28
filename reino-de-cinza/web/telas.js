// Base das telas: botões, conversa, HUD, ficha, tomo, mochila, diário e mapa.
Object.defineProperty(window, 'S', { get: () => J.S, set: v => { J.S = v; } });
Object.defineProperty(window, 'W', { get: () => J.W, set: v => { J.W = v; } });
const ui = document.getElementById('ui'), $ = id => document.getElementById(id);
const h = (tag, p, ...f) => {
  const [t, ...cl] = tag.split('.'), e = document.createElement(t || 'div'); if (cl.length) e.className = cl.join(' ');
  for (const k in p || {}) { const v = p[k]; if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'svg') e.innerHTML = v; else if (k === 'c') e.style.setProperty('--c', v); else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v); }
  e.append(...f.flat(9).filter(x => x != null && x !== false && x !== '')); return e;
};
const press = b => ({ 'aria-pressed': String(!!b) });
const bt = (t, on, cl = '', p) => h('button' + cl, { type: 'button', onclick: on, ...p }, t);
const certeza = (t, on, cl = '') => { let tm; const b = bt(t, () => { if (tm) { clearTimeout(tm); on(); } else { b.textContent = 'Toque de novo para confirmar'; tm = setTimeout(() => { tm = null; b.textContent = t; }, 3500); } }, cl); return b; };
let tToast; const toast = m => { $('toast')?.remove(); clearTimeout(tToast); const e = h('div', { id: 'toast', role: 'status' }, m); ui.append(e); tToast = setTimeout(() => e.remove(), 3600); };
const letreiro = t => { $('letreiro')?.remove(); const e = h('div', { id: 'letreiro' }, t); ui.append(e); setTimeout(() => e.remove(), 2700); };
const SVG = { menu: 'M3 5h18v3H3zM3 11h18v3H3zM3 17h18v3H3z', mapa: 'M3 5l6-2v16l-6 2zM10 3l5 2v16l-5-2zM16 5l5-2v16l-5 2z', ficha: 'M8 3h8v8H8zM5 13h14v8H5z', tomo: 'M4 3h13v3h3v15H7v-2H4zM8 7v2h6V7z', bolsa: 'M8 3h8v4h4v14H4V7h4zM10 5v2h4V5z', diario: 'M5 3h14v18H5zM8 7v2h8V7zM8 11v2h8v-2zM8 15v2h5v-2z', adm: 'M3 8l5 4 4-8 4 8 5-4-2 12H5z' };
const ico = k => `<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${SVG[k]}"/></svg>`;
const quadro = (s, x, y, w, a, cl) => { const c = tela0(w, a); c.g.drawImage(s, -x, -y); if (cl) c.className = cl; return c; };
const rosto = (v, forma) => forma ? (s => quadro(s, 0, 0, s.width, s.height, 'rosto'))(criatura(forma, '', 0)) : quadro(pessoa(v, 'baixo'), 2, 1, 16, 18, 'rosto');
const barra = (c, v, m, r) => h('div.barra', { c }, h('i', { style: `width:${lim(100 * v / (m || 1), 0, 100)}%` }), h('span', null, `${r} ${v}/${m}`));
let W0 = null, mudou = false, ultimo = 0;
function salvar(mundo) { if (!S) return; if (mundo || mudou) { S.mundo = diferenca(W, W0 ||= mundoOriginal()); mudou = false; } S.at = Date.now(); ultimo = Date.now(); if (!Banco.por('save/' + S.id, S)) toast('Este aparelho não deixou salvar o jogo.'); }
setInterval(() => { if (S && !J.luta && Date.now() - ultimo > 15000) salvar(); }, 5000);
document.addEventListener('visibilitychange', () => { if (document.hidden && S && !J.luta) salvar(); });

/* ---------- mundo: HUD e controles ---------- */
const missaoAtual = () => { const ids = Object.keys(W.missoes), at = ids.filter(i => estadoM(S, i) === 'ativa'); return (S.segue && at.includes(S.segue) ? S.segue : at.find(i => W.missoes[i].principal)) || ids.find(i => W.missoes[i].principal && disponivel(W, S, i) && W.pessoas[W.missoes[i].de]) || at[0]; };
const marca = id => { for (const k in W.missoes) { const m = W.missoes[k]; if (cumprida(W, S, k) && m.entrega === id) return '?'; if (estadoM(S, k) === 'ativa' && m.tipo === 'falar' && m.alvo === id && !cumprida(W, S, k)) return '?'; } for (const k in W.missoes) if (W.missoes[k].de === id && disponivel(W, S, k)) return '!'; return ''; };
const marcaEm = q => J.pes.some(e => Math.abs(e.x - q.x) < 3 && marca(e.id));
const passoMissao = id => { const m = W.missoes[id], s = estadoM(S, id); return s !== 'ativa' ? `Fale com ${W.pessoas[m.de]?.n || 'alguém'}` : cumprida(W, S, id) ? `Volte a ${W.pessoas[m.entrega]?.n || 'quem pediu'}` : m.tipo === 'falar' ? `Fale com ${W.pessoas[m.alvo]?.n || '?'}` : m.tipo === 'chegar' ? `Vá a ${W.mapas[m.alvo]?.n || '?'}` : `${(m.tipo === 'derrotar' ? W.inimigos : W.itens)[m.alvo]?.n || '?'}: ${progresso(W, S, id)}/${m.qtd}`; };
const avisoMissao = id => toast(cumprida(W, S, id) ? `${W.missoes[id].n}: volte a ${W.pessoas[W.missoes[id].entrega]?.n || 'quem pediu'}.` : `${W.missoes[id].n}: ${progresso(W, S, id)}/${W.missoes[id].qtd}`);
function hud() {
  if (!S || J.luta || J.ed || $('inicio')) { $('hud')?.remove(); $('rumo')?.remove(); return; }
  const id = missaoAtual(), e = h('div', { id: 'hud' }, h('button.eu.jan' + (S.pontos > 0 ? '.pt' : ''), { type: 'button', 'aria-label': 'Ficha', onclick: () => abrirPainel('ficha') }, rosto(S.visual)), h('div.bs', null, h('div.px', null, h('span', null, `Nível ${S.nivel}`), h('span', { style: 'color:var(--lume)' }, `${S.ouro} ouro`)), barra('var(--vida)', S.hp, hpMax(S), 'Vida'), barra('var(--mana)', S.mp, mpMax(S), 'Mana')),
    h('button.bt.jan', { type: 'button', 'aria-label': 'Mapa', onclick: verMapa, svg: ico('mapa') }), h('button.bt.jan', { type: 'button', 'aria-label': 'Menu', onclick: () => abrirPainel(), svg: ico('menu') }));
  $('hud') ? $('hud').replaceWith(e) : ui.append(e); $('rumo')?.remove(); if (id) ui.append(h('button', { id: 'rumo', type: 'button', onclick: () => abrirPainel('diario') }, h('b', null, W.missoes[id].n), h('br'), passoMissao(id)));
  if (!$('acao')) ui.append(bt('Falar', agir, '.nada', { id: 'acao' }));
}
let rot = ''; function botaoAcao() { const b = $('acao'); if (!b) return; const a = J.ed ? null : J.alvo(), r = a?.r || ''; if (r === rot && b.classList.contains('nada') === !r) return; rot = r; b.classList.toggle('nada', !r); if (r) b.textContent = r; }
function pausar(p) { J.pausa = p; if (p) J.solta(); const b = $('acao'); if (b) b.hidden = p; }
const tela = J.cv = $('tela'); let al = null;
function soltarAlavanca() { al = null; $('alav')?.remove(); }
tela.addEventListener('pointerdown', e => { if (J.ed) return edToque(e); if (J.luta) return tocarLuta(e); if (J.pausa || !S || al) return; al = { id: e.pointerId, x: e.clientX, y: e.clientY, t: Date.now() }; tela.setPointerCapture(e.pointerId); });
tela.addEventListener('pointermove', e => { if (J.ed) return edMove(e); if (al?.id !== e.pointerId) return; let dx = e.clientX - al.x, dy = e.clientY - al.y; const n = Math.hypot(dx, dy); if (n < 7 && !$('alav')) return; let a = $('alav'); if (!a) ui.append(a = h('div', { id: 'alav', style: `left:${al.x}px;top:${al.y}px` }, h('i'))); const k = Math.min(1, n / 46); J.ctrl.x = n ? dx / n * k : 0; J.ctrl.y = n ? dy / n * k : 0; a.firstChild.style.transform = `translate(${J.ctrl.x * 42}px,${J.ctrl.y * 42}px)`; });
for (const ev of ['pointerup', 'pointercancel']) tela.addEventListener(ev, e => { if (J.ed) return edSolta(e); if (al?.id !== e.pointerId) return; const toque = !$('alav') && Date.now() - al.t < 400; J.ctrl.x = J.ctrl.y = 0; soltarAlavanca(); if (toque && !J.pausa) agir(); });
const TECLAS = { ArrowUp: 'cima', w: 'cima', ArrowDown: 'baixo', s: 'baixo', ArrowLeft: 'esq', a: 'esq', ArrowRight: 'dir', d: 'dir' }, digita = e => /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
addEventListener('keydown', e => { if (digita(e)) return; if (e.key === 'Escape') return void jogoApp.voltar(); if (!S || J.pausa || J.luta || J.ed) { if (avancaFala && (e.key === 'Enter' || e.key === ' ') && e.target.tagName !== 'BUTTON') { e.preventDefault(); avancaFala(); } return; } if (TECLAS[e.key]) { J.tecla[TECLAS[e.key]] = 1; e.preventDefault(); } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'e') { e.preventDefault(); agir(); } });
addEventListener('keyup', e => { if (TECLAS[e.key]) delete J.tecla[TECLAS[e.key]]; });
addEventListener('resize', () => { if (J.g) { J.tamanho(); if (J.luta) lutaMede(); } });

/* ---------- conversa ---------- */
let avancaFala = null, falando = Promise.resolve();
function dizer(linhas, o = {}) { const f = () => dizerJa(linhas, o); return falando = falando.then(f, f); } // uma conversa por vez
function dizerJa(linhas, { quem, v, forma, ops } = {}) {
  linhas = linhas.filter(Boolean); if (!linhas.length) linhas = ['…']; pausar(true); return new Promise(ok => {
    let i = 0, n = 0, tm; const p = h('p'), seg = h('span.segue', null, 'Toque para continuar'), lugar = h('div.ops'), cx = h('div', { id: 'fala', onclick: () => avancaFala?.() }, h('div.jan', { role: 'dialog' }, h('div.q', null, (v || forma) && rosto(v, forma), h('div.cresce', null, quem && h('b.px', null, quem), p)), seg, lugar));
    const fim = r => { clearInterval(tm); avancaFala = null; cx.remove(); pausar(!!$('painel') || !!J.luta || !!$('folha')); hud(); ok(r); };
    const cheio = () => { clearInterval(tm); n = 1e9; p.textContent = linhas[i]; if (i === linhas.length - 1 && ops) { seg.remove(); lugar.replaceChildren(...ops.map((t, k) => bt(t, e => { e.stopPropagation(); fim(k); }, k ? '.sec' : '.pri'))); } };
    const mostra = () => { n = 0; clearInterval(tm); tm = setInterval(() => { n += 2; p.textContent = linhas[i].slice(0, n); if (n % 6 === 0) Som.toca('fala'); if (n >= linhas[i].length) cheio(); }, 26); };
    avancaFala = () => { if (n < linhas[i].length) return cheio(); if (i < linhas.length - 1) { i++; mostra(); } else if (!ops) fim(); }; ui.append(cx); mostra();
  });
}
async function agir() {
  if (J.pausa || J.luta || J.ed) return; const a = J.alvo(); if (!a) return;
  if (a.t === 'est') return dizer([a.e.txt]);
  if (a.t === 'bau') { const b = a.b, i = W.itens[b.item]; S.abertos[J.chaveBau(b)] = 1; if (i) darItem(S, i, b.qtd); S.ouro += b.ouro; Som.toca('bau'); salvar(); return dizer([`Você encontrou ${[i && `${i.n}${b.qtd > 1 ? ' ×' + b.qtd : ''}`, b.ouro && `${b.ouro} de ouro`].filter(Boolean).join(' e ') || 'só poeira'}.`]); }
  return conversar(a.e);
}
const anunciar = r => { if (r.niveis) { Som.toca('nivel'); toast(`Nível ${S.nivel}! ${r.magias.length ? 'Nova magia: ' + r.magias.join(', ') + '.' : '+' + r.niveis * 3 + ' pontos para gastar.'}`); } };
async function conversar(e) {
  const p = e.p, id = e.id, q = { quem: p.n, v: p.v, forma: p.forma }; e.vx = e.vy = 0; e.dir = Math.abs(S.x - e.x) > Math.abs(S.y - e.y) ? (S.x < e.x ? 'esq' : 'dir') : (S.y < e.y ? 'cima' : 'baixo'); S.conheceu = { ...obj(S.conheceu), [id]: 1 };
  contar(W, S, 'falar', id); let falou = false;
  for (let k; (k = Object.keys(W.missoes).find(k => W.missoes[k].entrega === id && cumprida(W, S, k)));) { const m = W.missoes[k], r = entregar(W, S, k); falou = true; Som.toca('bau'); await dizer([m.fim || 'Obrigado.'], q); await dizer([`Missão concluída: ${m.n}.\n${[`+${m.xp} XP`, m.ouro && `+${m.ouro} de ouro`, W.itens[m.item]?.n].filter(Boolean).join(', ')}.`]); anunciar(r); salvar(); if (m.principal && !Object.values(W.missoes).some((x, i) => x.principal && estadoM(S, Object.keys(W.missoes)[i]) !== 'feita')) await dizer(['Fim do primeiro capítulo. O mundo continua aberto, e no painel de admin você pode criar o que vem depois.']); }
  for (const k in W.missoes) { const m = W.missoes[k]; if (m.de !== id || !disponivel(W, S, k)) continue; falou = true; const r = await dizer([m.inicio || m.d], { ...q, ops: ['Aceitar', 'Agora não'] }); if (r === 0) { aceitar(W, S, k); if (m.tipo === 'falar' && m.alvo === id) S.mis[k].prog = m.qtd; if (m.principal) S.segue = ''; Som.toca('ok'); toast(`Nova missão: ${m.n}`); salvar(); hud(); } }
  if (p.papel === 'conversa' && falou) return; const dur = Object.keys(W.missoes).find(k => estadoM(S, k) === 'ativa' && W.missoes[k].de === id && !cumprida(W, S, k)), vez = S.viu[id] = num(S.viu[id]) + 1, linha = dur && !falou && W.missoes[dur].durante ? W.missoes[dur].durante : p.falas.length ? p.falas[(vez - 1) % p.falas.length] : '…', ia = IA.chave() && !p.forma;
  const ops = [p.papel === 'loja' && ['Ver mercadorias', () => loja(p)], p.papel === 'pousada' && ['Descansar', () => descansar()], ia && ['Conversar livremente (IA)', () => papo(id, p)]].filter(Boolean); if (!ops.length) return dizer([linha], q);
  const r = await dizer([linha], { ...q, ops: [...ops.map(o => o[0]), 'Até logo'] }); ops[r]?.[1]();
}
function descansar() { S.hp = hpMax(S); S.mp = mpMax(S); S.casa = { mapa: S.mapa, x: S.x, y: S.y }; J.fade = 1.6; J.montar(); J.livre = 1; Som.toca('cura'); salvar(); hud(); toast('Você descansou. Vida e mana cheias.'); }
function loja(p) {
  const v = () => abrirFolha(h('div.lin.fim', null, h('h2', null, p.n), h('b.px', { style: 'color:var(--lume)' }, `${S.ouro} ouro`)), p.loja.map(k => W.itens[k]).filter(Boolean).map(i => h('div.cart', null, h('div.lin.fim', null, h('h3', null, i.n), bt(`${precoDe(S, i)} ouro`, () => { S.ouro -= precoDe(S, i); darItem(S, i, 1); Som.toca('ok'); salvar(); v(); }, '.pri', { disabled: S.ouro < precoDe(S, i) })), h('p', null, i.d), h('small', null, efeitos(i)))), h('h3', null, 'Vender'), S.itens.filter(i => !i.eq && i.preco > 0).map(i => h('div.lin.fim', null, h('span', null, `${i.n}${i.qtd > 1 ? ' ×' + i.qtd : ''}`), bt(`Vender por ${Math.max(1, i.preco >> 1)}`, () => { S.ouro += Math.max(1, i.preco >> 1); if (--i.qtd <= 0) S.itens.splice(S.itens.indexOf(i), 1); Som.toca('ok'); salvar(); v(); }, '.sec'))));
  v();
}
const bonusTx = b => Object.entries(b || {}).filter(([k, v]) => v && ATTRS[k]).map(([k, v]) => `${sinal(v)} ${ATTRS[k][0]}`).join(', ');
const efeitos = i => [i.atk && `ataque +${i.atk}`, i.def && `defesa +${i.def}`, i.cura && `vida +${i.cura}`, i.mana && `mana +${i.mana}`, bonusTx(i.b)].filter(Boolean).join(', ') || 'Sem efeito em luta';
const fecharFolha = () => { $('folha')?.remove(); pausar(!!$('painel') || !!J.luta || !!$('inicio')); hud(); };
function abrirFolha(...f) { const y = $('folha')?.firstChild.scrollTop || 0; $('folha')?.remove(); pausar(true); const e = h('div', { id: 'folha', onclick: e => e.target.id === 'folha' && fecharFolha() }, h('div.pilha', { role: 'dialog' }, ...f, bt('Fechar', fecharFolha, '.sec'))); ui.append(e); e.firstChild.scrollTop = y; }

/* ---------- mapa ---------- */
function miniatura(m) { const c = tela0(m.w * 4, m.h * 4), R = Rt(c.g), s = solidez(m); for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { const o = m.obj[y][x]; R('ANBH'.includes(o) ? '#2f7566' : o === 'O' ? '#c97a45' : (TOM[m.chao[y][x]] || TOM['.'])[0], x * 4, y * 4, 4, 4); } for (const e of m.est) { R(TINTA, e.x * 4, e.y * 4, e.w * 4, e.h * 4); R(e.cor || '#c4bccd', e.x * 4 + 1, e.y * 4 + 1, e.w * 4 - 2, e.h * 4 - 2); } return c; }
function verMapa() {
  const m = J.m, c = miniatura(m), R = Rt(c.g), q = J.guia(), pt = (k, x, y, t = 3) => { R(TINTA, x - t - 1, y - t - 1, t * 2 + 2, t * 2 + 2); R(k, x - t, y - t, t * 2, t * 2); }; for (const p of m.port) pt('#5ac8ff', (p.x + p.w / 2) * 4, (p.y + p.h / 2) * 4); for (const e of J.pes) pt('#8cffb0', e.x / 4, e.y / 4, 2); for (const e of J.ini) if (!e.morto) pt('#ff7b6b', e.x / 4, e.y / 4, e.b.chefe ? 4 : 2); if (q) pt('#ffd66b', q.x / 4, q.y / 4, 4); pt('#ffffff', S.x / 4, S.y / 4, 3); c.className = 'mapinha';
  const lugar = h('div'); c.addEventListener('click', e => { const r = c.getBoundingClientRect(), x = lim((e.clientX - r.left) / r.width * m.w | 0, 0, m.w - 1), y = lim((e.clientY - r.top) / r.height * m.h | 0, 0, m.h - 1); lugar.replaceChildren(bt(`Admin: ir para este ponto (${x}, ${y})`, () => { fecharFolha(); irPara(S.mapa, x, y); }, '.sec', { style: 'width:100%' })); });
  abrirFolha(h('h2', null, m.n), c, h('p.nota', null, 'Branco: você. Amarelo: missão. Azul: passagens. Verde: pessoas. Vermelho: criaturas.'), lugar);
}
function irPara(id, x, y) { const m = W.mapas[id]; if (!m) return; const s = solidez(m); let b = [m.x0, m.y0], md = 1e9; if (x == null) { x = m.x0; y = m.y0; } for (let j = 0; j < m.h; j++) for (let i = 0; i < m.w; i++) if (!s[j * m.w + i]) { const q = Math.hypot(i - x, j - y); if (q < md) { md = q; b = [i, j]; } } J.entrar(id, b[0], b[1]); J.naPorta = J.m.port.find(q => b[0] >= q.x && b[0] < q.x + q.w && b[1] >= q.y && b[1] < q.y + q.h) || null; }

/* ---------- painel ---------- */
const ABAS = [['ficha', 'Ficha'], ['tomo', 'Tomo'], ['bolsa', 'Mochila'], ['diario', 'Diário'], ['adm', 'Admin']]; let aba = 'ficha';
function abrirPainel(a) { if (J.luta) return; aba = a || aba; pausar(true); if (!$('painel')) ui.append(h('div', { id: 'painel' }, h('header'), h('div.corpo'), h('nav'))); painel(true); }
function fecharPainel() { $('painel')?.remove(); pausar(false); salvar(); hud(); }
function painel(novo) { const e = $('painel'); if (!e) return; const [t, c, n] = e.children, y = c.scrollTop; t.replaceChildren(h('h2', null, ABAS.find(a => a[0] === aba)[1]), bt('Opções', opcoes, '.sec'), bt('Voltar ao jogo', fecharPainel, '.pri')); c.replaceChildren(...({ ficha: pFicha, tomo: pTomo, bolsa: pBolsa, diario: pDiario, adm: pAdmin })[aba]().flat().filter(Boolean)); n.replaceChildren(...ABAS.map(([k, r]) => h('button', { type: 'button', 'aria-current': k === aba ? 'page' : null, onclick: () => { aba = k; painel(true); } }, h('span', { svg: ico(k) }), r))); c.scrollTop = novo ? 0 : y; }
const pronto = () => { ajustar(S); salvar(); };
const sec = (t, ...f) => h('section.pilha', null, h('h2', null, t), ...f);
function pFicha() {
  return [h('div.lin', { style: 'align-items:stretch;gap:14px' }, (c => { c.className = 'ret'; return c; })(quadro(pessoa(S.visual, 'baixo', 0, corEl(S.elemento)), 0, 0, 20, 26)), h('div.pilha.cresce', { style: 'gap:6px' }, h('h2', null, S.nome), h('span', null, `${S.raca}, ${S.classe}`), h('span.nota', null, `Magia de ${S.elemento}, tomo do ${S.tomo}`), h('b.px', null, `Nível ${S.nivel}`), barra('var(--brasa)', S.xp, xpProx(S), 'XP'))),
    h('div.nums', null, [[S.hp + '/' + hpMax(S), 'vida'], [S.mp + '/' + mpMax(S), 'mana'], [sinal(ataque(S)), 'ataque'], [defesa(S), 'defesa']].map(([a, b]) => h('div', null, h('b', { style: 'font-size:23px' }, String(a)), b))),
    sec('Atributos', S.pontos > 0 && h('p', { style: 'color:var(--lume)' }, `Você tem ${S.pontos} ${S.pontos === 1 ? 'ponto' : 'pontos'} para gastar.`), h('div', null, Object.entries(ATTRS).map(([k, [n, ds]]) => h('div.attr', null, h('div', null, h('b', null, n), h('br'), h('small', null, ds)), h('div.v', null, String(atributo(S, k)), S.pontos > 0 && bt('+', () => { const a = hpMax(S), m = mpMax(S); S.attrs[k]++; S.pontos--; S.hp += hpMax(S) - a; S.mp += mpMax(S) - m; Som.toca('ok'); pronto(); painel(); }, '.pri', { 'aria-label': 'Aumentar ' + n }))))))];
}
function pTomo() { const T = Object.fromEntries(TIPOS_MAGIA), prox = APRENDE.find(a => a[0] > S.nivel); return [sec(`Magia de ${S.elemento}`, S.magias.map((m, i) => h('div.cart', { style: `border-left:5px solid ${corEl(S.elemento)}` }, h('div.lin.fim', null, h('h3', null, m.n), h('b', null, `${custo(S, m)} mana`)), m.d && h('p', null, m.d), h('small', null, `${T[m.t]}, poder ${m.poder}`), m.t === 'cura' && bt('Usar agora', () => { if (S.mp < custo(S, m)) return toast('Mana insuficiente.'); S.mp -= custo(S, m); S.hp += num(m.poder) + mod(S, 'MAG') + d(6); Som.toca('cura'); pronto(); painel(); }, '.sec'))), h('p.nota', null, prox ? `Uma página nova se abre no nível ${prox[0]}.` : 'Seu tomo já mostrou todas as páginas. As próximas, só pelo admin.'))]; }
function pBolsa() { return [h('b.px', { style: 'color:var(--lume);font-size:26px;display:block' }, `${S.ouro} de ouro`), h('div.pilha', null, S.itens.length ? S.itens.map((i, k) => h('div.cart', null, h('div.lin.fim', null, h('h3', null, i.n + (i.qtd > 1 ? ` ×${i.qtd}` : '')), i.eq && h('b', { style: 'color:var(--bom)' }, 'Em uso')), i.d && h('p', null, i.d), h('small', null, efeitos(i)), i.t === 'consumivel' ? bt('Usar', () => { usarItem(S, k); Som.toca('cura'); pronto(); painel(); }, '.sec') : i.t !== 'outro' && bt(i.eq ? 'Guardar' : 'Equipar', () => { equipar(S, i); Som.toca('ok'); pronto(); painel(); }, '.sec'))) : h('p.nota', null, 'Vazia.'))]; }
function pDiario() {
  const c = id => { const m = W.missoes[id], a = estadoM(S, id); return h('div.cart', null, h('h3', null, m.n), h('p', null, m.d), h('small', null, a === 'feita' ? 'Concluída' : passoMissao(id)), a === 'ativa' && bt(missaoAtual() === id ? 'Seguindo esta missão' : 'Seguir no mapa', () => { S.segue = id; pronto(); painel(); }, '.sec', { disabled: missaoAtual() === id })); }, ids = Object.keys(W.missoes), a = ids.filter(i => estadoM(S, i) === 'ativa'), f = ids.filter(i => estadoM(S, i) === 'feita'), con = Object.keys(obj(S.conheceu)).filter(k => W.pessoas[k]);
  return [sec('Missões', a.length ? a.map(c) : h('p.nota', null, 'Nenhuma em andamento. Procure quem tem um "!" sobre a cabeça.')), con.length && sec('Pessoas', con.map(k => { const p = W.pessoas[k]; return h('div.cart.lin', null, (r => { r.style.cssText = 'width:44px;height:50px;flex:none'; return r; })(rosto(p.v, p.forma)), h('div.cresce', null, h('h3', null, p.n), h('p', null, p.d), h('small', null, W.mapas[p.mapa]?.n))); })), f.length && sec('Concluídas', f.map(c)), sec('O mundo', h('p', null, W.lore))];
}
function opcoes() { abrirFolha(h('h2', null, 'Opções'), h('label.ck', null, h('input', { type: 'checkbox', checked: !Som.mudo, onchange: e => Banco.por('mudo', e.target.checked ? null : 1) }), 'Sons'), h('label.ck', null, h('input', { type: 'checkbox', checked: !!Banco.ler('rapido'), onchange: e => Banco.por('rapido', e.target.checked ? 1 : null) }), 'Lutas mais rápidas'), bt('Chave da IA gratuita', () => abrirFolha(...telaChave())), bt('Baixar cópia do jogo', copiar), bt('Sair para o início', () => { salvar(); fecharFolha(); $('painel')?.remove(); inicio(); })); }
