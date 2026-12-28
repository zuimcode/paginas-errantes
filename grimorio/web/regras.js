// Regras do jogo, sem tela: ficha, dados, combate, níveis e o que a IA pode mudar.
const clone = o => JSON.parse(JSON.stringify(o));
const num = (v, d = 0) => { const n = typeof v === 'string' ? parseFloat(v) : v; return Number.isFinite(n) ? Math.round(n) : d; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const txt = (v, n = 300) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '').trim().slice(0, n);
const lista = v => Array.isArray(v) ? v : v ? [v] : [];
const igual = (a, b) => txt(a).toLowerCase() === txt(b).toLowerCase();
const d = n => 1 + Math.floor(Math.random() * n);
const sinal = n => (n < 0 ? '−' : '+') + Math.abs(n);

const equipados = S => S.itens.filter(i => i.eq);
const atributo = (S, k) => S.attrs[k] + equipados(S).reduce((s, i) => s + num(i.b?.[k]), 0);
const mod = (S, k) => Math.floor((atributo(S, k) - 10) / 2);
const prof = S => 1 + Math.floor(S.nivel / 2);
const hpMax = S => Math.max(1, 20 + atributo(S, 'VIT') * 3 + S.nivel * 6 + num(S.hpBonus));
const mpMax = S => Math.max(0, 10 + atributo(S, 'MAG') * 2 + S.nivel * 4 + num(S.mpBonus));
const defesa = S => 10 + mod(S, 'AGI') + equipados(S).reduce((s, i) => s + num(i.def), 0) + Math.floor(S.nivel / 3);
const xpProx = S => 60 + S.nivel * 40;
const custo = (S, m) => S.adm.manaInf ? 0 : Math.max(1, num(m.custo) - Math.max(0, Math.floor(mod(S, 'CON') / 2)));
const vivos = S => (S.combate?.inimigos || []).filter(i => i.hp > 0);

function novaFicha(c) {
  const r = c.raca, k = c.classe, attrs = {};
  for (const a in ATTRS) attrs[a] = lim(8 + num(r.b?.[a]) + num(k.b?.[a]) + num(c.pts[a]), 1, 99);
  if (c.folhas === 4) attrs.MAG += 2;
  if (c.folhas === 5) { attrs.FOR += 3; attrs.CAR -= 1; }
  const el = c.elemento.toLowerCase();
  const S = {
    v: 1, id: c.id, at: 0, nome: c.nome, raca: r.n, racaD: r.d || '', classe: k.n, classeD: k.d || '', elemento: c.elemento, folhas: c.folhas,
    origem: c.origem, passado: c.passado, visual: c.visual, nivel: 1, xp: 0, pontos: 0, attrs, hpBonus: 0, mpBonus: 0, hp: 1, mp: 1, escudo: 0, ouro: 20,
    itens: [{ n: k.arma?.[0] || 'Bastão simples', d: 'Sua primeira arma.', t: 'arma', atk: k.arma?.[1] ?? 2, eq: true, qtd: 1 },
      { n: 'Poção de vida', d: 'Gosto amargo de ervas.', t: 'consumivel', cura: 25, qtd: 2 }, { n: 'Poção de mana', d: 'Brilha no escuro.', t: 'consumivel', mana: 18, qtd: 1 }],
    magias: (k.m || CLASSES[1].m).map(m => ({ n: m[0].replace('{e}', el), d: m[1].replace('{e}', el), t: m[2], poder: m[3], custo: m[4] })),
    npcs: [], missoes: [], fatos: [], resumo: '', mundo: MUNDO_PADRAO, diretrizes: [], local: 'Reino Clover', quando: '', cena: c.inicio.cena,
    opcoes: [], combate: null, pend: null, turno: 0, resumidoEm: 0, magiaNova: false,
    adm: { imortal: false, manaInf: false, sempre: false, dif: 1, tam: 'media', tom: 'aventura épica com humor e emoção', ia: 'rapida' },
  };
  S.hp = hpMax(S); S.mp = mpMax(S);
  return S;
}

