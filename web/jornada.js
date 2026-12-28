// Jornada: depois do Atlas, cada reino tem uma missão principal em capítulos, e cada um se abre quando os guardiões do anterior caem.
// Um capítulo por região: enfrentar as criaturas, ajudar os moradores e então o guardião. As chaves são os números das regiões.
{
  const cap = (n, d, fala, quem, mata, miss = 2) => ({ n, d, fala, quem, mata, miss });
  DADOS.jornada = {
    5: cap('Poeira nos olhos', 'Remendo está cercada de poeira viva. Ninguém sai de casa há semanas.', 'Limpe a estrada e ajude quem ficou. Só assim a Rata Rainha põe o focinho para fora.', 'Dona Zefa', 40),
    6: cap('A vila que esqueceu o nome', 'Os espantalhos da Vila Esquecida expulsaram os próprios donos.', 'Eles têm medo de gente que não tem medo. Mostre isso a eles.', 'Dona Zefa', 50),
    7: cap('O fundo do monte', 'Tudo o que o mundo jogou fora se juntou e aprendeu a andar.', 'Se a Lata-Mor cair, a gente reconstrói a vila com ela.', 'Dona Zefa', 60),
    8: cap('Um fio solto', 'Alguém puxou um fio na orla da mata, e as árvores começaram a se desfazer.', 'Siga o fio até o novelo. E não puxe nada sem perguntar.', 'Filó', 60),
    9: cap('Passos na teia', 'As trilhas mudam de lugar à noite. As tesouras cortam quem não paga pedágio.', 'A Tesoura-Mãe só respeita quem anda sem tremer a teia.', 'Filó', 70),
    10: cap('O que ferve no caldeirão', 'As bruxas preparam um feitiço que costura a mata inteira por dentro.', 'Apague o fogo. Eu cuido do resto da receita.', 'Filó', 80),
    11: cap('A música parou', 'Os sapos da várzea cantavam para o rio dormir. Agora só um grita.', 'Faça silêncio na várzea e o rio volta a escutar.', 'Seu Marejo', 70),
    12: cap('Água que não reflete', 'Os rios ficaram turvos, e quem olha para eles não se vê.', 'O Véu Profundo bebe os reflexos. Traga o meu de volta, por favor.', 'Seu Marejo', 80),
    13: cap('A raiz do veneno', 'A nascente está doente, e a flor mais bonita do jardim é a culpada.', 'Não cheire a Lótus Rainha. Não elogie. Só corte.', 'Seu Marejo', 90),
    14: cap('Pegadas na fuligem', 'Os lobos do império caçam qualquer um que ainda tenha um nome.', 'Atravesse a neve preta e apague os olhos deles.', 'Odete', 80),
    15: cap('Do outro lado do muro', 'A muralha anda. Cada noite ela fica um passo mais perto da vela.', 'Se o portão anda, ele também tropeça. Derrube.', 'Odete', 90),
    16: cap('A última vela', 'No Trono sem Luz, o Carrasco risca do mapa os lugares que ninguém defende.', 'É aqui que o império termina. Ou a gente. Vá.', 'Odete', 100),
  };
}
const ORDEM_REINOS = Object.keys(DADOS.reinos), PRIMEIRO = ORDEM_REINOS[0];
const reinoVencido = k => regioesDe(k).every(i => S.selos[i]);
// Um reino se abre com todos os guardiões dos reinos anteriores. O admin pode abrir na mão.
const reinoAberto = k => !!(S.adm.tudo || S.abertos[k]) || ORDEM_REINOS.slice(0, ORDEM_REINOS.indexOf(k)).every(reinoVencido);
const faltaPara = k => ORDEM_REINOS.slice(0, ORDEM_REINOS.indexOf(k)).find(r => !reinoVencido(r));
const guardiao = r => W.inimigos[W.regioes[r].guarda].n;
// região do capítulo atual do reino; null quando os guardiões já caíram
const capitulo = (k = S.reino) => k === PRIMEIRO ? null : regioesDe(k).find(i => !S.selos[i]) ?? null;
const jor = r => S.jor[r] ||= { m: 0, f: 0 };
const missoesDe = r => Object.keys(W.missoes).filter(id => W.missoes[id].reg === r);
const pedeMissoes = r => Math.min(W.jornada[r].miss, missoesDe(r).length), fezMissoes = r => missoesDe(r).filter(id => S.miss.ok[id] || S.obras[id]).length;
function passosDe(r) { const o = jor(r), C = W.jornada[r], q = pedeMissoes(r); return [{ t: `Derrote criaturas em ${W.regioes[r].n}`, n: Math.min(o.m, C.mata), q: C.mata }, { t: `Cumpra missões dos moradores em ${W.regioes[r].n}`, n: Math.min(fezMissoes(r), q), q }, { t: `Derrote ${guardiao(r)}`, n: S.selos[r] ? 1 : 0, q: 1 }]; }
const passoAtual = r => S.selos[r] ? 3 : Math.max(0, passosDe(r).findIndex(p => p.n < p.q));
const guardaLivre = r => W.regioes[r].reino === PRIMEIRO || !!S.selos[r] || S.adm.tudo || capitulo(W.regioes[r].reino) === r && passoAtual(r) === 2;
// as missões dos moradores se abrem junto com o capítulo da região delas
const missaoAberta = id => { const r = W.missoes[id].reg, k = W.regioes[r].reino; return k === PRIMEIRO || S.adm.tudo || !!S.miss.ok[id] || !!ativa(id) || reinoAberto(k) && regioesDe(k).filter(i => i < r).every(i => S.selos[i]); };
const abreCom = id => { const r = W.missoes[id].reg, k = W.regioes[r].reino; if (!reinoAberto(k)) return guardiao(regioesDe(ORDEM_REINOS[ORDEM_REINOS.indexOf(k) - 1]).at(-1)); return guardiao(regioesDe(W.regioes[r].reino).find(i => i < r && !S.selos[i]) ?? r); };

