// Passivas: cada grimório e cada mutação tem a sua, sempre ligada. Os textos e os números ficam em W.passivas e se mudam no admin.
// v é a força e w é o tempo ou o limite de cada uma; {v} e {w} no texto mostram o número de agora.
DADOS.passivas = {}; { const P = (k, n, v, w, d) => { DADOS.passivas[k] = { n, d, v, w, on: 1, tele: 0 }; };
  P('tempo', 'Ponteiro Viajante', 0, 0, 'Abra o mapa, escolha um lugar que você já descobriu e apareça lá, de graça. Só não funciona em masmorras, raids, na torre e no meio da luta com um chefe.');
  P('tfaminto', 'Troco de Minutos', .4, 0, 'Cada inimigo derrotado tira {v} s da espera de todas as magias.');
  P('tpartido', 'Dor Atrasada', 35, 4, 'Só {r}% de cada golpe acerta você agora. Os outros {v}% chegam aos poucos, em {w} segundos, e não derrubam você.');
  P('vazio', 'Ouvido Tapado', 8, 0, 'A cada {v} segundos, o próximo projétil que acertaria você some sem barulho.');
  P('vferro', 'Sobra de Ferro', 3, 15, 'Cada inimigo derrotado vira {v}% da sua vida em escudo, até {w}%.');
  P('vsino', 'Resposta do Sino', .8, 6, 'Quando você leva um golpe, um toque empurra quem está perto e impede que ataque por um instante. A cada {w} segundos.');
  P('osso', 'Osso Duro', 20, 35, 'Com menos de {w}% da vida, você leva {v}% menos dano.');
  P('ocolosso', 'Pés no Chão', 18, 0, 'Parado, você leva {v}% menos dano.');
  P('ojardim', 'Flor de Quem Caiu', 3, 25, 'Inimigos derrotados têm {w}% de chance de deixar uma flor. Passe por ela para curar {v}% da vida.');
  P('luz', 'Clareira', 8, 8, 'Você anda {v}% mais rápido e o mapa se abre de mais longe.');
  P('lespelhos', 'Devolução', 12, 0, '{v}% dos projéteis que acertariam você voltam para os inimigos.');
  P('lsolnegro', 'Fogo Vizinho', 70, 0, 'Quando um inimigo em chamas cai, o fogo pula para quem está perto dele.');
  P('estrela', 'Estrela de Companhia', .9, 5, 'A cada {w} segundos, uma estrela pequena se solta e persegue o inimigo mais próximo.');
  P('ehorizonte', 'Peso Próprio', 10, 110, 'Achados vêm até você de bem mais longe, e tudo perto de você se move {v}% mais devagar.');
  P('eviva', 'Instinto de Lince', 20, 1.5, 'Um golpe crítico deixa você {v}% mais rápido por {w} s.');
  P('palavra', 'Palavra de Graça', 4, 0, 'De {v} em {v} magias, uma sai sem gastar mana.');
  P('pproibida', 'Boca a Boca', 90, 0, 'Quando um inimigo amaldiçoado cai, as maldições passam para o mais próximo.');
  P('ppoema', 'Três Versos', 6, 0, 'Três magias diferentes seguidas curam {v}% da vida.');
  P('ruptura', 'Fio Solto da Realidade', 12, 60, '{v}% dos seus golpes abrem um talho que causa mais {w}% do dano.');
  P('respelho', 'O Outro Leva', 20, 25, 'Um golpe que tiraria mais de {v}% da sua vida quebra o seu reflexo no lugar de você. A cada {w} segundos.');
  P('rtormenta', 'Estática', 1, 130, 'Andar acumula faíscas. A cada poucos passos, um raio salta para até três inimigos.');
  P('fios', 'Último Ponto', 20, 45, 'Com menos de um quarto da vida, os fios costuram você: escudo de {v}% da vida. A cada {w} segundos.');
  P('fteatro', 'Elenco de Apoio', 4, 20, 'Cada boneco ou aliado em cena reduz em {v}% o dano que você leva, até {w}%.');
  P('fnavalha', 'Linha de Costura', .25, 1.6, 'Andando, você deixa um fio fino que corta quem pisa nele por {w} s.');
  P('pintura', 'Em Casa na Tinta', 12, 2, 'Em cima da sua tinta, você anda {v}% mais rápido e recupera mais mana.');
  P('paquarela', 'Bando de Papel', .5, 0, 'Cada bicho pintado cura {v}% da sua vida por segundo.');
  P('pnegra', 'Borrão', 16, 0, '{v}% dos projéteis que acertariam você viram tinta e somem.');
  P('sangue', 'Coração Disparado', 20, 0, 'Quanto menos vida, mais rápido você anda, até {v}%.');
  P('sferro', 'Casca de Ferida', 30, 4, '{v}% do dano que você leva vira escudo por {w} segundos.');
  P('ssede', 'Faro de Ferida', 15, 2, 'Perto de um inimigo ferido, você anda {v}% mais rápido. Cada inimigo derrotado cura {w}% da vida.');
  P('cartas', 'Ás na Manga', 10, 0, 'Cada magia tem {v}% de chance de ficar pronta de novo na hora.');
  P('caposta', 'A Casa Paga', 20, 0, 'Inimigos deixam {v}% mais ouro.');
  P('ctaro', 'Tiragem do Dia', 8, 30, 'Ao entrar em luta, o tarô dá uma bênção sorteada: escudo, mana, pressa ou cura. A cada {w} segundos.');
  P('sombras', 'Passo sem Som', 50, 0, 'Os inimigos só percebem você quando estão {v}% mais perto. Chefes não se enganam.');
  P('slamina', 'Trabalho Limpo', 1, 3, 'Quem você derrota não conta: você some de vista por {v} s. A cada {w} segundos.');
  P('sexercito', 'Marcha', 3, 15, 'Cada soldado de sombra em campo deixa você {v}% mais rápido, até {w}%.');
  for (const k of ['tempo', 'tfaminto', 'tpartido']) DADOS.passivas[k].tele = 1;
}
const chavePas = () => mutGrim() ? S.mutg[S.grim] : S.grim, passivaAgora = () => { const P = S && W.passivas?.[chavePas()]; return P?.on ? P : null; };
const pasD = k => { if (!S || chavePas() !== k) return null; const P = W.passivas[k]; return P?.on ? P : null; };
const teleLivre = () => { const k = chavePas(), P = W.passivas[k], B = W.passivas[S.grim]; return !!(P?.on && P.tele || k !== S.grim && P?.tele && B?.on); };
const numPas = n => num(n).toLocaleString('pt-BR', { maximumFractionDigits: 2 }), textoPas = P => String(P.d).replaceAll('{v}', numPas(P.v)).replaceAll('{w}', numPas(P.w)).replaceAll('{r}', numPas(100 - P.v));
// espera própria de cada passiva, para não disparar sem parar
const vezPas = (k, s) => { const l = J.p.pasT ||= {}; if (l[k] > J.t) return false; l[k] = J.t + s; return true; };

