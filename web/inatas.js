// Habilidades inatas: um dom que nasce com o personagem, tirado em uma roleta separada da roleta das raças. Só uma fica ativa.
// dom: a mecânica; forca multiplica o efeito dela; cd é a espera, em segundos, das que têm espera
const ina = (n, chance, rar, cor, arte, b, d, cd = 0) => ({ n, chance, rar, cor, dom: arte, arte, d, forca: 1, cd, ...Object.fromEntries(BONUS.map(([k]) => [k, b[k] || 0])) });
DADOS.inatas = {
  casca: ina('Casca Dobrada', 9, 0, '#8d9ab5', 'casca', { def: 6 }, 'Fique 6 segundos sem levar golpe e uma casca se forma. Ela segura dano igual a 10% da sua vida.', 6),
  vento: ina('Pé de Vento', 9, 0, '#7fb7a6', 'vento', { vel: 5 }, 'Derrotar um inimigo deixa você 35% mais rápido por 3 segundos.'),
  frasco: ina('Fundo de Frasco', 8, 0, '#b56f8f', 'frasco', { vida: 4 }, 'Poções rendem 50% mais, e uma em cada quatro não gasta.'),
  firme: ina('Mão Firme', 8, 0, '#b08a5a', 'firme', { dano: 2 }, 'Cada acerto seguido no mesmo inimigo fere mais, até +15%.'),
  ouro: ina('Dedos de Ouro', 8, 0, '#b99a3c', 'ouro', { ouro: 15, sorte: 10 }, 'Um em cada cinco montes de ouro cai em dobro.'),
  umida: ina('Tinta Úmida', 8, 0, '#6d7fc0', 'umida', { mana: 6 }, 'Usar uma magia aumenta seu dano em 12% por 4 segundos.'),
  margem: ina('Margem Cortante', 6, 1, '#5fae6e', 'margem', { def: 8 }, 'Quem ferir você paga: lâminas de papel cortam tudo em volta.', 1),
  ultimo: ina('Último Parágrafo', 6, 1, '#4c9c7e', 'ultimo', { vida: 6 }, 'Com menos de 35% da vida, você se recupera sem parar e leva 20% menos dano.'),
  sede: ina('Página Sedenta', 6, 1, '#79b24a', 'sede', { mana: 8 }, 'A cada doze acertos, a página bebe um pouco e devolve vida e mana.'),
  nota: ina('Nota Vermelha', 6, 1, '#3f9f9a', 'nota', { crit: 3 }, 'Marca um inimigo por vez. Quem está marcado sofre 30% a mais, e a marca passa adiante quando ele cai.'),
  passo: ina('Passo Contado', 6, 1, '#8fbf5f', 'passo', { vel: 3 }, 'Seu ataque comum acelera enquanto você acerta sem ser ferido, até +35%. Um golpe zera a conta.'),
  voz: ina('Voz Dupla', 4, 2, '#4f8fe0', 'voz', { mana: 12, xp: 10 }, 'Uma em cada três magias, e um em cada três ataques comuns, sai de novo sozinho e de graça.'),
  rascunho: ina('Rascunho Vivo', 4, 2, '#6a78e8', 'rascunho', { dano: 5, xp: 10 }, 'Um rascunho seu anda atrás de você e ataca por conta própria.'),
  virada: ina('Reviravolta', 3, 2, '#3f7fc0', 'virada', { vida: 12, regen: 25 }, 'O golpe que derrubaria você vira uma explosão, e você continua de pé com um quarto da vida.', 90),
  mare: ina('Maré de Tinta', 3, 2, '#3d9be0', 'mare', { dano: 5, sorte: 15 }, 'Durante a luta, uma onda de tinta sai de você, apaga projéteis, empurra e gela quem está perto.', 8),
  silencio: ina('Silêncio em Volta', 3, 3, '#a070e8', 'silencio', { def: 12, vida: 10, sorte: 20, dano: 10 }, 'Um círculo de silêncio anda com você. Dentro dele, projéteis vão à metade da velocidade, inimigos ficam lentos e sofrem 15% a mais.'),
  sangue: ina('Tinta de Sangue', 2, 3, '#c060d0', 'sangue', { dano: 10, vida: 10, sorte: 20 }, 'Sem mana, as magias gastam vida. Quanto menos vida você tem, mais forte bate, até +50%, e cada derrotado cura 3%.'),
  duas: ina('Duas Histórias', .5, 4, '#ffb938', 'duas', { dano: 10, mana: 25, xp: 40, ouro: 40, sorte: 40 }, 'Tudo acontece duas vezes: cada magia e cada ataque comum sai de novo em um segundo inimigo. As de movimento e de cura voltam 40% mais rápido.'),
  virgula: ina('Vírgula no Tempo', .4, 4, '#ff9a3c', 'virgula', { dano: 12, ritmo: 12, xp: 40, ouro: 40, sorte: 40 }, 'Durante a luta, uma vírgula para o mundo por 3 segundos. Só você continua a frase, e com o dobro do dano.', 16),
  autor: ina('Mão do Autor', .1, 5, '#ff4438', 'autor', { dano: 20, vida: 20, mana: 25, def: 15, crit: 6, vel: 8, regen: 50, xp: 100, ouro: 100, sorte: 100 }, 'Uma pena gigante acompanha você. Lute para enchê-la de tinta, e ela escreve por 12 segundos: magias sem custo, 35% a mais de dano, palavras que despencam nos inimigos, e cada derrotado adianta suas magias. Se você cair, ela risca esse final e devolve a vida inteira.', 120),
};
Object.assign(SPR, {
  i_casca: g('bbbb blll blbb blbb bbbb .bbb .sbb ..sb ...s', '#ffffff'), i_vento: g('...bbb.... ...blb.... w..bbb.... ww.bbb.... .wwbbbbb.. ..sbbbbbbb ..ssssssss', '#ffffff', { cheio: 1 }),
  i_frasco: g('..cc ...w ...w ..ww .wbb wbbb wbbb wblb .www', '#d9a066'), i_firme: g('..bbb .bwww bwwbb bwbbx bwwbb .bwww ..bbb', '#ffffff'),
  i_ouro: g('..bb .bbl bblc bbcc bblc .bbl ..ss', '#fff2a8'), i_umida: g('...b ..bb ..bl .blb .blb bbbb bbbb .sbb ..ss', '#ffffff'),
  i_margem: g('b..b sb.b .sbb bbbb ..bl bbbb .sbb sb.b b..b', '#ffffff'), i_ultimo: g('.bb. bllb blbb bbcb bccc bbcb .sbb ..sb ...s', '#fbf7ea'),
  i_sede: g('wwww wsss wwww bbbb xwxw bbxx bbxx wxwx bbbb', '#ffffff'), i_nota: g('...b... .b.b.b. ..bbb.. bbblbbb ..bbb.. .b.b.b. ...b...', '#ffffff', { cheio: 1 }),
  i_passo: g('...bbbbb ...bbbbb ...b...b ...b...b ...b...b .bbb.bbb bbbbbbbb .bb..bb.', '#ffffff', { cheio: 1 }),
  i_voz: g('bbbbbb... bwwwwb... bxxwwbccc bwwwwbwwc bbbbbbxwc .b.cwwwwc ...cccccc ......cc.', '#ffd23f', { cheio: 1 }),
  i_rascunho: g('..bb..... .bbbb.cc. ..bb.cccc .bbbb.cc. bbbbbbccc .bbbbcccc .b..b.cc. .b..bc..c', '#fbf7ea', { cheio: 1 }),
  i_virada: g('..bbbb.b. .b....bb. b....bbb. b........ b.......b ........b .bbb....b .bb....b. .b.bbbb..', '#ffffff', { cheio: 1 }),
  i_mare: g('...bbb..... ..blllb.... .blb..b.... .lb...b.... bb......... bbb.....bbb bbbb..bbbbb bbbbbbbbbbb sssssssssss', '#ffffff', { cheio: 1 }),
  i_silencio: g('..bbb .b... b...w b..ww b...w .b... ..bbb', '#ffffff'), i_sangue: g('.......bb .....bblb ....bblb. ...bblb.. ..bblb... ..bbb.... .s...... c........ .c.......', '#e0435a', { cheio: 1 }),
  i_duas: g('bb... bwbb. bwwwb bwxxb bwwwb bwxxb bwwwb sbbbb ..sss', '#ffffff'), i_virgula: g('..bbbbb.. .bwwwwwb. bwwxxxwwb bwwxxxxwb bwwxxxxwb bwwwwxxwb bwwwxxwwb .bwwwwwb. ..bbbbb..', '#ffffff', { cheio: 1 }),
  i_autor: g('........bb ......bblb .....bblbb ....bblbb. ...bblbbs. ...blbbs.. ..bbbbs... ..xbs..... .xx....... cccccccc..', '#ff4438', { cheio: 1 }),
});
const DOMS_INATA = [['', 'Nenhuma'], ...Object.entries(DADOS.inatas).map(([k, r]) => [k, `A de ${r.n}`])], ARTES_INATA = Object.entries(DADOS.inatas).map(([k, r]) => [k, r.n]);
W.inatas ||= clone(DADOS.inatas);

