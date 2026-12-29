// Barreiras de nível: reinos, missões, rasgos, raids, torre, casas e terras pedem um nível, e o jogo sempre diz qual.
// Vale o maior nível já alcançado (S.ren.topo), então renascer não fecha nada. Os números ficam em W.regras, com o prefixo tv.
{
  const R = DADOS.regras, casa = { sobrado: 50, solar: 200, mansao: 600 }, terra = { laranjeiras: 50, moinho: 150, reticencias: 300, prologo: 500, epilogo: 1000 };
  Object.assign(R, { tvr_branco: 100, tvr_fiandeiras: 350, tvr_orvalho: 800, tvr_nanquim: 1500, tvFinal: 100, tvTorre: 100, tvCoroa: 400, tvInata: 50, tvRasgo: 75, tvMissao: 70, mundialNv: 50, guiMin: 200, pgNivel: 1500, pgChefe: 1200 });
  for (const M of Object.values(DADOS.missoes)) M.nv = 0;
  for (const k of ORDEM_CASAS) R['tvc_' + k] = casa[k] || 1; for (const k of ORDEM_LOTES) R['tvt_' + k] = terra[k] || 1;
}
const nvPasse = () => Math.max(S.nivel, num(S.ren?.topo)), passaNv = n => S.adm.tudo || nvPasse() >= n;
const regraTv = k => Math.min(cap(), Math.max(1, int(W.regras[k], 1))), nvReino = k => k === PRIMEIRO ? 1 : regraTv('tvr_' + k), nvCasa = k => regraTv('tvc_' + k), nvTerra = k => regraTv('tvt_' + k);
// quem já tinha uma mutação antes de ela subir de nível continua podendo usar no nível antigo
const nvMg = () => S.trv?.mg ? Math.min(1000, W.regras.pgNivel) : W.regras.pgNivel;
const nvRasgo = nv => Math.max(1, Math.floor(nv * W.regras.tvRasgo / 100));
// as missões de uma região se abrem aos poucos, as duas primeiras logo na chegada; `nv` na missão, quando tem, vale no lugar da conta
function nvMis(id) { const M = W.missoes[id]; if (M.nv > 0) return Math.min(cap(), M.nv); const l = missoesDe(M.reg), [a, b] = W.regioes[M.reg].nv, i = l.indexOf(id); return Math.max(1, Math.round(a + (b - a) * W.regras.tvMissao / 100 * Math.max(0, i - 1) / Math.max(1, l.length - 2))); }
const nvGrauR = (C, g) => { if (C.reg < 0) return Math.min(cap(), regraTv('tvCoroa') * [1, 2, 4][g]); const [a, b] = W.regioes[C.reg]?.nv || [1, 1]; return Math.min(cap(), [a, b, Math.round(b * 1.2)][g]); }, raidLivre = (k, g) => vitR(k, g) > 0 || passaNv(nvGrauR(W.raidsR[k], g));
const torreLivre = () => S.torre.rec > 0 || passaNv(regraTv('tvTorre'));
const falta2 = n => `Pede o nível ${mil(n)}. Você está no ${mil(S.nivel)}.`;
function fechadoPor(k) { // por que um reino ainda não se abriu
  const f = faltaPara(k), l = []; if (f) l.push(`Falta derrotar os guardiões de ${W.reinos[f].n} (${selosDe(f)} de ${regioesDe(f).length}).`); if (!passaNv(nvReino(k))) l.push(falta2(nvReino(k))); return l.join(' ');
}
const fechadaMis = id => { const k = W.regioes[W.missoes[id].reg].reino; return guardaMis(id) ? `Abre quando ${abreCom(id)} cair` : !reinoAberto(k) ? fechadoPor(k) : `Abre no nível ${mil(nvMis(id))}`; };
// o reino que só espera o nível
const reinoEspera = () => ORDEM_REINOS.find(k => !reinoAberto(k) && !faltaPara(k)), rumoNivel = k => ['Suba de nível', `${W.reinos[k].n} se abre no nível ${mil(nvReino(k))}. Missões, rasgos e raids dão bastante XP`, Math.min(S.nivel, nvReino(k)), nvReino(k)];

