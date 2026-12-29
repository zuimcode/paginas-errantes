// Subir o nível de uma peça na Forja, com Ferro de Cometa e ouro, até o nível de quem joga. Só os números crescem: raridade, melhorias, runas, cunho, marcas e poder ficam.
DADOS.materiais.cometa = { n: 'Ferro de Cometa', arte: 'm_cometa', cor: '#6f8fd0', valor: 900, rar: 3, pesca: '', d: 'Caiu do céu ainda quente e nunca parou de querer subir. Na Forja, leva qualquer equipamento a um nível mais alto, até o seu. Cai de chefes e sobra nos andares do Abismo.' };
Object.assign(SPR, { m_cometa: g('.........c. .......cc.c ....c.cc.c. ..bbbcc.c.. .bwwbbcc... bwwbbbbc... bwbbkbbb... bbbbbbkb... .bkbbbb.... ..bbbb.....', '#ffb04a', { cheio: 1 }) });
Object.assign(DADOS.regras, { nfMat: 1, nfOuro: 1, nfChance: 45, nfNv: 1, pcBase: 35, pcAlem: 21.2 });
const CARO_NF = [.25, .35, .5, .75, 1, 1.5], OURO_NF = [.04, .05, .07, .09, .12, .16];
const podeNf = i => i && eEquip(i) && !i.alma && i.nv < S.nivel && !!modelos(i.t)[i.base];
const custoNf = (i, nv) => { const d = Math.max(0, nv - i.nv), q = Math.ceil(d / 100 * CARO_NF[lim(int(i.rar), 0, 5)] * W.regras.nfMat); return { ouro: Math.round(d * (25 + nv) * OURO_NF[lim(int(i.rar), 0, 5)] * W.regras.nfOuro * (dom('anao') ? .75 : 1) * descOficina()), p: q > 0 && W.materiais.cometa ? { cometa: q } : {} }; };
const NUM_NF = ['dano', 'def', 'vida', 'mana'], nomeNv = (B, nv) => `${B.n} ${TITULOS.find(t => nv <= t[0])[1]}`;
// a mesma peça em outro nível, sem mexer na original. A que foi editada à mão no admin cresce na mesma proporção
function emNivel(i, nv) {
  const o = { ...i, nv, b: { ...i.b } }, n = numerosItem(o), B = modelos(i.t)[i.base]; if (i.n === nomeNv(B, i.nv)) o.n = nomeNv(B, nv);
  if (i.mao) { const v = numerosItem(i), px = (a, x, y) => Math.max(a, Math.round(a * (x > 0 ? y / x : nv / i.nv))); for (const k of NUM_NF) if (num(i[k])) o[k] = px(i[k], v[k], n[k]); for (const k in i.b) if (i.b[k] > 0) o.b[k] = px(i.b[k], v.b[k], n.b[k]); return o; }
  for (const k of NUM_NF) delete o[k]; return Object.assign(o, n, { pd: 1 });
}
function sobeNf(i, nv) { const c = custoNf(i, nv = Math.min(nv, S.nivel)); if (!podeNf(i) || nv <= i.nv || !temCusto(c)) return false; gastar(c); const o = emNivel(i, nv); for (const k of NUM_NF) delete i[k]; Object.assign(i, o); return true; }

/* onde aparece */
function soltaCometa(nv, x, y, q = 1, certo) { if (!W.materiais.cometa || nv < W.regras.nfNv || !certo && Math.random() * 100 >= W.regras.nfChance * Math.min(1.5, Math.sqrt(bonus('sorte')))) return; J.chao.push({ k: 'item', i: criarMat('cometa', q * (1 + Math.floor(nv / 1000))), x: x + entre(-16, 16), y: y + entre(0, 18), t: 0 }); }
{ const antes = runaChefe; runaChefe = function (e) { antes(e); soltaCometa(e.nv, e.x, e.y, e.mundial ? 4 : e.guarda != null ? 2 : 1, e.mundial); }; }
TROCAS_AB.unshift(['cometa', 'Ferro de Cometa', '15 para subir o nível das suas peças na Forja.', 8, () => criarMat('cometa', 15), () => iconeMat('cometa')]);