/* contas */
const novaIna = () => ({ cd: 0, calma: 0, t: 0, pilha: 0, alvo: null, conta: 0, fila: [], rx: null, ry: 0, tiro: 0, tinta: 0, escreve: 0, tique: 0, salva: 0, sede: 0, corte: 0 });
J.ina = novaIna();
const inata = () => W.inatas?.[S?.inata] || null, inaDom = k => inata()?.dom === k, forcaIna = () => num(inata()?.forca, 1);
const bonusInata = k => num(inata()?.[k]) / 100, verIna = () => S.ver.inata !== false;
const manaLivre = () => S.adm.manaInf || J.ina.escreve > 0, pagaSangue = m => inaDom('sangue') && S.mp < custoMagia(m);
const velInata = () => inaDom('vento') && J.ina.t > 0 ? 1 + .35 * forcaIna() : 1, ritmoInata = () => inaDom('passo') ? 1 + J.ina.pilha * forcaIna() : 1;
const R_SILENCIO = 66, lentoInata = o => inaDom('silencio') && !naCidade(J.p.x, J.p.y) && dist(o, J.p) < R_SILENCIO ? 1 - Math.min(.9, (o.chefe ? .15 : o.max ? .4 : .5) * forcaIna()) : 1;

/* acontecimentos da luta, chamados pelo motor */
function inataGolpe(e, o) { // multiplica o golpe que vai sair
  const n = J.ina, f = forcaIna(); if (!inata() || o.fixo != null) return 1; let m = 1; const conta = !o.quieto;
  if (inaDom('firme')) { if (conta) { n.pilha = n.alvo === e ? Math.min(10, n.pilha + 1) : 0; n.alvo = e; } if (n.alvo === e) m += n.pilha * .015 * f; }
  else if (inaDom('umida')) { if (n.t > 0) m += .12 * f; }
  else if (inaDom('nota')) { if (n.alvo === e) m += .3 * f; }
  else if (inaDom('passo')) { if (conta) n.pilha = Math.min(.35, n.pilha + .012); }
  else if (inaDom('sede')) { if (conta && ++n.conta >= 12 && n.sede <= 0) { n.conta = 0; n.sede = .8; curar(hpMax() * .012 * f); S.mp = Math.min(mpMax(), S.mp + mpMax() * .03 * f); faisca(J.p.x, J.p.y - 4, inata().cor, 8, 50); } }
  else if (inaDom('silencio')) { if (dist(e, J.p) < R_SILENCIO) m += .15 * f; }
  else if (inaDom('sangue')) m += .5 * f * (1 - lim(S.hp / hpMax(), 0, 1));
  else if (inaDom('virgula')) { if (n.t > 0) m += f; }
  else if (inaDom('autor')) { if (n.escreve > 0) m += .35 * f; else if (conta && n.tinta < 1) n.tinta = Math.min(1, n.tinta + 1 / 260); }
  return m;
}
function inataMorte(e) {
  const n = J.ina, f = forcaIna(); if (inaDom('vento')) { n.t = 3; if (verIna()) faisca(J.p.x, J.p.y + 6, '#fbf7ea', 6, 60); }
  else if (inaDom('sangue')) curar(hpMax() * .03 * f, false);
  else if (inaDom('autor') && n.escreve > 0) J.p.cd = J.p.cd.map(c => Math.max(0, c - .25 * f)); if (n.alvo === e) { n.alvo = null; n.cd = 0; }
}
const inataOuro = () => inaDom('ouro') && Math.random() < .2 * forcaIna() ? 2 : 1;
const inataDefesa = d => inaDom('ultimo') && S.hp < hpMax() * .35 ? d * Math.max(.1, 1 - .2 * forcaIna()) : d;
function inataFerida() {
  const n = J.ina, p = J.p; n.calma = 0; if (inaDom('passo')) n.pilha = 0;
  if (inaDom('margem') && !(n.cd > 0)) { n.cd = inata().cd; laminasIna(p.x, p.y, 48); ferirArea(p.x, p.y, 48, 2.6 * forcaIna(), { empurra: 14, cor: '#a8e6b4' }); }
}
function inataSalva() {
  const n = J.ina, p = J.p, R = inata(), autor = inaDom('autor'); if (!autor && !inaDom('virada') || n.salva > 0) return false; n.salva = Math.max(1, R.cd); S.hp = hpMax() * (autor ? 1 : .25); p.inv = autor ? 3 : 2; J.t2 = []; J.treme = .4; penumbra(1, .4);
  zona({ tipo: 'onda', segue: true, r: 110, dur: .8, cor: autor ? '#ffd23f' : '#9ccbff' }); laminasIna(p.x, p.y, 90, autor ? '#ffd23f' : '#9ccbff'); ferirArea(p.x, p.y, 95, (autor ? 14 : 9) * forcaIna(), { empurra: 60, quieto: false }); Som.toca('cura'); letreiro(autor ? 'Este final foi riscado' : 'Reviravolta', autor ? 'O autor prefere você de pé' : 'Ainda não acabou'); return true;
}
const inataPocao = k => { const max = k === 'vida' ? .45 : .55, f = forcaIna(); if (!inaDom('frasco')) return max; if (Math.random() < .25 * f) { S.poc[k]++; toast('A poção não gastou.'); } return max * (1 + .5 * f); };

