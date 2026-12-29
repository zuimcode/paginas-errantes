// Runas: pedras gravadas que se encaixam nas cinco armaduras (chapéu, manto, calça, luvas e botas) e mudam o jeito de lutar.
// S.runas guarda as soltas, {tipo: [quantidade por raridade]}; a peça guarda as encaixadas em ru, [[tipo, raridade] ou null].
// Aqui também ficam a evolução das peças até maisMax, a queda de equipamentos e os números de tudo isso (regras do mundo).
const PECAS_RUNA = ['chapeu', 'manto', 'calca', 'luvas', 'botas'], FORCA_RAR = [1, 1.5, 2, 2.6, 3.3, 4];
const rn = (n, cor, dom, v, d, pro) => ({ n, cor, dom, v, d, pro });
// d: {v} vira o número da raridade
DADOS.runas = {
  brasa: rn('Pegada em Brasa', '#ff7a2f', 'brasa', 6, 'Correndo, você deixa brasas no chão. Quem pisa leva {v}% do seu dano a cada meio segundo.', 'Correr em volta dos inimigos'),
  fio: rn('Fio Solto', '#ffe14a', 'fio', 14, 'Seus golpes soltam um fio de luz que salta para até 2 inimigos por perto e causa {v}% do seu dano.', 'Lutar contra grupos'),
  nodoa: rn('Nódoa Viva', '#c65bff', 'nodoa', 25, 'Inimigo derrotado explode em tinta e causa {v}% do seu dano em volta. Uma explosão pode puxar outra.', 'Lutar contra grupos'),
  selo: rn('Selo Aceso', '#5ac8ff', 'selo', 12, 'Cada magia solta também oito faíscas em volta de você, com {v}% do seu dano cada.', 'Usar muitas magias'),
  lua: rn('Lua de Bolso', '#c9d6ff', 'lua', 6, 'Luas pequenas giram à sua volta e causam {v}% do seu dano em quem encosta. Rara tem duas; lendária, três.', 'Lutar de perto'),
  casca: rn('Casca de Noz', '#b98a5a', 'casca', 4, 'Dez segundos sem levar golpe formam um escudo de {v}% da sua vida.', 'Desviar bem'),
  risco: rn('Décimo Risco', '#ff4a6a', 'risco', 40, 'O décimo golpe seguido no mesmo inimigo abre um corte de {v}% do seu dano.', 'Insistir em um alvo só'),
  final: rn('Frase Final', '#f2f2f2', 'final', 5, 'Inimigos com menos de 30% da vida levam {v}% a mais de dano.', 'Terminar lutas longas'),
  geada: rn('Página Gelada', '#8fdcff', 'geada', 3, 'Seus golpes deixam o inimigo lento e têm {v}% de chance de congelá-lo por 1 segundo. Chefe só fica lento.', 'Manter distância'),
  bolso: rn('Bolso Fundo', '#ffd23f', 'bolso', .3, 'Os achados vêm de mais longe até você, e cada ouro pego cura {v}% da sua vida.', 'Explorar sem parar'),
  gole: rn('Gole Duplo', '#ff8fb0', 'gole', 6, 'Beber uma poção empurra quem está perto e deixa seus ataques {v}% mais rápidos por 6 segundos.', 'Beber na hora certa'),
  falso: rn('Passo Falso', '#9ff0d0', 'falso', .15, 'Ao levar um golpe, nada mais acerta você por {v} s e você corre 40% mais por 2 segundos. Volta em 9 segundos.', 'Escapar de cercos'),
  ourico: rn('Ouriço', '#7fd06a', 'ourico', 30, 'Levar um golpe solta espinhos que causam {v}% do seu dano em volta.', 'Aguentar na frente'),
  fina: rn('Folha Fina', '#e05050', 'fina', 4, 'Quanto menos vida, mais dano: até {v}% a mais com a vida no fim.', 'Lutar no limite'),
  parada: rn('Tinta Parada', '#6a7fe0', 'parada', 4, 'Parado por quase um segundo, você causa {v}% a mais de dano até andar.', 'Achar um lugar e ficar'),
  impeto: rn('Vento nas Costas', '#a8e6b4', 'impeto', 3, 'Dois segundos sem parar de correr deixam seus ataques {v}% mais rápidos.', 'Nunca parar'),
  fome: rn('Fome de Tinta', '#8a5ad0', 'fome', .08, 'Cada inimigo derrotado adianta todas as suas magias em {v} s.', 'Usar muitas magias'),
  caca: rn('Caça Grande', '#ffb938', 'caca', 3, 'Chefes levam {v}% a mais de dano.', 'Caçar chefes'),
  cercado: rn('Cercado', '#d08a4a', 'cercado', 1, 'Cada inimigo por perto, até cinco, dá {v}% de dano e de defesa.', 'Entrar no meio do grupo'),
  dedo: rn('Dedo de Ouro', '#fff2a8', 'dedo', 5, 'Você acha {v}% mais runas e {v}% mais ouro.', 'Caçar runas'),
  folego: rn('Último Fôlego', '#fbf7ea', 'folego', 5, 'O golpe que derrubaria você não derruba: você fica com {v}% da vida. Volta em 150 segundos.', 'Lutas difíceis'),
  quinta: rn('Quinta Linha', '#4fd0c0', 'quinta', 25, 'A cada cinco ataques comuns, sai uma lâmina que atravessa tudo com {v}% do seu dano.', 'Atacar sem parar'),
  coleira: rn('Coleira Viva', '#ff9a5a', 'coleira', 8, 'Seus pets ficam {v}% mais fortes.', 'Lutar com pets'),
  mare: rn('Maré de Tinta', '#3f8fd6', 'mare', 4, 'Cada magia tem {v}% de chance de devolver a mana gasta e metade da espera.', 'Usar muitas magias'),
};
DADOS.espacosRuna = Object.fromEntries([['Comum', '0'], ['Incomum', '0, 10'], ['Rara', '0, 8, 15'], ['Épica', '0, 6, 12, 20'], ['Lendária', '0, 5, 10, 18, 25'], ['Mítica', '0, 5, 10, 16, 23, 30']].map(([n, m], i) => ['r' + i, { n, m }]));
Object.assign(DADOS.regras, { maisMax: 30, maisBaixo: 10, maisAlto: 6, runaFusao: 3, runaTeto: 45, runaMitica: 800,
  runaChefe: 12, runaMasmorra: 22, runaCampo: 40, runaTorre: 20, runaExp: 30, runaArca: 5, runaBau: 8, runaCovil: 50, runaRaid: 100, runaMundial: 100, fagulhaNv: 300, fagulha: 35,
  eqIni: 1.6, eqChefe: 35, eqMasmorra: 60, eqBau: 100, eqRaro: 1, eqUnico: 8 });
