// Despertar: a transformação de cada grimório pede nível alto e uma relíquia só dele, guardada pelo chefe da Provação do Livro.
// S.desp: { grimório: 1 } para os que já despertaram. Vale também para as mutações do mesmo grimório e continua depois de renascer.
{
  const D = DADOS, r = (k, n, arte, cor, d, masm, chefe, ccor) => { D.materiais['rel_' + k] = { n, arte, cor, valor: 25000, rar: 4, pesca: '', d }; D.despertar[k] = { item: 'rel_' + k, masm, chefe, cor: ccor }; };
  Object.assign(D.regras, { despNivel: 10, despVida: 2.5, despDano: 1.2 }); D.despertar = {};
  r('tempo', 'Corda da Primeira Hora', 'm_corda', '#19b3a2', 'A mola que deu o primeiro tique do mundo. Ainda está quente.', 'relojoaria', 'O Relojoeiro Zero', '#19b3a2');
  r('vazio', 'Prego do Silêncio', 'm_prego', '#8d97b5', 'Onde ele entra, o som não volta.', 'ferrovelho', 'Rei do Último Ruído', '#5d6680');
  r('osso', 'Dente do Primeiro Rei', 'm_dente', '#d9c99a', 'Pequeno, mas todos os ossos obedecem.', 'cripta', 'O Coveiro Enterrado', '#d9c99a');
  r('luz', 'Gota de Meio-Dia', 'm_gotasol', '#ffc81f', 'Um pingo de sol que nunca viu a noite.', 'nascente', 'Carpa sem Sombra', '#ffc81f');
  r('estrela', 'Semente de Constelação', 'm_semestrela', '#6474ff', 'Plantada no escuro, dá um céu inteiro.', 'observatorio', 'Astro que Não Caiu', '#6474ff');
  r('palavra', 'Selo da Palavra Muda', 'm_selo', '#4fc27a', 'Guarda a única palavra que ninguém escreveu.', 'tinteiro', 'A Palavra Engolida', '#2f9e57');
  r('ruptura', 'Lasca do Fim', 'm_lasca', '#e0384a', 'Um pedaço do lugar onde o papel acaba.', 'forja', 'O Erro que Volta', '#d8434f');
  Object.assign(SPR, {
    m_corda: g('...bbbb... ..bccccb.. .bc.bb.cb. bc.b..b.cb bc.bl.b.cb bc..bb..cb .bc....cb. ..bcccc.b. ...bbbb.b. ........bb', '#fff2b0', { cheio: 1 }),
    m_prego: g('bbbbbb. sbbbbs. ..bl... ..bl... ..bl... ..bs... ..bs... ..bs... ...s... ...s...', '#ffffff', { cheio: 1 }),
    m_dente: g('.bb..bb. blbbbbbb blbbbbbs bbbbbbbs bbbbbbbs .bbbbbs. .bb.bbs. .bs..bs. .s...s..', '#ffffff', { cheio: 1 }),
    m_gotasol: g('....w.... ....b.... ...bbb... ..bbbbb.. ..blbbb.. .blwbbbb. .blbbbbs. .bbbbbbs. ..bbbss.. ...sss...', '#fffbe0', { cheio: 1 }),
    m_semestrela: g('....b.... ....b.... ...bbb... ...blb... bbblwlbbb .bblwlbb. ..bblbb.. ..bbbbb.. .bbs.sbb. .bs...sb.', '#ffffff', { cheio: 1 }),
    m_selo: g('..bbbbb.. .bbbbbbb. bblcccbbb bbcbbbcbb bbcbbbcbs bbcbcbcbs bbbcccbss .bbbbbss. ..sssss.. ...c.c...', '#ffffff', { cheio: 1 }),
    m_lasca: g('......b. .....bb. ....blb. ...blbb. ..blbbb. .blbbbs. .bbcbs.. bbcbs... bcbs.... bs......', '#2a1530', { cheio: 1 }),
  });
}
const relDe = g => W.despertar?.[g], temRel = g => { const o = relDe(g); return o && W.materiais[o.item] ? qtdMat(o.item) : 0; };
// grimório criado no admin, sem relíquia própria, só pede o nível
const desperto = (g = S.grim) => !!(S.adm.tudo || S.desp?.[g] || !W.materiais[relDe(g)?.item]), nvDesp = (g = S.grim) => Math.min(cap(), nvForma(W.grimorios[g]));
function despertar(g = S.grim) {
  const o = relDe(g); if (desperto(g) || !o) return false; if (S.nivel < nvDesp(g)) { toast(`Chegue ao nível ${mil(nvDesp(g))} para despertar o grimório.`); return false; } if (!tirarMat(o.item, 1)) { toast(`Falta ${W.materiais[o.item].n}.`); return false; }
  S.desp[g] = 1; $('painel')?.remove(); fecharFolha(); pausar(false); J.p.inv = Math.max(num(J.p.inv), 3); gesto('despertar', { cor: G().cor, tx: G().fnome }); J.f.grim = S.grim; J.f.barra = 1; hudTudo(); salvar(); letreiro('Seu grimório despertou', `${G().fnome} está pronta para usar`); penumbra(1.4, .7); treme(.4); for (let i = 0; i < 5; i++) fx('anel', J.p.x, J.p.y, { t: 40 + i * 32, v: .5 + i * .15, cor: i % 2 ? '#ffffff' : G().cor }); faisca(J.p.x, J.p.y, G().cor, 60, 150); return true;
}

