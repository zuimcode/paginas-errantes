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
const xpProx = n => Math.round(40 + n * 30 + n * n * 5);
const cap = () => Math.max(1, int(W.regras.cap, 50));

/* ficha */
const usados = () => Object.values(S.eq).filter(Boolean);
const tem = ef => usados().some(i => i.ef === ef);
const attr = k => S.attrs[k] + usados().reduce((s, i) => s + num(i.b?.[k]), 0);
const soma = k => usados().reduce((s, i) => s + num(i[k]), 0);
const G = () => W.grimorios[S.grim] || Object.values(W.grimorios)[0];
const arma = () => W.armas[S.eq.arma?.base] || W.armas.pena;
const hpMax = () => Math.max(1, Math.round(100 + S.nivel * 11 + attr('vigor') * 9 + soma('vida') + num(S.bonus.hp)));
const mpMax = () => Math.max(1, Math.round(60 + S.nivel * 2 + attr('espirito') * 4 + soma('mana') + num(S.bonus.mp)));
const danoBase = () => (5 + S.nivel * .5 + num(S.eq.arma?.dano)) * (1 + attr('poder') * .015) * arma().dano * S.adm.forca;
const defesa = () => attr('guarda') * 2 + soma('def');
const reduz = nv => { const d = defesa(); return d / (d + 60 + nv * 8); };
const critico = () => Math.min(.75, .04 + attr('sorte') * .004 + (tem('mira') ? .2 : 0));
const ritmo = () => G().ritmo * arma().ritmo * (1 + attr('agil') * .008);
const passo = () => (64 + Math.min(40, attr('agil') * .4)) * S.adm.vel;
const petAtivo = () => S.pets.find(p => p.id === S.pet) || null;
const petEsp = p => W.pets[p?.esp] || Object.values(W.pets)[0];
const petForca = p => petEsp(p).valor * (1 + p.nv * .06) * (1 + p.rar * .15);
const magiaAberta = i => S.nivel >= CAPITULOS[i] || S.adm.tudo;
const ADM0 = { imortal: false, manaInf: false, semEspera: false, atravessa: false, invisivel: false, tudo: false, morte: false, dif: 1, vel: 1, forca: 1 };

function ganharXp(n) {
  n = Math.round(n * W.regras.xp); let sobe = 0;
  const p = petAtivo(); if (p && p.nv < cap()) { p.xp += n * .5; while (p.xp >= xpProx(p.nv) * .7 && p.nv < cap()) { p.xp -= xpProx(p.nv) * .7; p.nv++; } }
  if (S.nivel >= cap()) { S.xp = 0; return 0; }
  S.xp += n; while (S.nivel < cap() && S.xp >= xpProx(S.nivel)) { S.xp -= xpProx(S.nivel); S.nivel++; S.pontos += 3; sobe++; }
  if (sobe) { S.hp = hpMax(); S.mp = mpMax(); } return sobe;
}