DADOS.materiais.fagulha = { n: 'Fagulha de Têmpera', arte: 'm_fagulha', cor: '#ff9a3c', valor: 3000, rar: 4, pesca: '', d: 'Um pedaço de fogo que não apaga. Só ela leva um equipamento além do +15, na Forja Real. Cai de chefes de nível 300 para cima.' };
Object.assign(SPR, { m_fagulha: g('....w.... ....b.... ...bwb... ..bbwbb.. .bbwwwbb. bbwwcwwbb .bbwwwbb. ..bbwbb.. ...bbb... ....b....', '#ffd23f', { cheio: 1 }) });

/* espaços e contas */
const eRunavel = i => !!i && PECAS_RUNA.includes(i.t), listaEspacos = rar => String(W.espacosRuna['r' + lim(int(rar), 0, 5)]?.m ?? '').split(/[^0-9]+/).filter(Boolean).map(Number).sort((a, b) => a - b).slice(0, 6);
const rarPeca = i => conjDe(i) ? 5 : i.rar, espacosDe = i => eRunavel(i) ? listaEspacos(rarPeca(i)) : [], abertosDe = i => espacosDe(i).filter(m => num(i.mais) >= m).length, runasDe = i => (i?.ru || []).filter(r => r && W.runas[r[0]]);
const valorRuna = (k, rar) => num(W.runas[k]?.v) * FORCA_RAR[lim(int(rar), 0, 5)], nuRuna = v => (Math.round(v * (v < 2 ? 100 : 10)) / (v < 2 ? 100 : 10)).toLocaleString('pt-BR');
const textoRuna = (k, rar) => String(W.runas[k]?.d || '').replaceAll('{v}', nuRuna(valorRuna(k, rar))), nomeRuna = (k, rar) => `${W.runas[k].n} (${RARIDADES[rar][0].toLowerCase()})`, corRuna = rar => rar === 5 ? COR_MITICO : RARIDADES[rar][1], txtRuna = rar => rar === 5 ? TXT_MITICO : RARIDADES[rar][1];
// a mesma runa em mais de uma peça: a mais forte vale inteira, a segunda metade, a terceira um quarto
let contaRu = { l: [], v: {}, r: {} }; const refazRunas = () => { contaRu.l = []; };
function contaRunas() {
  const l = contaRu.l; let igualzinho = l.length === 11 && l[10] === S; for (let i = 0; i < 5; i++) { const e = S.eq[PECAS_RUNA[i]]; if (l[i * 2] !== e || l[i * 2 + 1] !== e?.ru) igualzinho = false; } if (igualzinho) return contaRu;
  const novo = { l: [], v: {}, r: {} }, por = {}; for (const t of PECAS_RUNA) { const e = S.eq[t]; novo.l.push(e, e?.ru); const n = e ? abertosDe(e) : 0; (e?.ru || []).slice(0, n).forEach(r => { if (r && W.runas[r[0]]) { const d = W.runas[r[0]].dom; (por[d] ||= []).push(valorRuna(...r)); novo.r[d] = Math.max(novo.r[d] ?? 0, r[1]); } }); } novo.l.push(S);
  for (const d in por) novo.v[d] = por[d].sort((a, b) => b - a).slice(0, 3).reduce((s, v, i) => s + v / 2 ** i, 0); return contaRu = novo;
}
const runaEf = d => S?.eq ? num(contaRunas().v[d]) : 0, temRuna = d => runaEf(d) > 0, novaRu = () => ({ calma: 0, parado: 0, corre: 0, falso: 0, veloz: 0, gole: 0, folego: 0, fio: 0, selo: 0, ourico: 0, risco: 0, golpes: 0, alvo: null, conta: 0, brasas: [], pinga: 0, fila: [], perto: 0, tp: 0 });
J.ru = novaRu();
const pertoRuna = () => { const n = J.ru; if (J.t - n.tp > .25 || J.t < n.tp) { n.tp = J.t; n.perto = Math.min(5, perto(J.p.x, J.p.y, 85).length); } return n.perto; };
function bonusRuna(k) {
  if (!S?.eq || !J.p || J.vitrine) return 0; const n = J.ru; switch (k) {
    case 'ritmo': return (n.gole > 0 ? runaEf('gole') / 100 : 0) + (n.corre > 2 ? runaEf('impeto') / 100 : 0);
    case 'vel': return n.veloz > 0 ? .4 : 0; case 'def': return temRuna('cercado') ? runaEf('cercado') / 100 * pertoRuna() : 0; case 'ouro': return runaEf('dedo') / 100;
  } return 0;
}