/* tela */
const PASSOS_NF = [[10, '+10'], [100, '+100'], [500, '+500'], [0, 'Até o meu']], verNf = { q: 0 };
const alvoNf = i => verNf.q ? Math.min(S.nivel, i.nv + verNf.q) : S.nivel;
const pctNf = (a, b) => { const p = a > 0 ? (b / a - 1) * 100 : 0; return p > 0 && h('small.pct', null, `+${p.toLocaleString('pt-BR', { maximumFractionDigits: p < 10 ? 1 : 0 })}%`); };
function difNf(i, o) { const l = []; for (const k of NUM_NF) if (num(o[k])) l.push([NOMES_N[k], num(i[k]), num(o[k])]); for (const k in ATTRS) if (num(o.b[k])) l.push([ATTRS[k][0], num(i.b[k]), num(o.b[k])]); return listaNf(l); }
const listaNf = l => h('ul.det.nfdif', null, l.map(([n, a, b]) => h('li', null, `${n} `, h('span', null, mil(a)), b > a && [h('i', { 'aria-label': 'vira' }), h('b.bom', null, mil(b)), pctNf(a, b)])));
// o que muda em quem joga se subir estas peças vestidas
function totalNf(l) { const ve = () => [danoBase(), hpMax(), defesa()], a = ve(), eq = S.eq; let b; try { S.eq = Object.fromEntries(Object.entries(eq).map(([k, i]) => [k, l.includes(i) ? emNivel(i, alvoNf(i)) : i])); b = ve(); } finally { S.eq = eq; } return listaNf(['Seu dano', 'Sua vida', 'Sua defesa'].map((n, k) => [n, a[k], b[k]])); }
// quais das vestidas cabem no bolso: primeiro as de nível mais baixo
function planoNf() { const l = usados().filter(podeNf).sort((a, b) => a.nv - b.nv), tot = { ouro: 0, p: {} }, vai = { ouro: 0, p: {} }, ok = [], soma = (T1, c) => { T1.ouro += c.ouro; for (const m in c.p) T1.p[m] = num(T1.p[m]) + c.p[m]; }; for (const i of l) { const c = custoNf(i, alvoNf(i)), t = { ouro: vai.ouro, p: { ...vai.p } }; soma(tot, c); soma(t, c); if (temCusto(t)) { Object.assign(vai, t); ok.push(i); } } return { l, tot, ok, vai }; }
function forjaNivel(de) {
  const todas = [...usados(), ...S.mochila.filter(eEquip)], l = todas.filter(podeNf).sort((a, b) => !!ondeUsa(b) - !!ondeUsa(a) || b.rar - a.rar || b.nv - a.nv), P = planoNf(), falta = P.ok.length < P.l.length;
  const cena = (i, v) => gesto('forja', { im: iconeItem(i), cor: corItem(i), tx: `Nível ${mil(i.nv)}`, tx2: `${i.n}, antes ${mil(v)}` });
  return [h('p', null, `O Ferro de Cometa leva a peça para mais perto do seu nível, que hoje é ${mil(S.nivel)}. Raridade, melhorias, runas e poder ficam como estão. Só os números crescem.`), h('div.pede', null, h(`span${qtdMat('cometa') ? '.bom' : ''}`, null, iconeMat('cometa'), `Você tem ${mil(qtdMat('cometa'))}`)), h('p.nota', null, 'Ele cai de chefes, mais dos guardiões e dos mundiais, e sobra nos andares do Abismo.'),
    h('div.zooms', { role: 'group', 'aria-label': 'Quanto subir' }, PASSOS_NF.map(([q, n]) => h('button' + (verNf.q === q ? '.on' : ''), { type: 'button', 'aria-pressed': String(verNf.q === q), onclick: () => de(() => { verNf.q = q; }) }, n))),
    P.l.length > 0 && h('div.cart', null, h('div.lin', null, h('div.cresce', null, h('b', null, 'Tudo o que você veste'), h('small', null, `${P.l.length} ${P.l.length === 1 ? 'peça abaixo' : 'peças abaixo'} do seu nível${falta && P.ok.length ? `. Dá para subir ${P.ok.length} agora` : ''}`)), bt(falta && P.ok.length ? `Subir ${P.ok.length}: ${mil(P.vai.ouro)}` : `Subir tudo: ${mil(P.tot.ouro)}`, () => de(() => { let n = 0; for (const i of P.ok) n += sobeNf(i, alvoNf(i)); if (!n) return; ajustar(); const a = P.ok.at(-1); gesto('forja', { im: iconeItem(a), cor: corItem(a), tx: n === 1 ? a.n : `${n} peças`, tx2: `Nível ${mil(Math.max(...P.ok.map(i => i.nv)))}` }); }), '.pri', { disabled: !P.ok.length })), totalNf(P.ok.length ? P.ok : P.l), pedeMats(P.tot.p)),
    l.slice(0, verAte).map(i => { const nv = alvoNf(i), c = custoNf(i, nv); return h('div.cart', null, h('div.lin', null, h('div.casa', { c: corItem(i) }, iconeItem(i)), h('div.cresce', null, nomeItem(i), h('small', null, `${PECAS[i.t].n}${ondeUsa(i) ? ' em uso' : ''}. Do nível ${mil(i.nv)} ao ${mil(nv)}`)), bt(`Subir: ${mil(c.ouro)}`, () => de(() => { const v = i.nv; if (!sobeNf(i, nv)) return Som.toca('erro'); if (ondeUsa(i)) ajustar(); cena(i, v); }), '.pri', { disabled: !temCusto(c), 'aria-label': `Subir ${i.n} ao nível ${nv} por ${c.ouro} de ouro` })), difNf(i, emNivel(i, nv)), pedeMats(c.p)); }), l.length > verAte && bt(`Mostrar mais (${mil(l.length - verAte)})`, () => de(() => { verAte += 120; }), '.sec'),
    !l.length && h('p.nota', null, todas.length ? 'Todas as suas peças já estão no seu nível.' : 'Você não tem equipamentos.')];
}
// a Forja abre nesta aba: quem chega pelos Míticos ou pela mochila
const irNivel = de => de(() => { abaForja = 'nivel'; verNf.q = 0; });