/* a lista do que abre em cada nível */
function listaTravas() {
  const l = [], p = (nv, n, d) => l.push({ nv, n, d }), R = W.regras; G().magias.forEach((m, i) => i && p(nvMagia(i), m.n, 'Magia do seu grimório')); if (G().forma) p(nvDesp(), G().fnome, desperto() ? 'Transformação' : `Transformação. Pede ${nomeRel(S.grim)}`); if (mgsDe(S.grim).length) p(nvMg(), 'Mutação do grimório', 'Pede uma Página Mutante');
  for (const k in W.livros) if (!temLivro(k)) p(nvLivro(k), W.grimorios[k].n, 'Prova para conquistar este grimório'); for (const k of ORDEM_REINOS.slice(1)) p(nvReino(k), W.reinos[k].n, 'Reino. Pede também os guardiões do anterior'); p(regraTv('tvFinal'), 'A Última Página', 'Masmorra. Pede também os cinco selos do Atlas'); p(regraTv('tvTorre'), 'Torre infinita', 'Na cidade de cada reino'); p(regraTv('tvAbismo'), 'Abismo', `Na praça do castelo, em ${PACO.n}`); p(R.mundialNv, 'Chefes mundiais', 'Aparecem no mapa de tempos em tempos'); p(R.guiMin, 'Criar a sua guilda', 'Entrar em uma já dá para começar'); p(regraTv('tvInata'), 'Roleta das habilidades inatas', PACO.n);
  if (W.raidsR.coroa) ['', ', Prata', ', Ouro'].forEach((t, g) => p(nvGrauR(W.raidsR.coroa, g), 'Prova da Coroa' + t, 'Raid do castelo')); for (const k of ORDEM_CASAS) if (nvCasa(k) > 1) p(nvCasa(k), W.casas[k].n, 'Casa à venda'); for (const k of ORDEM_LOTES) if (nvTerra(k) > 1) p(nvTerra(k), W.terras[k].n, 'Terreno à venda');
  for (const o of Object.values(W.expeds)) p(o.nv, o.n, 'Expedição'); p(R.rnNivel, 'Fundar o seu reino', 'Com a Regente, em Frontispício'); p(nvRenasce(), 'Renascimento', 'Na Fonte da Alma'); return l.sort((a, b) => a.nv - b.nv);
}
const linhaTrava = o => { const ok = passaNv(o.nv); return h('div.lin.trava' + (ok ? '.ok' : ''), null, h('b.nvt', null, ok ? '✓ ' + mil(o.nv) : mil(o.nv)), h('div.cresce', null, h('b', null, o.n), h('small', null, o.d))); };
function telaTravas() { const l = listaTravas(), i = l.findIndex(o => !passaNv(o.nv)); return [h('p.nota', null, 'Missões, rasgos e raids também pedem nível, e mostram qual antes de você entrar. Renascer não fecha o que já se abriu; só o equipamento, as magias e a transformação esperam o nível de novo.'), i > 0 && dobra(`Já abertos (${i})`, () => l.slice(0, i).map(linhaTrava), 'tvok'), (i < 0 ? l : l.slice(i)).map(linhaTrava)]; }
const cartaTravas = () => { const l = listaTravas().filter(o => !passaNv(o.nv)).slice(0, 2); return l.length ? h('div.cart', null, h('h3', null, 'O que abre a seguir'), l.map(linhaTrava), bt('Ver todos os níveis', () => folha(h('h2', null, 'O que abre em cada nível'), telaTravas(), bt('Fechar', fecharFolha, '.pri')), '.sec')) : null; };
// ao subir de nível, conta o que acabou de abrir
function avisaTravas(de, topo) {
  const a = Math.max(de, topo), l = listaTravas().filter(o => o.nv > a && o.nv <= S.nivel && !G().magias.some(m => m.n === o.n)); if (!l.length || J.vitrine) return; const k = ORDEM_REINOS.find(k => nvReino(k) > a && nvReino(k) <= S.nivel && k !== PRIMEIRO && reinoAberto(k));
  setTimeout(() => { if (!S || J.vitrine) return; if (k) { letreiro(`${W.reinos[k].n} se abriu`, 'Use o Portão da cidade'); Som.toca('nivel'); } else toast(`Agora você já pode: ${l.slice(0, 3).map(o => o.n).join(', ')}.`); }, 2400);
}

/* salvar, limpar e admin */
const limparFichaTravas = (o, s) => { const a = obj(s.trv); o.trv = { v: 1, mg: a.mg ? 1 : 0 }; };
// jogo salvo antes das barreiras: os reinos que já estavam abertos continuam abertos
function travasAntigas(s) { if (s.trv) return; for (const k of ORDEM_REINOS) if (!faltaPara(k) && k !== PRIMEIRO) S.abertos[k] = 1; S.trv = { v: 1, mg: Object.keys(S.mutg || {}).length ? 1 : 0 }; }
function limparTravas(w) { const R = w.regras; for (const k in DADOS.regras) if (/^tv/.test(k)) R[k] = lim(int(R[k], DADOS.regras[k]), k === 'tvRasgo' || k === 'tvMissao' ? 0 : 1, k === 'tvRasgo' || k === 'tvMissao' ? 100 : 9999); for (const M of Object.values(w.missoes)) M.nv = lim(int(M.nv), 0, 9999); }
const adminTravas = () => dobra('Barreiras de nível', () => { const R = W.regras, c = (n, k, o) => campo(n, R, k, 'num', mm({ min: 1, max: 9999, ...o })); return [h('p.nota', null, 'Nível 1 deixa aberto desde o começo. Vale o maior nível que o personagem já alcançou.'), h('h3', null, 'Reinos'), duas(ORDEM_REINOS.slice(1).map(k => c(W.reinos[k].n, 'tvr_' + k))),
  h('h3', null, 'Desafios'), duas(c('A Última Página', 'tvFinal'), c('Torre infinita', 'tvTorre'), c('Abismo', 'tvAbismo'), c('Prova da Coroa (Prata pede o dobro, Ouro 4 vezes)', 'tvCoroa'), c('Chefes mundiais', 'mundialNv'), c('Rasgos: parte do nível deles (%)', 'tvRasgo', { min: 0, max: 100 }), c('Missões: até onde vão na faixa da região (%)', 'tvMissao', { min: 0, max: 100 })), h('h3', null, 'Cidade'), duas(c('Criar guilda', 'guiMin'), c('Habilidades inatas', 'tvInata'), ORDEM_CASAS.map(k => c(W.casas[k].n, 'tvc_' + k)), ORDEM_LOTES.map(k => c(W.terras[k].n, 'tvt_' + k))), h('p.nota', null, 'As raids das regiões seguem os níveis da própria região. Expedições, reino próprio, renascimento e transformação têm o nível nas seções delas.')]; });
