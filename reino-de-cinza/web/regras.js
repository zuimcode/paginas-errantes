// Regras: ficha, luta por turnos, níveis, missões, e a limpeza que impede dados errados de travar o jogo.
const clone = o => JSON.parse(JSON.stringify(o));
const num = (v, d = 0) => { const n = typeof v === 'string' ? parseFloat(v) : v; return Number.isFinite(n) ? Math.round(n) : d; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const txt = (v, n = 300) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '').slice(0, n);
const d = n => 1 + Math.floor(Math.random() * n);
const sinal = n => (n < 0 ? '−' : '+') + Math.abs(n);
const obj = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};
const corEl = e => (ELEMENTOS.find(x => x[0].toLowerCase() === String(e).trim().toLowerCase()) || [, `#${[0, 8, 16].map(k => (120 + ([...String(e)].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7) >> k & 127)).toString(16).padStart(2, '0')).join('')}`])[1];

const equipados = S => S.itens.filter(i => i.eq);
const atributo = (S, k) => S.attrs[k] + equipados(S).reduce((s, i) => s + num(i.b?.[k]), 0);
const mod = (S, k) => Math.floor((atributo(S, k) - 10) / 2);
const prof = S => 1 + Math.floor(S.nivel / 2);
const hpMax = S => Math.max(1, 20 + atributo(S, 'VIT') * 3 + S.nivel * 6 + num(S.hpBonus));
const mpMax = S => Math.max(0, 10 + atributo(S, 'MAG') * 2 + S.nivel * 4 + num(S.mpBonus));
const defesa = S => 10 + mod(S, 'AGI') + equipados(S).reduce((s, i) => s + num(i.def), 0) + Math.floor(S.nivel / 3);
const ataque = S => num(S.itens.find(i => i.eq && i.t === 'arma')?.atk) + Math.max(mod(S, 'FOR'), mod(S, 'AGI')) + Math.floor(S.nivel / 2);
const xpProx = S => 60 + S.nivel * 40;
const custo = (S, m) => S.adm.manaInf ? 0 : Math.max(1, num(m.custo) - Math.max(0, Math.floor(mod(S, 'CON') / 2)));
const precoDe = (S, i) => Math.max(0, Math.round(num(i.preco) * (1 - lim(mod(S, 'CAR') * .03, -.15, .3))));
const ADM0 = { imortal: false, manaInf: false, sempre: false, atravessa: false, invisivel: false, dif: 1, vel: 1, xpx: 1, ourox: 1 };
const magiaDe = ([n, t, poder, custo], el) => ({ n: n.replace('{e}', el.toLowerCase()), d: '', t, poder, custo });

function novaFicha(c) {
  const attrs = {}; for (const a in ATTRS) attrs[a] = lim(8 + num(c.raca.b?.[a]) + num(c.classe.b?.[a]) + num(c.tomo.b?.[a]) + num(c.pts[a]), 1, 99);
  const m = c.mapa, S = { v: 1, id: c.id, at: 0, nome: c.nome, raca: c.raca.n, classe: c.classe.n, elemento: c.elemento, tomo: c.tomo.n, visual: c.visual, nivel: 1, xp: 0, pontos: 0, attrs, hpBonus: 0, mpBonus: 0, hp: 1, mp: 1, escudo: 0, ouro: 20,
    itens: [], magias: (c.classe.m || CLASSES[0].m).map(x => magiaDe(x, c.elemento)), mapa: 'vila', x: m.x0 * 16 + 8, y: m.y0 * 16 + 12, dir: 'baixo', mis: {}, chefes: {}, abertos: {}, viu: {}, conversas: {}, vitorias: 0, adm: { ...ADM0 }, mundo: {} };
  darItem(S, c.itens[c.classe.arma || 'espada_velha'], 1); darItem(S, c.itens.pocao, 2); darItem(S, c.itens.tinta, 1); if (S.itens[0]) S.itens[0].eq = true;
  S.hp = hpMax(S); S.mp = mpMax(S); return S;
}
function ajustar(S) { S.hp = lim(S.hp, S.adm.imortal ? 1 : 0, hpMax(S)); S.mp = lim(S.mp, 0, mpMax(S)); S.ouro = Math.max(0, S.ouro); S.escudo = Math.max(0, S.escudo); return S; }
function darItem(S, i, q = 1) { if (!i) return; const ja = S.itens.find(x => x.n === i.n && x.t === i.t); if (ja) ja.qtd += q; else S.itens.push({ ...clone(i), qtd: q, eq: false }); }
function ganharXp(S, n) { // devolve { niveis, magias } para a tela anunciar
  S.xp += Math.max(0, num(n)); let niveis = 0; const magias = [];
  while (S.xp >= xpProx(S) && niveis < 200) { S.xp -= xpProx(S); S.nivel++; S.pontos += 3; niveis++; for (const a of APRENDE) if (a[0] === S.nivel) { const m = magiaDe(a.slice(1), S.elemento); if (!S.magias.some(x => x.n === m.n)) { S.magias.push(m); magias.push(m.n); } } }
  if (niveis) { S.hp = hpMax(S); S.mp = mpMax(S); } return { niveis, magias };
}
function usarItem(S, i) {
  const it = S.itens[i]; if (!it || it.t !== 'consumivel') return null;
  const h = S.hp, m = S.mp; S.hp += num(it.cura); S.mp += num(it.mana); ajustar(S); if (--it.qtd <= 0) S.itens.splice(i, 1);
  return { n: it.n, hp: S.hp - h, mp: S.mp - m };
}
function equipar(S, it) { const on = !it.eq; if (on) S.itens.forEach(o => { if (o.t === it.t) o.eq = false; }); it.eq = on; ajustar(S); }