/* ganchos da luta */
function runaGolpe(e) { // soma o que vale agora, com teto, para a luta não perder a graça
  if (!contaRunas().l.some(Array.isArray)) return 1; const n = J.ru; let b = 0; if (e.hp < e.max * .3) b += runaEf('final'); if (e.chefe) b += runaEf('caca'); if (temRuna('cercado')) b += runaEf('cercado') * pertoRuna(); if (temRuna('fina')) b += runaEf('fina') * (1 - lim(S.hp / hpMax(), 0, 1)); if (n.parado > .8) b += runaEf('parada'); return 1 + Math.min(b, W.regras.runaTeto) / 100;
}
const danoRuna = (e, v, cor) => ferir(e, v / 100, { runa: true, quieto: true, cor });
function runaAcerto(e, o) { // só golpes seus: nem pets, nem queimadura, nem outra runa
  if (o.runa || o.quieto || o.fixo != null) return; const n = J.ru;
  if (temRuna('fio') && n.fio <= 0) { const l = perto(e.x, e.y, 80).filter(x => x !== e && !x.morto).slice(0, 2); if (l.length) { n.fio = .35; for (const x of l) { zona({ tipo: 'fio', x: e.x, y: e.y, x2: x.x, y2: x.y, dur: .16, cor: '#ffe14a' }); danoRuna(x, runaEf('fio'), '#ffe14a'); } } }
  if (temRuna('geada') && !e.morto) { e.frio = Math.max(e.frio || 0, 1.5); if (!e.chefe && !(e.geloR > J.t) && Math.random() * 100 < runaEf('geada')) { e.geloR = J.t + 4; e.tonto = Math.max(e.tonto || 0, 1); faisca(e.x, e.y, '#8fdcff', 10, 50); } }
  if (temRuna('risco')) { if (n.alvo !== e) { n.alvo = e; n.golpes = 0; } if (++n.golpes >= 10 && n.risco <= 0) { n.golpes = 0; n.risco = 1.5; if (!e.morto && e.hp > 0) { zona({ tipo: 'onda', x: e.x, y: e.y, r: e.r + 14, dur: .3, cor: '#ff4a6a' }); numero(e.x, e.y - e.r - 14, 'Risco!', '#ff8aa0', 1.1); danoRuna(e, runaEf('risco'), '#ff4a6a'); } } }
}
function runaMorte(e) {
  const n = J.ru; if (n.alvo === e) { n.alvo = null; n.golpes = 0; } if (e.pouco) return; if (temRuna('fome')) for (let i = 0; i < J.p.cd.length; i++) J.p.cd[i] = Math.max(0, J.p.cd[i] - runaEf('fome'));
  if (temRuna('nodoa') && n.fila.length < 12) n.fila.push({ x: e.x, y: e.y, t: .12 });
}
function runaFerida() {
  const n = J.ru, p = J.p; n.calma = 0; if (temRuna('falso') && n.falso <= 0) { n.falso = 9; n.veloz = 2; p.inv = Math.max(p.inv, runaEf('falso')); faisca(p.x, p.y, '#9ff0d0', 14, 60); }
  if (temRuna('ourico') && n.ourico <= 0) { n.ourico = .5; zona({ tipo: 'onda', x: p.x, y: p.y, r: 50, dur: .35, cor: '#7fd06a' }); for (const e of perto(p.x, p.y, 50)) danoRuna(e, runaEf('ourico'), '#7fd06a'); }
}
function runaSalva() { const n = J.ru; if (!temRuna('folego') || n.folego > 0) return false; n.folego = 150; S.hp = Math.max(1, hpMax() * Math.min(1, runaEf('folego') / 100)); J.p.inv = 2; zona({ tipo: 'onda', segue: true, r: 70, dur: .6, cor: '#fbf7ea' }); Som.toca('cura'); toast(`${W.runas.folego?.n || 'Uma runa'} segurou você.`); return true; }
function runaMagia(m, i, antes) {
  const n = J.ru, p = J.p; if (temRuna('selo') && n.selo <= 0) { n.selo = .5; for (let k = 0; k < 8; k++) tiro({ a: k * TAU / 8 + J.t, v: 140, vida: .7, r: 4, fura: 1, d: runaEf('selo') / 100, runa: true, cor: '#5ac8ff' }); }
  if (temRuna('mare') && Math.random() * 100 < runaEf('mare')) { S.mp = Math.min(mpMax(), Math.max(S.mp, antes)); p.cd[i] *= .5; numero(p.x, p.y - 26, 'Maré!', '#8fd0ff', 1.1); }
}
function runaAtaque(a) { const n = J.ru; if (!temRuna('quinta') || ++n.conta < 5) return; n.conta = 0; tiro({ a, v: 200, vida: .8, r: 9, fura: 9, d: runaEf('quinta') / 100, runa: true, forma: 'lua', cor: '#4fd0c0' }); }
function runaPocao() { podPocao(); if (!temRuna('gole')) return; const p = J.p; J.ru.gole = 6; zona({ tipo: 'onda', x: p.x, y: p.y, r: 70, dur: .4, cor: '#ff8fb0' }); for (const e of perto(p.x, p.y, 70)) if (!e.chefe) { const a = Math.atan2(e.y - p.y, e.x - p.x); e.kx += Math.cos(a) * 260; e.ky += Math.sin(a) * 260; } }
const luasRuna = () => temRuna('lua') ? 1 + Math.floor(num(contaRunas().r.lua) / 2) : 0, posLua = (i, n) => { const a = J.t * 2.6 + i * TAU / n; return { x: J.p.x + Math.cos(a) * 34, y: J.p.y - 2 + Math.sin(a) * 26 }; };
function runaPasso(dt) {
  const n = J.ru, p = J.p; for (const k of ['falso', 'veloz', 'gole', 'fio', 'selo', 'ourico', 'risco']) if (n[k] > 0) n[k] -= dt; if (n.folego > 0 && (n.folego -= dt) <= 0) toast('Último Fôlego: pronto de novo.');
  if (J.andando != null) { n.corre += dt; n.parado = 0; } else { n.corre = 0; n.parado += dt; } n.calma += dt; if (naCidade(p.x, p.y)) { n.brasas = []; n.fila = []; return; }
  if (temRuna('casca') && n.calma >= 10 && !(p.escudo > 0)) { n.calma = 0; ganharEscudo(hpMax() * runaEf('casca') / 100, 9999); faisca(p.x, p.y, '#e0b080', 12, 50); }
  if (temRuna('brasa')) { if (J.andando != null && (n.pinga -= dt) <= 0 && !voa()) { n.pinga = .16; n.brasas.push({ x: p.x, y: p.y + 7, t: 1.8 }); if (n.brasas.length > 12) n.brasas.shift(); } } else if (n.brasas.length) n.brasas = [];
  if (n.brasas.length) { for (const b of n.brasas) b.t -= dt; n.brasas = n.brasas.filter(b => b.t > 0); for (const e of J.ini) if (!e.fora && !e.morto && !(e.brasaR > J.t) && n.brasas.some(b => Math.hypot(b.x - e.x, b.y - e.y) < e.r + 9)) { e.brasaR = J.t + .5; danoRuna(e, runaEf('brasa'), '#ff7a2f'); } }
  const nl = luasRuna(); if (nl) for (let i = 0; i < nl; i++) { const o = posLua(i, nl); for (const e of perto(o.x, o.y, 7)) if (!e.morto && !(e.luaR > J.t)) { e.luaR = J.t + .5; danoRuna(e, runaEf('lua'), '#c9d6ff'); } }
  if (n.fila.length) { for (const c of n.fila) if ((c.t -= dt) <= 0) { c.fim = true; zona({ tipo: 'onda', x: c.x, y: c.y, r: 46, dur: .35, cor: '#c65bff' }); for (const e of perto(c.x, c.y, 46)) if (!e.morto) danoRuna(e, runaEf('nodoa'), '#c65bff'); } n.fila = n.fila.filter(c => !c.fim); }
}
const runaOuro = () => { podOuro(); if (temRuna('bolso')) S.hp = Math.min(hpMax(), S.hp + hpMax() * runaEf('bolso') / 100); }, imaRuna = () => temRuna('bolso') ? 60 + 25 * num(contaRunas().r.bolso) : 0;
function auraRunas(q, frente) {
  const n = J.ru, nl = luasRuna(); if (!frente) { for (const b of n.brasas) { q.globalAlpha = Math.min(1, b.t) * .9; q.fillStyle = TINTA; q.beginPath(); q.ellipse(b.x, b.y, 7, 3.6, 0, 0, TAU); q.fill(); q.fillStyle = '#ff7a2f'; q.beginPath(); q.ellipse(b.x, b.y, 5.6, 2.6, 0, 0, TAU); q.fill(); q.fillStyle = '#ffe14a'; q.fillRect(b.x - 1.5, b.y - 1 - Math.abs(Math.sin(J.t * 7 + b.x)) * 3, 3, 3); } q.globalAlpha = 1; }
  for (let i = 0; i < nl; i++) { const o = posLua(i, nl); if (o.y > J.p.y !== frente) continue; q.fillStyle = TINTA; q.beginPath(); q.arc(o.x, o.y, 5, 0, TAU); q.fill(); q.fillStyle = '#c9d6ff'; q.beginPath(); q.arc(o.x, o.y, 3.8, 0, TAU); q.fill(); q.fillStyle = '#ffffff'; q.fillRect(o.x - 2, o.y - 2, 1.6, 1.6); }
}