/* itens */
const novoId = () => Math.random().toString(36).slice(2, 9);
const TITULOS = ['de Rascunho', 'da Vírgula', 'de Sal', 'Carmim', 'da Noite'];
function rarSorteada(bom = 0) { const r = Math.random() / (1 + (S ? attr('sorte') * .008 : 0) + bom); return r < .012 ? 4 : r < .06 ? 3 : r < .19 ? 2 : r < .48 ? 1 : 0; }
function criarItem(nv, { t, base, rar = rarSorteada(), unico } = {}) {
  nv = Math.max(1, int(nv, 1)); const u = W.unicos[unico]; if (u) { t = u.t; base = u.base; rar = 4; }
  t ||= sorteio(['arma', 'armadura', 'amuleto']); const lista = { arma: W.armas, armadura: W.armaduras, amuleto: W.amuletos }[t]; if (!lista[base]) base = sorteio(Object.keys(lista));
  const B = lista[base], f = 1 + rar * .16, i = { id: novoId(), t, base, n: u ? u.n : `${B.n} ${TITULOS[lim((nv - 1) / 10 | 0, 0, 4)]}`, nv, rar, mais: 0, b: {} };
  if (u) { i.ef = u.ef; i.unico = unico; }
  if (t === 'arma') i.dano = Math.round((4 + nv * 1.7) * f * entre(.95, 1.08));
  if (t === 'armadura') { i.def = Math.round((3 + nv * 1.5) * B.def * f); i.vida = Math.round((8 + nv * 4.5) * B.vida * f); i.mana = Math.round((4 + nv * .8) * B.mana * f); }
  const q = t === 'amuleto' ? 2 + (rar > 2) : Math.min(3, rar), op = t === 'amuleto' ? [...B.b, ...Object.keys(ATTRS)] : Object.keys(ATTRS).sort(() => Math.random() - .5);
  for (let k = 0; k < q; k++) i.b[op[k]] = (i.b[op[k]] || 0) + Math.max(1, Math.round((1 + nv * .16) * f * entre(.8, 1.2)));
  return i;
}
const criarOvo = (esp, rar = rarSorteada()) => { const k = Object.keys(W.pets); return { id: novoId(), t: 'ovo', n: 'Ovo de Papel', nv: 1, rar, b: {}, esp: W.pets[esp] ? esp : sorteio(Math.random() < .8 ? k.filter(x => x !== 'estrelim') : k) || k[0] }; };
const criarPet = (esp, rar = 0, nv = 1) => ({ id: novoId(), esp, nome: W.pets[esp].n, nv, xp: 0, rar });
const valor = i => Math.round((6 + i.nv * 3) * (1 + i.rar * .9) * (1 + num(i.mais) * .3));
const custoMelhora = i => Math.round((20 + i.nv * 9) * (1 + i.rar * .4) * (1 + num(i.mais)));
function melhorar(i) { i.mais = num(i.mais) + 1; for (const k of ['dano', 'def', 'vida', 'mana']) if (i[k]) i[k] = Math.max(i[k] + 1, Math.round(i[k] * 1.08)); for (const k in i.b) if (i.mais % 2 === 0) i.b[k]++; }
const MOCHILA = 24, cheia = () => S.mochila.length >= MOCHILA;
function equipar(i) { if (i.nv > S.nivel && !S.adm.tudo) return false; const k = S.mochila.indexOf(i), velho = S.eq[i.t]; if (k < 0) return false; S.mochila.splice(k, 1); if (velho) S.mochila.splice(k, 0, velho); S.eq[i.t] = i; ajustar(); return true; }
const pontuar = i => !i ? 0 : num(i.dano) * 3 * (W.armas[i.base]?.dano || 1) * (W.armas[i.base]?.ritmo || 1) + num(i.def) * 1.6 + num(i.vida) * .5 + num(i.mana) * .3 + Object.values(i.b).reduce((a, b) => a + num(b), 0) * 4 + (i.ef ? 25 : 0);
function ajustar() { S.hp = lim(num(S.hp), 0, hpMax()); S.mp = lim(num(S.mp), 0, mpMax()); S.ouro = Math.max(0, int(S.ouro)); }