/* números que o resto do jogo consulta */
function velPas() {
  const p = J.p; if (!p) return 1; let P, v = 1; if (P = pasD('luz')) v += P.v / 100; if ((P = pasD('eviva')) && p.lince > J.t) v += P.v / 100; if ((P = pasD('pintura')) && p.naTinta) v += P.v / 100; if (P = pasD('sangue')) v += P.v / 100 * lim(1.1 - S.hp / hpMax(), 0, 1); if ((P = pasD('ssede')) && p.faroF) v += P.v / 100; if (P = pasD('sexercito')) v += Math.min(P.w, P.v * J.aliados.filter(a => a.exI != null).length) / 100; return v;
}
const ouroPas = () => 1 + num(pasD('caposta')?.v) / 100, vistaPas = e => !e.chefe && !(e.brabo > 0) && !e.mundial ? 1 - lim(num(pasD('sombras')?.v), 0, 95) / 100 : 1, imaPas = () => num(pasD('ehorizonte')?.w), nevoaPas = () => num(pasD('luz')?.w);
const lentoPas = (x, y) => { const P = pasD('ehorizonte'), p = J.p; return P && Math.hypot(x - p.x, y - p.y) < 90 ? 1 - lim(P.v, 0, 90) / 100 : 1; };
// projétil que ia acertar você: devolve verdadeiro se a passiva deu um jeito nele
function tiroPas(b) {
  const p = J.p; let P; if (P = pasD('vazio')) { if (vezPas('vazio', P.v)) { fx('anel', b.x, b.y, { t: 12, v: .25, cor: '#dfe5f5' }); ganhaMana(2); return true; } } if ((P = pasD('pnegra')) && Math.random() * 100 < P.v) { jorro('tinta', b.x, b.y, 5, 50, { cor: ['#15121f', '#6a5a9a'], v: .4 }); return true; }
  if ((P = pasD('lespelhos')) && Math.random() * 100 < P.v) { tiro({ x: b.x, y: b.y, a: Math.atan2(-b.vy, -b.vx), v: 190, d: .8, vida: 1, r: 5, forma: 'laminavidro', guia: 3, tema: ['#bff0ff', '#ff9ad8'] }); fx('clarao', b.x, b.y, { t: 10, v: .2, cor: '#bff0ff' }); return true; } return false;
}
AO_SOFRER.push((d, p) => {
  let P; if ((P = pasD('osso')) && S.hp < hpMax() * P.w / 100) d *= 1 - lim(P.v, 0, 95) / 100; if ((P = pasD('ocolosso')) && J.andando == null && !p.dsh) d *= 1 - lim(P.v, 0, 95) / 100; if (P = pasD('fteatro')) d *= 1 - Math.min(P.w, P.v * J.aliados.length, 95) / 100;
  if ((P = pasD('respelho')) && d > hpMax() * P.v / 100 && vezPas('respelho', P.w)) { copiaDash(p.x + 10, p.y, 1.2, VIS_DASH.respelho, VIS_DASH.respelho.c, false); numero(p.x, p.y - 20, 'reflexo', '#a8f0e6'); p.inv = Math.max(p.inv, .5); return 0; }
  if (P = pasD('tpartido')) { const f = d * lim(P.v, 0, 90) / 100; d -= f; p.dorV = num(p.dorV) + f; p.dorT = Math.max(.2, P.w); }
  if (P = pasD('sferro')) ganharEscudo(Math.min(hpMax() * .5, d * P.v / 100), P.w);
  if ((P = pasD('vsino')) && vezPas('vsino', P.w)) { const x = p.x, y = p.y, v = P.v; mz({ x, y, r: 62, dur: .45, passo(z) { if (z.bateu) return; z.bateu = true; for (const e of ferirArea(x, y, 62, v, { empurra: 24 })) if (!e.morto) e.mudo = Math.max(e.mudo || 0, e.chefe ? .3 : 1.2); }, des(q, z, k) { q.globalAlpha *= 1 - k; sinoD(q, x, y - 24, .8, '#cfd6e6', Math.sin(k * 14) * .5); for (let i = 0; i < 3; i++) roda(q, x, y, Math.max(0, 62 * k - i * 8), null, '#cfd6e6', 2 - i * .5); } }); }
  if ((P = pasD('fios')) && S.hp - d < hpMax() * .25 && vezPas('fios', P.w)) { ganharEscudo(hpMax() * P.v / 100, 6); jorro('linha', p.x, p.y, 12, 90, { cor: ['#ff6f91', '#ffe7ee'], v: .6 }); numero(p.x, p.y - 20, 'costurado', '#ff9ab8'); } return d;
});
AO_FERIR.push((e, d, o, crit) => {
  if (o?.quieto) return; let P; if (crit && (P = pasD('eviva'))) J.p.lince = J.t + P.w; if ((P = pasD('ruptura')) && Math.random() * 100 < P.v && !e.passivo) { const x = d * P.w / 100; e.hp -= x; J.cont = (J.cont || 0) + x; const a = entre(-.9, .9), X = e.x, Y = e.y; mz({ x: X, y: Y, dur: .28, des(q, z, k) { const g = eixoG(X, Y, a), L = 17 * Math.min(1, k * 4), w = 3.4 * (1 - k); poli(q, TINTA, [g(-L - 3, 0), g(0, w + 1.8), g(L + 3, 0), g(0, -w - 1.8)]); poli(q, '#ff3d6a', [g(-L, 0), g(0, w), g(L, 0), g(0, -w)]); } }); }
});
AO_MORRER.push(e => {
  const p = J.p; if (e.pouco && e.passivo) return; let P; if (P = pasD('tfaminto')) for (let i = 0; i < p.cd.length; i++) p.cd[i] = Math.max(0, p.cd[i] - P.v); if (P = pasD('vferro')) ganharEscudo(Math.min(hpMax() * P.w / 100, num(p.escudo) + hpMax() * P.v / 100), 8);
  if ((P = pasD('ojardim')) && Math.random() * 100 < P.w) { const x = e.x, y = e.y, v = P.v; mz({ x, y, dur: 9, chao: true, passo(z) { if (z.t > .4 && Math.hypot(J.p.x - x, J.p.y - y) < 17) { curar(hpMax() * v / 100); jorro('petala', x, y, 8, 60, { cor: ['#ffd6e0', '#fbf3dc'], v: .6 }); Som.toca('cura'); z.dur = 0; } }, des(q, z) { q.globalAlpha *= Math.min(1, (z.dur - z.t) * 2); luz(q, x, y, 20, '#9fe08a', .5); florD(q, x, y, 6.5 * Math.min(1, z.t * 5), 1, '#ffd6e0', z.t); } }); }
  if ((P = pasD('lsolnegro')) && e.fogo > 0) for (const o of perto(e.x, e.y, P.v)) if (o !== e && !o.morto && !o.passivo) { o.fogo = Math.max(o.fogo || 0, 2.5); fx('risco', o.x, o.y, { v: .3, cor: '#ff8a2a', vy: -60 }); }
  if (P = pasD('pproibida')) { const n = eMaldito(e); if (n > 0) { const o = perto(e.x, e.y, P.v).filter(o => o !== e && !o.morto && !o.passivo).sort((a, b) => dist(a, e) - dist(b, e))[0]; if (o) { amaldicoa(o, n); fx('letra', o.x, o.y - 8, { v: .6, cor: '#e6a0ff', vy: -20, t: 1.3 }); } } }
  if (P = pasD('ssede')) suga(P.w); if ((P = pasD('slamina')) && vezPas('slamina', P.w)) p.breu = Math.max(num(p.breu), J.t + P.v);
});
// depois de cada magia
function magiaPas(m, i, custo) {
  const p = J.p; let P; if ((P = pasD('palavra')) && custo > 0 && (p.magN = num(p.magN) + 1) >= Math.max(1, P.v)) { p.magN = 0; S.mp = Math.min(mpMax(), S.mp + custo); numero(p.x, p.y - 20, 'de graça', '#8fb8ff'); } if ((P = pasD('cartas')) && Math.random() * 100 < P.v && p.cd[i] > 1) { p.cd[i] = 0; numero(p.x, p.y - 20, 'de novo!', '#ffd76a'); fx('cartinha', p.x, p.y - 14, { v: .7, t: 1.4, vy: -40, va: 9 }); }
  if (P = pasD('ppoema')) { const l = p.versos ||= []; if (l.includes(i)) l.length = 0; l.push(i); if (l.length >= 3) { l.length = 0; curar(hpMax() * P.v / 100); jorro('letra', p.x, p.y, 8, 60, { cor: ['#ffe0ef', '#e08ab8'], v: .6 }); } }
}
AO_PASSO.push((dt, p) => {
  let P; if (p.dorV > 0) { const n = Math.min(p.dorV, Math.max(p.dorV, hpMax() * .01) * dt / Math.max(.2, p.dorT)); p.dorT = Math.max(.2, p.dorT - dt); p.dorV -= n; if (p.dorV < 1) p.dorV = 0; if (!S.adm.imortal) S.hp = Math.max(1, S.hp - n); }
  const cid = naCidade(p.x, p.y); if (P = pasD('pintura')) { const o = (J.tintas || []).find(b => b.c !== 3 && Math.hypot(b.x - p.x, b.y - p.y - 5) < b.r); p.naTinta = !!o; if (o) S.mp = Math.min(mpMax(), S.mp + mpMax() * P.w / 100 * dt); } if (P = pasD('paquarela')) { const n = bichos().length; if (n && S.hp < hpMax()) curar(hpMax() * P.v / 100 * n * dt, false); }
  if (cid || p.fundo > 0) return; if (P = pasD('ssede')) { p.faroT = num(p.faroT) - dt; if (p.faroT <= 0) { p.faroT = .3; p.faroF = perto(p.x, p.y, 150).some(e => !e.passivo && e.hp < e.max * .6); } }
  if ((P = pasD('estrela')) && alvo(170) && vezPas('estrela', Math.max(.2, P.w))) { const e = alvo(170); tiro({ a: vaiA(p.x, p.y, e.x, e.y) + entre(-.6, .6), v: 140, d: P.v, vida: 1.8, r: 5, forma: 'estrela', guia: 6 }); }
  if (P = pasD('rtormenta')) { const m = Math.hypot(p.x - (p.estX ?? p.x), p.y - (p.estY ?? p.y)); p.estX = p.x; p.estY = p.y; if (m < 60) p.est = Math.min(P.w, num(p.est) + m); if (p.est >= P.w && inimigosPerto(130, 1).length) { p.est = 0; cadeia(p, 3, 90, (e, o) => { raioDe(o.x, o.y, e.x, e.y, .25, 1.5); ferir(e, P.v); }); Som.toca('trovao'); } }
  if (P = pasD('fnavalha')) { const d = Math.hypot(p.x - (p.linX ?? p.x - 99), p.y - (p.linY ?? p.y)); if (d > 24) { const X = p.linX, Y = p.linY, x = p.x, y = p.y, v = P.v; p.linX = x; p.linY = y; if (d < 60 && X != null && J.ini.some(e => !e.fora)) mz({ x, y, dur: P.w, chao: true, foi: new Set(), passo() { naLinha(X, Y + 6, vaiA(X, Y, x, y), d, 3, e => { if (this.foi.has(e) || e.passivo) return; this.foi.add(e); ferir(e, v, { quieto: true, cor: '#ffd0dc' }); }); }, des(q, z, k) { q.globalAlpha *= 1 - k; risca(q, X, Y + 7, x, y + 7, TINTA, 2.2); risca(q, X, Y + 7, x, y + 7, '#f4f6ff', .9); } }); } }
  if (P = pasD('ctaro')) { const luta = J.ini.some(e => !e.fora && !e.passivo); if (luta && !p.lutaT && vezPas('ctaro', P.w)) { const k = Math.random() * 4 | 0; if (k === 0) ganharEscudo(hpMax() * P.v / 50, 10); if (k === 1) S.mp = Math.min(mpMax(), S.mp + mpMax() * P.v / 20); if (k === 2) p.dpressa = Math.max(num(p.dpressa), P.v); if (k === 3) curar(hpMax() * P.v / 50); numero(p.x, p.y - 22, ['escudo', 'mana', 'pressa', 'cura'][k], '#ffe08a', 1.2); mostraArc(Math.random() * ARCANO.length | 0, false); } p.lutaT = luta; }
});
AO_LIMPAR.push(p => { p.pasT = null; p.dorV = 0; p.versos = null; p.magN = 0; p.faroF = p.naTinta = false; p.lince = 0; });