/* onde as runas aparecem */
const tetoRuna = nv => nv < 60 ? 1 : nv < 200 ? 2 : nv < 400 ? 3 : nv < W.regras.runaMitica ? 4 : 5;
function rarRuna(bom, nv) { const r = Math.random() / ((1 + bom) * Math.min(1.5, Math.sqrt(bonus('sorte')))); return Math.min(tetoRuna(nv), r < .003 ? 5 : r < .018 ? 4 : r < .075 ? 3 : r < .22 ? 2 : r < .52 ? 1 : 0); }
const FONTES_RUNA = { chefe: ['Chefes do caminho', 0], masmorra: ['Chefe de masmorra', .3], campo: ['Guardiões e chefes de campo', .8], torre: ['Chefes da torre', .5], exp: ['Chefes das expedições', 1], arca: ['Arcas das expedições', .5], bau: ['Baús guardados e de chefe', .2], covil: ['Fim de caverna e masmorra de expedição', 1.5], raid: ['Raids', 3], mundial: ['Chefes mundiais', 2.5] };
const regraFonte = f => 'runa' + f[0].toUpperCase() + f.slice(1);
function soltaRuna(fonte, nv, x, y) { // chance acima de 100 garante uma e tenta outra
  const l = Object.keys(W.runas); if (!l.length) return 0; let c = num(W.regras[regraFonte(fonte)]) / 100 * Math.min(1.5, Math.sqrt(bonus('sorte'))) * (1 + runaEf('dedo') / 100), n = 0; for (; c > 0 && n < 5; c--) if (Math.random() < c) { n++; const bom = FONTES_RUNA[fonte][1] + (fonte === 'torre' ? Math.min(1.5, num(J.m.torre?.f) / 300) : 0); J.chao.push({ k: 'runa', r: [sorteio(l), rarRuna(bom, nv)], x: x + entre(-16, 16), y: y + entre(-6, 18), t: 0 }); } return n;
}
function soltaFagulha(nv, x, y, q = 1, certo) { if (nv < W.regras.fagulhaNv || !W.materiais.fagulha || !certo && Math.random() * 100 >= W.regras.fagulha * Math.min(1.5, Math.sqrt(bonus('sorte')))) return; J.chao.push({ k: 'item', i: criarMat('fagulha', q + (nv >= 1500)), x: x + entre(-12, 12), y: y + entre(0, 16), t: 0 }); }
function runaChefe(e) { const f = e.mundial ? 'mundial' : J.m.torre ? 'torre' : J.m.exp ? e.sala?.chefe && J.m.covil ? 'covil' : 'exp' : e.campo || e.guarda != null ? 'campo' : J.m.tipo === 'masmorra' && e.sala?.chefe ? 'masmorra' : 'chefe'; soltaRuna(f, e.nv, e.x, e.y); soltaFagulha(e.nv, e.x, e.y, e.mundial ? 4 : f === 'covil' ? 2 : 1, e.mundial); }
const contaSolta = (k, rar) => int(S.runas[k]?.[rar]); function somaRuna(k, rar, n = 1) { const l = S.runas[k] ||= [0, 0, 0, 0, 0, 0]; l[rar] = Math.max(0, int(l[rar]) + n); if (!l.some(Boolean)) delete S.runas[k]; if (n > 0) S.runaViu[k] = Math.max(int(S.runaViu[k], -1), rar); }
function pegaRuna(c) { const nova = S.runaViu[c.r[0]] == null, primeira = !Object.keys(S.runaViu).length; somaRuna(...c.r); const [k, rar] = c.r; numero(J.p.x, J.p.y - 22, 'Runa: ' + W.runas[k].n, txtRuna(rar), 1); Som.toca(rar > 2 ? 'nivel' : 'item'); if (rar > 3) letreiro('Runa ' + RARIDADES[rar][0].toLowerCase(), W.runas[k].n); else if (primeira) toast('Sua primeira runa! Na Mochila, toque em Runas para encaixar em uma armadura.'); else if (nova) toast(`Runa nova: ${W.runas[k].n}.`); if (!J.novo) { J.novo = true; hudTudo(); } }