/* a Provação do Livro: masmorra só do grimório em uso, com um chefe mais forte */
const nvProva = () => Math.round(Math.max(nvDesp(), S.nivel) * (1 + W.regras.despNivel / 100));
const travaProva = () => S.nivel < nvDesp() && !S.adm.tudo ? `Abre no nível ${mil(nvDesp())}.` : !J.m || J.p.morto ? 'Agora não dá.' : J.m.tipo !== 'mundo' || J.m.meu || J.prova || J.chefe ? 'Entre a partir do mapa de um reino, longe de chefes.' : '';
function irProva() { const t = travaProva(), o = relDe(S.grim); if (t || !o) return toast(t || 'Este grimório não tem provação.'); $('painel')?.remove(); fecharFolha(); pausar(false); irMasmorra(W.masmorras[o.masm] ? o.masm : Object.keys(W.masmorras)[0], nvProva()); J.m.desperta = S.grim; letreiro('Provação do Livro', `${o.chefe} guarda ${W.materiais[o.item].n}`); }
function poeChefeProva(e) { const o = relDe(J.m.desperta), R = W.regras; if (!e || !o) return e; e.b = { ...e.b, n: o.chefe, cor: corOk(o.cor, e.b.cor), dano: num(e.b.dano, 1) * R.despDano }; e.max = e.hp = Math.round(e.hp * R.despVida); e.provacao = 1; return e; }
function provaMorte(e) { if (!e.provacao || !J.m.desperta) return; const o = relDe(J.m.desperta), i = criarMat(o.item, 1); if (!guardar(i)) J.chao.push({ k: 'item', i, x: e.x, y: e.y + 12, t: 0 }); setTimeout(() => { if (S && !J.vitrine) { letreiro(W.materiais[o.item].n, 'Abra o menu Grimório para despertar'); Som.toca('nivel'); } }, 1500); salvar(); }
// cair na provação só leva de volta ao mapa
function caiuProva() { const m = J.m; toast('O livro se fechou. Você não perdeu nada e pode tentar de novo.'); setTimeout(() => { if (J.m !== m || !S) return; S.hp = Math.round(hpMax() * .6); S.mp = mpMax(); sairMasmorra(); J.p.inv = 4; hudTudo(); }, 1600); }