function ajustar(S) { // mantém tudo dentro dos limites
  S.hp = lim(S.hp, S.adm.imortal ? 1 : 0, hpMax(S)); S.mp = lim(S.mp, 0, mpMax(S)); S.ouro = Math.max(0, S.ouro); S.escudo = Math.max(0, S.escudo);
  return S;
}
function ganharXp(S, n) {
  S.xp += Math.max(0, n); let subiu = 0;
  while (S.xp >= xpProx(S) && subiu < 200) {
    const h = hpMax(S), m = mpMax(S);
    S.xp -= xpProx(S); S.nivel++; S.pontos += 3; subiu++;
    S.hp += hpMax(S) - h; S.mp += mpMax(S) - m;
    if (S.nivel % 2) S.magiaNova = true;
  }
  if (subiu) { S.hp = hpMax(S); S.mp = mpMax(S); }
  return subiu;
}
function testar(S, a, dif, dado = d(20)) {
  const m = mod(S, a) + prof(S), total = dado + m;
  return { a, dif, dado, mod: m, total, ok: S.adm.sempre || dado === 20 || (dado !== 1 && total >= dif) };
}
function ferir(S, n) {
  const abs = Math.min(S.escudo, n); S.escudo -= abs; S.hp -= n - abs; ajustar(S);
  return abs;
}
const limparInimigo = i => ({ n: txt(i.n, 60) || 'Inimigo', tipo: TIPOS_INIMIGO.includes(i.tipo) ? i.tipo : 'mago',
  hp: lim(num(i.hp, 20), 1, 99999), max: lim(num(i.max ?? i.hp, 20), 1, 99999), atk: lim(num(i.atk, 3), 0, 9999), def: lim(num(i.def, 11), 0, 9999), xp: lim(num(i.xp, 20), 0, 99999) });