/* queda de equipamentos: a sorte ajuda, mas pela raiz, para continuar raro */
const sorteEq = q => Math.min(2.5, Math.sqrt(Math.max(0, q)));
const cai = (chance, q = 1) => Math.random() * 100 < num(chance) * sorteEq(q);
function rarEquip(bom = 0) { const r = Math.random() / ((1 + (S ? curva(attr('sorte'), 200) * .002 : 0) + bom * .5) * (S ? Math.sqrt(bonus('sorte')) : 1) * Math.max(.01, num(W.regras.eqRaro, 1))); return r < .003 ? 4 : r < .02 ? 3 : r < .09 ? 2 : r < .34 ? 1 : 0; }

/* evolução */
const maisMax = () => W.regras.maisMax, passoMais = m => 1 + (m < 15 ? W.regras.maisBaixo : W.regras.maisAlto) / 100; // cada nível multiplica o anterior, então os últimos são os que mais somam
function custoEvolui(i) { const m = num(i.mais), c = { ouro: custoMelhora(i), p: {} }; if (m < 10) return c; c.ouro = Math.round(c.ouro * 5 * 1.1 ** Math.max(0, m - 14)); c.p = { nucleo: 4 + (m - 10) * 3, gema: 1 + m - 10 }; if (m >= 15) { c.p.fagulha = 1 + Math.round((m - 15) / 2); c.p.nucleo = 16 + (m - 14) * 2; c.p.gema = 5 + Math.round((m - 14) / 2); } for (const k in c.p) if (!W.materiais[k]) delete c.p[k]; return c; }
const proximoEspaco = i => espacosDe(i).find(m => m > num(i.mais));
// peça vendida, dada ao pet ou jogada fora devolve as runas
function devolveRunas(...l) { let n = 0; for (const i of l) if (i?.ru) { for (const r of runasDe(i)) { somaRuna(...r); n++; } delete i.ru; } if (n) toast(n === 1 ? 'A runa da peça voltou para você.' : `${n} runas voltaram para você.`); return n; }

/* desenho da pedra */
const GLIFOS = { brasa: '..b...bb..bbb.bb.bb..bbb.', fio: '...b...b...bbb...b...b...', nodoa: 'b.b.b.bbb.bbbbb.bbb.b.b.b', selo: 'bbbbbb...bb.b.bb...bbbbbb', lua: '.bbb.bb...b....bb....bbb.', casca: 'bbbbbb...bb...b.b.b...b..', risco: 'b...b.b.b...b...b.b.b...b', final: '..b....b....b.........b..', geada: '..b..b.b.b.bbb.b.b.b..b..', bolso: '.bbb.b...bbbbbbbbbbb.bbb.', gole: '.bbb...b...b.b.bbbbb.bbb.', falso: 'bb....bb....bb.bb..bb....', ourico: 'b.b.b.bbb.bb.bb.bbb.b.b.b', fina: 'bbb..b.bb.b..b.b..b.bbbb.', parada: '..b....b..bbbbb.bbb...b..', impeto: 'bbb.....b.bbbbb...b.bbb..', fome: 'bbbbb.b.b.......b.b.bbbbb', caca: 'b...bbb.bbbbbbb.bbb...b..', cercado: 'b.b.b.....b.b.b.....b.b.b', dedo: '..b....b...bbb.bbbbb.bbb.', folego: '.b.b.bbbbbbbbbb.bbb...b..', quinta: 'b.......b.b.....b....bbbb', coleira: 'b...bbb.bb.bbb.b.b.b.bbb.', mare: '.bb.bb..b......bb.bb..b..' }, iconesRu = new Map();
function pedraRuna(k, rar) {
  const R = W.runas[k], id = k + rar + R?.cor, tem1 = iconesRu.get(id); if (tem1) return tem1; const c = document.createElement('canvas'); c.width = 13; c.height = 15; const q = c.getContext('2d'), r = (x, y, w, h1, cor) => { q.fillStyle = cor; q.fillRect(x, y, w, h1); }, F = corRuna(rar);
  const forma = (o, cor) => { r(3 + o, o, 7 - o * 2, 15 - o * 2, cor); r(1 + o, 2 + o, 11 - o * 2, 11 - o * 2, cor); r(o, 4 + o, 13 - o * 2, 7 - o * 2, cor); }; forma(0, TINTA); forma(1, F); r(4, 1, 5, 1, mistura(F, '#ffffff', .5)); r(3, 13, 6, 1, mistura(F, TINTA, .35)); forma(2, '#262244'); const G1 = GLIFOS[R?.dom] || GLIFOS.selo; for (let i = 0; i < 25; i++) if (G1[i] === 'b') r(4 + i % 5, 5 + (i / 5 | 0), 1, 1, R?.cor || '#ffffff'); if (rar > 3) { r(6, 0, 1, 2, '#ffffff'); r(6, 13, 1, 2, '#ffffff'); }
  iconesRu.set(id, c); return marcaDica(c, { runa: [k, rar] });
}
const casaRuna = (r, on, p = {}) => h('button.casa.runa', { type: 'button', c: r ? corRuna(r[1]) : '#4a4f82', 'aria-label': r ? nomeRuna(...r) : 'Espaço vazio', onclick: on, ...p }, r && copia(pedraRuna(...r)), p.txt && h('small', null, p.txt));