// Magias que não podem sair duas vezes: mexem no jogador, curam, ligam e desligam ou repetem outra.
const SEM_DOBRO = new Set(['adiantar', 'rebobinar', 'repetir', 'parar', 'investir', 'clarao', 'cure', 'avesso', 'mg_roubahora', 'mg_casca', 'mg_chumbo', 'mg_passoatras', 'mg_imagem', 'mg_dobra', 'mg_lince', 'mg_trocalado', 'mg_trovao', 'mg_refrao', 'mg_veloz', 'mg_quase', 'mg_horaparada', 'mg_ontemdenovo']);
function inataMagia(m, i, e, antes) {
  const n = J.ina, f = forcaIna(), da = !SEM_DOBRO.has(m.a); if (inaDom('umida')) n.t = 4;
  if (inaDom('duas')) { if (!da) J.p.cd[i] *= Math.max(.1, 1 - .4 * f); else n.fila.push({ t: .4, m: { ...m, poder: num(m.poder) * f }, sem: e, antes }); }
  else if (inaDom('voz') && da && Math.random() < 1 / 3) n.fila.push({ t: .55, m: { ...m, poder: num(m.poder) * f }, antes });
}
function inataAtaque(a) { // o segundo ataque comum mira outro inimigo, se houver
  const duas = inaDom('duas'); if (!duas && !(inaDom('voz') && Math.random() < 1 / 3)) return; const l = J.ini.filter(e => !e.fora && !e.morto && dist(e, J.p) < 170).sort((x, y) => dist(x, J.p) - dist(y, J.p)), e = duas && l[1]; J.ecos.push({ t: .12, x: J.p.x, y: J.p.y, a: e ? Math.atan2(e.y - J.p.y + 3, e.x - J.p.x) : a });
}
function soltaIna(c) { const l = J.ini.filter(e => !e.fora && !e.morto && dist(e, J.p) < 170).sort((a, b) => dist(a, J.p) - dist(b, J.p)), e = l.find(e => e !== c.sem) || l[0] || null, a = e ? Math.atan2(e.y - J.p.y + 3, e.x - J.p.x) : mira(null); zona({ tipo: 'grito', texto: inaDom('duas') ? 'E TAMBÉM' : 'DE NOVO', segue: true, r: 40, dur: .6 }); Som.toca('magia'); try { ACOES[c.m.a][1](c.m, a, e, c.antes); } finally { J.ampl = 1; } }