/* ---------- luta: devolve a lista do que aconteceu, para a tela animar ---------- */
const vivos = L => L.ini.filter(i => i.hp > 0);
function criarLuta(W, S, tipo, vizinhos = []) {
  const b = W.inimigos[tipo], n = b.chefe ? 1 : lim(d(lim(num(b.bando, 1), 1, 4)), 1, S.nivel < 2 ? 2 : 4), ini = [];
  for (let k = 0; k < n; k++) { const t = k && vizinhos.length && d(3) === 1 ? vizinhos[d(vizinhos.length) - 1] : tipo, e = W.inimigos[t]; ini.push({ ...clone(e), tipo: t, max: e.hp, carga: 0 }); }
  const cont = {}; for (const i of ini) { cont[i.n] = (cont[i.n] || 0) + 1; if (ini.filter(x => x.tipo === i.tipo).length > 1) i.n += ' ' + 'ABCD'[cont[i.n] - 1]; }
  return { ini, rodada: 1, tipo };
}
function rodada(S, L, a) { // a: { k: 'atacar'|'magia'|'item'|'defender'|'fugir', i, alvo }
  const ev = [], alvo = L.ini[a.alvo]?.hp > 0 ? L.ini[a.alvo] : vivos(L)[0]; let defendendo = false;
  const acerta = (at, al) => { const r = d(20), t = r + mod(S, at) + prof(S) + 2; return { ok: S.adm.sempre || r === 20 || (r !== 1 && t >= al.def), crit: r === 20 }; };
  const golpe = (at, al, dano, el) => { const t = acerta(at, al), k = L.ini.indexOf(al); if (!t.ok) return ev.push({ q: 'eu', t: 'erro', k, el }); const fraco = !!el && !!al.fraco && al.fraco.toLowerCase() === el.toLowerCase(), n = Math.max(1, Math.round(dano * (t.crit ? 2 : 1) * (fraco ? 1.5 : 1))); al.hp = Math.max(0, al.hp - n); ev.push({ q: 'eu', t: 'dano', k, n, crit: t.crit, fraco, el, hp: al.hp }); };
  if (a.k === 'atacar') { const at = atributo(S, 'AGI') > atributo(S, 'FOR') ? 'AGI' : 'FOR'; ev.push({ q: 'eu', t: 'age', como: 'corpo', n: S.itens.find(i => i.eq && i.t === 'arma')?.n || 'Soco' }); golpe(at, alvo, d(8) + ataque(S), ''); }
  else if (a.k === 'magia') {
    const m = S.magias[a.i], c = m && custo(S, m); if (!m || S.mp < c) return null; S.mp -= c;
    const f = num(m.poder) + d(6) + mod(S, 'MAG') + Math.floor(S.nivel / 2); ev.push({ q: 'eu', t: 'age', como: 'magia', n: m.n, el: S.elemento, mp: S.mp });
    if (m.t === 'cura') { const h = S.hp; S.hp += Math.max(1, f); ajustar(S); ev.push({ q: 'eu', t: 'cura', n: S.hp - h, hp: S.hp }); }
    else if (m.t === 'escudo') { S.escudo = Math.max(S.escudo, f); ev.push({ q: 'eu', t: 'escudo', n: S.escudo }); }
    else if (m.t === 'area') for (const x of vivos(L)) golpe('MAG', x, f, S.elemento); else golpe('MAG', alvo, f, S.elemento);
  } else if (a.k === 'item') { const r = usarItem(S, a.i); if (!r) return null; ev.push({ q: 'eu', t: 'age', como: 'item', n: r.n }); ev.push({ q: 'eu', t: 'cura', n: r.hp, m: r.mp, hp: S.hp, mp: S.mp }); }
  else if (a.k === 'defender') { defendendo = true; const m = S.mp; S.mp += 4 + Math.max(0, mod(S, 'CON')); ajustar(S); ev.push({ q: 'eu', t: 'defende', n: S.mp - m, mp: S.mp }); }
  else if (a.k === 'fugir') { const chefe = L.ini.some(i => i.chefe), ok = S.adm.sempre || (!chefe && d(20) + mod(S, 'AGI') + prof(S) >= 9 + vivos(L).length); ev.push({ q: 'eu', t: 'foge', ok, chefe }); if (ok) return { ev, fim: 'fuga' }; }
  if (!vivos(L).length) return { ev, fim: 'vitoria' };
  for (const i of vivos(L)) {
    const k = L.ini.indexOf(i); let forte = false;
    if (i.golpe) { if (i.carga === 2) { forte = true; i.carga = 0; } else if (L.rodada % 3 === (k % 3 ? 0 : 2)) { i.carga = 2; ev.push({ q: 'ini', t: 'prepara', k, n: i.golpe }); continue; } }
    const r = d(20); if (r === 1 || (r !== 20 && !forte && r + i.atk < defesa(S))) { ev.push({ q: 'ini', t: 'erro', k }); continue; }
    let n = Math.max(1, Math.round((d(6) + i.atk) * S.adm.dif * (r === 20 ? 1.5 : 1) * (forte ? 2.2 : 1))); if (defendendo) n = Math.ceil(n * (forte ? .3 : .5));
    const abs = Math.min(S.escudo, n); S.escudo -= abs; if (S.adm.imortal) n = Math.min(n, abs + S.hp - 1); S.hp -= n - abs; ajustar(S);
    ev.push({ q: 'ini', t: 'dano', k, n, abs, crit: r === 20, forte: forte ? i.golpe : '', hp: S.hp, escudo: S.escudo }); if (S.hp <= 0) return { ev, fim: 'derrota' };
  }
  L.rodada++; return { ev, fim: null };
}
function espolio(W, S, L) {
  const xp = Math.round(L.ini.reduce((s, i) => s + num(i.xp), 0) * S.adm.xpx), ouro = Math.round(L.ini.reduce((s, i) => s + num(i.ouro), 0) * S.adm.ourox), itens = [];
  for (const i of L.ini) { if (W.itens[i.drop] && d(100) <= num(i.chance)) { darItem(S, W.itens[i.drop], 1); itens.push(W.itens[i.drop].n); } if (i.chefe) S.chefes[i.tipo] = true; contar(W, S, 'derrotar', i.tipo); }
  S.ouro += ouro; S.escudo = 0; S.vitorias++; return { xp, ouro, itens, ...ganharXp(S, xp) };
}
/* ---------- missões ---------- */
const estadoM = (S, id) => S.mis[id]?.s || '';
const temItem = (W, S, id) => S.itens.filter(i => i.n === W.itens[id]?.n).reduce((s, i) => s + i.qtd, 0);
const progresso = (W, S, id) => { const m = W.missoes[id]; return !m ? 0 : m.tipo === 'coletar' ? Math.min(m.qtd, temItem(W, S, m.alvo)) : Math.min(m.qtd, num(S.mis[id]?.prog)); };
const cumprida = (W, S, id) => estadoM(S, id) === 'ativa' && progresso(W, S, id) >= W.missoes[id].qtd;
const disponivel = (W, S, id) => { const m = W.missoes[id]; return !estadoM(S, id) && (!m.requer || !W.missoes[m.requer] || estadoM(S, m.requer) === 'feita'); };
function contar(W, S, tipo, alvo) { const ok = []; for (const id in W.missoes) { const m = W.missoes[id]; if (estadoM(S, id) === 'ativa' && m.tipo === tipo && m.alvo === alvo && S.mis[id].prog < m.qtd) { S.mis[id].prog++; ok.push(id); } } return ok; }
function aceitar(W, S, id) { const m = W.missoes[id]; S.mis[id] = { s: 'ativa', prog: (m.tipo === 'derrotar' && S.chefes[m.alvo]) || (m.tipo === 'chegar' && S.mapa === m.alvo) ? m.qtd : 0 }; }
function entregar(W, S, id) { const m = W.missoes[id]; if (m.tipo === 'coletar') { let q = m.qtd; for (const i of [...S.itens]) if (i.n === W.itens[m.alvo]?.n && q > 0) { const t = Math.min(q, i.qtd); i.qtd -= t; q -= t; if (!i.qtd) S.itens.splice(S.itens.indexOf(i), 1); } } S.mis[id] = { s: 'feita', prog: m.qtd }; S.ouro += num(m.ouro); darItem(S, W.itens[m.item], 1); return ganharXp(S, m.xp); }