/* telas */
const verRu = { aba: 'pecas', peca: 'manto', esp: -1, sel: null, rar: '' };
const minhasRunavel = () => PECAS_RUNA.map(t => S.eq[t]).filter(Boolean), quantasSoltas = () => Object.values(S.runas).reduce((s, l) => s + l.reduce((a, b) => a + b, 0), 0);
const soltas = () => Object.entries(S.runas).filter(([k]) => W.runas[k]).flatMap(([k, l]) => l.map((n, rar) => [k, rar, n])).filter(o => o[2] > 0).sort((a, b) => b[1] - a[1] || (W.runas[a[0]].n < W.runas[b[0]].n ? -1 : 1));
function linhaEspacos(i, on) { const l = espacosDe(i), n = abertosDe(i); return h('div.runas', null, l.map((m, x) => { const r = i.ru?.[x], ok = x < n; return casaRuna(ok && r && W.runas[r[0]] ? r : null, on && ok ? () => on(x) : null, { disabled: !ok || !on, txt: ok ? r ? '' : '+' : `+${m}`, 'aria-label': ok ? r ? nomeRuna(...r) : 'Espaço vazio' : `Abre no +${m}` }); })); }
const resumoEspacos = i => { if (!eRunavel(i)) return null; const t = espacosDe(i).length, a = abertosDe(i), p = proximoEspaco(i); return h('small', null, t ? `Runas: ${runasDe(i).length} de ${a} ${a === 1 ? 'espaço aberto' : 'espaços abertos'}${p != null ? `, máximo ${t}. O próximo abre no +${p}` : ''}` : 'Sem espaço de runa'); };
function abrirRunas(i) { if (i) { verRu.aba = 'pecas'; verRu.peca = i.id; } verRu.esp = -1; verRu.sel = null; servico('runas'); }
function poeRuna(i, x, k, rar) { if (!(x >= 0 && x < abertosDe(i)) || contaSolta(k, rar) < 1) return false; if ((i.ru || []).some((r, y) => r && y !== x && r[0] === k)) { toast('Esta peça já tem uma runa deste tipo.'); return false; } const l = Array.from({ length: espacosDe(i).length }, (_, y) => i.ru?.[y] || null), velha = l[x]; somaRuna(k, rar, -1); if (velha && W.runas[velha[0]]) somaRuna(...velha); l[x] = [k, rar]; i.ru = l; ajustar(); return true; }
function tiraRuna(i, x) { const r = i.ru?.[x]; if (!r) return false; somaRuna(...r); i.ru = i.ru.map((o, y) => y === x ? null : o); ajustar(); return true; }
const custoJunta = rar => preco(2500 * 4 ** rar), custoTroca = rar => preco(1500 * 3 ** rar);
function juntaRuna(k, rar, n = 1) { const q = W.regras.runaFusao; n = Math.min(n, Math.floor(contaSolta(k, rar) / q), Math.floor(S.ouro / custoJunta(rar))); if (rar > 4 || n < 1) return 0; S.ouro -= custoJunta(rar) * n; somaRuna(k, rar, -q * n); somaRuna(k, rar + 1, n); return n; }
function trocaRuna(k, rar) { const l = Object.keys(W.runas).filter(x => x !== k); if (!l.length || contaSolta(k, rar) < 2 || S.ouro < custoTroca(rar)) return null; S.ouro -= custoTroca(rar); const n = sorteio(l); somaRuna(k, rar, -2); somaRuna(n, rar); return n; }
function cartRuna(k, rar, de) {
  const n = contaSolta(k, rar), q = W.regras.runaFusao, f = rar < 5 ? Math.floor(n / q) : 0, cj = custoJunta(rar), ct = custoTroca(rar), R = W.runas[k];
  return h('div.cart', null, h('div.lin', null, h('div.casa.runa', { c: corRuna(rar) }, copia(pedraRuna(k, rar))), h('div.cresce', null, h('b', { style: `color:${txtRuna(rar)}` }, R.n), h('small', null, `${RARIDADES[rar][0]}, você tem ${mil(n)}. Boa para: ${R.pro ? R.pro[0].toLowerCase() + R.pro.slice(1) : 'qualquer luta'}`))), h('p', null, textoRuna(k, rar)),
    rar < 5 && [h('p.nota', null, `${q} iguais viram 1 ${RARIDADES[rar + 1][0].toLowerCase()}: ${textoRuna(k, rar + 1)}`), h('div.lin', null, bt(`Juntar ${q}: ${mil(cj)}`, () => de(() => { if (juntaRuna(k, rar)) { verRu.sel = [k, rar + 1]; gesto('runa', { im: copia(pedraRuna(k, rar + 1)), cor: corRuna(rar + 1), tx: nomeRuna(k, rar + 1) }); toast(`Você fez: ${nomeRuna(k, rar + 1)}.`); } }), '.pri.cresce', { disabled: f < 1 || S.ouro < cj }), f > 1 && bt(`Juntar todas (${f})`, () => de(() => { const x = juntaRuna(k, rar, f); if (x) { verRu.sel = [k, rar + 1]; gesto('runa', { im: copia(pedraRuna(k, rar + 1)), cor: corRuna(rar + 1), tx: nomeRuna(k, rar + 1), tx2: x > 1 ? '×' + mil(x) : '' }); toast(`Você fez ${x}: ${nomeRuna(k, rar + 1)}.`); } }), '.sec.cresce', { disabled: S.ouro < cj }))],
    h('div.lin', null, bt(`Trocar 2 por outra: ${mil(ct)}`, () => de(() => { const x = trocaRuna(k, rar); if (x) { if (!contaSolta(k, rar)) verRu.sel = [x, rar]; Som.toca('item'); toast(`Veio: ${nomeRuna(x, rar)}.`); } }), '.sec.cresce', { disabled: n < 2 || S.ouro < ct })));
}
const filtroRar = de => h('div.chips', null, [['', 'Todas'], ...RARIDADES.map((r, i) => [String(i), r[0]])].map(([k, n]) => h('button', { type: 'button', 'aria-pressed': String(verRu.rar === k), onclick: () => de(() => { verRu.rar = k; }) }, n)));
const ondeRuna = () => h('div.cart', null, h('b', null, 'Onde achar'), h('ul.det', null, Object.entries(FONTES_RUNA).sort((a, b) => W.regras[regraFonte(b[0])] - W.regras[regraFonte(a[0])]).map(([k, [n]]) => h('li', null, `${n}: ${nuRuna(num(W.regras[regraFonte(k)]))}%`))), h('p.nota', null, `Raids e chefes mundiais trazem as mais raras. Mítica só aparece em lugares do nível ${mil(W.regras.runaMitica)} para cima, ou juntando ${W.regras.runaFusao} lendárias iguais.`));
SERV.runas = de => {
  const V = verRu, abas = h('div.lin', null, [['pecas', 'Encaixar'], ['guarda', `Guardadas (${mil(quantasSoltas())})`], ['livro', 'Todas']].map(([k, n]) => h('button.cresce', { type: 'button', 'aria-pressed': String(V.aba === k), onclick: () => de(() => { V.aba = k; V.sel = null; V.esp = -1; }) }, n)));
  if (V.aba === 'guarda') { const l = soltas().filter(o => V.rar === '' || o[1] === +V.rar); if (V.sel && !contaSolta(...V.sel)) V.sel = null; return [abas, V.sel ? cartRuna(...V.sel, de) : h('p.nota', null, l.length ? 'Toque em uma runa para ver, juntar ou trocar.' : 'Nenhuma runa aqui ainda.'), filtroRar(de), h('div.grade', null, l.map(([k, rar, n]) => casaRuna([k, rar], () => de(() => { V.sel = [k, rar]; }), { txt: n > 1 ? '×' + mil(n) : '', 'aria-pressed': String(V.sel?.[0] === k && V.sel[1] === rar) }))), !l.length && ondeRuna()]; }
  if (V.aba === 'livro') return [abas, ondeRuna(), h('p.nota', null, `Você já achou ${Object.keys(S.runaViu).filter(k => W.runas[k]).length} de ${Object.keys(W.runas).length}. A mesma runa em peças diferentes soma: a segunda vale metade e a terceira, um quarto.`), Object.keys(W.runas).map(k => { const v = S.runaViu[k], rar = int(v); return h('div.cart' + (v == null ? '.apagado' : ''), null, h('div.lin', null, h('div.casa.runa', { c: corRuna(rar) }, copia(pedraRuna(k, rar))), h('div.cresce', null, h('b', null, W.runas[k].n), h('small', null, W.runas[k].pro))), h('p', null, String(W.runas[k].d).replaceAll('{v}', `${nuRuna(valorRuna(k, 0))} a ${nuRuna(valorRuna(k, 5))}`))); })];
  const todas = [...minhasRunavel(), ...S.mochila.filter(eRunavel)], i = todas.find(x => x.id === V.peca) || todas.find(x => x.t === V.peca) || todas[0]; if (!i) return [abas, h('p.nota', null, 'Você não tem chapéu, manto, calça, luvas nem botas.')]; V.peca = i.id; const na = abertosDe(i); if (V.esp >= na) V.esp = -1; const r = V.esp >= 0 ? i.ru?.[V.esp] : null, usa = new Set((i.ru || []).filter((o, y) => o && y !== V.esp).map(o => o[0]));
  const outras = S.mochila.filter(x => eRunavel(x) && runasDe(x).length), pecas = [...minhasRunavel(), ...outras, ...(ondeUsa(i) || outras.includes(i) ? [] : [i])], lista = V.esp >= 0 ? soltas().filter(o => !usa.has(o[0]) && (V.rar === '' || o[1] === +V.rar)) : [];
  return [abas, h('div.runas', null, pecas.map(x => casa(x, () => de(() => { V.peca = x.id; V.esp = -1; V.sel = null; }), { 'aria-pressed': String(x === i) }))), h('div.cart', null, h('div.lin', null, h('div.casa', { c: corItem(i) }, iconeItem(i)), h('div.cresce', null, nomeItem(i), resumoEspacos(i))), linhaEspacos(i, x => de(() => { V.esp = V.esp === x ? -1 : x; V.sel = null; })), V.esp < 0 ? runasDe(i).length ? h('ul.det.um', null, (i.ru || []).filter(o => o && W.runas[o[0]]).map(o => h('li', null, h('b', { style: `color:${txtRuna(o[1])}` }, W.runas[o[0]].n + ': '), textoRuna(...o)))) : h('p.nota', null, na ? 'Toque em um espaço para encaixar uma runa.' : 'Evolua a peça na Forja para abrir espaços.') : r ? [h('p', null, h('b', { style: `color:${txtRuna(r[1])}` }, nomeRuna(...r) + ': '), textoRuna(...r)), bt('Tirar', () => de(() => { tiraRuna(i, V.esp); Som.toca('item'); }), '.sec')] : null),
    V.esp >= 0 && [h('h3', null, r ? 'Trocar por' : 'Escolha a runa'), V.sel && contaSolta(...V.sel) > 0 && !usa.has(V.sel[0]) && h('div.cart', null, h('p', null, h('b', { style: `color:${txtRuna(V.sel[1])}` }, nomeRuna(...V.sel) + ': '), textoRuna(...V.sel)), bt('Encaixar', () => de(() => { if (poeRuna(i, V.esp, ...V.sel)) { gesto('runa', { im: copia(pedraRuna(...V.sel)), cor: corRuna(V.sel[1]), tx: W.runas[V.sel[0]].n, tx2: i.n }); V.sel = null; const l = i.ru, v = l.findIndex((o, y) => !o && y < abertosDe(i)); V.esp = v; } }), '.pri')), filtroRar(de), lista.length ? h('div.grade', null, lista.map(([k, rar, n]) => casaRuna([k, rar], () => de(() => { V.sel = [k, rar]; }), { txt: n > 1 ? '×' + mil(n) : '', 'aria-pressed': String(V.sel?.[0] === k && V.sel[1] === rar) }))) : h('p.nota', null, 'Nenhuma runa solta que caiba aqui.')]];
};
// tela da Forja Real: do +10 até o máximo
const forjaAlta = (l, de) => l.map(i => { const c = custoEvolui(i), topo = !(i.mais < maisMax()); return h('div.cart', null, h('div.lin', null, h('div.casa', { c: corItem(i) }, iconeItem(i)), h('div.cresce', null, nomeItem(i), h('small', null, `${PECAS[i.t].n}${ondeUsa(i) ? ' em uso' : ''}, nível ${i.nv}`), resumoEspacos(i)), topo ? h('small', null, 'No máximo') : bt(mil(c.ouro), () => de(() => { if (!temCusto(c)) return; gastar(c); melhorar(i); ganharMae(maeDe(i.t), 300); gesto('forja', { im: iconeItem(i), cor: corItem(i), tx: `+${i.mais}`, tx2: eRunavel(i) && espacosDe(i).includes(i.mais) ? 'Abriu um espaço de runa!' : i.n });  }), '.pri', { disabled: !temCusto(c), 'aria-label': `Melhorar por ${c.ouro}` })), !topo && pedeMats(c.p)); });