function jornadaMorte(e) { if (e.pouco || J.m.tipo !== 'mundo' || S.reino === PRIMEIRO) return; const r = regiaoEm(J.m, e.x / T | 0, e.y / T | 0); if (r === capitulo()) jor(r).m++; }
// confere os passos e paga cada um uma vez
function jornadaPasso() {
  const r = capitulo(); if (r == null || J.vitrine) return; const o = jor(r), k = passoAtual(r); if (k <= o.f) return; const nv = lim(S.nivel, ...W.regioes[r].nv), ouro = Math.round((3 + nv * 1.1) * 25 * (k - o.f)); o.f = k; S.ouro += ouro; Som.toca('nivel');
  letreiro(W.jornada[r].n, k === 2 ? `${guardiao(r)} apareceu no fim da região` : 'Agora ajude os moradores'); premiar(xpProx(nv) * .4, J.p.x, J.p.y); toast(`Missão principal: passo concluído, +${mil(ouro)} de ouro.`); hudTudo(); salvar();
}
// chamada quando um guardião cai pela primeira vez
function jornadaGuarda(r) {
  const k = W.regioes[r].reino; if (k !== PRIMEIRO) { jor(r).f = 3; const nv = W.regioes[r].nv[1], i = criarItem(Math.min(nv, Math.max(S.nivel, W.regioes[r].nv[0])), { rar: 3 + (Math.random() < .35) }); if (!guardar(i)) J.chao.push({ k: 'item', i, x: J.p.x, y: J.p.y + 14, t: 0 }); premiar(xpProx(lim(S.nivel, ...W.regioes[r].nv)), J.p.x, J.p.y); toast(`Capítulo concluído: ${W.jornada[r].n}. Você ganhou ${i.n}.`); }
  if (!reinoVencido(k)) return; const p = ORDEM_REINOS[ORDEM_REINOS.indexOf(k) + 1]; if (p && reinoAberto(p)) setTimeout(() => { if (!J.vitrine && S.reino === k) { letreiro(`${W.reinos[p].n} se abriu`, 'Use o Portão da cidade'); Som.toca('nivel'); } }, 2600); else if (!p) setTimeout(() => letreiro('Todos os reinos estão livres', 'O mundo inteiro cabe no seu livro'), 2600);
}
// Personagem salvo em um reino que agora está fechado volta para a cidade do último reino aberto, sem perder nada.
function voltarAberto() { if (reinoAberto(S.reino)) return ''; const de = S.reino; S.reino = ORDEM_REINOS.filter(reinoAberto).at(-1) || PRIMEIRO; S.pos = null; return de; }