function inataPasso(dt) {
  const n = J.ina, R = inata(), p = J.p; if (!R) return; const f = forcaIna(), paz = naCidade(p.x, p.y), perto1 = paz ? null : alvo(150);
  for (const k of ['cd', 't', 'salva', 'sede']) if (n[k] > 0) { n[k] -= dt; if (k === 'salva' && n[k] <= 0) toast(`${R.n}: pronta de novo.`); } n.calma += dt;
  if (n.fila.length) { for (const c of n.fila) if ((c.t -= dt) <= 0) { c.fim = true; if (!paz) soltaIna(c); } n.fila = n.fila.filter(c => !c.fim); }
  if (inaDom('casca')) { if (n.calma >= R.cd && !(p.escudo > 0)) { n.calma = 0; ganharEscudo(hpMax() * .1 * f, 9999); if (verIna()) faisca(p.x, p.y, '#dfe5f5', 12, 50); } }
  else if (inaDom('ultimo')) { if (S.hp < hpMax() * .35) S.hp = Math.min(hpMax(), S.hp + hpMax() * .025 * f * dt); }
  else if (inaDom('nota')) { if (n.alvo && (n.alvo.morto || n.alvo.fora || !J.ini.includes(n.alvo))) n.alvo = null; if (!n.alvo && perto1) { n.alvo = perto1; n.tique = 0; } n.tique += dt; }
  else if (inaDom('rascunho')) rascunhoPasso(dt, perto1, f);
  else if (inaDom('mare')) { if (perto1 && !(n.cd > 0)) { n.cd = Math.max(.5, R.cd); n.t = .7; ondaTinta(p.x, p.y, 96); J.t2 = J.t2.filter(b => dist(b, p) > 96); for (const e of ferirArea(p.x, p.y, 96, 11 * f, { empurra: 34, cor: '#8fd0ff' })) if (!e.morto) e.frio = Math.max(e.frio || 0, 2.5); Som.toca('ordem'); } }
  else if (inaDom('virgula')) { if (perto1 && !(n.cd > 0)) { n.cd = Math.max(1, R.cd); n.t = 3; J.parado = Math.max(J.parado, 3); J.lampejo = .2; Som.toca('parar'); } }
  else if (inaDom('autor')) {
    if (n.escreve > 0) { n.escreve -= dt; if ((n.tique -= dt) <= 0) { n.tique = .55; const l = J.ini.filter(e => !e.fora && !e.morto && dist(e, p) < 165), e = sorteio(l); if (e) zona({ tipo: 'palavra', texto: sorteio(['CAI', 'FIM', 'ERA', 'NÃO', 'RISCO', 'PONTO']), x: e.x, y: e.y, r: 34, dur: .5, pancada: 3 * f }); } if (n.escreve <= 0) { n.tinta = 0; toast('A pena secou.'); } }
    else if (n.tinta >= 1 && perto1) { n.escreve = 12; n.tique = 0; J.treme = .25; letreiro(R.n, 'A pena está escrevendo por você'); Som.toca('nivel'); zona({ tipo: 'onda', segue: true, r: 90, dur: .7, cor: '#ffd23f' }); }
  }
}
function rascunhoPasso(dt, e, f) {
  const n = J.ina, p = J.p, h = J.rastro[Math.max(0, J.rastro.length - 8)] || p; if (n.rx == null || dist({ x: n.rx, y: n.ry }, p) > 160) { n.rx = p.x - 14; n.ry = p.y; }
  const x = dist(h, p) < 10 ? p.x - (p.esq ? -16 : 16) : h.x, y = dist(h, p) < 10 ? p.y + 2 : h.y; n.rx += (x - n.rx) * Math.min(1, dt * 7); n.ry += (y - n.ry) * Math.min(1, dt * 7);
  if ((n.tiro -= dt) <= 0 && e) { const g = G(); n.tiro = 1 / ritmo(); n.esq = e.x < n.rx; tiro({ x: n.rx, y: n.ry - 3, a: Math.atan2(e.y - n.ry + 3, e.x - n.rx), v: 170, vida: 1, r: 4, guia: 5, d: g.dano * .4 * f, forma: 'estrela', cor: mistura(g.cor, '#ffffff', .4) }); }
}