/* mundo e jogo salvo */
function limparRunas(w) {
  const R = w.regras, n = (k, a, b) => { R[k] = lim(num(R[k], DADOS.regras[k]), a, b); }; n('maisMax', 10, 99); R.maisMax = int(R.maisMax); n('maisBaixo', 0, 100); n('maisAlto', 0, 100); n('runaFusao', 2, 99); R.runaFusao = int(R.runaFusao); n('runaTeto', 0, 9999); n('runaMitica', 1, 99999); for (const f in FONTES_RUNA) n(regraFonte(f), 0, 500); n('fagulha', 0, 100); n('fagulhaNv', 0, 99999); for (const k of ['eqIni', 'eqChefe', 'eqMasmorra', 'eqUnico']) n(k, 0, 100); n('eqBau', 0, 1000); n('eqRaro', .01, 100);
  if (!w.materiais.fagulha) w.materiais.fagulha = clone(DADOS.materiais.fagulha); for (const k in DADOS.espacosRuna) { const e = w.espacosRuna[k] ||= clone(DADOS.espacosRuna[k]); e.m = txt(e.m, 60); } if (!Object.keys(w.runas).length) w.runas = clone(DADOS.runas); for (const r of Object.values(w.runas)) { if (!DADOS.runas[r.dom]) r.dom = 'brasa'; r.v = lim(num(r.v), 0, 9999); r.cor = corOk(r.cor, '#ffffff'); r.pro = txt(r.pro, 80); } refazRunas();
}
const limparRu = l => { const usa = new Set(), o = (Array.isArray(l) ? l : []).slice(0, 6).map(r => Array.isArray(r) && Object.hasOwn(W.runas, r[0]) && !usa.has(r[0]) ? (usa.add(r[0]), [r[0], lim(int(r[1]), 0, 5)]) : null); return o.some(Boolean) ? o : null; };
function limparFichaRunas(o, s) { o.runas = Object.fromEntries(Object.entries(obj(s.runas)).filter(([k, l]) => Object.hasOwn(W.runas, k) && Array.isArray(l)).map(([k, l]) => [k, Array.from({ length: 6 }, (_, i) => lim(int(l[i]), 0, 999999))]).filter(([, l]) => l.some(Boolean))); o.runaViu = Object.fromEntries(Object.entries(obj(s.runaViu)).filter(([k]) => Object.hasOwn(W.runas, k)).map(([k, v]) => [k, lim(int(v), 0, 5)])); J.ru = novaRu(); refazRunas(); }