/* personagem e save */
function novaFicha(grim, nome, visual) {
  const g = W.grimorios[grim]; S = { v: 1, id: 'c' + Date.now().toString(36), em: Date.now(), semente: Math.random() * 1e9 | 0, nome, grim, visual, nivel: 1, xp: 0, pontos: 0, attrs: Object.fromEntries(Object.keys(ATTRS).map(k => [k, 3 + num(g.at[k])])), bonus: { hp: 0, mp: 0 }, hp: 1, mp: 1, ouro: 40, poc: { vida: 3, mana: 2 }, mochila: [], eq: { arma: null, armadura: null, amuleto: null }, pets: [], pet: null, selos: {}, viagem: [], hist: 0, feitos: { mortes: 0, rasgos: 0, final: 0, quedas: 0 }, pos: null, adm: { ...ADM0 }, mundo: {}, tiles: {} };
  S.eq.arma = criarItem(1, { t: 'arma', base: 'pena', rar: 0 }); S.eq.armadura = criarItem(1, { t: 'armadura', base: 'casaco', rar: 0 }); S.mochila.push(criarOvo(sorteio(['gotinha', 'caracol', 'raposa', 'tartaruga']), 0)); S.hp = hpMax(); S.mp = mpMax(); return S;
}
function limparItem(i) { i = obj(i); if (!['arma', 'armadura', 'amuleto', 'ovo'].includes(i.t)) return null; const o = { ...i, id: txt(i.id, 20) || novoId(), n: txt(i.n, 60) || 'Item', nv: Math.max(1, int(i.nv, 1)), rar: lim(int(i.rar), 0, 4), mais: Math.max(0, int(i.mais)), b: {} }; for (const k in ATTRS) if (int(i.b?.[k])) o.b[k] = int(i.b[k]); for (const k of ['dano', 'def', 'vida', 'mana']) if (i[k] != null) o[k] = int(i[k]); if (o.t === 'ovo' && !W.pets[o.esp]) o.esp = Object.keys(W.pets)[0]; return o; }
function limparFicha(s) {
  const mod = novaFicha(W.grimorios[s.grim] ? s.grim : Object.keys(W.grimorios)[0], txt(s.nome, 24) || 'Leitor', obj(s.visual)); const o = { ...mod, ...s, grim: mod.grim, nome: mod.nome };
  o.visual = limparVisual(o.visual); o.nivel = lim(int(s.nivel, 1), 1, 9999); for (const k of ['xp', 'pontos', 'ouro']) o[k] = Math.max(0, int(s[k])); for (const k in ATTRS) o.attrs[k] = lim(int(s.attrs?.[k], 3), 0, 99999);
  o.attrs = Object.fromEntries(Object.keys(ATTRS).map(k => [k, o.attrs[k]])); o.bonus = { hp: int(s.bonus?.hp), mp: int(s.bonus?.mp) }; o.poc = { vida: lim(int(s.poc?.vida), 0, 99), mana: lim(int(s.poc?.mana), 0, 99) };
  o.mochila = (Array.isArray(s.mochila) ? s.mochila : []).map(limparItem).filter(Boolean); o.eq = Object.fromEntries(['arma', 'armadura', 'amuleto'].map(k => { const i = s.eq?.[k] && limparItem(s.eq[k]); return [k, i?.t === k ? i : null]; }));
  o.pets = (Array.isArray(s.pets) ? s.pets : []).filter(p => W.pets[p?.esp]).map(p => ({ id: txt(p.id, 20) || novoId(), esp: p.esp, nome: txt(p.nome, 24) || W.pets[p.esp].n, nv: Math.max(1, int(p.nv, 1)), xp: Math.max(0, num(p.xp)), rar: lim(int(p.rar), 0, 4) }));
  o.adm = { ...ADM0 }; for (const k in ADM0) if (s.adm?.[k] != null) o.adm[k] = typeof ADM0[k] === 'number' ? lim(num(s.adm[k], 1), .1, 100) : !!s.adm[k];
  o.selos = obj(s.selos); o.viagem = Array.isArray(s.viagem) ? s.viagem : []; o.hist = lim(int(s.hist), 0, 99); o.feitos = { ...mod.feitos, ...obj(s.feitos) }; o.tiles = obj(s.tiles); o.mundo = {};
  S = o; if (S.hp <= 0) S.hp = hpMax(); ajustar(); return S;
}
const limparVisual = v => ({ corte: lim(int(v?.corte), 0, CORTES.length - 1), ...Object.fromEntries(Object.keys(PALETA).map(k => [k, corOk(v?.[k], PALETA[k][0])])) });