/* mundo e admin */
function limparReforja(w) { const R = w.regras, n = (k, b) => { R[k] = lim(num(R[k], DADOS.regras[k]), 0, b); }; n('nfMat', 1000); n('nfOuro', 1000); n('nfChance', 100); n('nfNv', 99999); n('pcBase', 1000); n('pcAlem', 1000); if (!w.materiais.cometa) w.materiais.cometa = clone(DADOS.materiais.cometa); }
const adminReforja = () => [dobra('Subir o nível das peças na Forja', () => [h('p.nota', null, 'O custo cresce com a raridade e com os níveis que a peça sobe. O limite é o nível de quem joga.'),
  duas(campo('Ferro de Cometa pedido (vezes)', W.regras, 'nfMat', 'num', mm({ max: 1000 })), campo('Ouro pedido (vezes)', W.regras, 'nfOuro', 'num', mm({ max: 1000 })), campo('Chance em chefe comum (%)', W.regras, 'nfChance', 'num', mm({ max: 100 })), campo('Cai a partir do nível', W.regras, 'nfNv', 'num', mm({ max: 99999 }))),
  h('p.nota', null, 'Quanto o nível vale em toda peça, também nas que caem. A força extra chega aos poucos até o nível 2500 e depois sobe a cada 200 níveis.'),
  duas(...[['Força extra no nível 2500 (%)', 'pcBase'], ['Mais a cada 200 níveis acima (%)', 'pcAlem']].map(([r, k]) => campo(r, W.regras, k, 'num', mm({ max: 1000, ok: () => { mundoMudou(); todasPecas().forEach(padronizar); ajustar(); } })))),
  h('div.rapidos', null, bt('Receber 200 Ferros de Cometa', () => { toast(guardar(criarMat('cometa', 200)) ? 'Estão na sua mochila.' : 'Mochila cheia.'); pronto(); }, '.pri'), bt('Subir o que visto ao meu nível, sem gastar', () => { let n = 0; for (const i of usados()) if (podeNf(i)) { const o = emNivel(i, S.nivel); for (const k of NUM_NF) delete i[k]; Object.assign(i, o); n++; } ajustar(); pronto(); toast(n ? `${n} peças no nível ${mil(S.nivel)}.` : 'Tudo já está no seu nível.'); }, '.sec')) ], 'reforja')];