/* textos e telas */
function rumoAtual() { // [título, explicação, feito, total]
  const h = PASSOS_HIST[S.hist], r = capitulo(); if (S.reino === PRIMEIRO) { if (h && S.hist < 4) return [h[0], h[1], Math.min(h[3], h[2](S)), h[3]]; const p = ORDEM_REINOS.find(k => reinoAberto(k) && !reinoVencido(k)); return p && p !== PRIMEIRO ? ['Vá ao Portão', `O caminho para ${W.reinos[p].n} se abriu. O Portão fica no alto da cidade`, 0, 0] : rumoConto(); }
  if (r == null) { const p = ORDEM_REINOS.find(k => !reinoVencido(k)); return p ? ['Vá ao Portão', `Este reino está livre. Agora o Portão leva a ${W.reinos[p].n}. Ele fica no alto da cidade`, 0, 0] : rumoConto(); }
  const s = passosDe(r)[passoAtual(r)]; return [W.jornada[r].n, s.t, s.n, s.q];
}
const cartaCapitulo = r => { const C = W.jornada[r], feito = !!S.selos[r], atual = capitulo(W.regioes[r].reino) === r, k = passoAtual(r); return h('div.cart' + (feito || atual ? '' : '.apagado'), null, h('h3', null, (feito ? '✓ ' : '') + C.n), h('p.nota', null, `${W.regioes[r].n}, níveis ${W.regioes[r].nv.join(' a ')}`), atual && [h('p', null, C.d), h('p', null, `${C.quem}: "${C.fala}"`), passosDe(r).map((p, i) => h('p' + (i > k ? '.apagado' : i === k ? '.ef' : ''), null, `${i < k ? '✓ ' : ''}${p.t}${p.q > 1 ? `: ${mil(p.n)}/${mil(p.q)}` : ''}.`))], !feito && !atual && h('p', null, 'Abre quando o guardião anterior cair.')); };
function pJornada() {
  if (S.reino === PRIMEIRO) return h('div.cart', null, h('h3', null, 'História'), PASSOS_HIST.slice(0, 4).map((p, i) => h('p' + (i > S.hist ? '.apagado' : ''), null, h('b', null, (i < S.hist ? '✓ ' : '') + p[0]), ': ' + p[1] + '.')), h('p.nota', null, reinoVencido(PRIMEIRO) ? 'Os cinco guardiões caíram. O Portão da cidade já leva ao próximo reino.' : 'Derrote os cinco guardiões do Atlas para abrir o próximo reino no Portão.'));
  return [h('h3', null, `Missão principal: ${reino().n}`), regioesDe(S.reino).map(cartaCapitulo)];
}
function pPortao(de, paga, fim) {
  return [margemAberta() ? h('button.op', { type: 'button', c: '#d8434f', onclick: () => { fim(); irMargem(); } }, h('b', null, 'A Margem, a mesa do Revisor'), h('small', null, S.conto.v ? 'Volte para enfrentá-lo de novo e ver outro final.' : `O último capítulo da história. Níveis ${niveisDe(ORDEM_REINOS.at(-1)).join(' a ')}, conforme o seu.`)) : null, h('button.op', { type: 'button', c: '#ffd76a', disabled: J.m.tipo === 'paco', onclick: () => { fim(); irPaco(); Som.toca('rasgo'); salvar(); } }, h('b', null, `${PACO.n}, a cidade do castelo`), h('small', null, 'Sem inimigos. Lojas, oficinas, casas à venda e muita conversa.')), h('button.op', { type: 'button', c: '#ff9a5a', onclick: () => { $('painel').remove(); servico('expeds'); } }, h('b', null, 'Expedições'), h('small', null, `Terras fora da história, a partir do nível ${mil(Math.min(...Object.values(W.expeds).map(o => o.nv)))}.`)), h('p', null, 'Cada reino é um mapa inteiro. Um reino se abre quando todos os guardiões do anterior caem.'), ORDEM_REINOS.map(k => { const r = W.reinos[k], [a, b] = niveisDe(k), aqui = k === S.reino, ab = reinoAberto(k), ef = efeitosReino(r), f = faltaPara(k), l = regioesDe(k);
    return h('button.op', { type: 'button', c: ab ? r.cor : '#4a4f82', disabled: aqui || !ab, onclick: () => { trocarReino(k); fim(); irReino(k); } }, h('b', null, (reinoVencido(k) ? '✓ ' : '') + r.n), h('small', null, aqui ? 'Você está aqui' : ab ? `Níveis ${a} a ${b}${perigoso(a) ? ', muito perigoso para você' : ''}. Guardiões: ${selosDe(k)} de ${l.length}` : `Fechado. Falta derrotar os guardiões de ${W.reinos[f].n} (${selosDe(f)} de ${regioesDe(f).length})`), ab && h('small', null, r.d), ab && ef && h('small', null, ef)); })];
}
/* o lugar do guardião enquanto o capítulo não chega nele */
function desenhaSelos(q) {
  if (J.m.tipo !== 'mundo' || S.reino === PRIMEIRO) return; for (const g of J.m.guardas) { if (guardaLivre(g.r) || dist(g, J.p) > 420) continue; const t = J.t, cor = '#9aa3d6'; q.save(); q.translate(g.x, g.y); q.globalAlpha = .5; q.strokeStyle = TINTA; q.lineWidth = 6; q.beginPath(); q.ellipse(0, 0, 58, 42, 0, 0, TAU); q.stroke(); q.strokeStyle = cor; q.lineWidth = 2.5; q.setLineDash([9, 6]); q.lineDashOffset = -t * 9; q.stroke(); q.setLineDash([]); q.globalAlpha = 1;
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + t * .15, x = Math.cos(a) * 58, y = Math.sin(a) * 42; q.fillStyle = TINTA; q.fillRect(x - 5, y - 13, 10, 16); q.fillStyle = cor; q.fillRect(x - 3.5, y - 11.5, 7, 13); q.fillStyle = '#fff'; q.fillRect(x - .8, y - 8, 1.6, 6); }
    q.fillStyle = TINTA; q.fillRect(-11, -8, 22, 18); q.fillStyle = cor; q.fillRect(-9, -6, 18, 14); q.strokeStyle = TINTA; q.lineWidth = 6; q.beginPath(); q.arc(0, -8, 7, Math.PI, 0); q.stroke(); q.strokeStyle = cor; q.lineWidth = 2.5; q.stroke(); q.fillStyle = TINTA; q.fillRect(-2, -2, 4, 7); q.restore(); J.des.rot(guardiao(g.r), g.x, g.y - 30, '#fff', 8); J.des.rot('Selado: siga a missão principal', g.x, g.y + 26, '#dfe3ff', 7); }
}
