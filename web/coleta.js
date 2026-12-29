// Coleta, pesca, maestrias, baús, mercador e moradores que andam. Os dados ficam em vida.js.

/* maestrias: quanto mais se faz, melhor se faz */
const MAES = ['lenha', 'mina', 'costura', 'arma', 'pesca'];
// o que v1, v2 e v3 fazem em cada uma, e o bônus maior de cada degrau (a cada regras.marco níveis)
const EFEITOS_MAE = {
  lenha: ['Força do machado', 'Madeira por árvore', 'Chance de Seiva Dourada'], mina: ['Força da picareta', 'Pedra e minério por bloco', 'Chance de Gema Bruta'],
  costura: ['Economia de material', 'Chance de raridade maior', 'Atributos da peça'], arma: ['Economia de material', 'Chance de raridade maior', 'Atributos da pedra'], pesca: ['Área de acerto', 'Rapidez da fisgada', 'Peixes raros'],
};
const DEGRAUS = {
  lenha: ['20% de chance de vir madeira em dobro', 'O golpe também acerta as árvores vizinhas', 'A chance de Seiva Dourada dobra', 'Um golpe derruba qualquer árvore'],
  mina: ['20% de chance de vir pedra e minério em dobro', 'O golpe também acerta as pedras vizinhas', 'A chance de Gema Bruta dobra', 'Um golpe quebra qualquer pedra'],
  costura: ['Melhorar roupas e joias custa 15% menos ouro', '15% de chance de criar sem gastar material', 'Toda peça criada já sai com uma melhoria', 'A chance de raridade maior dobra'],
  arma: ['Melhorar pedras mágicas custa 15% menos ouro', '15% de chance de criar sem gastar material', 'Toda pedra criada já sai com uma melhoria', 'A chance de raridade maior dobra'],
  pesca: ['20% de chance de vir peixe em dobro', 'Um erro a mais é perdoado', 'Baús aparecem duas vezes mais', 'O peixe lendário aparece quatro vezes mais'],
};
const novasMaes = () => Object.fromEntries(MAES.map(k => [k, { nv: 1, xp: 0 }]));
const capMae = () => W.regras.capMaestria, xpMae = n => Math.round(25 + n * 6 + n * n * .1);
const efMae = (k, v) => W.maestrias[k]['v' + v] * (S.mae[k].nv - 1) / 100, degrau = (k, n) => S.mae[k].nv >= n * W.regras.marco;
const maeDe = faz => faz === 'arma' ? 'arma' : PECAS[faz] ? 'costura' : null;
const maisRaro = k => Math.min(.75, efMae(k, 2) * (degrau(k, 4) ? 2 : 1) + (dom('anao') ? .2 * forcaRaca() : 0));
function ganharMae(k, n) {
  const m = S.mae[k], M = W.maestrias[k], antes = m.nv; if (m.nv >= capMae()) { m.xp = 0; return; } m.xp += n * M.xp * W.regras.xpMaestria * maeFera(); while (m.nv < capMae() && m.xp >= xpMae(m.nv)) { m.xp -= xpMae(m.nv); m.nv++; } if (m.nv >= capMae()) m.xp = 0; if (m.nv === antes) return;
  numero(J.p.x, J.p.y - 26, `${M.n} ${m.nv}`, mistura(M.cor, '#ffffff', .4), 1.4); Som.toca('nivel'); const d = Math.floor(m.nv / W.regras.marco); if (d > Math.floor(antes / W.regras.marco) && DEGRAUS[k][d - 1]) letreiro(`${M.n}: nível ${m.nv}`, DEGRAUS[k][d - 1]);
}
const barraMae = k => { const m = S.mae[k], fim = m.nv >= capMae(); return h('div.barra', { c: W.maestrias[k].cor }, h('i', { style: `width:${fim ? 100 : lim(100 * m.xp / xpMae(m.nv), 0, 100)}%` }), h('span', null, fim ? 'Nível máximo' : `${mil(m.xp)} de ${mil(xpMae(m.nv))}`)); };
const cartMaestrias = () => h('div.cart', null, h('b', null, 'Maestrias'), MAES.map(k => h('div.mae', null, h('span', null, W.maestrias[k].n), h('b', null, S.mae[k].nv), barraMae(k))), bt('Ver bônus', verMaestrias, '.sec'));
const pct1 = n => (n * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
function verMaestrias() {
  folha(h('h2', null, 'Maestrias'), h('p.nota', null, `Cada uma vai até o nível ${capMae()} e ganha um bônus maior a cada ${W.regras.marco} níveis.`), MAES.map(k => { const M = W.maestrias[k], nv = S.mae[k].nv; return h('div.cart', null, h('div.lin', null, h('b.cresce', { style: `color:${mistura(M.cor, '#ffffff', .4)}` }, M.n), h('small', null, `Nível ${nv}`)), h('p', null, M.d), barraMae(k), h('ul.det', null, EFEITOS_MAE[k].map((t, i) => h('li', null, `${t} +${pct1(efMae(k, i + 1))}`))), DEGRAUS[k].map((t, i) => h('p.nota' + (degrau(k, i + 1) ? '.feito' : ''), null, `${degrau(k, i + 1) ? '✓' : 'Nível ' + (i + 1) * W.regras.marco + ':'} ${t}.`))); }), bt('Fechar', fecharFolha, '.pri'));
}

/* árvores, pedras e minérios */
const DUREZA = [1, 1.3, 1.6, 2, 2.5], ordemReino = () => Math.max(0, Object.keys(DADOS.reinos).indexOf(S.reino)), TOCO = 12, CASCALHO = 13;
const deColher = t => t === 4 ? 'lenha' : t === 5 || t === 11 ? 'mina' : null, centro = (m, k) => ({ x: k % m.w * T + 8, y: Math.floor(k / m.w) * T + 8 });
const sujar = (m, i, j) => { for (const [u, v] of [[0, 0], [0, -1], [0, 1], [1, 0], [-1, 0]]) m.blocos.delete(Math.floor((j + v) / BLOCO) * 1000 + Math.floor((i + u) / BLOCO)); };
const trocaTile = (m, k, t) => { m.t[k] = t; sujar(m, k % m.w, Math.floor(k / m.w)); };
function golpear(k, f = 1, so = false) {
  const m = J.m, t = m.t[k], mae = deColher(t), c = centro(m, k); if (m.tipo !== 'mundo' || !mae || naCidade(c.x, c.y)) return false; m.feridos ||= new Map(); m.voltam ||= [];
  let v = m.feridos.get(k); if (!v) { const max = 100 * DUREZA[ordemReino()] * (t === 11 ? 1.8 : t === 5 ? 1.2 : 1); m.feridos.set(k, v = { hp: max, max }); } v.t = J.t; v.hp -= 20 * f * (1 + efMae(mae, 1)); if (degrau(mae, 4) && f >= .5) v.hp = 0;
  Som.toca(mae === 'lenha' ? 'lenha' : 'pedra'); faisca(c.x, c.y - 2, mae === 'lenha' ? '#a5703c' : '#c3c8d8', 3, 45); if (degrau(mae, 2) && !so) for (const d of [-1, 1, -m.w, m.w, -m.w - 1, -m.w + 1, m.w - 1, m.w + 1]) if (deColher(m.t[k + d]) === mae) golpear(k + d, f * .5, true);
  if (v.hp <= 0) quebrar(k, mae); return true;
}
// sai(id, n, onde): quem quebra muitos de uma vez junta os materiais em montes, em vez de soltar um a um
function quebrar(k, mae, sai) {
  const m = J.m, t = m.t[k], c = centro(m, k), r = ordemReino(); m.feridos.delete(k); m.voltam.push({ k, t, em: J.t + W.regras.renasce * entre(.8, 1.3) }); trocaTile(m, k, t === 4 ? TOCO : CASCALHO); faisca(c.x, c.y - 4, t === 4 ? W.regioes[regiaoEm(m, k % m.w, k / m.w | 0)].planta : '#8b90a6', 12, 70);
  let extra = 1; const q = b => { const n = b * (bonusEvento('colheita') > 0 ? 2 : 1) * espColhe() * (1 + efMae(mae, 2)) * (degrau(mae, 1) && Math.random() < .2 ? 2 : 1) * extra; return Math.floor(n) + (Math.random() < n % 1); }, da = (id, n) => { if (!W.materiais[id] || !(n > 0)) return; if (sai) return sai(id, n, c); J.chao.push({ k: 'item', i: criarMat(id, n), x: c.x + entre(-6, 6), y: c.y + entre(-4, 6), t: 0 }); };
  extra = mutColhe(J.colheMut, t, da); if (t === 4) da('madeira', q(entre(1.5, 3))); else { da('pedra', q(t === 11 ? 1 : entre(1.5, 3))); if (t === 11) da(reino().minerio, q(entre(1, 2.6))); }
  if (Math.random() < Math.min(.6, (.012 + efMae(mae, 3)) * (degrau(mae, 3) ? 2 : 1) * (t === 11 ? 1.5 : 1) * bonus('sorte'))) da(t === 4 ? 'seiva' : 'gema', 1);
  S.feitos.colhidos = num(S.feitos.colhidos) + 1; ganharMae(mae, [10, 13, 17, 22, 28][r] * (t === 11 ? 1.8 : 1));
}
// um tiro, raio ou corte que bate no cenário também quebra
const baterCenario = (x, y) => { const m = J.m; if (m.tipo !== 'mundo' || J.t - (J.ultBate ?? -1) < .1) return; const i = Math.floor(x / T), j = Math.floor(y / T); if (i < 0 || j < 0 || i >= m.w || j >= m.h) return; if (golpear(j * m.w + i, .6)) J.ultBate = J.t; };
function aoAlcance(serve, max) { // o quadrado mais perto, com preferência para o que está à frente
  const m = J.m, p = J.p, i0 = Math.floor(p.x / T), j0 = Math.floor((p.y + 3) / T); let bom = null, nota = 1e9; for (let j = j0 - 2; j <= j0 + 2; j++) for (let i = i0 - 2; i <= i0 + 2; i++) { if (i < 1 || j < 1 || i >= m.w - 1 || j >= m.h - 1 || !serve(m.t[j * m.w + i])) continue; const dx = i * T + 8 - p.x, dy = j * T + 8 - p.y - 3, d = Math.hypot(dx, dy); if (d > max) continue; const n = d - 7 * Math.cos(dAng(Math.atan2(dy, dx), p.ult ?? Math.PI / 2)); if (n < nota) { nota = n; bom = j * m.w + i; } } return bom;
}
function operacaoColeta(p) {
  if (J.pesca) return J.pesca.fase === 'puxa' ? { r: 'Puxar!', k: 'puxar', q: J.pesca } : { r: 'Recolher', k: 'puxar', q: 0 }; if (naCidade(p.x, p.y)) return null;
  if (J.colhe) return { r: 'Parar', k: 'colher', q: -1 }; const k = aoAlcance(deColher, 24); if (k != null) return { r: { 4: 'Cortar', 5: 'Quebrar', 11: 'Minerar' }[J.m.t[k]], k: 'colher', q: k };
  if (p.passo || voa()) return null; const a = aoAlcance(t => t === 3, 27); return a != null ? { r: 'Pescar', k: 'pescar', q: a } : null;
}
function coletaPasso(dt) {
  const m = J.m, p = J.p; if (m.tipo !== 'mundo') return; const c = J.colhe;
  if (c) { const o = centro(m, c.k); if (!deColher(m.t[c.k])) { const n = aoAlcance(t => deColher(t) === c.mae, 24); if (n == null) J.colhe = null; else c.k = n; } else if (Math.hypot(o.x - p.x, o.y - p.y - 3) > 30) J.colhe = null; else if ((c.t -= dt) <= 0) { c.t = .36; p.golpe = .14; p.ult2 = p.ult = Math.atan2(o.y - p.y, o.x - p.x); golpear(c.k); } }
  J.volta = (J.volta || 0) - dt; if (m.voltam && J.volta <= 0) { J.volta = 1; m.voltam = m.voltam.filter(v => { if (v.em > J.t) return true; const o = centro(m, v.k); if (dist(o, p) < 40 || [...J.gente, ...J.npcs, ...J.ini].some(g => dist(g, o) < 24)) return true; if (m.t[v.k] === TOCO || m.t[v.k] === CASCALHO) trocaTile(m, v.k, v.t); return false; }); }
  pescaPasso(dt); andarilhos(dt);
}

/* pesca: espera a fisgada e acerta a faixa verde */
function lancar(k) { const o = centro(J.m, k), p = J.p; J.colhe = null; p.ult = Math.atan2(o.y - p.y, o.x - p.x); J.pesca = { ...o, fase: 'espera', t: entre(2.2, 6) / (1 + efMae('pesca', 2)) / climaPesca() / (1 + pescaPet()), px: p.x, py: p.y }; const l = Math.abs(o.x - p.x) > Math.abs(o.y - p.y); p.lado = l ? 'lado' : o.y < p.y ? 'cima' : 'baixo'; p.esq = o.x < p.x; Som.toca('agua'); }
function sortearPeixe() {
  const s = bonus('sorte'), l = Object.entries(W.materiais).filter(([, m]) => (m.pesca === S.reino || m.pesca === 'todos') && agora(m)).map(([k, m]) => [k, [60, 28, 9, 2.4, .1][m.rar] * (m.rar ? (1 + efMae('pesca', 3) * m.rar / 3) * Math.sqrt(s) : 1) * (m.rar > 3 && degrau('pesca', 4) ? 4 : 1)]);
  if (!l.length || Math.random() < Math.min(.3, .04 * (degrau('pesca', 3) ? 2 : 1) * Math.sqrt(s))) return { bau: true, rar: 1 }; let x = Math.random() * l.reduce((a, b) => a + b[1], 0); for (const [k, w] of l) if ((x -= w) <= 0) return { k, rar: W.materiais[k].rar }; return { k: l[0][0], rar: W.materiais[l[0][0]].rar };
}
const novaFaixa = f => { f.larg = Math.min(.6, (.27 - .03 * f.peixe.rar) * (1 + efMae('pesca', 1))); f.faixa = entre(f.larg / 2, 1 - f.larg / 2); };
function pescaPasso(dt) {
  const f = J.pesca, p = J.p; if (!f) return; if (Math.hypot(p.x - f.px, p.y - f.py) > 5) { J.pesca = null; return; } f.t -= dt;
  if (f.fase === 'espera') { if (f.t > 0) return; f.fase = 'puxa'; f.t = 10; f.idade = 0; f.peixe = sortearPeixe(); f.faltam = [1, 1, 2, 2, 3][f.peixe.rar]; f.erros = degrau('pesca', 2) ? 2 : 1; f.vel = .55 + f.peixe.rar * .12; novaFaixa(f); Som.toca('item'); faisca(f.x, f.y, '#dff1ff', 10, 40); return; }
  f.idade += dt; const c = f.idade * f.vel % 2; f.pos = c > 1 ? 2 - c : c; if (f.t <= 0) escapou('O peixe cansou de esperar.');
}
const escapou = t => { J.pesca = null; Som.toca('erro'); toast(t); };
function puxar() {
  const f = J.pesca; if (!f) return; if (f.fase === 'espera') { J.pesca = null; return; } if (f.idade < .25) return;
  if (Math.abs(f.pos - f.faixa) > f.larg / 2 + .012) { if (--f.erros < 0) return escapou('Escapou! Puxe quando a marca passar pela faixa verde.'); Som.toca('erro'); numero(J.p.x, J.p.y - 30, 'quase!', '#ff9a8a'); return; }
  Som.toca('agua'); faisca(f.x, f.y, '#dff1ff', 8, 50); if (--f.faltam > 0) { novaFaixa(f); f.t += 3; numero(J.p.x, J.p.y - 30, 'de novo!', '#8ff0a0'); return; } J.pesca = null; const xp = (12 + f.peixe.rar * 16) * [1, 1.3, 1.7, 2.2, 2.8][ordemReino()], q = degrau('pesca', 1) && Math.random() < .2 || Math.random() < pescaPet() * .5 ? 2 : 1;
  if (f.peixe.bau) { tesouro('raso', nivelEm(J.m, J.p.x, J.p.y), J.p.x, J.p.y + 6); toast('Um baú veio na linha!'); } else { const i = criarMat(f.peixe.k, q); if (!guardar(i)) J.chao.push({ k: 'item', i, x: J.p.x, y: J.p.y + 12, t: 0 }); toast(`Você pescou: ${i.n}${q > 1 ? ' (2)' : ''}${i.rar > 1 ? `, ${RARIDADES[i.rar][0].toLowerCase()}` : ''}!`); S.feitos.peixes = num(S.feitos.peixes) + q; S.aqua.tem[f.peixe.k] = num(S.aqua.tem[f.peixe.k]) + q; anotar('peixe', f.peixe.k); }
  Som.toca('item'); ganharMae('pesca', xp);
}
const levouGolpe = () => { if (J.pesca) escapou('O golpe assustou o peixe.'); cargaFerida(); };

/* baús das masmorras */
const CORES_BAU = { comum: '#a5703c', raro: '#4f7fe0', chefe: '#e0a52c' }, NOMES_BAU = { comum: 'baú', raro: 'baú guardado', chefe: 'baú do chefe' };
function porBaus(m, M) {
  const R = sorte(m.s + 5), lugar = s => { for (let i = 0; i < 40; i++) { const x = s.x + 2 + (R() * (s.w - 4) | 0), y = s.y + 1 + (R() * (s.h / 2 - 1) | 0); if ([0, 1, -1, m.w, -m.w].every(d => m.t[y * m.w + x + d] === 7)) return { x: x * T + 8, y: y * T + 8 }; } return { x: (s.x + s.w / 2) * T, y: (s.y + 2) * T }; }; m.baus = [];
  const meio = m.salas.filter((s, i) => i && !s.chefe); if (!M.final && meio.length && !meio.some(s => s.bau)) meio[R() * meio.length | 0].bau = true;
  for (const s of meio) if (s.bau) m.baus.push({ ...lugar(s), tipo: 'raro', sala: s }); else if (R() * 100 < W.regras.baus) m.baus.push({ ...lugar(s), tipo: 'comum', sala: s, trapo: R() * 100 < W.regras.armadilha ? ['mimico', 'bomba', 'cerco'][R() * 3 | 0] : '' });
  const c = m.salas.find(s => s.chefe); if (c) m.baus.push({ x: (c.x + c.w / 2) * T, y: (c.y + 2) * T + 8, tipo: 'chefe', sala: c });
}
const trancado = b => b.tipo === 'chefe' ? !J.m.saida : b.tipo === 'raro' && (!b.sala.viu || J.ini.some(e => e.sala === b.sala && !e.morto && !e.sumiu));
const operacaoBau = p => { const b = J.m.baus?.find(b => !b.aberto && dist(b, p) < 24); return b ? { r: trancado(b) ? 'Baú trancado' : 'Abrir ' + NOMES_BAU[b.tipo], k: 'bau', q: b } : null; };
function abrirBau(b) {
  if (b.aberto) return; if (trancado(b)) { Som.toca('erro'); return toast(b.tipo === 'chefe' ? 'Só abre depois que o chefe cair.' : 'Os guardas da sala ainda estão de pé.'); } const nv = J.m.nv, M = W.masmorras[J.m.id]; b.aberto = true; S.feitos.baus = num(S.feitos.baus) + 1; J.op = null; botaoAgir();
  if (b.trapo === 'mimico' && W.inimigos.mimico) { b.sumiu = true; criarIni('mimico', b.x, b.y, nv, { sala: b.sala, tesouro: 'raro', peso: 2, nasce: .35 }); Som.toca('chefe'); return toast('Este baú tem dentes!'); }
  if (b.trapo === 'bomba') { for (let i = 0; i < 5; i++) zona({ tipo: 'aviso', x: b.x + (i ? Math.cos(i * TAU / 4) * 34 : 0), y: b.y + (i ? Math.sin(i * TAU / 4) * 34 : 0), r: 24, dur: .95, atraso: i ? .25 : 0, d: danoIni(nv) * 1.6, nv, cor: VERMELHO }); toast('Armadilha! Saia de perto!'); }
  if (b.trapo === 'cerco') { for (let i = 0; i < 4; i++) { const q = livre(b.x + Math.cos(i * TAU / 4) * 52, b.y + 20 + Math.sin(i * TAU / 4) * 40, 6); criarIni(sorteio(M.bichos), q.x, q.y, nv, { nasce: .9 }); } toast('Era uma emboscada!'); } if (b.tipo === 'chefe') gesto('arca'); else Som.toca('bau'); tesouro(b.tipo, nv, b.x, b.y + 10); faisca(b.x, b.y, '#ffd23f', 16, 70);
}
// raso: vem da pesca; itens é a chance, em %, de vir um equipamento; a sorte ajuda
function tesouro(tipo, nv, x, y) {
  const [ouro, itens, bom, min, mats] = { raso: [4, 6, .3, 0, 1], comum: [6, 8, .5, 0, 1], raro: [14, 25, 1.6, 1, 2], chefe: [34, 40, 2.2, 2, 3] }[tipo], q = W.regras.achados * reino().achados * bonus('sorte'), da = o => { const a = Math.random() * TAU, l = livre(x + Math.cos(a) * entre(6, 20), y + Math.sin(a) * entre(4, 14), 3); J.chao.push({ ...o, x: l.x, y: l.y, t: 0 }); };
  const total = Math.round(ouro * ouroNv(nv) * entre(.7, 1.3) * W.regras.ouro * reino().ouro * bonus('ouro')), n = cai(itens * W.regras.eqBau / 100, q) ? 1 : 0; for (let i = 0; i < 4 && total; i++) da({ k: 'ouro', q: Math.max(1, Math.round(total / 4)) }); for (let i = 0; i < n; i++) da({ k: 'item', i: criarItem(nv + 1, { rar: Math.max(min, rarEquip(bom)) }) }); if (tipo === 'raro' || tipo === 'chefe') soltaRuna('bau', nv, x, y);
  const M = W.masmorras[J.m.id], op = ['madeira', 'pedra', reino().minerio, reino().minerio, ...(M ? M.bichos.map(b => W.inimigos[b].mat) : [])].filter(k => W.materiais[k]); for (let i = 0; i < mats && op.length; i++) da({ k: 'item', i: criarMat(sorteio(op), Math.round(entre(2, 5) * (tipo === 'chefe' ? 3 : tipo === 'raro' ? 2 : 1))) }); da({ k: Math.random() < .6 ? 'vida' : 'mana' }); if (tipo === 'chefe' && cai(W.regras.ovoBau, q)) da({ k: 'item', i: criarOvo() });
}

/* moradores que andam */
const pontoCidade = m => { for (let i = 0; i < 20; i++) { const q = { x: (CID.x + entre(2, CID.w - 2)) * T, y: (CID.y + entre(3, CID.h - 2)) * T }; if (!m.postos.some(o => dist(o, q) < 34)) return q; } return { ...m.ini }; };
const pontoEstrada = (m, longe, via = Math.random() * 4 | 0) => { const d = Math.round(entre(15, 11 + longe)), q = viaP(m.s, via, d); return { x: q.x * T + 8, y: q.y * T + 8, via, d }; };
const LONGE = { estrada: 70, mercador: 130 };
function andarilhos(dt) {
  const m = J.m, p = J.p; for (const o of J.npcs) {
    if (!o.anda) continue; if (dist(o, p) < 30) { o.passo = 0; const dx = p.x - o.x, dy = p.y - o.y; o.lado = Math.abs(dx) > Math.abs(dy) ? 'lado' : dy < 0 ? 'cima' : 'baixo'; o.esq = dx < 0; continue; } if (o.espera > 0) { o.espera -= dt; o.passo = 0; continue; }
    const c = o.anda === 'cidade'; o.vai ||= m.paz ? pontoPaco(o) : c ? pontoCidade(m) : pontoEstrada(m, LONGE[o.anda], o.via); const v = (c ? 24 : 30) * dt; let dx = o.vai.x - o.x, dy = o.vai.y - o.y; if (!c) { const [a, b] = VIAS[o.via], d = (o.x / T - CENTRO) * a + (o.y / T - CENTRO) * b, falta = o.vai.d - d; if (Math.abs(falta) > 1) { const q = viaP(m.s, o.via, Math.round(d + Math.sign(falta))); dx = q.x * T + 8 - o.x; dy = q.y * T + 8 - o.y; } } const d = Math.hypot(dx, dy) || 1; if (Math.hypot(o.vai.x - o.x, o.vai.y - o.y) < 8) { o.vai = null; o.espera = entre(1, c ? 5 : 8); continue; }
    o.x += dx / d * v; o.y += dy / d * v; o.passo = (o.passo || 0) + dt * 6; if (Math.abs(dx) > Math.abs(dy) * .9) { o.lado = 'lado'; o.esq = dx < 0; } else o.lado = dy < 0 ? 'cima' : 'baixo';
  }
}

/* mercador viajante: o estoque troca a cada oito minutos e em cada reino */
function estoque() {
  const M = J.mercado; if (M && M.reino === S.reino && Date.now() - M.em < 48e4) return M; const nv = S.nivel, l = Object.keys(W.materiais).filter(k => W.materiais[k].rar < 4).sort(() => Math.random() - .5).slice(0, 5), v = [];
  for (let i = 0; i < 3; i++) { const o = criarItem(nv, { rar: Math.max(1, rarSorteada(1.2)) }); v.push({ i: o, p: valor(o) * 5 }); } for (const k of l) { const o = criarMat(k, Math.max(1, Math.round(entre(4, 14) / (1 + W.materiais[k].rar)))); v.push({ i: o, p: Math.max(5, valor(o) * 4) }); } if (Math.random() < .5) v.push({ i: criarOvo('', Math.max(1, rarOvo(1))), p: 1200 + nv * 180 }); if (Math.random() < .02) v.push({ i: criarOvoMitico(), p: 2e6 + nv * 2e4 }); return J.mercado = { reino: S.reino, em: Date.now(), l: v };
}
const lojaMercador = paga => { const M = estoque(), min = Math.max(1, Math.ceil((48e4 - Date.now() + M.em) / 6e4)); return [h('p', null, `"Hoje é isto, amanhã ninguém sabe." O estoque muda em ${min} min ou quando você muda de reino.`), M.l.length ? M.l.map(o => h('div.cart', null, h('div.lin', null, h('div.casa', { c: corItem(o.i) }, iconeItem(o.i), o.i.t === 'mat' && h('small', null, '×' + o.i.q)), h('div.cresce', null, nomeItem(o.i), h('small', null, o.i.t === 'mat' ? 'Material' : o.i.t === 'ovo' ? RARIDADES[o.i.rar][0] : `${PECAS[o.i.t].n}, nível ${o.i.nv}`)), bt(mil(preco(o.p)), () => cabe(o.i) ? paga(preco(o.p), () => { M.l.splice(M.l.indexOf(o), 1); guardar(o.i); }) : toast('Mochila cheia.'), '.pri', { 'aria-label': `Comprar por ${preco(o.p)}` })), eEquip(o.i) && detalhes(o.i))) : h('p.nota', null, 'Você comprou tudo. O Quinzinho está radiante.')]; };

/* desenho */
const listaBaus = () => (J.m.baus || []).filter(b => !b.sumiu).map(b => [b.y + 6, () => { const D = J.des; D.sombra(b.x, b.y + 6, 9); D.spr(pinta(b.aberto ? 'baua' : 'bau', CORES_BAU[b.tipo]), b.x, b.y + 8); if (!b.aberto && trancado(b)) { D.q.fillStyle = TINTA; D.q.fillRect(b.x - 3, b.y - 1, 6, 6); D.q.fillStyle = '#c9ced8'; D.q.fillRect(b.x - 2, b.y, 4, 4); } else if (!b.aberto && Math.sin(J.t * 3 + b.x) > .6) { D.q.fillStyle = '#fff6c8'; D.q.fillRect(b.x + 5, b.y - 8, 2, 2); } }]);
function desenhaColeta(q) {
  const m = J.m, D = J.des; if (m.feridos) for (const [k, v] of m.feridos) { if (J.t - v.t > 4) { m.feridos.delete(k); continue; } const o = centro(m, k); q.fillStyle = TINTA; q.fillRect(o.x - 9, o.y + 8, 18, 4); q.fillStyle = '#ffc81f'; q.fillRect(o.x - 8, o.y + 9, 16 * Math.max(0, v.hp / v.max), 2); }
  const f = J.pesca, p = J.p; if (!f) return; const bo = Math.sin(J.t * 3) * 1.2 + (f.fase === 'puxa' ? Math.sin(J.t * 30) * 2 : 0), s = f.x < p.x ? -1 : 1, vx = p.x + s * 11, vy = p.y - 13; q.lineCap = 'round'; for (const [c, l] of [[TINTA, 3], ['#a5703c', 1.4]]) { q.strokeStyle = c; q.lineWidth = l; q.beginPath(); q.moveTo(p.x + s * 3, p.y + 2); q.lineTo(vx, vy); q.stroke(); } q.strokeStyle = '#fbf7ea'; q.lineWidth = .7; q.beginPath(); q.moveTo(vx, vy); q.quadraticCurveTo((vx + f.x) / 2, Math.max(vy, f.y) - 2, f.x, f.y + bo); q.stroke(); q.fillStyle = TINTA; q.fillRect(f.x - 3, f.y - 3 + bo, 6, 6); q.fillStyle = '#e23b57'; q.fillRect(f.x - 2, f.y - 2 + bo, 4, 2); q.fillStyle = '#fbf7ea'; q.fillRect(f.x - 2, f.y + bo, 4, 2); if (f.fase !== 'puxa') return;
  const L = 96, x = p.x - L / 2, y = p.y - 44; D.rot(f.faltam > 1 ? `Mais ${f.faltam} vezes` : 'Agora!', p.x, y - 5, '#fff', 9); q.fillStyle = TINTA; q.fillRect(x - 2, y - 2, L + 4, 13); q.fillStyle = '#41477a'; q.fillRect(x, y, L, 9); q.fillStyle = '#4fd07a'; q.fillRect(x + (f.faixa - f.larg / 2) * L, y, f.larg * L, 9); q.fillStyle = TINTA; q.fillRect(x + (f.pos ?? 0) * L - 2.5, y - 4, 5, 17); q.fillStyle = '#fff'; q.fillRect(x + (f.pos ?? 0) * L - 1.5, y - 3, 3, 15);
}
