// Regras: ficha, itens, níveis e a limpeza que impede dados errados de travar o jogo.
const clone = o => JSON.parse(JSON.stringify(o));
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const num = (v, d = 0) => { const n = typeof v === 'string' ? parseFloat(v.replace(',', '.')) : v; return Number.isFinite(n) ? n : d; };
const int = (v, d = 0) => Math.round(num(v, d));
const txt = (v, n = 300) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '').slice(0, n);
const obj = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};
const sorteio = l => l[Math.random() * l.length | 0];
const entre = (a, b) => a + Math.random() * (b - a);
const corOk = (c, d = '#888888') => /^#[0-9a-f]{6}$/i.test(c) ? c : d;
const mil = n => Math.round(n).toLocaleString('pt-BR');
for (const e of Object.values(DADOS.inimigos)) e.escala ??= 1;
let W = clone(DADOS), S = null;

/* tabela por nível */
const vidaIni = n => 22 + n * 9 + n * n * .12;
const danoIni = n => 8 + n * 2.5;
const xpIni = n => 8 + n * 3;
const xpProx = n => n <= 50 ? Math.round(40 + n * 30 + n * n * 5) : 14040 + (n - 50) * 96; // depois do 50, cada nível pede de 60 a 35 inimigos do mesmo nível
const perigoso = nv => nv > S.nivel + Math.max(4, S.nivel * .04);
// Até o ponto 'livre' o atributo rende tudo; depois rende cada vez menos, chegando no máximo a livre + sobra.
const curva = (v, sobra, livre = 200) => v <= livre ? v : livre + (v - livre) / (1 + (v - livre) / sobra);
const alem = (n, taxa) => 1 + Math.max(0, n - 50) * taxa; // crescimento extra depois do nível 50
const cap = () => Math.max(1, int(W.regras.cap, 1000));

/* ficha */
const usados = () => Object.values(S.eq).filter(Boolean);
const tem = ef => usados().some(i => i.ef === ef);
const attr = k => S.attrs[k] + usados().reduce((s, i) => s + num(i.b?.[k]), 0);
const soma = k => usados().reduce((s, i) => s + num(i[k]), 0);
const G = () => W.grimorios[S.grim] || Object.values(W.grimorios)[0];
const arma = () => W.armas[S.eq.arma?.base] || W.armas.pena;
const hpMax = () => Math.max(1, Math.round((100 + S.nivel * 11 + attr('vigor') * 9 + soma('vida') + num(S.bonus.hp)) * bonus('vida')));
const mpMax = () => Math.max(1, Math.round((60 + S.nivel * 2 + attr('espirito') * 4 + soma('mana') + num(S.bonus.mp)) * bonus('mana')));
const danoBase = () => (5 + S.nivel * .5 + num(S.eq.arma?.dano)) * (1 + curva(attr('poder'), 1500) * .015) * arma().dano * S.adm.forca * bonus('dano') * danoRaca() * danoForma();
const defesa = () => (attr('guarda') * 2 + soma('def')) * bonus('def');
const reduz = nv => { const d = defesa(); return d / (d + 60 + nv * 8); };
const critico = () => Math.min(.75, .04 + attr('sorte') * .004 + (tem('mira') ? .2 : 0) + num(raca()?.crit) / 100 + bonusExtra('crit'));
const ritmo = () => G().ritmo * arma().ritmo * (1 + curva(attr('agil'), 150) * .008) * bonus('ritmo') * ritmoForma();
const passo = () => (64 + Math.min(40, attr('agil') * .4)) * S.adm.vel * bonus('vel') * (J.p?.pressa > 0 ? 1.35 : 1) * (J.p?.fundo > 0 ? 1.45 : 1) * (J.r.forma === 'anjo' ? 1.25 : 1) * velForma() * (montado() ? montaVoa() ? 1.7 : 1.4 : voaRaca() ? 1.35 : 1);
const petAtivo = () => S.pets.find(p => p.id === S.pet) || null;
const petEsp = p => W.pets[p?.esp] || Object.values(W.pets)[0];
const petRaca = () => dom('druida') ? 1 + .3 * forcaRaca() : 1;
const petForca = p => petEsp(p).valor * (1 + (Math.min(p.nv, 50) + Math.max(0, p.nv - 50) * .02) * .06) * (1 + p.rar * .15) * petRaca();
// míticos param no nível capMitico, e é aí que evoluem
const mitico = p => !!petEsp(p).monta, capPet = p => mitico(p) ? W.regras.capMitico : cap(), evoluido = p => !!p && mitico(p) && p.nv >= capPet(p);
const montado = () => S.monta && evoluido(petAtivo()), montaVoa = () => montado() && petEsp(petAtivo()).monta === 'voo', voa = () => montaVoa() || voaRaca();
function xpPet(p, n) { if (p.nv >= capPet(p)) return; p.xp += n; while (p.nv < capPet(p) && p.xp >= xpProx(p.nv) * .7) { p.xp -= xpProx(p.nv) * .7; p.nv++; if (evoluido(p)) { p.xp = 0; petEvoluiu(p); } } }
const custoMagia = m => Math.round(m.custo * alem(S.nivel, .01));
const magiaAberta = i => S.nivel >= CAPITULOS[i] || S.adm.tudo;
const reino = () => W.reinos[S.reino];
const regioesDe = r => W.regioes.map((x, i) => i).filter(i => W.regioes[i].reino === r);
const selosDe = r => regioesDe(r).filter(i => S.selos[i]).length;
const niveisDe = r => { const l = regioesDe(r).flatMap(i => W.regioes[i].nv); return [Math.min(...l), Math.max(...l)]; };
const ADM0 = { imortal: false, manaInf: false, semEspera: false, atravessa: false, invisivel: false, tudo: false, morte: false, dif: 1, vel: 1, forca: 1 };