// Uma rodada. acao: {k:'atacar'|'magia'|'item'|'defender'|'fugir', i, alvo}
function rodada(S, acao) {
  const C = S.combate, log = [], alvo = C.inimigos[acao.alvo]?.hp > 0 ? C.inimigos[acao.alvo] : vivos(S)[0];
  let defendendo = false;
  const golpe = (at, base, nome) => {
    const t = testar(S, at, alvo.def); C.dado = t.dado;
    if (!t.ok) return log.push(`${nome}: ${t.total} contra defesa ${alvo.def}. Errou ${alvo.n}.`);
    const dano = Math.max(1, base()) * (t.dado === 20 ? 2 : 1);
    alvo.hp = Math.max(0, alvo.hp - dano);
    log.push(`${nome}: ${t.dado === 20 ? 'crítico! ' : ''}${dano} de dano em ${alvo.n}.${alvo.hp ? '' : ' Caiu!'}`);
  };
  if (acao.k === 'atacar') {
    const arma = S.itens.find(i => i.eq && i.t === 'arma'), at = atributo(S, 'AGI') > atributo(S, 'FOR') ? 'AGI' : 'FOR';
    golpe(at, () => d(8) + mod(S, at) + num(arma?.atk) + Math.floor(S.nivel / 2), arma?.n || 'Soco');
  } else if (acao.k === 'magia') {
    const m = S.magias[acao.i], c = custo(S, m);
    if (S.mp < c) return null;
    S.mp -= c;
    const forca = num(m.poder) + d(6) + mod(S, 'MAG') + Math.floor(S.nivel / 2);
    if (m.t === 'cura') { const a = S.hp; S.hp += Math.max(1, forca); ajustar(S); log.push(`${m.n}: recuperou ${S.hp - a} de vida.`); }
    else if (m.t === 'escudo') { S.escudo = Math.max(S.escudo, forca); log.push(`${m.n}: escudo de ${S.escudo}.`); }
    else golpe('MAG', () => forca, m.n);
  } else if (acao.k === 'item') { const r = usarItem(S, acao.i); if (!r) return null; log.push(r); }
  else if (acao.k === 'defender') { defendendo = true; const g = 4 + Math.max(0, mod(S, 'CON')); S.mp += g; ajustar(S); log.push(`Você se defende e recupera ${g} de mana.`); }
  else if (acao.k === 'fugir') {
    const t = testar(S, 'AGI', 10 + vivos(S).length * 2); C.dado = t.dado;
    if (t.ok) { log.push('Você conseguiu fugir!'); C.log.push(...log); return { log, fim: 'fuga' }; }
    log.push('A fuga falhou.');
  }
  if (!vivos(S).length) { C.log.push(...log); return { log, fim: 'vitoria' }; }
  for (const i of vivos(S)) {
    const r = d(20);
    if (r !== 20 && (r === 1 || r + i.atk < defesa(S))) { log.push(`${i.n} errou.`); continue; }
    let dano = Math.max(1, Math.round((d(6) + i.atk) * S.adm.dif * (r === 20 ? 1.5 : 1)));
    if (defendendo) dano = Math.ceil(dano / 2);
    if (S.adm.imortal) dano = Math.min(dano, S.hp - 1 + S.escudo);
    const abs = ferir(S, dano);
    log.push(`${i.n} acertou: ${dano} de dano${abs ? ` (${abs} no escudo)` : ''}.`);
    if (S.hp <= 0) break;
  }
  C.rodada++; C.log.push(...log); C.log = C.log.slice(-40);
  return { log, fim: S.hp <= 0 ? 'derrota' : null };
}
// Fecha o combate e devolve o texto que a IA vai narrar.
function encerrar(S, fim) {
  const C = S.combate, nomes = C.inimigos.map(i => i.n).join(', '), xp = fim === 'vitoria' ? C.inimigos.reduce((s, i) => s + num(i.xp), 0) : 0;
  const log = C.log.slice(-14).join(' '), niveis = ganharXp(S, xp);
  S.combate = null; S.escudo = 0; S.opcoes = [];
  if (fim === 'derrota') S.hp = Math.max(1, Math.round(hpMax(S) * .25));
  return { niveis, xp, t: { vitoria: `Venci o combate contra ${nomes}.`, fuga: `Fugi do combate contra ${nomes}.`, derrota: `Caí no combate contra ${nomes}.` }[fim],
    nota: `O COMBATE TERMINOU (${fim}). Rodadas: ${log}\n` + (fim === 'vitoria' ? `O jogador já recebeu ${xp} de XP; não dê XP de novo. Narre o golpe final e as consequências; pode haver espólio.` :
      fim === 'derrota' ? 'O jogador caiu, mas não morreu. Narre uma consequência séria (captura, resgate, perda, dívida) e siga a história.' : 'Narre a fuga e o que ficou para trás.') };
}
function usarItem(S, i) {
  const it = S.itens[i]; if (!it || it.t !== 'consumivel') return null;
  const h = S.hp, m = S.mp; S.hp += num(it.cura); S.mp += num(it.mana); ajustar(S);
  if (--it.qtd <= 0) S.itens.splice(i, 1);
  return `${it.n}: ${[S.hp - h && `+${S.hp - h} de vida`, S.mp - m && `+${S.mp - m} de mana`].filter(Boolean).join(', ') || 'usado'}.`;
}
function equipar(S, it) {
  const on = !it.eq;
  if (on && it.t !== 'acessorio') S.itens.forEach(o => { if (o.t === it.t) o.eq = false; });
  it.eq = on; ajustar(S);
}
const TIPOS_ITEM = ['arma', 'armadura', 'acessorio', 'consumivel', 'outro'];
const bonusLimpo = b => { const o = {}; for (const a in ATTRS) if (num(b?.[a])) o[a] = lim(num(b[a]), -999, 999); return o; };
const limparItem = i => ({ n: txt(i.n, 60) || 'Item', d: txt(i.d, 200), t: TIPOS_ITEM.includes(i.t) ? i.t : 'outro', atk: num(i.atk), def: num(i.def), cura: num(i.cura), mana: num(i.mana),
  b: bonusLimpo(i.b), qtd: Math.max(1, num(i.qtd, 1)), eq: !!i.eq });
const limparMagia = m => ({ n: txt(m.n, 60) || 'Magia', d: txt(m.d, 200), t: ['dano', 'cura', 'escudo'].includes(m.t) ? m.t : 'dano', poder: lim(num(m.poder, 8), 0, 99999), custo: lim(num(m.custo, 5), 0, 9999) });