/* ---------- mundo: original + mudanças do admin ---------- */
const mundoOriginal = () => limparMundo({ mapas: mapasOriginais(), itens: clone(ITENS0), inimigos: clone(INIMIGOS0), pessoas: clone(PESSOAS0), missoes: clone(MISSOES0), intro: clone(INTRO0), lore: LORE0 });
const PARTES = ['mapas', 'itens', 'inimigos', 'pessoas', 'missoes'];
function diferenca(W, W0) { // guarda só o que foi mudado, para o jogo poder ganhar conteúdo novo sem apagar as suas mudanças
  const D = {}; for (const p of PARTES) { for (const k in W[p]) if (JSON.stringify(W[p][k]) !== JSON.stringify(W0[p][k])) (D[p] ||= {})[k] = W[p][k]; for (const k in W0[p]) if (!W[p][k]) (D[p] ||= {})[k] = null; }
  if (JSON.stringify(W.intro) !== JSON.stringify(W0.intro)) D.intro = W.intro; if (W.lore !== W0.lore) D.lore = W.lore; return clone(D);
}
function juntar(D) { const W = mundoOriginal(); D = obj(D); for (const p of PARTES) for (const k in obj(D[p])) if (D[p][k] === null) delete W[p][k]; else W[p][k] = clone(D[p][k]); if (D.intro) W.intro = D.intro; if (D.lore != null) W.lore = D.lore; return limparMundo(W); }
const um = (v, ops, pad) => ops.includes(v) ? v : pad, corOk = (c, p = '') => /^#[0-9a-f]{6}$/i.test(c) ? c : p;
const linhasOk = (v, n = 20) => (Array.isArray(v) ? v : v ? [v] : []).map(x => txt(x, 600)).filter(x => x.trim()).slice(0, n);
const limparVisual = v => { v = obj(v); return { pele: corOk(v.pele, CORES.pele[1]), cabelo: corOk(v.cabelo, CORES.cabelo[0]), corte: lim(num(v.corte), 0, CABELOS.length - 1), roupa: corOk(v.roupa, CORES.roupa[0]), capa: corOk(v.capa), traco: um(v.traco, TRACOS.map(t => t[0]), '') }; };
const bonusOk = b => { const o = {}; for (const a in ATTRS) if (num(b?.[a])) o[a] = lim(num(b[a]), -9999, 9999); return o; };
const limparItem = i => { i = obj(i); return { n: txt(i.n, 60) || 'Item', t: um(i.t, TIPOS_ITEM.map(t => t[0]), 'outro'), d: txt(i.d), atk: num(i.atk), def: num(i.def), cura: num(i.cura), mana: num(i.mana), preco: Math.max(0, num(i.preco)), b: bonusOk(i.b), ...(i.qtd != null ? { qtd: Math.max(1, num(i.qtd, 1)), eq: !!i.eq } : {}) }; };
const limparMagia = m => { m = obj(m); return { n: txt(m.n, 60) || 'Magia', d: txt(m.d), t: um(m.t, TIPOS_MAGIA.map(t => t[0]), 'dano'), poder: lim(num(m.poder, 8), 0, 999999), custo: lim(num(m.custo, 5), 0, 99999) }; };
const limparInimigo = i => { i = obj(i); return { n: txt(i.n, 60) || 'Criatura', forma: um(i.forma, FORMAS.map(f => f[0]), 'lodo'), nivel: Math.max(1, num(i.nivel, 1)), hp: lim(num(i.hp, 20), 1, 9999999), atk: lim(num(i.atk, 3), 0, 99999), def: lim(num(i.def, 10), 0, 9999), xp: Math.max(0, num(i.xp, 10)), ouro: Math.max(0, num(i.ouro)), cor: corOk(i.cor), fraco: txt(i.fraco, 30), golpe: txt(i.golpe, 60), bando: lim(num(i.bando, 1), 1, 4), drop: txt(i.drop, 60), chance: lim(num(i.chance), 0, 100), chefe: !!i.chefe }; };
const limparPessoa = (p, W) => { p = obj(p); const mapa = W.mapas[p.mapa] ? p.mapa : Object.keys(W.mapas)[0], m = W.mapas[mapa]; return { n: txt(p.n, 60) || 'Pessoa', mapa, x: lim(num(p.x, m.x0), 0, m.w - 1), y: lim(num(p.y, m.y0), 0, m.h - 1), dir: um(p.dir, ['baixo', 'cima', 'esq', 'dir'], 'baixo'), v: limparVisual(p.v), forma: p.forma === 'gato' || FORMAS.some(f => f[0] === p.forma) ? p.forma : '', falas: linhasOk(p.falas), papel: um(p.papel, PAPEIS.map(x => x[0]), 'conversa'), loja: (Array.isArray(p.loja) ? p.loja : []).filter(k => W.itens[k]), anda: !!p.anda, d: txt(p.d, 600) }; };
const TIPOS_MISSAO = [['derrotar', 'Derrotar criaturas'], ['falar', 'Falar com alguém'], ['coletar', 'Trazer itens'], ['chegar', 'Chegar a um lugar']];
const limparMissao = m => { m = obj(m); return { n: txt(m.n, 80) || 'Missão', de: txt(m.de, 60), entrega: txt(m.entrega || m.de, 60), tipo: um(m.tipo, TIPOS_MISSAO.map(t => t[0]), 'derrotar'), alvo: txt(m.alvo, 60), qtd: Math.max(1, num(m.qtd, 1)), d: txt(m.d, 600), inicio: txt(m.inicio, 900), durante: txt(m.durante, 600), fim: txt(m.fim, 900), xp: Math.max(0, num(m.xp)), ouro: Math.max(0, num(m.ouro)), item: txt(m.item, 60), requer: txt(m.requer, 60), principal: !!m.principal }; };
function limparMapa(m, W) {
  m = obj(m); const w = lim(num(m.w, 30), 8, 120), h = lim(num(m.h, 24), 8, 120), L = (a, tab, pad) => Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => { const c = a?.[y]?.[x]; return c === pad || tab[c] ? c : pad; }).join(''));
  const pos = o => ({ x: lim(num(o.x), 0, w - 1), y: lim(num(o.y), 0, h - 1) }), ls = v => Array.isArray(v) ? v.filter(o => o && typeof o === 'object') : [];
  return { n: txt(m.n, 60) || 'Lugar', w, h, chao: L(m.chao, CHAOS, '.'), obj: L(m.obj, OBJS, ' '), est: ls(m.est).filter(e => ESTRUTURAS[e.t]).map(e => ({ t: e.t, ...pos(e), w: ESTRUTURAS[e.t][1], h: ESTRUTURAS[e.t][2], cor: corOk(e.cor), txt: txt(e.txt) })),
    port: ls(m.port).map(p => ({ ...pos(p), w: lim(num(p.w, 1), 1, 20), h: lim(num(p.h, 1), 1, 20), mapa: txt(p.mapa, 60), tx: num(p.tx), ty: num(p.ty), requer: txt(p.requer, 60), msg: txt(p.msg) })), ini: ls(m.ini).filter(i => W.inimigos[i.tipo]).map(i => ({ tipo: i.tipo, ...pos(i) })), baus: ls(m.baus).map(b => ({ ...pos(b), item: txt(b.item, 60), qtd: Math.max(1, num(b.qtd, 1)), ouro: Math.max(0, num(b.ouro)) })),
    clima: um(m.clima, CLIMAS.map(c => c[0]), ''), escuro: lim(Number(m.escuro) || 0, 0, .95), tom: corOk(m.tom), luta: um(m.luta, FUNDOS.map(f => f[0]), 'campo'), x0: lim(num(m.x0, w >> 1), 0, w - 1), y0: lim(num(m.y0, h >> 1), 0, h - 1) };
}
const CLIMAS = [['', 'Limpo'], ['cinza', 'Cinza caindo'], ['vagalume', 'Vaga-lumes'], ['petala', 'Pétalas'], ['poeira', 'Poeira'], ['pagina', 'Páginas soltas'], ['chuva', 'Chuva'], ['neve', 'Neve']];
const FUNDOS = [['campo', 'Campo'], ['vila', 'Vila'], ['bosque', 'Bosque'], ['gruta', 'Gruta'], ['cidade', 'Cidade'], ['catacumba', 'Catacumba']];
function limparMundo(W) {
  for (const p of PARTES) W[p] = obj(W[p]); if (!Object.keys(W.mapas).length) W.mapas = mapasOriginais();
  for (const k in W.itens) W.itens[k] = limparItem(W.itens[k]); for (const k in W.inimigos) W.inimigos[k] = limparInimigo(W.inimigos[k]); for (const k in W.mapas) W.mapas[k] = limparMapa(W.mapas[k], W);
  for (const k in W.pessoas) W.pessoas[k] = limparPessoa(W.pessoas[k], W); for (const k in W.missoes) W.missoes[k] = limparMissao(W.missoes[k]); W.intro = linhasOk(W.intro); W.lore = txt(W.lore, 6000); return W;
}
function limparFicha(S, W) {
  const n = { ...S, adm: { ...ADM0, ...obj(S.adm) }, attrs: { ...obj(S.attrs) } }; for (const a in ATTRS) n.attrs[a] = lim(num(n.attrs[a], 10), 1, 99999);
  for (const [k, p] of [['xp', 0], ['pontos', 0], ['hp', 1], ['mp', 0], ['ouro', 0], ['hpBonus', 0], ['mpBonus', 0], ['escudo', 0], ['vitorias', 0]]) n[k] = num(n[k], p); n.nivel = lim(num(n.nivel, 1), 1, 9999); n.xp = Math.max(0, n.xp); n.pontos = Math.max(0, n.pontos);
  for (const [k, p] of [['nome', 'Herói'], ['raca', 'Humano'], ['classe', 'Evocador'], ['elemento', 'Fogo'], ['tomo', 'Sol']]) n[k] = txt(n[k], 60).trim() || p;
  n.itens = (Array.isArray(S.itens) ? S.itens : []).map(i => limparItem({ qtd: 1, ...obj(i) })); n.magias = (Array.isArray(S.magias) ? S.magias : []).map(limparMagia); n.visual = limparVisual(S.visual); for (const k of ['mis', 'chefes', 'abertos', 'viu', 'conversas']) n[k] = obj(S[k]);
  for (const k in n.mis) n.mis[k] = { s: um(obj(n.mis[k]).s, ['ativa', 'feita'], 'ativa'), prog: num(obj(n.mis[k]).prog) };
  for (const k of ['dif', 'vel', 'xpx', 'ourox']) n.adm[k] = lim(Number(n.adm[k]) || 0, k === 'vel' ? .3 : 0, k === 'vel' ? 5 : 100);
  if (!W.mapas[n.mapa]) { n.mapa = Object.keys(W.mapas)[0]; n.x = n.y = NaN; } const m = W.mapas[n.mapa]; if (!Number.isFinite(n.x) || !Number.isFinite(n.y)) { n.x = m.x0 * 16 + 8; n.y = m.y0 * 16 + 12; } n.x = lim(n.x, 6, m.w * 16 - 6); n.y = lim(n.y, 6, m.h * 16 - 1); n.dir = um(n.dir, ['baixo', 'cima', 'esq', 'dir'], 'baixo');
  return ajustar(n);
}