/* teletransporte pelo mapa */
let teleLigado = true, alvoTele = null;
const podeTele = () => { if (J.m?.tipo !== 'mundo' || J.m.meu || J.m.exp || J.m.torre || J.m.raid) return 'Aqui o teletransporte não funciona.'; if (J.ini.some(e => e.chefe && !e.fora)) return 'Não dá para teletransportar no meio da luta com um chefe.'; if (J.p.morto || J.prova) return 'Agora não dá.'; return ''; };
function tocaTele(x, y, raio) { // no mapa: um toque escolhe, o segundo leva
  const nao = podeTele(); if (nao) { toast(nao); return true; } if (!visto(x, y)) { alvoTele = null; toast('Você ainda não descobriu esse lugar.'); return true; }
  if (alvoTele && Math.hypot(alvoTele.x - x, alvoTele.y - y) < raio) { const o = alvoTele; alvoTele = null; soltaPausa(); fazTele(o.x, o.y); return true; } alvoTele = { x, y }; toast('Toque de novo no mesmo lugar para aparecer lá.'); return true;
}
function fazTele(x, y) {
  const esc = J.gente.find(g => g.tipo === 'escolta' && g.segue); const o = livre(x, y); if (Math.hypot(o.x - x, o.y - y) > 130) return toast('Não há chão firme nesse lugar.'); irMundo(o.x, o.y); const p = J.p; p.inv = 2; const c = VIS_DASH[chavePas()]?.c || ['#4fe0cf', '#ffffff']; Som.toca('rasgo'); jorro('engrenagem', p.x, p.y, 14, 100, { cor: c, v: .7 }); fx('anel', p.x, p.y, { t: 40, v: .5, cor: c[0] }); mz({ x: p.x, y: p.y, dur: .9, chao: true, des(q, z, k) { q.globalAlpha *= Math.min(1, (1 - k) * 2); relogioD(q, z.x, z.y, 34 * Math.min(1, k * 5), k * 3, c[0], c[1]); } }); if (esc) toast(`${esc.n} não acompanhou o salto e voltou para a cidade.`); salvar();
}
const marcaTele = (q, e, f) => { if (alvoTele && teleLigado && teleLivre()) relogioD(q, alvoTele.x / T * e, alvoTele.y / T * e, 11 * f, J.t, '#4fe0cf'); };
const barraTele = redesenha => { alvoTele = null; if (!teleLivre()) return null; const outros = ORDEM_REINOS.filter(k => k !== S.reino && W.reinos[k] && reinoAberto(k)), b = h('button.sec.cresce', { type: 'button', 'aria-pressed': String(teleLigado), onclick: () => { teleLigado = !teleLigado; alvoTele = null; b.setAttribute('aria-pressed', String(teleLigado)); b.textContent = rot(); redesenha(); } }), rot = () => teleLigado ? 'Tocar no mapa: teletransportar' : 'Tocar no mapa: marcar destino'; b.textContent = rot();
  return h('div.barratele', null, b, outros.length > 0 && h('select', { 'aria-label': 'Ir para outro reino', onchange: ev => { const k = ev.target.value; if (!k) return; const nao = podeTele(); if (nao) { ev.target.value = ''; return toast(nao); } soltaPausa(); irReino(k); } }, h('option', { value: '' }, 'Outro reino'), outros.map(k => h('option', { value: k }, W.reinos[k].n)))); };