// Aplica o bloco de mudanças da IA. mestre=true: ordem direta do jogador, sem teto.
function aplicar(S, j, mestre) {
  const av = []; if (!j || typeof j !== 'object') return av;
  const teto = (v, n) => mestre ? num(v) : lim(num(v), -n, n), rec = num(j.ouro), nv = S.nivel;
  const D = mestre && j.definir && typeof j.definir === 'object' ? j.definir : {};
  for (const k of ['nome', 'raca', 'classe', 'elemento', 'origem']) if (txt(D[k])) { S[k] = txt(D[k], 60); av.push(`${{ nome: 'Nome', raca: 'Raça', classe: 'Classe', elemento: 'Magia', origem: 'Origem' }[k]}: ${S[k]}`); }
  if (txt(D.mundo)) { S.mundo = txt(D.mundo, 4000); av.push('Mundo atualizado'); }
  if (txt(D.tom)) { S.adm.tom = txt(D.tom, 200); av.push(`Tom: ${S.adm.tom}`); }
  for (const a in ATTRS) if (D.attrs?.[a] != null) { S.attrs[a] = lim(num(D.attrs[a], S.attrs[a]), 1, 9999); av.push(`${ATTRS[a][0]}: ${S.attrs[a]}`); }
  if (D.nivel != null) { S.nivel = lim(num(D.nivel, S.nivel), 1, 999); S.xp = 0; av.push(`Nível: ${S.nivel}`); }
  for (const [k, r] of [['pontos', 'Pontos'], ['ouro', 'Ouro'], ['xp', 'XP']]) if (D[k] != null) { S[k] = Math.max(0, num(D[k], S[k])); av.push(`${r}: ${S[k]}`); }
  if (D.hpMax != null) { S.hpBonus += num(D.hpMax) - hpMax(S); S.hp = hpMax(S); av.push(`Vida máxima: ${hpMax(S)}`); }
  if (D.mpMax != null) { S.mpBonus += num(D.mpMax) - mpMax(S); S.mp = mpMax(S); av.push(`Mana máxima: ${mpMax(S)}`); }
  if (D.hp != null) { S.hp = num(D.hp, S.hp); av.push(`Vida: ${S.hp}`); }
  if (D.mp != null) { S.mp = num(D.mp, S.mp); av.push(`Mana: ${S.mp}`); }
  if (D.nivel != null && D.hp == null) { S.hp = hpMax(S); S.mp = mpMax(S); }

  if (j.descanso === true) { S.hp = hpMax(S); S.mp = mpMax(S); av.push('Vida e mana restauradas'); }
  const dh = teto(j.hp, Math.ceil(hpMax(S) * .6)), dm = teto(j.mp, mpMax(S));
  if (dh) { S.hp += dh; if (!mestre && S.hp < 1) S.hp = 1; av.push(`${sinal(dh)} de vida`); }
  if (dm) { S.mp += dm; av.push(`${sinal(dm)} de mana`); }
  if (rec) { const o = teto(rec, 50 + nv * 40); S.ouro += o; av.push(`${sinal(o)} de ouro`); }
  const xp = Math.max(0, teto(j.xp, 30 + nv * 25));
  if (xp) { const s = ganharXp(S, xp); av.push(`+${xp} XP`); if (s) av.push(`Nível ${S.nivel}! +${s * 3} pontos`); }
  for (const x of lista(j.itens_add).slice(0, 12)) {
    const it = limparItem(typeof x === 'string' ? { n: x } : x || {}), ja = S.itens.find(i => igual(i.n, it.n));
    if (ja && mestre) Object.assign(ja, it, { eq: ja.eq }); else if (ja) ja.qtd += it.qtd; else S.itens.push({ ...it, eq: false });
    av.push(`Item: ${it.n}${it.qtd > 1 ? ' ×' + it.qtd : ''}`);
  }
  for (const x of lista(j.itens_rem)) {
    const i = S.itens.findIndex(i => igual(i.n, x?.n ?? x)); if (i < 0) continue;
    av.push(`Perdeu: ${S.itens[i].n}`);
    if (!mestre && S.itens[i].qtd > 1) S.itens[i].qtd--; else S.itens.splice(i, 1);
  }
  for (const x of lista(j.magias_add).slice(0, 8)) {
    const m = limparMagia(x || {}), ja = S.magias.find(i => igual(i.n, m.n));
    if (!mestre) { m.poder = Math.min(m.poder, 12 + nv * 4); m.custo = Math.max(m.custo, 2); }
    if (ja) Object.assign(ja, m); else S.magias.push(m);
    S.magiaNova = false; av.push(`Magia: ${m.n}`);
  }
  for (const x of lista(j.magias_rem)) { const i = S.magias.findIndex(m => igual(m.n, x?.n ?? x)); if (i >= 0) av.push(`Esqueceu: ${S.magias.splice(i, 1)[0].n}`); }
  const junta = (dest, x, campos) => { const n = txt(x?.n, 80); if (!n) return; let o = dest.find(e => igual(e.n, n)); if (!o) dest.push(o = { n, ...clone(campos) }); return o; };
  for (const x of lista(j.npcs).slice(0, 12)) { const o = junta(S.npcs, x, { d: '', rel: 0 }); if (!o) continue; if (txt(x.d)) o.d = txt(x.d, 240); if (x.rel != null) o.rel = lim(num(x.rel), -100, 100); }
  for (const x of lista(j.missoes).slice(0, 8)) {
    const o = junta(S.missoes, x, { d: '', s: '' }); if (!o) continue;
    if (txt(x.d)) o.d = txt(x.d, 300);
    const s = ['ativa', 'concluida', 'falhou'].includes(x.s) ? x.s : o.s || 'ativa';
    if (s !== o.s) { o.s = s; av.push(`${{ ativa: 'Nova missão', concluida: 'Missão concluída', falhou: 'Missão falhou' }[s]}: ${o.n}`); }
  }
  if (mestre) {
    for (const x of lista(j.npcs_rem)) S.npcs = S.npcs.filter(e => !igual(e.n, x?.n ?? x));
    for (const x of lista(j.missoes_rem)) S.missoes = S.missoes.filter(e => !igual(e.n, x?.n ?? x));
    for (const x of lista(j.diretrizes_add)) if (txt(x)) { S.diretrizes.push(txt(x, 400)); av.push('Nova regra da história'); }
    for (const x of lista(j.diretrizes_rem)) S.diretrizes = S.diretrizes.filter(e => !igual(e, x));
  }
  for (const x of lista(j.fatos).slice(0, 4)) if (txt(x)) S.fatos.push(txt(x, 240));
  S.fatos = S.fatos.slice(-60);
  if (txt(j.resumo)) { S.resumo = txt(j.resumo, 3500); S.resumidoEm = S.turno; }
  if (txt(j.local)) S.local = txt(j.local, 60);
  if (txt(j.quando)) S.quando = txt(j.quando, 40);
  if (CENAS.includes(j.cena)) S.cena = j.cena;
  const ops = lista(j.opcoes).map(o => typeof o === 'string' ? { t: txt(o, 120) } : { t: txt(o?.t, 120), a: ATTRS[o?.a] ? o.a : null, dif: lim(num(o?.dif, 12), 5, 30) }).filter(o => o.t).slice(0, 4);
  if (ops.length) S.opcoes = ops; else if (!mestre) S.opcoes = [];
  if (S.combate) for (const x of lista(j.dano_inimigos)) {
    const i = vivos(S).find(i => igual(i.n, x?.n)); if (!i) continue;
    const n = Math.max(0, mestre ? num(x.dano) : Math.min(num(x.dano), 20 + nv * 8)); i.hp = Math.max(0, i.hp - n); av.push(`${n} de dano em ${i.n}`);
  }
  if (S.combate && j.fim_combate === true) { S.combate = null; S.escudo = 0; }
  const ini = lista(j.inimigos).filter(x => x && typeof x === 'object').slice(0, 5).map(limparInimigo);
  if (ini.length) {
    const usados = new Set((S.combate?.inimigos || []).map(i => i.n));
    for (const i of ini) { const b = i.n; for (let k = 2; usados.has(i.n); k++) i.n = `${b} ${k}`; usados.add(i.n); }
    if (S.combate) S.combate.inimigos.push(...ini); else { S.combate = { inimigos: ini, rodada: 1, log: [], dado: 0 }; av.push('Combate!'); }
  }
  ajustar(S);
  return av;
}
// Separa a narração do bloco de dados.
const MARCA = '@@@';
function separar(t) {
  const i = t.indexOf(MARCA), prosa = (i < 0 ? t : t.slice(0, i)).replace(/@{1,2}$/, '').trim();
  let j = null;
  if (i >= 0) { const r = t.slice(i + 3), a = r.indexOf('{'), b = r.lastIndexOf('}'); try { j = JSON.parse(r.slice(a, b + 1)); } catch { } }
  return { prosa, j };
}

