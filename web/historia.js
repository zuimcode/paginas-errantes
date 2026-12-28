// História principal: o Revisor, antigo guardião do livro do mundo, apaga páginas para reescrever uma versão sem erros.
// Cada capítulo se abre com o que você já conquistou, acontece quando você está em uma cidade e pode ser relido em Missões.
// Cena: uma fala por linha, "Quem: fala". Sem nome, é narração. {nome} vira o nome do personagem.
{
  const D = DADOS, cp = (n, req, q, reino, resumo, cena, op = []) => { const o = { n, req, q, reino, resumo, cena: cena.trim() }; for (let i = 0; i < 3; i++) { const [t = '', r = '', a = ''] = op[i] || []; o['op' + (i + 1)] = t; o['res' + (i + 1)] = r.trim(); o['ali' + (i + 1)] = a; } return o; };
  D.capitulos = {
    c1: cp('A página que faltava', 'nivel', 3, '', 'Fitilho pula da página 11 para a 13. Alguém arrancou a 12.', `
Você abre o grimório para descansar, e um marcador vermelho escorrega para fora.
Fitilho: Conte as páginas comigo, {nome}. Dez, onze, treze.
Fitilho: Percebeu? Eu marco este livro há tanto tempo que sei o peso de cada folha. Ontem a doze estava aqui.
Fitilho: Um rasgo não é um buraco. É o lugar onde havia uma rua, uma receita, um nome. Alguém puxou, e o resto ficou aberto.
Fitilho: As criaturas que saem de lá são o que sobrou das frases. Ficaram sem começo nem fim, coitadas. E bravas.
Fitilho: Continue subindo a estrada. Se eu reconhecer a letra de quem fez isso, eu conto. Prometo. Mesmo que doa.`),
    c2: cp('Letra bonita demais', 'selos', 2, 'atlas', 'Atrás de um selo havia um bilhete escrito com uma letra perfeita.', `
Atrás do segundo selo há um bilhete dobrado em quatro. A letra é tão certa que parece medida com régua.
Bilhete: "Região com excesso de borrões. Moradores repetitivos. Final fraco. Remover e refazer."
Fitilho: Eu conheço essa letra.
Fitilho: É do Revisor. Ele cuidava da biblioteca onde este mundo inteiro está guardado. Limpava o pó, colava as lombadas e lia em voz alta para as páginas novas não terem medo.
Fitilho: Eu era o marcador dele.
Fitilho: Um dia ele achou um erro. Consertou. Depois achou outro. Acho que nunca mais conseguiu ler sem uma caneta na mão.`, [['Mostrar o bilhete na praça', `
Você prega o bilhete no muro. A praça fica quieta, e então todo mundo fala ao mesmo tempo.
Celina Traço: Então não é azar. É alguém. Contra alguém, a gente sabe o que fazer.
Fitilho: Olhe só. Já estão combinando turnos de guarda. Você acabou de escrever uma coisa boa.`, 'praca'], ['Guardar o bilhete', `
Você dobra o papel de novo e o guarda no fundo do grimório.
Fitilho: Talvez seja melhor assim. Medo também se espalha pela margem.
Fitilho: E esse papel ainda tem o cheiro da mesa dele. Pode servir para achar a porta.`, 'pista']]),
    c3: cp('Uma palavra riscada', 'reino', 1, 'atlas', 'Uma garota feita de rabiscos pede ajuda. O Revisor riscou o nome dela.', `
O último guardião do Atlas cai. Da poeira sai uma garota com um risco preto atravessado no peito.
Errata: Não atire! Eu sei que pareço uma daquelas coisas. Eu era aprendiz. Tinha mesa, caneca e tudo.
Errata: Avisei que ele estava apagando gente, e não erro de vírgula. Ele disse que eu estava "mal colocada" e passou um traço em mim.
Fitilho: Nanda? Nanda da mesa da janela?
Errata: Agora é só Errata. O nome estava debaixo do risco.
Errata: O Atlas era o rascunho. Ele vai para os outros reinos, um depois do outro. Eu conheço o jeito dele. Posso ajudar, ou posso sumir daqui. Você é quem sabe.`, [['Estender a mão', `
Ela olha para a sua mão por um bom tempo antes de aceitar. Os dedos dela mancham os seus de preto.
Errata: Não sai com sabão. Desculpe.
Fitilho: Nem precisa sair.
Errata: Quando você chegar até ele, eu vou estar lá. Sei apagar as linhas dele antes que toquem em você.`, 'errata'], ['Deixar que ela siga sozinha', `
Errata: Justo. Eu também não confiaria em mim.
Ela atravessa a estrada e some entre duas árvores, andando rente às margens, como quem já foi expulsa de muitos parágrafos.
Fitilho: Ela vai ficar bem. Quem foi riscado e continua legível é mais forte do que parece.`, '']]),
    c4: cp('A vila sem nome', 'reino', 1, 'branco', 'A Terra em Branco foi a primeira tentativa do Revisor de fazer um lugar perfeito.', `
Com a Lata-Mor no chão, o vento da Terra em Branco para. No centro da Vila Esquecida aparece uma placa sem nada escrito.
Dona Zefa: Eu era menina quando ele veio. Muito educado. Perguntou o que a gente mudaria na vila, se pudesse.
Dona Zefa: Um pediu menos poeira. Outro, um vizinho mais quieto. Eu pedi que meu pai parasse de tossir.
Dona Zefa: No outro dia não tinha poeira, nem vizinho, nem tosse. Nem pai.
Fitilho: Ele achou que estava ajudando.
Debaixo da placa há uma caixa cheia de tirinhas de papel. São os nomes que ele cortou.`, [['Devolver os nomes', `
Vocês passam a noite lendo as tiras em voz alta. A cada nome, uma janela da vila acende.
Dona Zefa: "Osvaldo." Esse era o meu pai. Fazia tanto tempo que eu só dizia "pai" que tinha perdido o resto.
Dona Zefa: Quando for a sua hora de enfrentar aquele homem, chame. Remendo inteira vai segurar você de pé.`, 'zefa'], ['Levar os nomes como prova', `
Dona Zefa: Leve. Mas olhe bem para eles de vez em quando. Prova também é gente.
A caixa pesa muito mais do que papel deveria pesar.
Fitilho: Quero ver a cara dele quando a gente abrir isso na mesa.`, 'pista']]),
    c5: cp('Ponto por ponto', 'reino', 1, 'fiandeiras', 'As bruxas costuravam a mata para que ninguém conseguisse arrancá-la do livro.', `
A Bruxa-Mestra senta no tronco caído, solta a agulha e ri de cansaço.
Filó Alfinete: Todo mundo achou que a gente estava prendendo a mata. Era o contrário. Costuramos cada árvore no papel para ele não conseguir arrancar.
Filó Alfinete: Só que linha apertada demais também rasga. A mata estava sufocando.
Errata: Dá para soltar o caldeirão agora. Mas, se soltar, ele volta. Se ficar, a mata nunca mais cresce.
Filó Alfinete: Tenho um último carretel. Dá para uma coisa só, {nome}. Escolha você, porque eu já escolhi errado.`, [['Bordar o seu grimório na mata', `
Filó costura uma linha fina da capa do seu livro até a árvore mais velha.
Filó Alfinete: Pronto. Agora, para arrancar a mata, ele vai ter que puxar você junto. E você pesa bastante.
Filó Alfinete: E quando puxar de volta, eu puxo com você.`, 'filo'], ['Cortar a linha e deixar crescer', `
A tesoura faz um barulho só. A mata inteira respira, e as trilhas mudam de lugar como quem se espreguiça.
Filó Alfinete: Que susto bom. Tinha esquecido como era não segurar nada.
Fitilho: Um lugar que muda sozinho. O Revisor vai odiar isto aqui.`, 'mata']]),
    c6: cp('O que a água guardou', 'reino', 1, 'orvalho', 'O reflexo da nascente mostra o primeiro erro do Revisor.', `
A nascente clareia. No fundo dela não está o seu reflexo, e sim uma sala com estantes até o teto.
Um homem de óculos lê para uma menina sentada no chão. Ela desenha um peixe torto na beirada da página.
Fitilho: Ah, não.
Fitilho: A Lina. Era filha dele. Rabiscava tudo.
Na água, o homem apaga o peixe com cuidado e desenha outro, perfeito, no lugar. Quando levanta os olhos, não há mais ninguém no chão da sala.
Fitilho: Ela tinha escrito o nome dela debaixo do desenho. Ele não viu. Apagou os dois.
Seu Marejo: Então ele não quer um mundo sem erros. Quer uma versão em que não cometeu aquele.
O peixe torto ainda nada no fundo, muito devagar. Aquele primeiro rascunho que nenhum pescador consegue explicar.`, [['Levar o desenho até ele', `
O peixe sobe até a sua mão e vira papel. É um rabisco azul, com cinco letras tortas embaixo.
Seu Marejo: O rio guardou isso por anos. Vai saber se era para você.
Seu Marejo: Eu desço até lá também. Se ele resolver chorar, alguém vai precisar entender de água.`, 'marejo'], ['Deixar o peixe no rio', `
Seu Marejo: É. Aqui ele pelo menos nada.
Fitilho: Tem coisa que a gente não usa como arma. Obrigado por saber disso.
A água fecha devagar, e o peixe torto passa por baixo dela mais uma vez.`, 'segredo']]),
    c7: cp('A última linha do império', 'reino', 1, 'nanquim', 'O Império de Nanquim era a versão final do Revisor. A porta da Margem está aberta.', `
O Carrasco cai de joelhos. Dentro da armadura não há ninguém, só uma folha escrita com letra perfeita.
Bilhete: "Império de Nanquim. Sem dúvidas, sem atrasos, sem barulho. Versão final."
Capitã Odete: Versão final. Minha irmã morreu porque não cabia numa versão final.
Atrás do trono, a parede termina. Não há pedra nem céu, só o branco da beira da página e uma porta entreaberta.
Fitilho: A Margem. É onde fica a mesa dele.
Fitilho: Eu dormi naquela mesa por mil noites. Sei onde o chão range. Quando você quiser ir, {nome}, use o Portão. Eu vou no seu bolso.`),
    c8: cp('A Margem', 'final', 1, '', 'Você derrotou o Revisor. O que acontece com o livro depende de você.', `
A caneta do Revisor bate no chão e rola até o seu pé. De perto, ele é só um homem cansado, com tinta até os cotovelos.
Revisor: Eu deixei quase pronto. Faltava tão pouco.
Revisor: Se eu tirasse tudo o que estava torto, uma hora só ia sobrar aquela tarde. E ela ainda estaria sentada no chão.
Fitilho: Você leu este livro mil vezes, senhor. Em qual delas o melhor pedaço não era um erro?
Revisor: Fitilho. Você ainda marca a página dela.
Fitilho: Nunca saí de lá.
As estantes rangem. O livro do mundo está aberto em cima da mesa, a caneta está na sua mão, e todas as páginas esperam.`),
  };
  const f = (n, op, titulo, aura, resumo, cena) => ({ n, op, titulo, aura, resumo, cena: cena.trim() });
  D.finais = {
    perdao: f('Errata', 'Devolver a caneta a ele, com uma condição', 'aerrata', 'peixetorto', 'O Revisor voltou a cuidar do livro, agora devolvendo o que tirou.', `
Você estende a caneta. Ele não pega.
Revisor: E se eu errar?
Fitilho: Aí a gente escreve "errata" embaixo e continua. É para isso que ela existe.
Ele se senta, abre o livro na primeira página arrancada e começa a copiar os nomes de volta. A letra sai tremida. Fica bem melhor assim.
No canto da mesa, sem apagar nada, ele deixa espaço para um peixe torto.
Fitilho: Vamos para casa, {nome}? Quero ver a página doze.`),
    pena: f('Nova Guarda', 'Ficar com a caneta e guardar o livro', 'novaguarda', 'tintafresca', 'Você é quem guarda o livro agora. A primeira regra foi não apagar ninguém.', `
Você fecha a mão em volta da caneta. Ela pesa como uma cidade.
Revisor: Então é seu. Cuidado com as noites silenciosas. São as piores.
Você vira a primeira folha e escreve uma regra só, bem grande: "Ninguém sai daqui."
Depois guarda a caneta no bolso, porque há uma estrada lá fora, e um livro não se cuida só da mesa.
Fitilho: Um guardião que não fica parado. Isso é novo.
Fitilho: Precisa de um marcador? Tenho referências ótimas. Quer dizer, uma referência péssima. Mas trabalho bem.`),
    solta: f('Páginas Soltas', 'Quebrar a caneta e soltar as páginas', 'semdono', 'folhaslivres', 'Ninguém mais guarda o livro. Cada lugar escreve a própria página.', `
A caneta parte com um estalo pequeno. Por um segundo, o mundo inteiro prende a respiração.
Aí o livro se abre sozinho, e as páginas saem voando pela janela, uma por uma, como pássaros que ainda não sabem que podem.
Revisor: Sem ninguém cuidando, vai ficar cheio de erros.
Errata: Vai. E cada um vai ter dono.
Em Lombada, Celina Traço rasga o mapa velho e começa outro. Na Terra em Branco, alguém pinta uma parede de amarelo, por nada.
Fitilho: Um marcador sem livro. Acho que agora eu sou só o Fitilho.
Fitilho: Gostei. Para onde a gente vai?`),
  };
  Object.assign(D.regras, { contoPausa: 25 });
  const at = (t, n, cd, v = 60, o = {}) => ({ t, n, v, cd, ...o });
  D.inimigos.revisor = { n: 'O Revisor', arte: 'revisor', escala: 2.6, chefe: true, cor: '#4a4f7a', vida: 150, dano: 1.25, vel: 34, mov: 'orbita', mat: '', fases: [
    { ate: 1, at: [at('parede', 11, 2, 70), at('riscos', 4, 3), at('mira', 4, 2.4, 92)] },
    { ate: .66, at: [at('espiral', 4, .28, 60, { giro: .27 }), at('cerco', 9, 3.4), at('invoca', 2, 11, 60, { q: 'livro' })] },
    { ate: .33, at: [at('teia', 16, 1.6, 56), at('riscos', 7, 2.6), at('leque', 9, 2, 78, { abre: 1.4 }), at('investida', 1, 5, 210)] }] };
  D.unicos.penaguarda = { n: 'Selenita do Guardião', t: 'arma', base: 'pena', ef: 'dobro', d: 'Um em cada cinco ataques sai em dobro.' };
  D.masmorras.margem = { n: 'A Margem', chefe: 'revisor', bichos: ['livro', 'vulto', 'estilhaco'], piso: '#f1ead6', parede: '#2a2740', cor: '#d8434f', premio: 'penaguarda', reino: '', final: true };
  const z = Object.fromEntries(BONUS.map(([k]) => [k, 0])), t = (n, d, b, cor) => ({ n, d, rar: 5, req: 'fim', q: 1, req2: '', q2: 0, cor, ...z, ...b }), au = (n, d, arte, b, ef, forca) => ({ n, d, arte, rar: 4, req: 'fim', q: 1, req2: '', q2: 0, ef, forca, ...z, ...b });
  Object.assign(D.titulos, { aerrata: t('Quem Escreveu a Errata', 'Perdoou sem apagar nada.', { vida: 24, regen: 24, def: 14 }, '#8fd0ff'), novaguarda: t('Guarda do Livro', 'Tem a caneta. Prefere a estrada.', { dano: 24, def: 18, crit: 5 }, '#ffd76a'), semdono: t('Página sem Dono', 'Ninguém escreve por você.', { vel: 9, sorte: 28, xp: 18 }, '#8ff0a0') });
  Object.assign(D.auras, { peixetorto: au('Peixe Torto', 'O desenho dela, nadando em volta de você.', 'bolhas', { vida: 14, regen: 14 }, 'cura', 1.4), tintafresca: au('Tinta Fresca', 'As frases ainda estão molhadas.', 'paginas', { dano: 14, crit: 4 }, 'raio', 1.8), folhaslivres: au('Páginas Livres', 'Elas voltam quando querem. Quase sempre querem.', 'folhas', { vel: 7, sorte: 16 }, '', 0) });
  for (const [k, f] of Object.entries(D.finais)) { D.titulos[f.titulo].req = D.auras[f.aura].req = 'fim_' + k; MEDIDAS['fim_' + k] = [`Final da história: ${f.n}`, () => `Chegue ao final "${f.n}" da história`, () => S.conto?.fins[k] ? 1 : 0]; }
  for (const n of Object.values(D.npcs)) n.fim = '';
  const C = PALETA_POVO, np = (n, reino, lugar, fim, v, ...falas) => ({ ...clone(D.npcs.celina), n, reino, lugar, anda: 'cidade', fim, v: { corte: v[0], cabelo: C.c[v[1]], pele: C.p[v[2]], roupa: C.r[v[3]], manto: C.m[v[4]] }, falas });
  Object.assign(D.npcs, {
    hrevisor: np('Anselmo, o Copista', 'paco', 21, 'perdao', [2, 4, 1, 1, 6], 'Hoje devolvi uma rua inteira. Ficou torta. Deixei torta.', 'Se achar um erro meu, não me conte com pena. Conte com lápis.', 'A Lina gostava de peixes. Eu devia ter perguntado mais sobre peixes.'), herrata: np('Nanda Errata', 'paco', 9, 'pena', [3, 0, 2, 6, 3], 'Você escreveu "Ninguém sai daqui" com um garrancho horrível. É a melhor frase do livro.', 'Fico com o turno da manhã. Você tem cara de quem perde a hora.'), hlivre: np('Nanda sem Risco', 'atlas', 5, 'solta', [3, 7, 2, 4, 7], 'Achei meu nome debaixo do risco. Era só coçar.', 'Hoje uma montanha mudou de lugar porque quis. Ninguém reclamou.'),
  });
}
const REQ_CAP = [['nivel', 'Chegar ao nível'], ['selos', 'Selos no reino'], ['reino', 'Libertar o reino inteiro'], ['final', 'Vencer o Revisor']];
// o que cada aliado faz na luta final
const ALIADOS_CONTO = { '': ['Ninguém', 0], errata: ['Errata apaga os tiros', 13], zefa: ['Dona Zefa cura você', 15], filo: ['Filó prende o Revisor', 16], marejo: ['Seu Marejo devolve a mana', 12], praca: ['A praça protege você dos golpes', 19], mata: ['A mata cria raízes', 17], pista: ['Provas que abalam o Revisor', 0], segredo: ['Seu silêncio, que ele percebe', 0] };
Object.assign(SPR, {
  revisor: g('....bbbb ...bbbbb ...bwwww ...bwwww ..bxxxxw ..bxlxxx ...wxxxw ...wwwww ....wwxx ..bbwwww .bbbbwww bbbbbbcx bblbbbcx bb.bbbbx bb.bbbcx xw.bbbbx ww.bbbcx .w.bbbbx ...bbbbx ..bbsbbx ..bbsbbx ..bsbsbx .bbsbsbx .ssssssx', '#d8434f'),
});
const VISUAL_ERRATA = { corte: 3, cabelo: '#1f1b24', pele: '#c98f68', roupa: '#2a2740', manto: '#c9cfdd' };
const novoConto = () => ({ l: {}, fim: '', fins: {}, v: 0 }), ordemConto = () => Object.keys(W.capitulos), lido = k => S.conto.l[k] != null;
const reqConto = c => c.req === 'nivel' ? [S.nivel, c.q] : c.req === 'selos' ? [selosDe(c.reino), c.q] : c.req === 'reino' ? [selosDe(c.reino), regioesDe(c.reino).length] : [S.conto.v, 1], prontoConto = c => { const [a, b] = reqConto(c); return a >= b; };
const proxConto = () => ordemConto().find(k => !lido(k)), textoReq = c => c.req === 'nivel' ? `Chegue ao nível ${c.q}` : c.req === 'selos' ? `Conquiste ${c.q} selos em ${W.reinos[c.reino].n}` : c.req === 'reino' ? `Liberte ${W.reinos[c.reino].n}` : 'Enfrente o Revisor na Margem, pelo Portão';
const margemAberta = () => { const k = ordemConto().find(k => W.capitulos[k].req === 'final'); return !!k && !!W.masmorras.margem && (S.adm.tudo || S.conto.v > 0 || lido(k) || proxConto() === k); };
const aliadosConto = () => [...new Set(Object.entries(S.conto.l).map(([k, o]) => W.capitulos[k]?.['ali' + (o + 1)]).filter(Boolean))];
function contoPasso(dt) {
  if (J.vitrine || guiaOn()) return; J.contoT = (J.contoT ?? 6) - dt; const e = J.m.id === 'margem' && J.ini.find(e => e.tipo === 'revisor'); if (e) return contoLuta(e, dt); if (J.contoT > 0) return; J.contoT = 1; const k = proxConto(); if (!k || !prontoConto(W.capitulos[k])) return;
  if (W.capitulos[k].req === 'final') return; if (!naCidade(J.p.x, J.p.y) || J.m.tipo === 'casa' || J.pesca || $('folha')) { if (J.contoAviso !== k) { J.contoAviso = k; toast('Fitilho tem algo para contar. Passe em uma cidade.'); hudTudo(); } return; }
  J.contoT = W.regras.contoPausa; abrirCapitulo(k);
}
const falasCena = s => String(s).split('\n').map(l => l.trim()).filter(Boolean).map(l => { const m = /^([^:"]{2,24}): (.+)$/.exec(l); return (m ? [m[1], m[2]] : ['', l]).map(x => x.replaceAll('{nome}', S.nome)); });
function retratoConto(q) { if (q === 'Fitilho') return fitilho(3); if (q === 'Errata') return h('div.casa.npc', { c: '#c9cfdd' }, rosto(VISUAL_ERRATA)); if (q === 'Revisor') return h('div.casa.npc', { c: '#d8434f' }, copia(pinta('revisor', W.inimigos.revisor?.cor || '#4a4f7a'))); const N = Object.values(W.npcs).find(n => n.n === q); return N ? h('div.casa.npc', { c: '#5fe0d0' }, rosto(N.v)) : null; }
function cena(titulo, texto, fim) { // mostra as falas uma a uma; fim() devolve os botões do final ou null
  const l = falasCena(texto); let i = 0; const mostra = () => { if (i >= l.length) return fim(); const [q, t] = l[i], r = q && retratoConto(q); telaPausa(h('p.nota', null, titulo), h('div.lin.fala', null, r, h('div.cresce', null, q ? h('b', null, q) : null, h(q ? 'p' : 'p.narra', null, t))), h('div.lin', null, bt('Pular cena', () => { i = l.length; mostra(); }, '.sec'), bt('Continuar', () => { i++; mostra(); }, '.pri.cresce'))); $('pausa').querySelector('.pri')?.focus({ preventScroll: true }); }; pausar(true); mostra();
}
function abrirCapitulo(k, releu) {
  const c = W.capitulos[k], num1 = ordemConto().indexOf(k) + 1, tit = `Capítulo ${num1}: ${c.n}`; if (!releu) { letreiro(`Capítulo ${num1}`, c.n); Som.toca('nivel'); } if (c.req === 'final') return cena(tit, c.cena, () => releu ? soltaPausa() : escolherFim(k));
  const ops = [1, 2, 3].filter(i => c['op' + i]), fecha = i => { if (!releu && !lido(k)) { S.conto.l[k] = i; premioConto(num1); } soltaPausa(); salvar(); };
  cena(tit, c.cena, () => { if (releu) { const o = S.conto.l[k]; return c['res' + (o + 1)] ? cena(`${tit}. Sua escolha: ${c['op' + (o + 1)]}`, c['res' + (o + 1)], soltaPausa) : soltaPausa(); } if (!ops.length) return fecha(0);
    telaPausa(h('p.nota', null, tit), h('h2', null, 'O que você faz?'), ops.map(i => h('button.op', { type: 'button', c: '#ffd76a', onclick: () => { S.conto.l[k] = i - 1; premioConto(num1); salvar(); cena(tit, c['res' + i] || 'A história segue.', () => { soltaPausa(); salvar(); }); } }, h('b', null, c['op' + i]))), h('p.nota', null, 'Esta escolha muda quem estará ao seu lado no fim. Não dá para voltar atrás.')); });
}
function premioConto(n) { const ouro = Math.round((3 + S.nivel * 1.1) * 14 * W.regras.ouro); S.ouro += ouro; premiar(xpProx(S.nivel) * .25, J.p.x, J.p.y); toast(`Capítulo ${n} concluído: +${mil(ouro)} de ouro.`); }
function escolherFim(k) { telaPausa(h('p.nota', null, 'A Margem'), h('h2', null, 'A caneta está na sua mão'), Object.entries(W.finais).map(([f, o]) => h('button.op', { type: 'button', c: S.conto.fins[f] ? '#5fd07a' : '#ffd76a', onclick: () => { const novo = !S.conto.fins[f]; S.conto.l[k] = 0; S.conto.fim = f; S.conto.fins[f] = 1; cena(o.n, o.cena, () => fimConto(f, novo)); } }, h('b', null, o.op), S.conto.fins[f] && h('small', null, 'Você já viu este final')))); }
function fimConto(f, novo) {
  const o = W.finais[f], ga = []; if (W.titulos[o.titulo] && !S.titulos[o.titulo]) { darFeito('titulos', 'titulo', o.titulo); ga.push(`Título: ${W.titulos[o.titulo].n}`); } if (W.auras[o.aura] && !S.auras[o.aura]) { darFeito('auras', 'aura', o.aura); ga.push(`Aura: ${W.auras[o.aura].n}`); } if (novo) { premioConto(ordemConto().length); const i = criarOvoMitico(); if (guardar(i)) ga.push(i.n); }
  acharMoradores(); salvar(); telaPausa(h('div.lin', null, fitilho(4), h('div.cresce', null, h('h2', null, `Final: ${o.n}`), h('p.nota', null, `Finais vistos: ${Object.keys(S.conto.fins).filter(x => W.finais[x]).length} de ${Object.keys(W.finais).length}`))), h('p', null, o.resumo), ga.length ? h('div.cart', null, ga.map(x => h('p', null, '✓ ' + x))) : null, h('p.nota', null, 'O jogo continua. A torre, os chefes mundiais e o Almanaque ainda têm muito a contar. Para ver outro final, volte à Margem pelo Portão.'), bt('Continuar a jornada', () => { soltaPausa(); irCidade(); salvar(); }, '.pri'));
}
function irMargem() { const [a, b] = niveisDe(ORDEM_REINOS.at(-1)); irMasmorra('margem', lim(S.nivel, a, Math.max(b, a))); for (const s of J.m.salas) if (!s.chefe) s.bau = false; J.m.baus = []; J.apoio = Object.fromEntries(aliadosConto().filter(k => ALIADOS_CONTO[k]?.[1]).map((k, i) => [k, 6 + i * 3])); }
function contoLuta(e, dt) { // o Revisor também usa os poderes dos chefes mundiais, e os aliados respondem
  if (e.pod == null) { e.pod = 8; const n = aliadosConto().filter(k => ['pista', 'segredo'].includes(k)).length; if (n) { e.hp -= e.max * .06 * n; numero(e.x, e.y - e.r - 14, 'Ele hesita…', '#ffd76a', 1.4); } } if (e.fora || e.nasce > 0 || e.mA) return; mundialPoder(e, { dom: ['mare', 'trilho', 'puxa'][e.fase || 0], ajuda: '' }, dt);
  for (const k in J.apoio || {}) { if ((J.apoio[k] -= dt) > 0) continue; J.apoio[k] = ALIADOS_CONTO[k][1]; const p = J.p, diz = (t, c) => numero(p.x, p.y - 34, t, c, 1.4);
    if (k === 'errata') { for (const b of J.t2) faisca(b.x, b.y, '#c9cfdd', 1, 20); J.t2 = []; diz('Errata apagou as linhas!', '#c9cfdd'); } if (k === 'zefa') { curar(hpMax() * .22, false); diz('Zefa segura você!', '#8ff0a0'); } if (k === 'marejo') { S.mp = Math.min(mpMax(), S.mp + mpMax() * .35); diz('Marejo trouxe a água!', '#8fd0ff'); }
    if (k === 'filo' || k === 'mata') { e.tonto = Math.max(e.tonto || 0, 1.1); e.frio = 2.5; diz(k === 'filo' ? 'Filó puxou a linha!' : 'A mata criou raízes!', '#ff9ad0'); } if (k === 'praca') { J.p.inv = Math.max(J.p.inv, 2.5); diz('A praça cobre você!', '#ffd76a'); } }
}
function contoMorte(e) { if (e.tipo !== 'revisor' || J.m.id !== 'margem') return; S.conto.v++; const k = ordemConto().find(k => W.capitulos[k].req === 'final'); salvar(); setTimeout(() => { if (J.vitrine || !S || J.p.morto || J.pausa || J.m.id !== 'margem') return; abrirFinal(k); }, 2600); }
function abrirFinal(k) { const c = W.capitulos[k]; if (c) cena(`Capítulo ${ordemConto().indexOf(k) + 1}: ${c.n}`, c.cena, () => escolherFim(k)); }
function rumoConto() { const k = proxConto(); if (!k) return null; const c = W.capitulos[k]; return c.req === 'final' && margemAberta() ? ['A Margem', 'O Revisor espera. Entre na Margem pelo Portão da cidade', 0, 0] : prontoConto(c) ? ['Fitilho quer falar', 'Passe em uma cidade para ouvir o próximo capítulo da história', 0, 0] : null; }
function cartaConto() {
  const l = ordemConto(), n = l.filter(lido).length, prox = proxConto(), c = W.capitulos[prox]; return h('details.conto', { open: false }, h('summary', null, `História: ${n} de ${l.length} capítulos${S.conto.fim && W.finais[S.conto.fim] ? `, final ${W.finais[S.conto.fim].n}` : ''}`), h('div.pilha', null, l.filter(lido).map(k => { const x = W.capitulos[k], o = S.conto.l[k]; return h('button.op', { type: 'button', c: '#ffd76a', onclick: () => { $('painel')?.remove(); abrirCapitulo(k, true); } }, h('b', null, `${l.indexOf(k) + 1}. ${x.n}`), h('small', null, x.resumo), x['op' + (o + 1)] ? h('small', null, `Sua escolha: ${x['op' + (o + 1)]}`) : null); }),
    c ? h('div.cart', null, h('h3', null, `Próximo: ${lido(prox) || prontoConto(c) ? c.n : '???'}`), h('p', null, prontoConto(c) && c.req !== 'final' ? 'Fitilho já tem o que contar.' : textoReq(c) + '.'), prontoConto(c) && c.req !== 'final' && J.m.tipo !== 'masmorra' && !J.chefe ? bt('Ouvir agora', () => { $('painel')?.remove(); hudTudo(); abrirCapitulo(prox); }, '.pri') : null) : null, aliadosConto().length ? h('p.nota', null, 'Ao seu lado no fim: ' + aliadosConto().map(k => ALIADOS_CONTO[k]?.[0]).filter(Boolean).join(', ').toLowerCase() + '.') : null));
}
const limparFichaConto = (o, s) => { const c = obj(s.conto); o.conto = { l: Object.fromEntries(Object.entries(obj(c.l)).filter(([k]) => W.capitulos[k]).map(([k, v]) => [k, lim(int(v), 0, 2)])), fim: W.finais[c.fim] ? c.fim : '', fins: Object.fromEntries(Object.keys(obj(c.fins)).filter(k => W.finais[k]).map(k => [k, 1])), v: Math.max(0, int(c.v)) }; };
function limparConto(w) { for (const c of Object.values(w.capitulos)) { if (!REQ_CAP.some(r => r[0] === c.req)) c.req = 'nivel'; if (!w.reinos[c.reino]) c.reino = ['selos', 'reino'].includes(c.req) ? 'atlas' : ''; c.q = lim(int(c.q, 1), 1, 9999); for (const i of [1, 2, 3]) if (!Object.hasOwn(ALIADOS_CONTO, c['ali' + i])) c['ali' + i] = ''; } for (const f of Object.values(w.finais)) { if (!w.titulos[f.titulo]) f.titulo = ''; if (!w.auras[f.aura]) f.aura = ''; } for (const n of Object.values(w.npcs)) if (n.fim && !w.finais[n.fim]) n.fim = ''; }
MEDIDAS.capitulos = ['Capítulos da história', n => `Leia ${n} capítulos da história`, () => Object.keys(S.conto?.l || {}).length]; MEDIDAS.finais = ['Finais vistos', n => `Veja ${n} finais da história`, () => Object.keys(S.conto?.fins || {}).length];