/* menu Grimório e admin */
const cartPassiva = () => { const k = chavePas(), P = W.passivas[k], B = W.passivas[S.grim]; return [P?.on && h('div.cart', null, h('b', null, `Passiva: ${P.n}`), h('p', null, textoPas(P)), k !== S.grim && P.tele && B?.on && h('p.nota', null, `Você também mantém ${B.n}: ${textoPas(B)}`)), !P?.on && k !== S.grim && P?.tele && B?.on && h('div.cart', null, h('b', null, `Passiva: ${B.n}`), h('p', null, textoPas(B)))]; };
const nomeLivroK = k => W.grimorios[k]?.n || W.mutagrim[k]?.n || k;
const camposPas = P => [campo('Nome', P, 'n', 'txt', mm()), campo('Descrição ({v} e {w} mostram os números)', P, 'd', 'area', mm()), duas(campo('Força (v)', P, 'v', 'num', mm({ min: 0, max: 9999 })), campo('Tempo ou limite (w)', P, 'w', 'num', mm({ min: 0, max: 9999 }))), duas(campo('Ligada', P, 'on', 'sel', mm({ ops: [[1, 'Sim'], [0, 'Não']] })), campo('Teletransporte pelo mapa', P, 'tele', 'sel', mm({ ops: [[1, 'Sim'], [0, 'Não']] })))];
const adminPasDash = () => dobra('Passivas e dashes dos grimórios', () => [h('p.nota', null, 'Cada grimório e cada mutação tem uma passiva e um dash. A transformação tem um dash próprio.'), Object.keys(W.passivas).map(k => dobra(nomeLivroK(k), () => [h('h3', null, 'Passiva'), camposPas(W.passivas[k]), W.dashes[k] && [h('h3', null, 'Dash'), camposDash(W.dashes[k])], W.dashes[k + '_f'] && [h('h3', null, 'Dash da transformação'), camposDash(W.dashes[k + '_f'])]].flat(2), 'pas' + k))], 'pasdash');
function limparPassivas(w) { const D = w.passivas = obj(w.passivas); for (const k of Object.keys(D)) { const o = D[k], d = DADOS.passivas[k]; if (!d || !o || typeof o !== 'object') { delete D[k]; continue; } o.n = txt(o.n ?? d.n, 60); o.d = txt(o.d ?? d.d, 400); for (const c of ['v', 'w']) o[c] = lim(num(o[c], d[c]), 0, 9999); o.on = int(o.on, 1) ? 1 : 0; o.tele = int(o.tele) ? 1 : 0; } for (const k in DADOS.passivas) D[k] ||= clone(DADOS.passivas[k]); }
const pasMan = k => { const P = W.passivas[k], D = W.dashes[k], F = W.dashes[k + '_f']; return [P?.on && h('p', null, h('b', null, `Passiva: ${P.n}. `), textoPas(P)), D && h('p', null, h('b', null, `Dash: ${D.n}. `), D.d), F && h('p', null, h('b', null, `Dash transformado: ${F.n}. `), F.d)]; };