function ganharXp(n) {
  n = Math.round(n * W.regras.xp * bonus('xp')); let sobe = 0;
  const p = petAtivo(); if (p) xpPet(p, n * .5);
  if (S.nivel >= cap()) { S.xp = 0; return 0; }
  S.xp += n; while (S.nivel < cap() && S.xp >= xpProx(S.nivel)) { S.xp -= xpProx(S.nivel); S.nivel++; S.pontos += 3; sobe++; }
  if (sobe) { S.hp = hpMax(); S.mp = mpMax(); } return sobe;
}

/* itens */
const novoId = () => Math.random().toString(36).slice(2, 9);
const TITULOS = [[10, 'de Rascunho'], [20, 'da Vírgula'], [30, 'de Sal'], [40, 'Carmim'], [50, 'da Noite'], [150, 'de Remendo'], [350, 'da Agulha'], [600, 'do Orvalho'], [Infinity, 'de Nanquim']];
function rarSorteada(bom = 0) { const r = Math.random() / ((1 + (S ? curva(attr('sorte'), 200) * .008 : 0) + bom) * (S ? bonus('sorte') : 1)); return r < .012 ? 4 : r < .06 ? 3 : r < .19 ? 2 : r < .48 ? 1 : 0; }
function criarItem(nv, { t, base, rar = rarSorteada(), unico, conj } = {}) {
  nv = Math.max(1, int(nv, 1)); const u = W.unicos[unico]; if (u) { t = u.t; base = u.base; rar = 4; }
  t = ANTIGO[t] || t; if (!PECAS[t]) t = TIPO_DE[sorteio(Object.keys(SLOT))]; const lista = modelos(t), C = W.conjuntos[conj]; if (C) { rar = 5; base = C.base[t]; } if (!lista[base]) base = sorteio(Object.keys(lista));
  const B = lista[base], f = (1 + rar * .16) * (C ? 1.12 : 1), i = { id: novoId(), t, base, n: C ? C.pecas[t] : u ? u.n : `${B.n} ${TITULOS.find(t => nv <= t[0])[1]}`, nv, rar, mais: 0, b: {} };
  if (u) { i.ef = u.ef; i.unico = unico; } if (C) i.conj = conj;
  if (t === 'arma') i.dano = Math.round((4 + nv * 1.7) * f * entre(.95, 1.08));
  if (t !== 'arma') for (const [k, a, b] of [['def', 3, 1.5], ['vida', 8, 4.5], ['mana', 4, .8]]) { const v = C ? Math.max(num(B[k]), Object.values(lista).reduce((s, x) => s + num(x[k]), 0) / Object.keys(lista).length) : B[k]; if (v) i[k] = Math.max(1, Math.round((a + nv * b) * v * f)); }
  // as seis peças menores trazem um ou dois atributos, com metade da força das outras
  const menor = !['arma', 'manto', 'talisma'].includes(t), q = C ? 3 : menor ? 1 + (rar > 2) : t === 'talisma' ? 2 + (rar > 2) : Math.min(3, rar), op = C ? [...C.at, ...Object.keys(ATTRS)] : B.b ? [...B.b, ...Object.keys(ATTRS)] : Object.keys(ATTRS).sort(() => Math.random() - .5);
  for (let k = 0; k < q; k++) i.b[op[k]] = (i.b[op[k]] || 0) + Math.max(1, Math.round((1 + nv * .16) * f * (menor ? .5 : 1) * entre(.8, 1.2)));
  return i;
}
const modelos = t => W[PECAS[t].l];
const criarOvoMitico = () => { const l = Object.keys(W.pets).filter(k => W.pets[k].monta), tenho = new Set([...S.pets, ...S.mochila].map(x => x.esp)), novos = l.filter(k => !tenho.has(k)); return l.length ? { ...criarOvo(sorteio(novos.length ? novos : l), 4) } : criarOvo('', 4); };
const nomeOvo = esp => `${W.pets[esp].monta ? 'Ovo Mítico' : 'Ovo'}: ${W.pets[esp].n}`;
const criarOvo = (esp, rar = rarSorteada(), q = 1) => { const k = Object.keys(W.pets).filter(x => !W.pets[x].monta); esp = W.pets[esp] ? esp : sorteio(Math.random() < .8 ? k.filter(x => x !== 'estrelim') : k) || k[0] || Object.keys(W.pets)[0]; return { id: novoId(), t: 'ovo', n: nomeOvo(esp), nv: 1, rar, b: {}, esp, q }; };
// Fusão: alguns ovos iguais viram um do mesmo tipo, uma raridade acima. Os míticos ficam de fora.
const podeFundir = i => i.t === 'ovo' && !W.pets[i.esp]?.monta && i.rar < 4, fusoes = i => podeFundir(i) ? Math.floor(i.q / W.regras.fusaoOvos) : 0;
function fundirOvos(i, n = 1) { n = Math.min(n, fusoes(i)); if (n < 1) return null; const gasta = n * W.regras.fusaoOvos, novo = criarOvo(i.esp, i.rar + 1, n); if (i.q > gasta && !cabe(novo)) return null; tirarUm(i, gasta); guardar(novo); return noMonte(novo) || novo; }
// Tira unidades de um monte; o monte vazio sai da mochila.
function tirarUm(i, q = 1) { i.q -= q; if (!(i.q > 0)) S.mochila = S.mochila.filter(o => o !== i); }
const criarPet = (esp, rar = 0, nv = 1) => ({ id: novoId(), esp, nome: W.pets[esp].n, nv, xp: 0, rar });
const valor = i => i.t === 'mat' ? Math.round(W.materiais[i.m].valor * i.q) : i.t === 'ovo' ? Math.round(W.regras.valorOvo * [1, 2.2, 5, 11, 24][i.rar] * (W.pets[i.esp]?.monta ? 5 : 1)) * i.q : Math.round((6 + i.nv * 3) * (1 + i.rar * .9) * (1 + num(i.mais) * .3));
const custoMelhora = i => Math.round((dom('anao') ? .75 : 1) * (degrau(maeDe(i.t), 1) ? .85 : 1) * (20 + i.nv * 9) * (1 + i.rar * .4) * (1 + num(i.mais)));
function melhorar(i) { i.mais = num(i.mais) + 1; for (const k of ['dano', 'def', 'vida', 'mana']) if (i[k]) i[k] = Math.max(i[k] + 1, Math.round(i[k] * 1.08)); for (const k in i.b) if (i.mais % 2 === 0) i.b[k]++; }
const espacos = () => { const n = int(W.mochilas[S.bolsa]?.slots, 24); return n > 0 ? n : Infinity; }, cheia = () => S.mochila.length >= espacos();
// poções de cada tipo que a mochila leva; quem já tem mais fica com elas, só não pega outras
const pocDe = b => int(b?.poc, 10) > 0 ? int(b.poc, 10) : Infinity, limPoc = () => pocDe(W.mochilas[S.bolsa]);
const eEquip = i => Object.hasOwn(PECAS, i.t);
/* materiais: um monte por tipo, até PILHA unidades por espaço */
const PILHA = 9999, somaMat = (l, m) => l.reduce((s, i) => s + (i.t === 'mat' && i.m === m ? i.q : 0), 0);
// no Frontispício, o que está no baú de casa também serve
const qtdMat = m => somaMat(S.mochila, m) + (J.m?.paz ? somaMat(S.bau, m) : 0);
const criarMat = (m, q = 1) => ({ id: novoId(), t: 'mat', m, q, n: W.materiais[m].n, nv: 1, rar: lim(int(W.materiais[m].rar), 0, 5), mais: 0, b: {} });
const empilha = i => i.t === 'mat' || i.t === 'ovo', iguais = (a, b) => a.t === b.t && (a.t === 'mat' ? a.m === b.m : a.t === 'ovo' && a.esp === b.esp && a.rar === b.rar);
const noMonte = i => S.mochila.find(o => o !== i && iguais(o, i) && o.q + i.q <= PILHA), cabe = i => !cheia() || !!noMonte(i);
function guardar(i) { const o = noMonte(i); if (o) { o.q += i.q; return true; } if (cheia()) return false; S.mochila.push(i); return true; }
function tirarMat(m, q) { if (qtdMat(m) < q) return false; for (const i of [...S.mochila, ...(J.m?.paz ? S.bau : [])]) if (i.t === 'mat' && i.m === m && q > 0) { const n = Math.min(q, i.q); i.q -= n; q -= n; } const sobra = i => i.t !== 'mat' || i.q > 0; S.mochila = S.mochila.filter(sobra); S.bau = S.bau.filter(sobra); return true; }
const podeCriar = r => S.ouro >= custoReceita(r).ouro && Object.entries(custoReceita(r).p).every(([m, q]) => qtdMat(m) >= q);
function criarReceita(r) { // devolve o que fez, ou o motivo de não fazer
  if (!podeCriar(r)) return { erro: 'Faltam materiais ou ouro.' }; const pocao = r.faz === 'vida' || r.faz === 'mana', custo = custoReceita(r);
  if (pocao && S.poc[r.faz] + r.q > limPoc()) return { erro: `Sua mochila só leva ${mil(limPoc())} poções de cada.` }; if (!pocao && S.mochila.length + r.q > espacos()) return { erro: 'Mochila cheia.' };
  const mae = maeDe(r.faz), livrou = mae && degrau(mae, 2) && Math.random() < .15; if (!livrou) for (const [m, q] of Object.entries(custo.p)) tirarMat(m, q); S.ouro -= custo.ouro; if (pocao) { S.poc[r.faz] += r.q; return { n: r.n }; }
  let i; for (let k = 0; k < r.q; k++) { guardar(i = r.faz === 'mitico' ? criarOvoMitico() : r.faz === 'ovo' ? criarOvo('', r.rar) : criarItem(S.nivel, { t: r.faz, base: r.base, rar: Math.min(4, r.rar + (Math.random() < maisRaro(mae))) })); if (mae) { const f = 1 + efMae(mae, 3); for (const c of ['dano', 'def', 'vida', 'mana']) if (i[c]) i[c] = Math.round(i[c] * f); for (const c in i.b) i.b[c] = Math.round(i.b[c] * f); if (degrau(mae, 3)) melhorar(i); } for (let n = 0; n < r.mais && eEquip(i); n++) melhorar(i); }
  if (mae) ganharMae(mae, 20 + 6 * Object.values(r.p).reduce((a, b) => a + b, 0)); return { n: i.n, livrou };
}
const ondeUsa = i => Object.keys(S.eq).find(s => S.eq[s] === i);
// espaço que a peça ocuparia: o vazio ou, com todos cheios (anéis), o da mais fraca
const vaga = t => PECAS[t].em.reduce((a, b) => pontuar(S.eq[b]) < pontuar(S.eq[a]) ? b : a);
function equipar(i) { if (!eEquip(i)) return false; if (i.nv > S.nivel && !S.adm.tudo) return false; const k = S.mochila.indexOf(i), s = vaga(i.t), velho = S.eq[s]; if (k < 0) return false; S.mochila.splice(k, 1); if (velho) S.mochila.splice(k, 0, velho); S.eq[s] = i; ajustar(); return true; }
function equiparMelhores() { let n = 0; for (const t in PECAS) for (let v = 0; v < PECAS[t].em.length; v++) { const l = S.mochila.filter(i => i.t === t && (i.nv <= S.nivel || S.adm.tudo)).sort((a, b) => pontuar(b) - pontuar(a))[0]; if (!l || pontuar(l) <= pontuar(S.eq[vaga(t)])) break; equipar(l); n++; } return n; }
const pontuar = i => !i ? 0 : num(i.dano) * 3 * (i.t === 'arma' && W.armas[i.base] ? W.armas[i.base].dano * W.armas[i.base].ritmo : 1) + num(i.def) * 1.6 + num(i.vida) * .5 + num(i.mana) * .3 + Object.values(i.b).reduce((a, b) => a + num(b), 0) * 4 + (i.ef ? 25 : 0) + (conjDe(i) ? 200 + i.nv * (conjDe(i).grim === S.grim ? 6 : 1) : 0);
function ajustar() { S.hp = lim(num(S.hp), 0, hpMax()); S.mp = lim(num(S.mp), 0, mpMax()); S.ouro = Math.max(0, int(S.ouro)); }