/* mundo: diferenças entre o original e o que o admin mudou */
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function diferenca() { const d = {}; for (const p in DADOS) if (p === 'regioes') { if (!igual(W[p], DADOS[p])) d[p] = W[p]; } else for (const k of new Set([...Object.keys(DADOS[p]), ...Object.keys(W[p])])) if (!igual(W[p][k], DADOS[p][k])) (d[p] ||= {})[k] = W[p][k] === undefined ? null : W[p][k]; return d; }
function juntar(d) { const w = clone(DADOS); d = obj(d); for (const p in DADOS) if (p === 'regioes') { if (Array.isArray(d[p]) && d[p].length === w[p].length) w[p] = clone(d[p]); } else for (const [k, v] of Object.entries(obj(d[p]))) if (v === null) delete w[p][k]; else w[p][k] = clone(v); return limparMundo(w); }
const limparAt = a => { a = obj(a); const t = TIPOS_AT.some(x => x[0] === a.t) ? a.t : 'mira'; return { t, n: lim(int(a.n, 1), 1, 40), v: lim(num(a.v, 60), 10, 400), cd: lim(num(a.cd, 2), .1, 60), abre: lim(num(a.abre, .6), 0, 6.3), giro: lim(num(a.giro, .3), -3, 3), ...(t === 'invoca' ? { q: txt(a.q, 30) } : {}) }; };
const listaAt = l => (Array.isArray(l) ? l : []).slice(0, 6).map(limparAt);
// Completa um registro com o molde do mesmo tipo, para nenhuma tela ou regra encontrar um campo faltando.
function moldar(o, m) { o = obj(o); const r = { ...o }; for (const k in m) { const v = m[k]; if (typeof v === 'number') r[k] = num(o[k], v); else if (typeof v === 'string') r[k] = /^#/.test(v) ? corOk(o[k], v) : txt(o[k] ?? v, 400); else if (Array.isArray(v)) r[k] = Array.isArray(o[k]) ? o[k] : clone(v); else if (v && typeof v === 'object') r[k] = moldar(o[k], v); } return r; }
function limparMundo(w) {
  for (const p in DADOS) if (p !== 'regioes') { const m = Object.values(DADOS[p])[0]; w[p] = obj(w[p]); if (p === 'regras') { w[p] = moldar(w[p], DADOS[p]); continue; } if (p === 'unicos') continue; for (const k in w[p]) { const base = DADOS[p][k] || m; w[p][k] = moldar(w[p][k], { ...base, ...(p === 'inimigos' ? { at: [], fases: undefined } : {}) }); } if (!Object.keys(w[p]).length) w[p] = clone(DADOS[p]); }
  for (const k in w.inimigos) { const e = w.inimigos[k]; if (e.fases) { e.fases = (Array.isArray(e.fases) ? e.fases : []).slice(0, 8).map(f => ({ ate: lim(num(f?.ate, 1), .01, 1), at: listaAt(f?.at) })).sort((a, b) => b.ate - a.ate); if (!e.fases.length) delete e.fases; else delete e.at; } if (!e.fases) { delete e.fases; e.at = listaAt(e.at); } if (!SPR[e.arte]) e.arte = 'borrao'; e.vida = Math.max(.05, e.vida); e.escala = lim(num(e.escala, 1), .5, 6); }
  const bom = l => { l = (Array.isArray(l) ? l : []).filter(b => w.inimigos[b]); return l.length ? l : [Object.keys(w.inimigos)[0]]; };
  for (const e of Object.values(w.inimigos)) for (const a of [...(e.at || []), ...(e.fases || []).flatMap(f => f.at)]) if (a.t === 'invoca' && !w.inimigos[a.q]) a.q = Object.keys(w.inimigos)[0];
  for (const m of Object.values(w.masmorras)) { m.bichos = bom(m.bichos); if (!w.inimigos[m.chefe]) m.chefe = Object.keys(w.inimigos).find(k => w.inimigos[k].chefe) || m.bichos[0]; }
  w.regioes.forEach((r, i) => { const m = moldar(r, DADOS.regioes[i]); Object.assign(r, m); r.bichos = bom(r.bichos); r.nv = [Math.max(1, int(r.nv[0], 1)), Math.max(1, int(r.nv[1], 10))]; if (!w.inimigos[r.guarda]) r.guarda = r.bichos[0]; });
  for (const g of Object.values(w.grimorios)) { g.magias = Array.from({ length: 4 }, (_, i) => { const m = moldar(g.magias[i], DADOS.grimorios.tempo.magias[i]); if (!ACOES[m.a]) m.a = 'bolha'; m.cd = Math.max(0, m.cd); m.custo = Math.max(0, m.custo); return m; }); if (!ATAQUES.some(a => a[0] === g.ataque)) g.ataque = 'eco'; g.ritmo = lim(g.ritmo, .2, 20); g.alcance = lim(g.alcance, 20, 500); g.heroi.v = limparVisual(g.heroi.v); }
  const R = w.regras; R.cap = lim(int(R.cap), 1, 999); R.inimigos = lim(int(R.inimigos), 0, 60); R.rasgos = lim(int(R.rasgos), 0, 30); R.duraRasgo = lim(R.duraRasgo, 20, 9999); R.perdaOuro = lim(R.perdaOuro, 0, 100); for (const k of ['xp', 'ouro', 'achados']) R[k] = lim(R[k], 0, 1000);
  return w;
}
