// Quadrinho que aparece ao passar o mouse sobre um item: nome na cor da raridade e um resumo curto. Só com mouse; no toque nada muda.
// Funciona em qualquer tela sozinho: todo ícone de item, material ou runa sai marcado (marcaDica, em arte.js), e aqui só se procura a marca.
const NOMES_POC = { vida: 'Poção de vida', mana: 'Poção de mana' }, Dica = { el: null, de: null, x: 0, y: 0, t: 0 };
function textoDica(o) { // devolve o conteúdo, ou null
  if (o.runa) { const [k, r] = o.runa; return W.runas[k] && [h('b', { style: `color:${txtRuna(r)}` }, W.runas[k].n), h('small', null, `Runa ${RARIDADES[r][0].toLowerCase()}, solta: ${mil(num(S?.runas?.[k]?.[r]))}`), h('p', null, textoRuna(k, r))]; }
  if (o.k === 'ouro') return [h('b', { style: 'color:#ffd23f' }, `${mil(o.q)} de ouro`)]; if (NOMES_POC[o.k]) return [h('b', null, NOMES_POC[o.k])]; const i = o.i || o; if (!i?.t) return null;
  if (i.t === 'mat') { const M = W.materiais[i.m]; return M && [i.n ? nomeItem(i) : h('b', { style: `color:${RARIDADES[M.rar]?.[1] || '#fff'}` }, M.n), h('small', null, `Material, raridade ${RARIDADES[M.rar]?.[0].toLowerCase() || 'comum'}${S ? `, você tem ${mil(somaMat(S.mochila, i.m) + somaMat(S.bau, i.m))}` : ''}`), M.d && h('p', null, M.d)]; }
  if (i.t === 'ovo') { const e = W.pets[i.esp]; return [nomeItem(i), h('small', null, `${e?.monta ? 'Mítico' : RARIDADES[i.rar][0]}${i.q > 1 ? `, ${mil(i.q)} ovos` : ''}`), e?.d && h('p', null, e.d)]; }
  if (!eEquip(i)) return null; const usa = ondeUsa(i), e = usa ? null : S?.eq[vaga(i.t)]; return [nomeItem(i), h('small', null, `${PECAS[i.t].n}, nível ${mil(i.nv)}, ${eMitico(i) ? 'mítico' : RARIDADES[i.rar][0].toLowerCase()}${usa ? ', em uso' : ''}`), detalhes(i)[0], (i.ef || i.unico) && h('p.ef', null, textoU(i.unico) || EFEITOS.find(x => x[0] === i.ef)?.[1]), linhaCunho(i), linhaMarca(i), runasDe(i).length > 0 && h('small', null, `Runas encaixadas: ${runasDe(i).length}`), e && h('small.nota', null, 'As diferenças são em relação ao que você usa.')];
}
function somaDica() { Dica.de = null; Dica.el?.remove(); Dica.el = null; clearTimeout(Dica.t); Dica.t = 0; }
function mostraDica(o, dono) {
  if (Dica.de === dono) return poeDica(); somaDica(); Dica.de = dono; Dica.t = setTimeout(() => { let c = null; try { c = textoDica(o); } catch { } if (!c || Dica.de !== dono) return; document.body.append(Dica.el = h('div', { id: 'dica', role: 'tooltip' }, ...c.flat(3))); poeDica(); }, 110);
}
function poeDica() { // ao lado do mouse, sem sair da tela e sem ficar embaixo dele
  const d = Dica.el; if (!d) return; const a = d.offsetWidth, b = d.offsetHeight, x = Dica.x + 18 + a > innerWidth - 6 ? Dica.x - a - 14 : Dica.x + 18, y = Dica.y + 14 + b > innerHeight - 6 ? innerHeight - b - 6 : Dica.y + 14; d.style.left = Math.max(6, x) + 'px'; d.style.top = Math.max(6, y) + 'px';
}
function chaoDica() { // itens caídos no chão, durante o jogo
  if (!S || !J.chao || J.pausa || J.vitrine) return null; const q = paraMundo(Dica.x, Dica.y); let m = null, d = 13; for (const c of J.chao) { if (c.k === 'alma') continue; const k = Math.hypot(c.x - q.x, c.y - 1 - q.y); if (k < d) { d = k; m = c; } } return m;
}
function olhaDica(e) {
  if (e.pointerType !== 'mouse') return somaDica(); Dica.x = e.clientX; Dica.y = e.clientY; const a = e.target; if (e.buttons) return somaDica(); if (a === tela) { const c = chaoDica(); return c ? mostraDica(c.r ? { runa: c.r } : c, c) : somaDica(); }
  const casa1 = a.closest?.('.casa') || a, c = casa1.tagName === 'CANVAS' ? casa1 : [...casa1.querySelectorAll?.(':scope > canvas') || []].find(x => marcas.has(x)), o = c && marcas.get(c); if (o) mostraDica(o, c); else somaDica();
}
addEventListener('pointermove', olhaDica, { passive: true }); addEventListener('pointerdown', somaDica, { passive: true }); addEventListener('keydown', somaDica); addEventListener('wheel', somaDica, { passive: true }); document.documentElement.addEventListener('pointerleave', somaDica);
setInterval(() => { if (!Dica.de) return; if (Dica.de.tagName ? !Dica.de.isConnected : Dica.de !== chaoDica()) somaDica(); }, 200); // a tela mudou ou o item foi pego