/* desenho */
function laminasIna(x, y, r, cor = '#a8e6b4') { if (!verIna()) return; mz({ x, y, r, dur: .4, des(q, z, k) { q.globalAlpha = 1 - k * k; for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + k * 1.4, d = z.r * (.25 + .75 * k ** .5); q.save(); q.translate(z.x + Math.cos(a) * d, z.y + Math.sin(a) * d); q.rotate(a); for (const [c, o] of [[TINTA, 1.6], [i % 2 ? '#fbf7ea' : cor, 0]]) { q.fillStyle = c; q.beginPath(); q.moveTo(9 + o * 1.4, 0); q.lineTo(-5 - o, -3.4 - o); q.lineTo(-2, 0); q.lineTo(-5 - o, 3.4 + o); q.closePath(); q.fill(); } q.restore(); } q.globalAlpha = 1; } }); }
function ondaTinta(x, y, r) { if (!verIna()) return; mz({ x, y, r, dur: .75, des(q, z, k) { const R = z.r * k ** .6; q.globalAlpha = (1 - k) * .9; for (const [c, w, o] of [[TINTA, 13, 0], ['#2f6fb8', 9, 0], ['#8fd0ff', 3, 3]]) { q.lineWidth = w; q.strokeStyle = c; q.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, d = R + o + Math.sin(a * 9 + k * 12) * 5; i ? q.lineTo(z.x + Math.cos(a) * d, z.y + Math.sin(a) * d) : q.moveTo(z.x + d, z.y); } q.stroke(); } q.globalAlpha = 1; } }); }
function penaIna(q, x, y, tam, giro, cheia) { q.save(); q.translate(x, y); q.rotate(giro); q.scale(tam, tam); const folha1 = () => { q.beginPath(); q.moveTo(0, -4); q.bezierCurveTo(-7, -12, -7, -24, 3, -33); q.bezierCurveTo(8, -22, 7, -11, 0, -4); q.closePath(); }; q.lineWidth = 3; q.lineJoin = 'round'; q.strokeStyle = TINTA; folha1(); q.stroke(); q.fillStyle = '#8b2a35'; q.fill(); q.save(); folha1(); q.clip(); q.fillStyle = '#ff4438'; q.fillRect(-10, -4 - 30 * cheia, 22, 40); q.fillStyle = '#ffb938'; q.fillRect(-10, -5 - 30 * cheia, 22, 1.6); q.restore(); q.lineWidth = 1.2; q.strokeStyle = '#ffd9a0'; q.beginPath(); q.moveTo(0, -3); q.quadraticCurveTo(-1, -18, 3, -31); q.stroke(); q.fillStyle = TINTA; q.beginPath(); q.moveTo(-2.4, -5); q.lineTo(2.4, -5); q.lineTo(0, 4); q.closePath(); q.fill(); q.fillStyle = '#ffd23f'; q.fillRect(-1.6, -6, 3.2, 2.4); q.restore(); }
function auraInata(q, frente) {
  const n = J.ina, R = inata(), p = J.p; if (!R || !verIna()) return; const t = J.t, x = p.x, y = p.y; q.save();
  if (!frente) {
    if (inaDom('silencio') && !naCidade(x, y)) { q.fillStyle = '#a070e8'; q.globalAlpha = .1; q.beginPath(); q.arc(x, y, R_SILENCIO, 0, TAU); q.fill(); q.globalAlpha = .6; q.lineWidth = 1.5; q.strokeStyle = '#6b45b0'; q.setLineDash([7, 6]); q.lineDashOffset = -t * 9; q.beginPath(); q.arc(x, y, R_SILENCIO, 0, TAU); q.stroke(); q.setLineDash([]); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + t * .25; q.fillStyle = '#d9c4ff'; q.fillRect(Math.round(x + Math.cos(a) * R_SILENCIO) - 1, Math.round(y + Math.sin(a) * R_SILENCIO) - 1, 3, 3); } }
    else if (inaDom('vento') && n.t > 0) { q.strokeStyle = '#fbf7ea'; q.lineWidth = 1.5; q.globalAlpha = Math.min(1, n.t) * .8; for (let i = 0; i < 4; i++) { const a = (p.ult ?? 0) + Math.PI, d = 8 + (t * 60 + i * 9) % 20, s = (i - 1.5) * 4; q.beginPath(); q.moveTo(x + Math.cos(a) * d - Math.sin(a) * s, y + Math.sin(a) * d + Math.cos(a) * s); q.lineTo(x + Math.cos(a) * (d + 8) - Math.sin(a) * s, y + Math.sin(a) * (d + 8) + Math.cos(a) * s); q.stroke(); } }
    else if (inaDom('ultimo') && S.hp < hpMax() * .35 || inaDom('sangue') && S.hp < hpMax() * .5) { const c = inaDom('sangue') ? '#c02a48' : '#4fd07a'; for (let i = 0; i < 2; i++) { const k = (t * .9 + i / 2) % 1; q.globalAlpha = (1 - k) * .7; q.lineWidth = 2; q.strokeStyle = c; q.beginPath(); q.ellipse(x, y + 7, 8 + k * 18, 3 + k * 8, 0, 0, TAU); q.stroke(); } }
    else if (inaDom('rascunho') && n.rx != null) { q.globalAlpha = .55; const c = pessoa({ ...meuVisual(), forma: '' }, p.lado === 'cima' ? 'cima' : 'lado', p.passo ? 1 + Math.floor(t * 8) % 2 : 0, roupaDe(S)); J.des.sombra(n.rx, n.ry + 8, 5); J.des.spr(c, n.rx, n.ry + 9 + Math.sin(t * 3), 1, !!n.esq); q.globalAlpha = .8; q.setLineDash([2, 3]); q.lineWidth = 1; q.strokeStyle = '#6a78e8'; q.beginPath(); q.ellipse(n.rx, n.ry - 1, 9, 13, 0, 0, TAU); q.stroke(); q.setLineDash([]); }
    else if (inaDom('virgula') && n.t > 0) { q.globalAlpha = .3; J.des.rot(',', x, y + 10, '#ff9a3c', 170); q.globalAlpha = .7; q.lineWidth = 2; q.strokeStyle = '#ffd9a0'; q.beginPath(); q.arc(x, y, 30, -Math.PI / 2, -Math.PI / 2 + TAU * n.t / 3); q.stroke(); }
    else if (inaDom('autor') && n.escreve > 0) { q.globalAlpha = .22; q.fillStyle = '#ffd23f'; q.beginPath(); q.arc(x, y, 26 + Math.sin(t * 6) * 2, 0, TAU); q.fill(); q.globalAlpha = .9; q.lineWidth = 2; q.strokeStyle = '#ff4438'; q.beginPath(); for (let i = 0; i <= 40; i++) { const a = t * 2 + i / 40 * 4.6, d = 24 + Math.sin(i * 1.3) * 3; i ? q.lineTo(x + Math.cos(a) * d, y + 4 + Math.sin(a) * d * .5) : q.moveTo(x + Math.cos(a) * d, y + 4 + Math.sin(a) * d * .5); } q.stroke(); }
  } else {
    if (inaDom('umida') && n.t > 0) for (let i = 0; i < 3; i++) { const a = t * 4 + i * TAU / 3; q.fillStyle = TINTA; q.beginPath(); q.arc(x + Math.cos(a) * 13, y - 2 + Math.sin(a) * 6, 3, 0, TAU); q.fill(); q.fillStyle = '#8fa4ff'; q.beginPath(); q.arc(x + Math.cos(a) * 13, y - 2 + Math.sin(a) * 6, 1.8, 0, TAU); q.fill(); }
    else if (inaDom('passo') && n.pilha > .05) { const c = Math.ceil(n.pilha / .35 * 5); for (let i = 0; i < c; i++) { q.fillStyle = TINTA; q.fillRect(x - 12 + i * 5, y - 27, 4, 5); q.fillStyle = i === 4 ? '#ffd23f' : '#b9e58a'; q.fillRect(x - 11 + i * 5, y - 26, 2, 3); } }
    else if (inaDom('firme') && n.pilha > 2 && n.alvo && !n.alvo.morto) alvoIna(q, n.alvo, '#ffe0a8', 2 + (10 - n.pilha));
    else if (inaDom('nota') && n.alvo && !n.alvo.morto) { const e = n.alvo; q.translate(0, alturaVoo()); q.lineWidth = 2; q.strokeStyle = '#e8323f'; q.beginPath(); for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU * 1.15 * Math.min(1, n.tique * 3) - 1, d = e.r + 5 + i * .1; i ? q.lineTo(e.x + Math.cos(a) * d * 1.15, e.y + Math.sin(a) * d) : q.moveTo(e.x + Math.cos(a) * d * 1.15, e.y + Math.sin(a) * d); } q.stroke(); J.des.rot('!', e.x + e.r + 8, e.y - e.r - 4, '#ff5a64', 13); }
    else if (inaDom('autor')) { const w = n.escreve > 0; penaIna(q, x + (w ? Math.cos(t * 5) * 22 : -17), y - 12 + (w ? Math.sin(t * 5) * 8 : Math.sin(t * 2.4) * 2), w ? 1.05 : .8, w ? .5 + Math.sin(t * 9) * .25 : -.25, w ? n.escreve / 12 : n.tinta); }
    else if (inaDom('sede') && n.conta > 0) { q.fillStyle = TINTA; q.fillRect(x - 8, y - 26, 16, 4); q.fillStyle = '#a6e06a'; q.fillRect(x - 7, y - 25, 14 * n.conta / 12, 2); }
  } q.restore();
}
function alvoIna(q, e, cor, folga) { q.save(); q.translate(0, alturaVoo()); q.lineWidth = 1.5; q.strokeStyle = cor; for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + Math.PI / 4; q.beginPath(); q.arc(e.x, e.y, e.r + folga, a - .35, a + .35); q.stroke(); } q.restore(); }