/* personagem e save */
function novaFicha(grim, nome, visual) {
  const g = W.grimorios[grim]; S = { v: 2, id: 'c' + Date.now().toString(36), em: Date.now(), semente: Math.random() * 1e9 | 0, nome, grim, visual, nivel: 1, xp: 0, pontos: 0, attrs: Object.fromEntries(Object.keys(ATTRS).map(k => [k, 3 + num(g.at[k])])), bonus: { hp: 0, mp: 0 }, hp: 1, mp: 1, ouro: 40, poc: { vida: 3, mana: 2 }, mochila: [], bolsa: 'sacola', ver: Object.fromEntries(Object.keys({ ...VESTE, ...EFEITOS_VER }).map(k => [k, true])), miss: { at: [], ok: {} }, jor: {}, abertos: {}, mae: novasMaes(), obras: {}, eq: Object.fromEntries(Object.keys(SLOT).map(k => [k, null])), pets: [], pet: null, monta: false, fenix: 0, mergulho: 0, raca: '', nova: '', giros: 0, voo: false, selos: {}, viagem: [], hist: 0, feitos: { mortes: 0, rasgos: 0, final: 0, quedas: 0, chefes: 0, colhidos: 0, peixes: 0, baus: 0 }, titulos: {}, titulo: '', auras: {}, aura: '', efs: [], casas: {}, bau: [], bauPoc: { vida: 0, mana: 0 }, hor: null, paco: null, viuPerda: 1, reino: 'atlas', pos: null, adm: { ...ADM0 }, mundo: {}, tiles: {} };
  S.eq.arma = criarItem(1, { t: 'arma', base: 'pena', rar: 0 }); S.eq.manto = criarItem(1, { t: 'manto', base: 'casaco', rar: 0 }); S.mochila.push(criarOvo(sorteio(['gotinha', 'caracol', 'raposa', 'tartaruga']), 0)); S.hp = hpMax(); S.mp = mpMax(); return S;
}
function limparItem(i) { i = obj(i); if (i.t === 'mat') return W.materiais[i.m] && int(i.q) > 0 ? { ...criarMat(i.m, lim(int(i.q), 1, 999999)), id: txt(i.id, 20) || novoId() } : null; if (ANTIGO[i.t]) i = { ...i, t: ANTIGO[i.t] }; if (!eEquip(i) && i.t !== 'ovo') return null; const o = { ...i, id: txt(i.id, 20) || novoId(), n: txt(i.n, 60) || 'Item', nv: Math.max(1, int(i.nv, 1)), rar: lim(int(i.rar), 0, conjDe(i) ? 5 : 4), mais: Math.max(0, int(i.mais)), b: {} }; for (const k in ATTRS) if (int(i.b?.[k])) o.b[k] = int(i.b[k]); for (const k of ['dano', 'def', 'vida', 'mana']) if (i[k] != null) o[k] = int(i[k]); if (!conjDe(o)) delete o.conj; if (o.t === 'ovo') { if (!W.pets[o.esp]) o.esp = Object.keys(W.pets)[0]; o.n = nomeOvo(o.esp); o.q = lim(int(i.q, 1), 1, PILHA); } return o; }
// Jogos da versão 1 tinham só um mapa, menor: desenhos acompanham a cidade e a posição volta à mesma região, na estrada.
function migrar(s) {
  if (num(s.v) >= 2) return s; const L = 104, cx = 38, cy = 197, faixa = 38, p = s.pos, tiles = {};
  for (const [k, t] of Object.entries(obj(s.tiles))) tiles[((+k / L | 0) + CID.y - cy) * LARG + +k % L + CID.x - cx] = t;
  const y = p && num(p.y) / T, pos = !p ? null : y >= cy - 1 ? { x: num(p.x) + (CID.x - cx) * T, y: num(p.y) + (CID.y - cy) * T } : (Y => ({ x: estradaX(int(s.semente), Y) * T + 8, y: Y * T }))(Math.max(9, Math.round(CID.y - 6 - Math.max(0, cy - 6 - y) * ALCANCE / 5 / faixa)));
  return { ...s, v: 2, reino: 'atlas', tiles: { atlas: tiles }, pos };
}
function limparFicha(s) {
  s = migrar(s);
  const mod = novaFicha(W.grimorios[s.grim] ? s.grim : Object.keys(W.grimorios)[0], txt(s.nome, 24) || 'Leitor', obj(s.visual)); const o = { ...mod, ...s, grim: mod.grim, nome: mod.nome };
  o.visual = limparVisual(o.visual); o.nivel = lim(int(s.nivel, 1), 1, 9999); for (const k of ['xp', 'pontos', 'ouro']) o[k] = Math.max(0, int(s[k])); for (const k in ATTRS) o.attrs[k] = lim(int(s.attrs?.[k], 3), 0, 99999);
  o.attrs = Object.fromEntries(Object.keys(ATTRS).map(k => [k, o.attrs[k]])); o.bonus = { hp: int(s.bonus?.hp), mp: int(s.bonus?.mp) }; o.poc = { vida: lim(int(s.poc?.vida), 0, 999999), mana: lim(int(s.poc?.mana), 0, 999999) };
  o.mochila = (Array.isArray(s.mochila) ? s.mochila : []).map(limparItem).filter(Boolean).reduce((l, i) => { const m = i.t === 'ovo' && l.find(o => iguais(o, i) && o.q + i.q <= PILHA); if (m) m.q += i.q; else l.push(i); return l; }, []); const eqs = obj(s.eq), deAntes = k => Object.keys(ANTIGO).find(a => ANTIGO[a] === k); o.eq = Object.fromEntries(Object.keys(SLOT).map(k => { const i = limparItem(eqs[k] || eqs[deAntes(k)]); return [k, i?.t === TIPO_DE[k] ? i : null]; })); o.monta = !!s.monta; o.voo = !!s.voo; o.fenix = lim(num(s.fenix), 0, 999); o.mergulho = lim(num(s.mergulho), 0, 99); for (const k of ['raca', 'nova']) o[k] = Object.hasOwn(W.racas, s[k]) ? s[k] : ''; o.giros = Math.max(0, int(s.giros));
  o.pets = (Array.isArray(s.pets) ? s.pets : []).filter(p => W.pets[p?.esp]).map(p => ({ id: txt(p.id, 20) || novoId(), esp: p.esp, nome: txt(p.nome, 24) || W.pets[p.esp].n, nv: Math.max(1, int(p.nv, 1)), xp: Math.max(0, num(p.xp)), rar: lim(int(p.rar), 0, 4) }));
  if (!W.mochilas[o.bolsa]) o.bolsa = Object.keys(W.mochilas)[0]; o.ver = Object.fromEntries(Object.keys(mod.ver).map(k => [k, (obj(s.ver)[k] ?? obj(s.ver)[deAntes(k)]) !== false]));
  o.miss = { at: (Array.isArray(s.miss?.at) ? s.miss.at : []).filter((a, i, l) => W.missoes[a?.id] && l.findIndex(b => b?.id === a.id) === i).slice(0, 6).map(a => ({ id: a.id, n: Math.max(0, num(a.n)), c: int(a.c) })), ok: Object.fromEntries(Object.entries(obj(s.miss?.ok)).map(([k, v]) => [k, int(v)])) };
  o.mae = Object.fromEntries(MAES.map(k => [k, { nv: lim(int(s.mae?.[k]?.nv, 1), 1, capMae()), xp: Math.max(0, num(s.mae?.[k]?.xp)) }])); o.obras = Object.fromEntries(Object.keys(obj(s.obras)).filter(k => W.missoes[k] && s.obras[k]).map(k => [k, 1]));
  o.adm = { ...ADM0 }; for (const k in ADM0) if (s.adm?.[k] != null) o.adm[k] = typeof ADM0[k] === 'number' ? lim(num(s.adm[k], 1), .1, 100) : !!s.adm[k];
  o.selos = obj(s.selos); o.viagem = Array.isArray(s.viagem) ? s.viagem : []; o.hist = lim(int(s.hist), 0, 99); o.feitos = { ...mod.feitos, ...obj(s.feitos) }; o.reino = Object.hasOwn(W.reinos, s.reino) ? s.reino : 'atlas'; o.tiles = Object.fromEntries(Object.keys(W.reinos).map(k => [k, obj(obj(s.tiles)[k])])); o.mundo = {};
  o.selos = Object.fromEntries(Object.keys(o.selos).filter(i => W.regioes[i] && o.selos[i]).map(i => [i, true])); o.abertos = Object.fromEntries(Object.keys(W.reinos).filter(k => obj(s.abertos)[k]).map(k => [k, 1])); o.jor = Object.fromEntries(Object.entries(obj(s.jor)).filter(([r]) => W.jornada[r]).map(([r, v]) => [r, { m: Math.max(0, int(v?.m)), f: lim(int(v?.f), 0, 3) }]));
  limparFichaFeitos(o, s); limparFichaPaco(o, s); S = o; const fechou = voltarAberto(); J.fechou = fechou; if (S.hp <= 0) S.hp = hpMax(); ajustar(); return S;
}
const limparVisual = v => ({ corte: lim(int(v?.corte), 0, CORTES.length - 1), ...Object.fromEntries(Object.keys(PALETA).map(k => [k, corOk(v?.[k], PALETA[k][0])])) });