/* tela: o cartão da transformação, na aba Grimório */
const nomeRel = g => W.materiais[relDe(g)?.item]?.n || '', ondeRel = g => `Cai na Provação do Livro, com ${relDe(g).chefe}. Abre no menu Grimório, com este grimório em uso, a partir do nível ${mil(nvDesp(g))}.`;
function cartForma() {
  if (!G().forma) return null; const g = S.grim, o = relDe(g), nv = nvDesp(), ok = temForma(), fez = desperto(), tem1 = temRel(g), nivel = S.nivel >= nv; return h('div.cart.forma1' + (ok ? '' : '.fechada'), { style: `--c:${G().cor}` }, h('div.lin', null, h('b.cresce', null, `Transformação: ${G().fnome}`), h('small', null, ok ? `${mil(G().fdur)} s` : nivel ? 'Adormecida' : `Nível ${mil(nv)}`)), h('p', null, textoForma(G())),
    ok ? h('p.nota', null, PC ? 'Tecla G ou o botão ao lado das poções.' : 'Use o botão acima das poções.') : fez ? h('p.nota', null, `Já despertou. Volta quando você chegar ao nível ${mil(nv)}.`) : [h('div.lin', null, h('div.casa' + (tem1 ? '' : '.sombra'), { c: W.materiais[o.item].cor }, iconeMat(o.item)), h('div.cresce', null, h('b', null, nomeRel(g)), h('small', null, tem1 ? 'Está com você.' : `Fica com ${o.chefe}, na Provação do Livro.`))),
      tem1 ? bt('Despertar o grimório', () => despertar(), '.pri', { disabled: !nivel }) : bt(nivel ? `Ir para a Provação, nível ${mil(nvProva())}` : `Provação: abre no nível ${mil(nv)}`, irProva, '.pri', { disabled: !nivel }), h('p.nota', null, nivel && !tem1 && travaProva() ? travaProva() : 'Se cair lá dentro, você não perde nada.')]);
}

/* limpar e admin */
const limparFichaDesp = (o, s) => { o.desp = Object.fromEntries(Object.keys(obj(s.desp)).filter(k => W.grimorios[k] && s.desp[k]).map(k => [k, 1])); };
function limparDesp(w) {
  const R = w.regras; R.despNivel = lim(num(R.despNivel, 10), 0, 1000); R.despVida = lim(num(R.despVida, 2.5), .1, 1000); R.despDano = lim(num(R.despDano, 1.2), 0, 1000); for (const k in DADOS.despertar) { const m = DADOS.despertar[k].item; w.materiais[m] ||= clone(DADOS.materiais[m]); }
  for (const [k, o] of Object.entries(w.despertar)) { const d = DADOS.despertar[k]; if (!d || !w.grimorios[k]) { delete w.despertar[k]; continue; } if (!w.materiais[o.item]) o.item = d.item; if (!w.masmorras[o.masm]) o.masm = w.masmorras[d.masm] ? d.masm : Object.keys(w.masmorras)[0]; o.chefe = txt(o.chefe, 60) || d.chefe; o.cor = corOk(o.cor, d.cor); }
}
const adminDesp = () => dobra('Despertar dos grimórios', () => { const R = W.regras, f = (n, a) => bt(n, () => { a(); pronto(); painel(); }, '.sec'), l = Object.keys(W.despertar); return [h('p.nota', null, 'O nível da transformação fica em Grimórios e magias. Cada grimório pede a relíquia dele.'),
  h('div.rapidos', null, f('Receber a relíquia do meu grimório', () => { const o = relDe(S.grim); toast(!o ? 'Este grimório não tem relíquia.' : guardar(criarMat(o.item, 1)) ? 'Está na sua mochila.' : 'Mochila cheia.'); }), f('Receber todas as relíquias', () => { for (const k of l) guardar(criarMat(W.despertar[k].item, 1)); }), f('Despertar todos', () => { for (const k of l) S.desp[k] = 1; }), f('Adormecer todos', () => { S.desp = {}; })),
  l.map(k => h('label.ck', null, h('input', { type: 'checkbox', checked: !!S.desp[k], onchange: e => { if (e.target.checked) S.desp[k] = 1; else delete S.desp[k]; pronto(); } }), `${W.grimorios[k].n} despertou`)),
  duas(campo('Nível do chefe acima do seu (%)', R, 'despNivel', 'num', mm({ max: 1000 })), campo('Vida do chefe (vezes)', R, 'despVida', 'num', mm({ min: .1, max: 1000 })), campo('Dano do chefe (vezes)', R, 'despDano', 'num', mm({ max: 1000 }))),
  l.map(k => { const o = W.despertar[k]; return dobra(`Provação: ${W.grimorios[k].n}`, () => duas(campo('Relíquia', o, 'item', 'sel', mm({ ops: nomes(W.materiais) })), campo('Masmorra', o, 'masm', 'sel', mm({ ops: nomes(W.masmorras) })), campo('Nome do chefe', o, 'chefe', 'txt', M), campo('Cor do chefe', o, 'cor', 'cor', M))); })]; });