/* roleta */
const chancesIna = () => { const l = Object.entries(W.inatas), t = l.reduce((s, [, r]) => s + r.chance, 0); return l.map(([k, r]) => [k, t > 0 ? r.chance / t : 1 / l.length]); };
const custoIna = (q = 1) => (S.inGiros ? 500 + S.nivel * 60 : 0) + (q - 1) * (500 + S.nivel * 60), iconeIna = r => copia(pinta('i_' + (SPR['i_' + r.arte] ? r.arte : 'umida'), corIna(r))), corIna = r => raridadeRaca(r)[1];
function sortearIna() { let x = Math.random(); const l = chancesIna(); for (const [k, p] of l) if ((x -= p) < 0) return k; return l.filter(c => c[1] > 0).at(-1)[0]; }
// Na roda, uma grande fica ao lado de uma pequena; a mítica tem uma fatia fina de verdade.
function fatiasIna() { const l = chancesIna().sort((a, b) => b[1] - a[1]), o = []; while (l.length) { o.push(l.shift()); if (l.length) o.push(l.pop()); } let a = 0; return o.map(([k, p]) => { const f = { k, a, b: a + p * TAU }; a = f.b; return f; }); }
function rodaIna(c, giro) {
  const q = c.getContext('2d'), m = c.width / 2, R = m - 14; q.imageSmoothingEnabled = false; q.clearRect(0, 0, c.width, c.height); for (const [r, cor] of [[R + 10, TINTA], [R + 5, '#ffd23f'], [R + 1, TINTA]]) { q.fillStyle = cor; q.beginPath(); q.arc(m, m, r, 0, TAU); q.fill(); }
  fatiasIna().forEach((f, i) => { const r = W.inatas[f.k], larga = f.b - f.a, cor = corIna(r); q.fillStyle = mistura(cor, TINTA, i % 4 < 2 ? .45 : .62); q.beginPath(); q.moveTo(m, m); q.arc(m, m, R, f.a + giro, f.b + giro); q.closePath(); q.fill(); q.lineWidth = larga < .05 ? 1 : 3; q.strokeStyle = larga < .05 ? cor : TINTA; q.stroke(); q.lineWidth = 12; q.strokeStyle = cor; q.beginPath(); q.arc(m, m, R - 7, f.a + giro, f.b + giro); q.stroke(); if (larga > .1) { const s = pinta('i_' + (SPR['i_' + r.arte] ? r.arte : 'umida'), cor), e = larga > .3 ? 4 : 3, a = (f.a + f.b) / 2 + giro; q.save(); q.translate(m + Math.cos(a) * R * .74, m + Math.sin(a) * R * .74); q.rotate(a + Math.PI / 2); q.drawImage(s, -s.width * e / 2, -s.height * e / 2, s.width * e, s.height * e); q.restore(); } });
  q.fillStyle = TINTA; q.beginPath(); q.arc(m, m, 70, 0, TAU); q.fill(); q.fillStyle = '#2f2c5c'; q.beginPath(); q.arc(m, m, 60, 0, TAU); q.fill(); const meio = inata() ? pinta('i_' + (SPR['i_' + inata().arte] ? inata().arte : 'umida'), corIna(inata())) : null; if (meio) q.drawImage(meio, m - meio.width * 3, m - meio.height * 3, meio.width * 6, meio.height * 6); else { q.fillStyle = '#fbf7ea'; q.font = '700 60px Texto, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('?', m, m + 4); }
  q.fillStyle = TINTA; q.beginPath(); q.moveTo(m - 26, 0); q.lineTo(m + 26, 0); q.lineTo(m, 50); q.fill(); q.fillStyle = '#ff4438'; q.beginPath(); q.moveTo(m - 16, 5); q.lineTo(m + 16, 5); q.lineTo(m, 38); q.fill();
}
let giroIna = 0;
function girarIna(q = 1) {
  if (girando || S.inNova.length || !inaLivre()) return; const n = custoIna(q); if (S.ouro < n) { Som.toca('erro'); return toast('Falta ouro.'); } S.ouro -= n; S.inGiros += q; S.inNova = Array.from({ length: q }, sortearIna); const melhor = S.inNova.reduce((a, b) => W.inatas[b].rar > W.inatas[a].rar ? b : a); salvar();
  const f = fatiasIna().find(f => f.k === melhor), id = S.id, alvo1 = -Math.PI / 2 - (f.a + (f.b - f.a) * entre(.15, .85)), ini = giroIna, fim = alvo1 + Math.ceil((ini - alvo1) / TAU + 5) * TAU, dur = Op.calmo ? 300 : 4200, c = $('rodaIna'), t0 = performance.now(); let casa1 = 0; girando = true; for (const b of $('painel').querySelectorAll('.girar')) b.disabled = true;
  const passo1 = t => { const k = lim((t - t0) / dur, 0, 1); giroIna = ini + (fim - ini) * (1 - (1 - k) ** 3.4); if (!c.isConnected || k >= 1) { girando = false; giroIna = fim; if (S.id === id && c.isConnected) { const rar = W.inatas[melhor]?.rar || 0; Som.toca(rar > 2 ? 'nivel' : 'item'); servico('inatas'); if (rar > 3) letreiro(W.inatas[melhor].n, rar > 4 ? 'Habilidade mítica' : 'Habilidade lendária'); } return; } rodaIna(c, giroIna); const z = giroIna / (TAU / 20) | 0; if (z !== casa1) { casa1 = z; Som.toca('ok'); } requestAnimationFrame(passo1); }; requestAnimationFrame(passo1);
}
function trocarInata(k) { const vida = S.hp / hpMax(), mana = S.mp / mpMax(); S.inata = k; const salva = J.ina.salva; J.ina = novaIna(); J.ina.salva = salva; S.hp = hpMax() * vida; S.mp = mpMax() * mana; ajustar(); }
const ganhosIna = r => ['xp', 'ouro', 'sorte'].some(k => r[k]) && h('div.ganhos', null, [['xp', 'XP'], ['ouro', 'Ouro'], ['sorte', 'Sorte']].filter(([k]) => r[k]).map(([k, n]) => h('span', null, `${n} ${r[k] < 0 ? '' : '+'}${r[k].toLocaleString('pt-BR')}%`)));
const cartIna = (k, p, botao) => { const r = W.inatas[k], [n, cor] = raridadeRaca(r), minha = k === S.inata; return h('div.cart' + (minha ? '.minha' : ''), null, h('div.lin', null, h('div.casa', { c: cor }, iconeIna(r)), h('div.cresce', null, h('b', { style: `color:${cor}` }, r.n), h('small', null, `${n}${minha ? ', a sua habilidade' : ''}`)), p != null && h('b', null, pct(p))), h('p', null, r.d), textoBonus(r) && h('p.nota', null, textoBonus(r) + '.'), ganhosIna(r), botao); };
const inaLivre = () => !!S.inata || S.inGiros > 0 || passaNv(regraTv('tvInata'));
function telaInatas(de) {
  if (!inaLivre()) return [h('p.aviso', null, falta2(regraTv('tvInata'))), h('p', null, 'Uma habilidade inata muda o seu jeito de lutar. O primeiro giro é grátis.'), h('h3', null, 'Habilidades e chances'), chancesIna().sort((a, b) => b[1] - a[1]).map(([k, p]) => cartIna(k, p))];
  if (girando) return h('p', null, 'A roleta está girando.'); const n = custoIna(), n10 = custoIna(10), c = h('canvas', { id: 'rodaIna', width: 560, height: 560, 'aria-label': 'Roleta das habilidades inatas' }), N = [...new Set(S.inNova)].sort((a, b) => W.inatas[b].rar - W.inatas[a].rar); rodaIna(c, giroIna);
  const fica = k => de(() => { trocarInata(k); S.inNova = []; toast(`Sua habilidade inata agora é ${inata().n}.`); }), larga = () => de(() => { S.inNova = []; }), novas = N.filter(k => k !== S.inata);
  return [h('div.roda', null, c), N.length ? [h('h2.centro', null, N.length > 1 ? 'Escolha uma' : novas.length ? `Saiu ${W.inatas[N[0]].n}!` : `Saiu ${W.inatas[N[0]].n} de novo`), S.inata && bt(novas.length ? `Manter ${inata().n}` : 'Continuar', larga, novas.length ? '.sec.girar' : '.pri.girar'), novas.map(k => cartIna(k, null, bt(`Ficar com ${W.inatas[k].n}`, () => fica(k), '.pri')))]
    : [bt(n ? `Girar por ${mil(n)} de ouro` : 'Girar de graça', () => girarIna(), '.pri.girar'), S.inGiros > 0 && bt(`Girar 10 vezes por ${mil(n10)} de ouro`, () => girarIna(10), '.sec.girar')],
    h('p.nota', null, 'Esta roleta é separada da roleta das raças, e os bônus das duas somam. Só uma habilidade fica ativa. Ao tirar outra, você escolhe entre ela e a atual. Quanto mais rara, mais ela muda o seu jeito de lutar.'), h('h3', null, 'Habilidades e chances'), chancesIna().sort((a, b) => b[1] - a[1] || W.inatas[a[0]].rar - W.inatas[b[0]].rar).map(([k, p]) => cartIna(k, p))];
}
const abrirInatas = () => { $('painel')?.remove(); fecharFolha(); servico('inatas'); };
const cartInata = () => inata() ? h('div.cart', null, h('div.lin', null, h('div.casa', { c: corIna(inata()) }, iconeIna(inata())), h('div.cresce', null, h('b', { style: `color:${corIna(inata())}` }, inata().n), h('small', null, `Habilidade inata, ${raridadeRaca(inata())[0].toLowerCase()}`))), h('p', null, inata().d), textoBonus(inata()) && h('p.nota', null, textoBonus(inata()) + '.'), ganhosIna(inata()), bt('Roleta das habilidades', abrirInatas, '.sec')) : h('div.cart', null, h('b', null, 'Você ainda não tem habilidade inata'), h('p', null, 'É um dom à parte da raça. O primeiro giro é grátis.'), bt('Abrir a roleta', abrirInatas, '.pri'));

/* limpeza e admin */
function limparFichaIna(o, s) { o.inata = Object.hasOwn(W.inatas, s.inata) ? s.inata : ''; o.inNova = (Array.isArray(s.inNova) ? s.inNova : []).filter(k => Object.hasOwn(W.inatas, k)).slice(0, 10); o.inGiros = Math.max(0, int(s.inGiros)); }
function arrumaInata() { if (S.inata && !W.inatas[S.inata]) S.inata = ''; S.inNova = S.inNova.filter(k => W.inatas[k]); }
function limparInatas(w) { if (!Object.keys(w.inatas).length) w.inatas = clone(DADOS.inatas); for (const r of Object.values(w.inatas)) { r.chance = lim(r.chance, 0, 1e6); r.rar = lim(int(r.rar), 0, 5); r.forca = lim(r.forca, 0, 20); r.cd = lim(r.cd, 0, 999); for (const [k] of BONUS) r[k] = lim(r[k], -90, 1000); if (!DOMS_INATA.some(d => d[0] === r.dom)) r.dom = ''; if (!ARTES_INATA.some(a => a[0] === r.arte)) r.arte = 'umida'; } }
const adminInatas = () => colecao('Habilidades inatas e roleta', 'inatas', 'h', () => ({ ...clone(DADOS.inatas.umida), n: 'Nova habilidade' }), (o, k) => [campo('Nome', o, 'n', 'txt', M), campo('Descrição', o, 'd', 'area', M), h('p.nota', null, `Chance real na roleta: ${pct(chancesIna().find(c => c[0] === k)[1])}. O jogo soma as chances de todas e divide.`), duas(campo('Chance (peso)', o, 'chance', 'num', mm({ max: 1e6 })), campo('Raridade', o, 'rar', 'sel', mm({ ops: [...RARIDADES.slice(0, 5).map((r, i) => [i, r[0]]), [5, 'Mítica']] })), campo('Mecânica', o, 'dom', 'sel', mm({ ops: DOMS_INATA })), campo('Força da mecânica (vezes)', o, 'forca', 'num', mm({ max: 20 })), campo('Espera (s)', o, 'cd', 'num', mm({ max: 999 })), campo('Desenho', o, 'arte', 'sel', mm({ ops: ARTES_INATA }))), dobra('Bônus em %', () => [duas(BONUS.map(([b, n]) => campo(n[0].toUpperCase() + n.slice(1), o, b, 'num', mm({ min: -90, max: 1000 }))))], 'bh' + k)]);
const campoInata = () => campo('Habilidade inata', S, 'inata', 'sel', { ops: [['', 'Nenhuma'], ...nomes(W.inatas)], ok: () => { J.ina = novaIna(); S.inNova = []; pronto(); painel(); } });