/* mundo: diferenças entre o original e o que o admin mudou */
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function diferenca() { const d = {}; for (const p in DADOS) if (p === 'regioes') { if (!igual(W[p], DADOS[p])) d[p] = W[p]; } else for (const k of new Set([...Object.keys(DADOS[p]), ...Object.keys(W[p])])) if (!igual(W[p][k], DADOS[p][k])) (d[p] ||= {})[k] = W[p][k] === undefined ? null : W[p][k]; return d; }
function juntar(d) { const w = clone(DADOS); d = obj(d); for (const p in DADOS) if (p === 'regioes') { if (Array.isArray(d[p])) w[p] = w[p].map((r, i) => clone(d[p][i] || r)); } else for (const [k, v] of Object.entries(obj(d[p]))) if (v === null) delete w[p][k]; else w[p][k] = clone(v); return limparMundo(w); }
const limparAt = a => { a = obj(a); const t = TIPOS_AT.some(x => x[0] === a.t) ? a.t : 'mira'; return { t, n: lim(int(a.n, 1), 1, 40), v: lim(num(a.v, 60), 10, 400), cd: lim(num(a.cd, 2), .1, 60), abre: lim(num(a.abre, .6), 0, 6.3), giro: lim(num(a.giro, .3), -3, 3), ...(t === 'invoca' ? { q: txt(a.q, 30) } : {}) }; };
const listaAt = l => (Array.isArray(l) ? l : []).slice(0, 6).map(limparAt);
// Completa um registro com o molde do mesmo tipo, para nenhuma tela ou regra encontrar um campo faltando.
function moldar(o, m) { o = obj(o); const r = { ...o }; for (const k in m) { const v = m[k]; if (typeof v === 'number') r[k] = num(o[k], v); else if (typeof v === 'string') r[k] = /^#/.test(v) ? corOk(o[k], v) : txt(o[k] ?? v, 400); else if (Array.isArray(v)) r[k] = Array.isArray(o[k]) ? o[k] : clone(v); else if (v && typeof v === 'object') r[k] = moldar(o[k], v); } return r; }
function limparMundo(w) {
  // barra e duração antigas das formas passam para as novas, se o admin não tinha mexido nelas
  for (const g of Object.values(obj(w.grimorios))) if (g && g.fnivel != null && num(g.fv) < 2) { const a = FORMA_ANTES[g.forma]; g.fv = 2; if (a && g.fgolpes === a[0]) g.fgolpes = Math.round(a[0] * .6); if (a && g.fdur === a[1]) g.fdur = a[1] * 2; }
  for (const [k, b] of Object.entries(obj(w.mochilas))) if (b && b.poc == null) b.poc = DADOS.mochilas[k]?.poc ?? (int(b.slots) > 0 ? Math.max(10, Math.round(int(b.slots) * 1.2)) : 0);
  for (const [k, g] of Object.entries(obj(w.grimorios))) if (g && g.fnivel == null) { const o = DADOS.grimorios[k] || Object.values(DADOS.grimorios).find(x => x.forma === FORMA_DE[g.ataque]); if (o) for (const c of ['forma', 'fnome', 'fnivel', 'fdur', 'fforca', 'fvel', 'fgolpes', 'fv']) g[c] = o[c]; }
  for (const p in DADOS) if (p !== 'regioes') { const m = Object.values(DADOS[p])[0]; w[p] = obj(w[p]); if (p === 'regras') { w[p] = moldar(w[p], DADOS[p]); continue; } if (p === 'unicos') { for (const u of Object.values(w[p])) if (u) u.t = ANTIGO[u.t] || u.t; continue; } if (p === 'receitas') { for (const k in w[p]) { const { p: pede, ...m2 } = DADOS[p][k] || m, r = w[p][k] = moldar(w[p][k], m2); r.p = Object.fromEntries(Object.entries(obj(r.p)).filter(([x, q]) => w.materiais[x] && int(q) > 0).map(([x, q]) => [x, int(q)])); r.faz = ANTIGO[r.faz] || r.faz; if (!FAZ_RECEITA.some(f => f[0] === r.faz)) r.faz = 'arma'; r.rar = lim(int(r.rar), 0, 4); r.q = lim(int(r.q, 1), 1, 20); r.ouro = Math.max(0, int(r.ouro)); } continue; } for (const k in w[p]) { const base = DADOS[p][k] || m; w[p][k] = moldar(w[p][k], { ...base, ...(p === 'inimigos' ? { at: [], fases: undefined } : {}) }); } if (!Object.keys(w[p]).length) w[p] = clone(DADOS[p]); }
  for (const k in w.inimigos) { const e = w.inimigos[k]; if (e.fases) { e.fases = (Array.isArray(e.fases) ? e.fases : []).slice(0, 8).map(f => ({ ate: lim(num(f?.ate, 1), .01, 1), at: listaAt(f?.at) })).sort((a, b) => b.ate - a.ate); if (!e.fases.length) delete e.fases; else delete e.at; } if (!e.fases) { delete e.fases; e.at = listaAt(e.at); } if (!SPR[e.arte]) e.arte = 'borrao'; e.vida = Math.max(.05, e.vida); e.escala = lim(num(e.escala, 1), .5, 6); }
  for (const k in w.reinos) if (!DADOS.reinos[k]) delete w.reinos[k]; for (const k in DADOS.reinos) { const r = w.reinos[k] ||= clone(DADOS.reinos[k]); for (const c of ['mana', 'vida', 'xp', 'ouro', 'achados', 'bichos']) r[c] = lim(r[c], 0, 100); }
  for (const m of Object.values(w.materiais)) { if (!SPR[m.arte]) m.arte = 'm_gota'; m.valor = Math.max(0, m.valor); m.rar = lim(int(m.rar), 0, 5); if (m.pesca !== 'todos' && !DADOS.reinos[m.pesca]) m.pesca = ''; }
  for (const r of Object.values(w.reinos)) if (!w.materiais[r.minerio]) r.minerio = '';
  for (const k in w.maestrias) if (!DADOS.maestrias[k]) delete w.maestrias[k]; for (const k in DADOS.maestrias) { const m = w.maestrias[k] ||= clone(DADOS.maestrias[k]); for (const c of ['v1', 'v2', 'v3', 'xp']) m[c] = lim(m[c], 0, 1000); }
  for (const e of Object.values(w.inimigos)) if (!w.materiais[e.mat]) e.mat = '';
  w.mochilas.sacola ||= clone(DADOS.mochilas.sacola); for (const b of Object.values(w.mochilas)) { b.slots = lim(int(b.slots), 0, 9999); b.poc = lim(int(b.poc), 0, 999999); b.preco = Math.max(0, int(b.preco)); }
  for (const n of Object.values(w.npcs)) { n.v = limparVisual(n.v); n.lugar = lim(int(n.lugar), 0, n.reino === 'paco' ? PACO_LUGARES.length - 1 : 5); if (!ANDANCAS.some(a => a[0] === n.anda)) n.anda = ''; if (!w.reinos[n.reino] && n.reino !== 'paco' && !(n.reino === 'todos' && n.anda)) n.reino = 'atlas'; n.falas = n.falas.map(f => txt(f, 400)).filter(Boolean).slice(0, 20); }
  for (const [k, m] of Object.entries(w.missoes)) { if (!w.npcs[m.npc]) { delete w.missoes[k]; continue; } if (!TIPOS_MISSAO.some(t => t[0] === m.tipo)) m.tipo = 'matar'; m.reg = lim(int(m.reg), 0, w.regioes.length - 1); m.q = lim(int(m.q, 1), 1, 9999); m.rar = lim(int(m.rar), -1, 4); m.quem ||= 'Viajante'; if (!OBRAS.some(o => o[0] === m.obra)) m.obra = 'casa'; const l = ['trazer', 'obra'].includes(m.tipo) ? w.materiais : w.inimigos; if (!l[m.alvo]) m.alvo = Object.keys(l)[0]; }
  for (const m of Object.values(w.masmorras)) if (!w.reinos[m.reino]) m.reino = '';
  const bom = l => { l = (Array.isArray(l) ? l : []).filter(b => w.inimigos[b]); return l.length ? l : [Object.keys(w.inimigos)[0]]; };
  for (const e of Object.values(w.inimigos)) for (const a of [...(e.at || []), ...(e.fases || []).flatMap(f => f.at)]) if (a.t === 'invoca' && !w.inimigos[a.q]) a.q = Object.keys(w.inimigos)[0];
  for (const m of Object.values(w.masmorras)) { m.bichos = bom(m.bichos); if (!w.inimigos[m.chefe]) m.chefe = Object.keys(w.inimigos).find(k => w.inimigos[k].chefe) || m.bichos[0]; }
  w.regioes.forEach((r, i) => { const m = moldar(r, DADOS.regioes[i]); Object.assign(r, m); r.reino = DADOS.regioes[i].reino; r.bichos = bom(r.bichos); r.nv = [Math.max(1, int(r.nv[0], 1)), Math.max(1, int(r.nv[1], 10))]; if (!w.inimigos[r.guarda]) r.guarda = r.bichos[0]; });
  for (const [gk, g] of Object.entries(w.grimorios)) { if (!LIVROS[g.livro]) g.livro = DADOS.grimorios[gk]?.livro || 'simples'; g.magias = Array.from({ length: CAPITULOS.length }, (_, i) => { const m = moldar(g.magias[i], (DADOS.grimorios[gk] || DADOS.grimorios.tempo).magias[i]); if (!ACOES[m.a]) m.a = 'bolha'; m.cd = Math.max(0, m.cd); m.custo = Math.max(0, m.custo); return m; }); if (!ATAQUES.some(a => a[0] === g.ataque)) g.ataque = 'eco'; g.ritmo = lim(g.ritmo, .2, 20); g.alcance = lim(g.alcance, 20, 500); if (!FORMAS[g.forma]) g.forma = ''; g.fnome ||= FORMAS[g.forma]?.n || 'Transformação'; g.fnivel = lim(int(g.fnivel, 250), 1, 9999); g.fdur = lim(g.fdur, 1, 999); g.fforca = lim(g.fforca, 0, 20); g.fvel = lim(g.fvel, 0, 200); g.fgolpes = lim(g.fgolpes, 1, 9999); g.heroi.v = limparVisual(g.heroi.v); }
  for (const p of Object.values(w.pets)) if (!MONTAS.some(m => m[0] === p.monta)) p.monta = '';
  for (const r of Object.values(w.racas)) { r.chance = lim(r.chance, 0, 1e6); r.rar = lim(int(r.rar), 0, 5); r.pele = r.pele ? corOk(r.pele, '') : ''; r.voa = r.voa === 'sim' ? 'sim' : ''; r.forca = lim(r.forca, 0, 20); r.cd = lim(r.cd, 0, 999); r.dur = lim(r.dur, .3, 999); for (const [k] of BONUS) r[k] = lim(r[k], -90, 1000); if (!DOMS_RACA.some(d => d[0] === r.dom)) r.dom = ''; if (!ARTES_RACA.some(a => a[0] === r.arte)) r.arte = 'humano'; }
  for (const k in w.jornada) if (!DADOS.jornada[k]) delete w.jornada[k]; for (const k in DADOS.jornada) { const c = w.jornada[k] ||= clone(DADOS.jornada[k]); c.mata = lim(int(c.mata), 0, 9999); c.miss = lim(int(c.miss), 0, 20); }
  for (const [k, c] of Object.entries(w.conjuntos)) { if (!ARTES_CONJ.includes(c.arte)) c.arte = 'tempo'; c.at = (Array.isArray(c.at) ? c.at : []).filter(a => ATTRS[a]).slice(0, 3); if (!c.at.length) c.at = ['poder']; for (const [b] of BON_CONJ) c[b] = lim(c[b], 0, 1000); c.cd = lim(c.cd, 1, 999); c.forca = lim(c.forca, 0, 20); }
  limparFeitos(w); limparPaco(w); const R = w.regras; R.conjunto = lim(R.conjunto, 0, 100); R.baus = lim(R.baus, 0, 100); R.armadilha = lim(R.armadilha, 0, 100); R.renasce = lim(R.renasce, 5, 99999); R.capMaestria = lim(int(R.capMaestria), 1, 9999); R.xpMaestria = lim(R.xpMaestria, 0, 1000); R.marco = lim(int(R.marco), 1, 9999); R.capMitico = lim(int(R.capMitico), 1, 9999); R.fusaoOvos = lim(int(R.fusaoOvos), 2, 99); R.valorOvo = lim(R.valorOvo, 0, 1e6); R.cap = lim(int(R.cap), 1, 9999); delete R.pocoes; R.duraItem = lim(R.duraItem, 3, 9999); R.inimigos = lim(int(R.inimigos), 0, 60); R.rasgos = lim(int(R.rasgos), 0, 30); R.duraRasgo = lim(R.duraRasgo, 20, 9999); R.perdaOuro = lim(R.perdaOuro, 0, 100); for (const k of ['xp', 'ouro', 'achados']) R[k] = lim(R[k], 0, 1000);
  return w;
}