function montarPrompt(S, ultimos, acao, tipo, teste, dado) {
  const mestre = tipo === 'mestre', C = S.combate, L = S.nivel;
  const ficha = { nome: S.nome, raca: `${S.raca}. ${S.racaD}`, classe: `${S.classe}. ${S.classeD}`, magia: S.elemento, grimorio: `${S.folhas} folhas`, origem: S.origem, passado: S.passado, nivel: L, xp: `${S.xp}/${xpProx(S)}`,
    vida: `${S.hp}/${hpMax(S)}`, mana: `${S.mp}/${mpMax(S)}`, ouro: S.ouro, pontos: S.pontos, atributos: S.attrs,
    itens: S.itens.map(i => `${i.n} (${i.t}${i.eq ? ', equipado' : ''}, ×${i.qtd})`), magias: S.magias.map(m => `${m.n} (${m.t}, poder ${m.poder}, custo ${m.custo})`) };
  const tam = { curta: '1 a 2 parágrafos curtos', media: '2 a 3 parágrafos curtos', longa: '4 a 6 parágrafos' }[S.adm.tam] || '2 a 3 parágrafos curtos';
  const esquema = `{"opcoes":[{"t":"ação em até 10 palavras","a":"AGI","dif":12},{"t":"ação sem risco"}],
"hp":0,"mp":0,"xp":0,"ouro":0,"descanso":false,
"itens_add":[{"n":"","d":"","t":"arma|armadura|acessorio|consumivel|outro","atk":0,"def":0,"cura":0,"mana":0,"b":{"FOR":1},"qtd":1}],"itens_rem":["nome"],
"magias_add":[{"n":"","d":"","t":"dano|cura|escudo","poder":10,"custo":6}],
"inimigos":[{"n":"","tipo":"${TIPOS_INIMIGO.join('|')}","hp":${20 + L * 7},"atk":${2 + Math.floor(L / 2)},"def":${10 + Math.floor(L / 2)},"xp":${15 + L * 6}}],"dano_inimigos":[{"n":"nome","dano":5}],"fim_combate":false,
"npcs":[{"n":"","d":"quem é, em uma frase","rel":0}],"missoes":[{"n":"","d":"","s":"ativa|concluida|falhou"}],
"fatos":["algo que precisa ser lembrado"],"local":"","quando":"","cena":"${CENAS.join('|')}","resumo":""}`;
  const ctx = `MUNDO\n${S.mundo}\n\nREGRAS DO JOGADOR (valem acima de tudo na história)\n${S.diretrizes.map(x => '- ' + x).join('\n') || '- nenhuma'}\n
FICHA\n${JSON.stringify(ficha)}\n
ONDE: ${S.local}. QUANDO: ${S.quando || 'não definido'}.
PESSOAS: ${JSON.stringify(S.npcs.slice(-30))}
MISSÕES: ${JSON.stringify(S.missoes.slice(-15))}
FATOS: ${S.fatos.join(' | ') || 'nenhum'}
RESUMO ATÉ AQUI: ${S.resumo || 'a história está começando'}
${C ? `EM COMBATE, rodada ${C.rodada}. Inimigos: ${JSON.stringify(vivos(S))}. Últimos golpes: ${C.log.slice(-6).join(' ')}` : 'Fora de combate.'}

ÚLTIMOS TURNOS
${ultimos.map(t => `[${t.k === 'mestre' ? 'pedido ao mestre' : 'jogador'}] ${t.a}\n[narrador] ${t.p}`).join('\n\n') || '(nenhum)'}`;
  const formato = `FORMATO DA RESPOSTA: primeiro o texto, sem markdown e sem títulos. Depois uma linha só com ${MARCA} e, em seguida, um único objeto JSON. Inclua no JSON só os campos que mudam. Modelo:\n${esquema}`;
  if (mestre) return `Você é o mestre de um RPG de texto em português do Brasil. Agora o jogador fala com você FORA do personagem. Ele é o dono e administrador do jogo: pode mudar qualquer coisa na história, no mundo e na ficha. Faça o que ele pede, sem negociar nem impor custo, e responda em 1 a 4 frases, dizendo o que mudou. Se for uma pergunta, responda sem mudar nada. Não avance a história, a não ser que ele peça; se pedir uma cena, escreva a cena.

${formato}
Neste modo valem também: "definir":{"nome":"","raca":"","classe":"","elemento":"","origem":"","nivel":1,"xp":0,"hp":0,"mp":0,"hpMax":0,"mpMax":0,"ouro":0,"pontos":0,"attrs":{"FOR":0,"AGI":0,"VIT":0,"MAG":0,"CON":0,"CAR":0},"mundo":"texto completo do mundo","tom":""} para valores exatos, e "magias_rem", "npcs_rem", "missoes_rem", "diretrizes_add", "diretrizes_rem" (listas de textos). Use "diretrizes_add" quando ele pedir algo que deve valer daqui para a frente. Se o pedido muda a situação atual, mande novas "opcoes".

${ctx}

PEDIDO DO JOGADOR AO MESTRE:
${acao}`;
  const faltaResumo = S.turno - S.resumidoEm >= 7;
  return `Você é o narrador de um RPG de texto por turnos em português do Brasil. O jogador controla só ${S.nome}; você controla o resto do mundo.

COMO NARRAR
- Segunda pessoa, presente, ${tam}. Tom: ${S.adm.tom}. Cenas concretas, falas com travessão, personagens com vontade própria.
- Nunca decida falas, sentimentos ou ações importantes do protagonista. Pare num ponto em que ele precise agir.
- Ações têm consequência. Falhar abre um problema novo, não trava a história. Faça a trama andar a cada turno e retome pessoas e fatos antigos.
- Não cite números de regra no texto. Não repita o que o jogador acabou de ler.

REGRAS
- O jogo já rolou os dados; aceite o resultado informado.
- "opcoes": 3 ações diferentes entre si. Se a ação tem risco, dê o atributo "a" (FOR, AGI, MAG, CON ou CAR) e a dificuldade "dif" (8 fácil, 12 média, 16 difícil, 20 heroica). Sem risco, omita os dois.
- "xp": 5 a ${15 + L * 5} por avanço real, 0 em conversa simples. "hp" e "mp" são variações (negativo é perda). Recompensas modestas.
- Para começar uma luta, narre até o primeiro golpe e mande "inimigos" (1 a 3, perto dos valores do modelo; chefes até o triplo de vida). O jogo resolve a luta, então não narre o desfecho nem mande opções. Lute só quando a história pedir.
- ${C ? 'O jogador tentou algo criativo no meio da luta. Narre só essa ação e a reação dos inimigos. Use "dano_inimigos" e "hp" para o efeito, ou "fim_combate":true se a luta acabou por outro meio. Não mande "inimigos" de novo, a não ser que cheguem reforços.' : 'Use "inimigos" só para uma luta que começa agora.'}
- Registre em "npcs" quem aparecer com nome (rel de -100 a 100), em "missoes" os objetivos, e em "fatos" só o que importa mais tarde.${S.magiaNova && !C ? '\n- O grimório ganhou uma página nova: faça uma magia despertar neste turno e mande-a em "magias_add", ligada à magia ' + S.elemento + '.' : ''}${faltaResumo ? '\n- Neste turno, mande também "resumo": toda a história até aqui em até 250 palavras, juntando o resumo antigo com os últimos turnos.' : ''}

${formato}

${ctx}

AÇÃO DO JOGADOR AGORA:
${acao}${teste ? `\nRESULTADO DO TESTE de ${ATTRS[teste.a][0]}: ${teste.ok ? 'SUCESSO' : 'FALHA'}${teste.dado === 20 ? ' CRÍTICO, algo extraordinário' : teste.dado === 1 ? ' CRÍTICA, algo dá muito errado' : ''} (${teste.total} contra ${teste.dif}).` : dado ? `\nSe essa ação tiver risco, escolha o atributo e a dificuldade justa e compare com o total já rolado: ${Object.keys(ATTRS).map(a => `${a} ${dado + mod(S, a) + prof(S)}`).join(', ')}. Total igual ou maior que a dificuldade é sucesso.${S.adm.sempre ? ' O jogador ligou o modo em que sempre tem sucesso.' : dado === 20 ? ' Foi um 20 natural: sucesso extraordinário.' : dado === 1 ? ' Foi um 1 natural: falha.' : ''} Se não houver risco, ignore.` : ''}`;
}
if (typeof module !== 'undefined') module.exports = { novaFicha, rodada, encerrar, aplicar, separar, montarPrompt, testar, hpMax, mpMax, ganharXp, clone, vivos, usarItem, equipar };