/* admin */
const nRu = { k: 'brasa', rar: 5, q: 1 }, regraN = (n, k, o) => campo(n, W.regras, k, 'num', mm(o));
const adminRunas = () => { if (!W.runas[nRu.k]) nRu.k = Object.keys(W.runas)[0]; const semAtt = { ok: () => { } }; return [dobra('Runas, evolução e queda de equipamentos', () => [
  h('div.cart', null, duas(campo('Runa', nRu, 'k', 'sel', { ops: nomes(W.runas), ...semAtt }), campo('Raridade', nRu, 'rar', 'sel', { ops: RARIDADES.map((r, i) => [i, r[0]]), ...semAtt }), campo('Quantidade', nRu, 'q', 'num', { min: 1, max: 9999, ...semAtt })), duas(bt('Receber runa', () => { somaRuna(nRu.k, int(nRu.rar), Math.max(1, int(nRu.q, 1))); toast('Está nas suas runas.'); pronto(); }, '.pri'), bt('Receber uma de cada nesta raridade', () => { for (const k in W.runas) somaRuna(k, int(nRu.rar)); toast('Estão nas suas runas.'); pronto(); }, '.sec'), bt('Receber 50 Fagulhas de Têmpera', () => { toast(guardar(criarMat('fagulha', 50)) ? 'Estão na sua mochila.' : 'Mochila cheia.'); pronto(); }, '.sec'), certeza('Evoluir tudo o que uso ao máximo', () => { for (const i of usados()) while (num(i.mais) < maisMax()) melhorar(i); pronto(); toast('Feito.'); }), bt('Abrir as runas', () => { $('painel')?.remove(); abrirRunas(); }, '.sec'))),
  h('h3', null, 'Queda de equipamentos (%)'), duas(regraN('Inimigo comum', 'eqIni', { max: 100 }), regraN('Chefe', 'eqChefe', { max: 100 }), regraN('Chefe de masmorra', 'eqMasmorra', { max: 100 }), regraN('Peça única da masmorra', 'eqUnico', { max: 100 }), regraN('Peça mítica', 'conjunto', { max: 100 }), regraN('Baús e arcas (100 é o normal)', 'eqBau', { max: 1000 }), regraN('Raridade alta (vezes)', 'eqRaro', { min: .01, max: 100 })),
  h('h3', null, 'Evolução'), duas(regraN('Evolução máxima', 'maisMax', { min: 10, max: 99 }), regraN('Cada nível até o +15 aumenta (%)', 'maisBaixo', { max: 100 }), regraN('Cada nível depois do +15 aumenta (%)', 'maisAlto', { max: 100 }), regraN('Chance de Fagulha por chefe (%)', 'fagulha', { max: 100 }), regraN('Fagulha a partir do nível', 'fagulhaNv', { max: 99999 })),
  h('h3', null, 'Chance de runa (%)'), duas(Object.entries(FONTES_RUNA).map(([k, [n]]) => regraN(n, regraFonte(k), { max: 500 })), regraN('Runa mítica a partir do nível', 'runaMitica', { min: 1, max: 99999 }), regraN('Runas iguais para juntar', 'runaFusao', { min: 2, max: 99 }), regraN('Teto do dano a mais das runas (%)', 'runaTeto', { max: 9999 })),
  h('h3', null, 'Espaços por raridade'), h('p.nota', null, 'Escreva em qual evolução cada espaço abre, separado por vírgula. Até seis. Zero já vem aberto.'), duas(Object.values(W.espacosRuna).map(o => campo(o.n, o, 'm', 'txt', { ok: () => { refazRunas(); mundoMudou(); } })))]),
colecao('Tipos de runa', 'runas', 'ru', () => ({ ...clone(DADOS.runas.brasa), n: 'Nova runa' }), o => [campo('Nome', o, 'n', 'txt', M), campo('Descrição ({v} é o número)', o, 'd', 'area', M), duas(campo('O que faz', o, 'dom', 'sel', mm({ ops: Object.entries(DADOS.runas).map(([k, r]) => [k, r.n]), ok: () => { refazRunas(); mundoMudou(); } })), campo('Força da comum', o, 'v', 'num', { max: 9999, ok: () => { refazRunas(); mundoMudou(); } }), campo('Cor', o, 'cor', 'cor', M), campo('Boa para', o, 'pro', 'txt', M)), h('p.nota', null, `A mítica vale ${FORCA_RAR[5]} vezes a comum.`)])]; };
