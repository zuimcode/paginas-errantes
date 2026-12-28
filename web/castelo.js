// Frontispício: a cidade em volta do castelo, sem inimigos. Aqui ficam os dados, o mapa, as casas e as regras de perder a mochila.
// Os desenhos ficam em bairros.js e as telas das lojas em lojas.js.
const PACO = { n: 'Frontispício', w: 88, h: 132, cx: 44 };
// de cima para baixo: do mais rico ao mais pobre
const BAIRROS = [
  { k: 'ouro', n: 'Folha de Ouro', y0: 3, y1: 38, d: 'O castelo e as famílias mais ricas', cor: '#ffd76a' }, { k: 'cabecalho', n: 'Cabeçalho', y0: 38, y1: 64, d: 'Jardins, antiguidades e casas grandes', cor: '#6fb0ff' }, { k: 'miolo', n: 'Miolo', y0: 64, y1: 92, d: 'A praça, o comércio e o cartório', cor: '#ff9a5a' },
  { k: 'entrelinhas', n: 'Entrelinhas', y0: 92, y1: 114, d: 'As oficinas de quem sabe fazer', cor: '#c98a6a' }, { k: 'rodape', n: 'Rodapé', y0: 114, y1: 131, d: 'O bairro mais pobre e mais animado', cor: '#b8a27a' },
];
const bairroEm = y => { const i = BAIRROS.findIndex(b => y < b.y1); return i < 0 ? 4 : i; }, ORDEM_CASAS = ['barraco', 'sotao', 'sobrado', 'solar', 'mansao'], ONDE_CRIA = [['', 'Forja comum'], ['fornalha', 'Fornalha Grande'], ['costura', 'Ateliê'], ['ourives', 'Ourives'], ['alquimia', 'Alquimia'], ['real', 'Forja Real']];
const MOVEIS_LAZER = { cha: ['mana', 'Mesa de chá', 10], leitura: ['xp', 'Cantinho de leitura', 10], banho: ['regen', 'Banho quente', 25], treino: ['dano', 'Boneco de treino', 6], musica: ['crit', 'Piano', 3], telescopio: ['sorte', 'Telescópio', 12], cozinha: ['vida', 'Cozinha', 8], cofre: ['ouro', 'Mesa de contas', 10] };
{
  const D = DADOS;
  Object.assign(D.regras, { perdeMochila: 1, horRasgos: 60, horFinal: 3, horFios: 15, horOuro: 20000000, fioChance: 12, fioNivel: 350, tempoLazer: 20 });
  for (const b of Object.values(D.mochilas)) b.missao = ''; Object.assign(D.mochilas.buraco, { missao: 'sim', preco: 20000000, d: 'Cabe tudo. Não pergunte para onde vai. Só o Bolseiro do Frontispício sabe costurar uma.' });
  D.materiais.fio = { n: 'Fio de Horizonte', arte: 'm_linha', cor: '#ff5a4a', valor: 60000, rar: 5, d: 'A linha onde o céu encosta no papel. Só chefes muito fortes guardam um pedaço.', pesca: '' };
  const casa = (n, d, preco, slots, forca) => ({ n, d, preco, slots, forca });
  D.casas = {
    barraco: casa('Barraco do Rodapé', 'Pequeno, torto e seu. Tem cama, baú e uma goteira de estimação.', 600, 30, 1), sotao: casa('Sótão da Oficina', 'Em cima do barulho, mas com chá quente e uma boa cozinha.', 25000, 80, 1), sobrado: casa('Sobrado da Praça', 'Sala ampla, lareira, bancada de forja própria e um canto para ler.', 150000, 180, 1.2),
    solar: casa('Solar do Jardim', 'Jardim para os pets, sala de treino e um banho que cura qualquer dia ruim.', 900000, 400, 1.6), mansao: casa('Mansão da Folha de Ouro', 'Observatório, salão de música, fonte e parede para todos os selos.', 5000000, 1000, 2.2),
  };
  const el = (n, d, cor, k, v, min, ouro, mat, q) => ({ n, d, cor, k, v, min, ouro, mat, q });
  D.elixires = {
    furia: el('Elixir da Tinta Fervente', 'Queima na garganta e nos inimigos.', '#e2402f', 'dano', 15, 20, 3000, 'brasa', 20), casca: el('Elixir de Capa Dura', 'A pele fica com cheiro de couro.', '#7a8bb8', 'def', 22, 20, 3000, 'lata', 14), folego: el('Elixir de Fôlego Longo', 'Um capítulo inteiro sem vírgula.', '#4fc3a8', 'vel', 10, 20, 2500, 'asa', 40),
    vigor: el('Elixir de Seiva', 'Doce, grosso e teimoso.', '#5fb95a', 'vida', 18, 20, 3000, 'seiva', 4), estudo: el('Elixir de Rodapé', 'Você passa a ler as letras pequenas.', '#a86be0', 'xp', 25, 20, 6000, 'orvalho', 8), fortuna: el('Elixir de Purpurina', 'Deixa rastro dourado por três dias.', '#ffc81f', 'ouro', 30, 20, 6000, 'gema', 2), acaso: el('Elixir do Acaso', 'O rótulo muda toda vez que você olha.', '#ff8adf', 'sorte', 25, 20, 8000, 'lua', 2),
  };
  for (const r of Object.values(D.receitas)) { r.onde = ''; r.mais = 0; }
  const rc = (onde, n, faz, rar, mais, ouro, p, q = 1, base = '') => ({ n, faz, base, rar, q, ouro, p, onde, mais });
  Object.assign(D.receitas, {
    cfarma3: rc('fornalha', 'Arma Temperada', 'arma', 3, 3, 22000, { prata: 24, ferro: 6, madeira: 40, nucleo: 3 }), cfarma4: rc('fornalha', 'Arma do Mestre', 'arma', 4, 5, 60000, { estelita: 45, ferro: 40, gema: 8, nucleo: 14 }), cfarma5: rc('fornalha', 'Arma do Mestre Antigo', 'arma', 4, 8, 180000, { estelita: 90, ferro: 80, lasca: 60, gema: 16, nucleo: 30 }),
    ccmanto: rc('costura', 'Manto do Mestre', 'manto', 4, 5, 55000, { estelita: 30, linha: 70, pelo: 50, seiva: 14, nucleo: 12 }), ccchapeu: rc('costura', 'Chapéu do Mestre', 'chapeu', 4, 5, 42000, { linha: 60, pano: 80, seiva: 12, nucleo: 9 }), cccalca: rc('costura', 'Calça do Mestre', 'calca', 4, 5, 42000, { pelo: 60, pano: 80, seiva: 12, nucleo: 9 }), ccluvas: rc('costura', 'Luvas do Mestre', 'luvas', 4, 5, 42000, { linha: 60, brasa: 90, gema: 5, nucleo: 9 }), ccbotas: rc('costura', 'Botas do Mestre', 'botas', 4, 5, 42000, { pelo: 50, lata: 60, gema: 5, nucleo: 9 }), ccmanto5: rc('costura', 'Manto do Mestre Antigo', 'manto', 4, 8, 170000, { estelita: 60, linha: 150, pelo: 120, orvalho: 60, nucleo: 28 }),
    cocolar: rc('ourives', 'Colar do Mestre', 'colar', 4, 5, 45000, { safira: 50, gema: 8, prata: 40, nucleo: 9 }), cotalisma: rc('ourives', 'Talismã do Mestre', 'talisma', 4, 5, 55000, { ametista: 60, safira: 40, gema: 10, nucleo: 12 }), coanel: rc('ourives', 'Anel do Mestre', 'anel', 4, 5, 45000, { ametista: 50, gema: 8, prata: 40, nucleo: 9 }), coanel5: rc('ourives', 'Anel do Mestre Antigo', 'anel', 4, 8, 150000, { ametista: 110, safira: 60, gema: 18, nucleo: 26 }),
    cavida: rc('alquimia', 'Caixa de Poções de Vida', 'vida', 1, 0, 200, { folha: 20, orvalho: 1 }, 25), camana: rc('alquimia', 'Caixa de Poções de Mana', 'mana', 1, 0, 200, { tinta: 20, orvalho: 1 }, 25), cavida2: rc('alquimia', 'Barril de Poções de Vida', 'vida', 2, 0, 1500, { seiva: 3, folha: 60 }, 120), camana2: rc('alquimia', 'Barril de Poções de Mana', 'mana', 2, 0, 1500, { orvalho: 4, tinta: 60 }, 120),
    crmitico: rc('real', 'Ovo Mítico da Coroa', 'mitico', 4, 0, 40000, { nucleo: 45, gema: 12, seiva: 12, linha: 40 }),
  });
  for (const n of Object.values(D.npcs)) n.loja = '';
  const C = PALETA_POVO, np = (n, lugar, loja, anda, corte, c, p, r, m, ...falas) => ({ n, reino: 'paco', lugar, anda, v: { corte, cabelo: C.c[c], pele: C.p[p], roupa: C.r[r], manto: C.m[m] }, falas, loja });
  Object.assign(D.npcs, {
    xsuri: np('Suri Migalha', 0, 'sopa', '', 1, 2, 3, 3, 2, 'Sopa de letras! Hoje veio sem o Q, desculpe.', 'Aqui no Rodapé ninguém tem muito, mas todo mundo tem colher.', 'Com quatro letras dá para escrever "casa". Com seiscentas moedas, dá para comprar uma.'),
    xtonho: np('Tonho Remela', 1, 'brecho', '', 0, 1, 2, 2, 4, 'Usado, sim. Assombrado, só um pouquinho.', 'O dono antigo não vai sentir falta. Eu perguntei.'),
    xbeta: np('Beta Escama', 2, 'peixaria', '', 5, 6, 4, 4, 7, 'Pago melhor que qualquer loja, mas só em peixe. Digo, pelo peixe.', 'Pescou o Primeiro Rascunho? Me chama antes de contar para alguém.'),
    xpipoca: np('Pipoca', 3, '', 'cidade', 1, 3, 1, 3, 5, 'Você é forte? Levanta aquela casa!', 'Eu vou morar no castelo. Já escolhi a janela.', 'Um dia vi um pet do tamanho de uma carroça. Juro pela minha sopa.'),
    xvelhojo: np('Seu Jô das Tábuas', 4, '', '', 4, 4, 5, 1, 2, 'Cada tábua daqui veio de um lugar diferente. Como a gente.', 'Se cair lá fora, a mochila fica por lá. Guarde em casa o que importa.'),
    xbrasa: np('Mestra Brasa', 5, 'fornalha', '', 4, 0, 4, 6, 6, 'Arma boa não brilha. Ela pesa na hora certa.', 'Na Forja comum você aprende. Aqui você se exibe.'),
    xlinho: np('Linho e Meio', 6, 'costura', '', 3, 7, 0, 4, 3, 'Meço duas vezes, corto uma e choro nenhuma. Quase nenhuma.', 'Capa é a primeira coisa que o inimigo vê. E a última.'),
    xagatha: np('Ágata Quilate', 7, 'ourives', '', 3, 4, 3, 2, 1, 'Pedra bruta é só pedra com esperança.', 'Três anéis cabem em você. Nem todo mundo tem essa sorte.'),
    xfrasco: np('Doutor Frasco', 8, 'alquimia', '', 5, 6, 1, 5, 4, 'Não cheire este. Nem este. Aquele pode, mas não aconselho.', 'O efeito dura vinte minutos. O gosto dura mais.'),
    xcarvao: np('Carvão', 9, '', 'cidade', 2, 0, 5, 1, 6, 'Carrego minério o dia todo e sonho com nuvem.', 'A Mestra só elogia uma vez por ano. O meu foi em março.'),
    xdalila: np('Dalila Vitrine', 10, 'loja', '', 3, 2, 0, 3, 0, 'Se eu não tenho, ainda não inventaram.', 'Compro, vendo e troco. Fofoca é por conta da casa.'),
    xnovelo: np('Bolseiro Novelo', 11, 'bolseiro', '', 4, 5, 2, 4, 6, 'Uma bolsa é um lugar que anda com você.', 'O Buraco Negro não se compra mais. Ele se costura, e a linha é difícil de achar.'),
    xlaura: np('Laura dos Louros', 12, 'salao', '', 0, 3, 2, 0, 0, 'Todo feito merece um nome. Todo nome merece um aplauso.', 'As auras escolhem quem insiste.'),
    xlucas: np('Tabelião Lacre', 13, 'cartorio', '', 5, 4, 0, 1, 1, 'Assine aqui, aqui e aqui. Parabéns, você tem um teto.', 'Quem tem mais de uma casa tem um baú só, bem maior. É magia ou burocracia.'),
    xmartelo: np('Leiloeira Dou-lhe Uma', 14, 'leilao', '', 1, 7, 3, 6, 5, 'Quem dá mais? Você! Só tem você.', 'A cada dez minutos o palco muda.'),
    xninho: np('Vovó Casca', 15, 'ninho', '', 4, 4, 1, 0, 2, 'Encoste o ouvido. Viu? Ele também está ouvindo você.', 'Aqui dá para escolher a espécie. Paciência eu não vendo.'),
    xsafra: np('Safra Caixote', 16, 'materiais', '', 2, 1, 4, 5, 7, 'Madeira, pano, pó! Tudo fresco, até o pó.', 'Faltou um pouquinho para a receita? É para isso que eu existo.'),
    xmusico: np('Trovador Refrão', 17, '', 'cidade', 3, 3, 1, 2, 5, 'Fiz uma canção sobre você. Rima com "perigo" e com "abrigo".', 'Na praça todo dia é domingo.'),
    xaurelio: np('Aurélio Antigório', 18, 'antiquario', '', 2, 4, 0, 6, 1, 'Peças únicas, histórias duvidosas.', 'Não toque. Agora que tocou, leve.'),
    xmira: np('Mira Reflexo', 19, 'espelhos', '', 0, 5, 2, 1, 3, 'O espelho mostra quem você pode ser. Eu ajudo com a tesoura.', 'Mudar o cabelo muda metade da história.'),
    xflora: np('Flora do Canteiro', 20, '', 'cidade', 3, 6, 3, 5, 4, 'Estas flores só abrem para quem fala baixo.', 'O Solar tem o melhor jardim. Os pets que o digam.'),
    xgarda: np('Capitã Moldura', 21, '', '', 2, 0, 4, 4, 0, 'O castelo está fechado para visitas, mas não para pedidos de ajuda.', 'Lá fora a página rasga todo dia. Preciso de gente firme.'),
    xcoroa: np('Forjador Selo Real', 22, 'real', '', 4, 3, 5, 6, 0, 'Aqui o mais dez é só o começo.', 'Peça mítica a gente não fabrica. A gente convence.'),
    xrainha: np('Regente Frontina', 23, '', '', 3, 4, 2, 6, 0, 'Bem-vindo ao Frontispício. Toda história começa por aqui.', 'Um reino se mede pelo Rodapé, não pelo castelo.', 'Traga paz para fora destes muros e haverá sempre lugar para você aqui dentro.'),
  });
  const mi = (npc, tipo, n, reg, alvo, q, quem, xp, ouro, rar, d) => ({ npc, tipo, n, reg, alvo, q, quem: quem || 'Viajante', xp, ouro, rar, d, obra: 'casa' });
  Object.assign(D.missoes, {
    x1: mi('xsuri', 'trazer', 'Sopa para cem', 0, 'folha', 20, '', 10, 14, 1, 'Vinte folhas-de-chá e a panela rende para a rua inteira.'), x2: mi('xvelhojo', 'trazer', 'Tábuas novas', 1, 'madeira', 40, '', 12, 18, 1, 'O telhado do Rodapé é mais buraco que telhado. Quarenta tábuas resolvem.'), x3: mi('xpipoca', 'misterio', 'O boneco sumiu', 1, 'borrao', 3, 'o boneco da Pipoca', 14, 16, 2, 'Alguém levou meu boneco! Ele tem só um olho e é meu melhor amigo.'),
    x4: mi('xbeta', 'trazer', 'Encomenda do castelo', 2, 'encadernada', 2, '', 16, 30, 2, 'A cozinha do castelo quer duas carpas encadernadas. Eu quero o pagamento.'), x5: mi('xbrasa', 'matar', 'Fogo de verdade', 3, 'brasa', 20, '', 16, 24, 2, 'Preciso da serra mais calma para buscar carvão. Apague vinte brasas.'), x6: mi('xcarvao', 'carroca', 'Carga presa', 5, 'borrao', 4, 'Dito Carga', 20, 30, 2, 'Meu primo ficou preso com a carroça nas Margens. Vai lá, por favor?'),
    x7: mi('xlinho', 'trazer', 'Vestido da Regente', 8, 'linha', 30, '', 22, 36, 3, 'Trinta meadas da mata, das boas. É para a Regente, então não amasse.'), x8: mi('xagatha', 'cacada', 'A pedra que mordeu', 9, 'gato', 4, 'Quilate, o Ladrão', 26, 40, 3, 'Um gato enorme engoliu minha melhor ametista. Siga os rastros.'), x9: mi('xmusico', 'defesa', 'Palco na clareira', 10, 'borrao', 4, 'o palco', 28, 38, 3, 'Vou tocar na Clareira do Caldeirão. As criaturas odeiam o segundo refrão.'),
    x10: mi('xflora', 'trazer', 'Orvalho para as rosas', 11, 'orvalho', 20, '', 26, 42, 3, 'As flores do Cabeçalho só bebem orvalho. São chiques, coitadas.'), x11: mi('xaurelio', 'matar', 'Silêncio nos rios', 12, 'aguaviva', 20, '', 28, 50, 3, 'Há uma relíquia no fundo do rio, e vinte águas-vivas em cima dela.'), x12: mi('xgarda', 'area', 'Posto avançado', 14, 'borrao', 45, '', 32, 55, 3, 'Preciso de alguém que segure a neve preta até a bandeira subir.'),
    x13: mi('xgarda', 'matar', 'Muro contra muro', 15, 'sentinela', 24, '', 34, 60, 4, 'As sentinelas do império marcham para cá. Vinte e quatro a menos já é um recado.'), x14: mi('xrainha', 'cacada', 'O nome riscado', 16, 'estilhaco', 6, 'Riscanomes', 44, 90, 4, 'Uma sombra apaga nomes do livro do reino. Encontre-a antes que chegue ao meu. Ou ao seu.'),
  });
}
const nomeCidade = r => r === 'paco' ? PACO.n : W.reinos[r]?.cidade || 'uma estrada qualquer';

/* mapa da cidade */
// cada prédio: canto, largura, fundo, estilo do bairro, o que abre e o nome
const PREDIOS = [
  [5, 117, 7, 3, 4, '', ''], [14, 117, 8, 3, 4, 'brecho', 'Brechó da Esquina'], [24, 117, 7, 3, 4, '', ''], [33, 117, 7, 3, 4, 'sopa', 'Sopa do Rodapé'], [49, 117, 8, 3, 4, 'peixaria', 'Peixaria Torta'], [59, 117, 7, 3, 4, 'casa:barraco', ''], [68, 117, 6, 3, 4, '', ''], [76, 117, 7, 3, 4, '', ''],
  [6, 124, 7, 3, 4, '', ''], [15, 124, 6, 3, 4, '', ''], [23, 124, 8, 3, 4, '', ''], [33, 124, 6, 3, 4, '', ''], [50, 124, 7, 3, 4, '', ''], [59, 124, 6, 3, 4, '', ''], [67, 124, 8, 3, 4, '', ''], [77, 124, 6, 3, 4, '', ''],
  [5, 97, 11, 4, 3, 'fornalha', 'Fornalha Grande'], [18, 97, 8, 4, 3, '', ''], [28, 97, 11, 4, 3, 'costura', 'Ateliê de Costura'], [49, 97, 10, 4, 3, 'ourives', 'Ourives'], [61, 97, 8, 4, 3, '', ''], [72, 97, 11, 4, 3, 'alquimia', 'Alquimia'],
  [6, 106, 7, 4, 3, '', ''], [16, 106, 8, 4, 3, 'casa:sotao', ''], [27, 106, 11, 4, 3, '', ''], [50, 106, 9, 4, 3, '', ''], [62, 106, 8, 4, 3, '', ''], [73, 106, 10, 4, 3, '', ''],
  [5, 70, 10, 4, 2, 'loja', 'Empório'], [17, 70, 9, 4, 2, 'bolseiro', 'Bolseiro'], [28, 70, 12, 4, 2, 'salao', 'Salão dos Feitos'], [48, 70, 12, 4, 2, 'cartorio', 'Cartório das Chaves'], [62, 70, 10, 4, 2, 'leilao', 'Casa de Leilões'], [74, 70, 9, 4, 2, 'ninho', 'Ninho da Vovó'],
  [5, 86, 9, 4, 2, 'casa:sobrado', ''], [16, 86, 9, 4, 2, '', ''], [27, 86, 11, 4, 2, '', ''], [50, 86, 10, 4, 2, '', ''], [62, 86, 9, 4, 2, '', ''], [73, 86, 10, 4, 2, '', ''],
  [6, 43, 12, 5, 1, 'antiquario', 'Antiquário'], [23, 43, 14, 5, 1, 'casa:solar', ''], [51, 43, 13, 5, 1, '', ''], [68, 43, 13, 5, 1, 'espelhos', 'Casa dos Espelhos'], [6, 56, 13, 5, 1, '', ''], [24, 56, 12, 5, 1, '', ''], [52, 56, 12, 5, 1, '', ''], [68, 56, 13, 5, 1, '', ''],
  [29, 10, 31, 9, 0, 'castelo', ''], [5, 27, 16, 6, 0, 'casa:mansao', ''], [26, 29, 12, 5, 0, 'real', 'Forja Real'], [50, 29, 12, 5, 0, '', ''], [67, 27, 16, 6, 0, '', ''],
];
// onde ficam os moradores com lugar fixo, na ordem do campo "lugar"
const PACO_LUGARES = [[38, 121], [16, 121], [51, 121], [30, 122], [66, 122], [13, 102], [37, 102], [51, 102], [75, 102], [21, 103], [7, 75], [19, 75], [31, 75], [51, 75], [64, 75], [76, 75], [27, 81], [50, 81], [9, 49], [71, 49], [40, 53], [38, 21], [29, 35], [47, 22]];
function mapaPaco() {
  const { w, h, cx } = PACO, m = { tipo: 'paco', paz: true, w, h, s: 77, n: PACO.n, t: new Uint8Array(w * h), blocos: new Map(), salas: [], baus: [], guardas: [], postos: [], predios: [], enfeites: [], cor: { parede: '#2f4f86', piso: '#d8d2c6', cor: '#ffd76a' } };
  const poe = (x, y, t) => { if (x >= 0 && y >= 0 && x < w && y < h) m.t[y * w + x] = t; }, faixa = (x, y, a, b, t) => { for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) poe(i, j, t); };
  faixa(0, 0, w, h, 3); faixa(3, 3, w - 6, h - 4, 0); faixa(3, 3, w - 6, 1, 6); for (const x of [3, w - 4]) faixa(x, 3, 1, h - 4, 6); for (const b of BAIRROS) faixa(3, b.y1, w - 6, 1, 6);
  for (const y of [21, 34, 49, 62, 75, 90, 102, 111, 121, 128]) faixa(4, y, w - 8, y === 75 ? 9 : 2, 9); faixa(cx - 2, 20, 5, 111, 2); for (const b of BAIRROS.slice(0, 4)) faixa(cx - 2, b.y1, 5, 1, 2);
  const enf = (k, x, y, solido, o) => { m.enfeites.push({ k, x: x * T + 8, y: y * T + 8, ...o }); if (solido) poe(x, y, 14); };
  for (const [x, y, a, b, e, abre, n] of PREDIOS) { faixa(x, y, a, b, 14); const casa = abre.startsWith('casa:') ? abre.slice(5) : '', p = { x: x * T, y: (y + b) * T, w: a, h: b, e, abre: casa ? 'casa' : abre, casa, n, s: x * 7 + y, px: (x + a / 2) * T, py: (y + b) * T + 9 }; m.predios.push(p); if (!casa && !n && !abre) for (const i of [x, x + a - 1]) enf('vaso', i, y + b, false, { e }); }
  // luzes na avenida, fonte, bancas, árvores e canteiros
  for (let y = 24; y < 128; y += 7) if (m.t[y * w + cx - 3] !== 6) for (const x of [cx - 3, cx + 3]) if (m.t[y * w + x] !== 14 && !(y > 76 && y < 84)) enf('poste', x, y, true, { e: bairroEm(y) });
  enf('chafariz', cx, 79, false); faixa(cx - 2, 78, 5, 3, 14); for (const [x, y, c] of [[24, 79, '#e2563f'], [31, 80, '#3f9a6a'], [57, 80, '#e8a52c'], [64, 79, '#7a5ad8']]) { enf('banca', x, y, false, { c }); faixa(x - 1, y - 1, 4, 1, 14); }
  for (const x of [16, 20, 70, 74, 78]) enf('banco', x, 81, true); for (const [x, y] of [[10, 122], [47, 122], [74, 122], [32, 128], [57, 129]]) enf('caixote', x, y, true); for (const [x, y] of [[21, 119], [31, 126], [57, 126], [75, 119]]) enf('varal', x, y, false); enf('poco', 24, 122, true); for (const [x, y] of [[17, 103], [27, 103], [60, 103], [71, 104], [39, 111]]) enf('barril', x, y, true); for (const [x, y] of [[17, 99], [70, 99]]) enf('bigorna', x, y, true);
  const verde = (x, y) => { if (m.t[y * w + x] === 0) poe(x, y, 4); }; for (const y of [41, 53, 54]) for (let x = 6; x < w - 5; x += 5) if (Math.abs(x - cx) > 5) verde(x + (y % 2), y); for (let x = 6; x < 28; x += 4) for (const y of [7, 12, 17, 24]) { verde(x, y); verde(w - 1 - x, y); } for (const y of [104, 116, 68]) for (const x of [11, 26, 48, 60, 74, 81]) if (y !== 104 || x % 2) verde(x, y);
  for (let y = 5; y < 63; y++) for (let x = 4; x < w - 4; x++) if (m.t[y * w + x] === 0 && hash(x, y, 9) > (y < 38 ? .8 : .86)) poe(x, y, 1);
  for (const x of [33, 55]) for (const y of [24, 27]) enf('estatua', x, y, true); for (const x of [cx - 4, cx + 4]) enf('guarda', x, 20, true);
  const P = (id, n, x, y) => ({ id, n, x: x * T + 8, y: y * T + 8 }); m.postos = [P('sairpaco', 'Voltar para o reino', cx, 128), ...[[40, 122, 4], [40, 103, 3], [40, 77, 2], [40, 50, 1], [40, 23, 0]].map(([x, y, b]) => ({ ...P('carruagem', 'Carruagem', x, y), b }))]; m.ini = { x: cx * T + 8, y: 125 * T };
  return m;
}
const temCasa = k => !!S.casas[k], espacoBau = () => ORDEM_CASAS.reduce((s, k) => s + (temCasa(k) ? int(W.casas[k].slots) : 0), 0);

/* dentro das casas: tamanho e móveis de cada uma. [tipo, x, y] em quadrados; tapetes não ocupam lugar */
const PLANTAS = {
  barraco: { w: 11, h: 8, cor: { parede: '#7d6248', piso: '#a5835c', cor: '#c9a06a' }, m: [['cama', 2, 2], ['bau', 5, 1], ['janela', 7, 0], ['balde', 8, 5], ['tapete', 5, 4]] },
  sotao: { w: 15, h: 10, cor: { parede: '#8a4f42', piso: '#b98a5e', cor: '#d8a06a' }, m: [['cama', 2, 2], ['bau', 6, 1], ['janela', 4, 0], ['janela', 9, 0], ['cozinha', 11, 1], ['tapete', 7, 5], ['cha', 7, 5], ['planta', 1, 7], ['planta', 13, 7]] },
  sobrado: { w: 21, h: 13, cor: { parede: '#4f6a8e', piso: '#c79a68', cor: '#e8c25a' }, m: [['cama', 2, 2], ['bau', 6, 1], ['janela', 4, 0], ['janela', 10, 0], ['janela', 16, 0], ['lareira', 10, 1], ['tapete', 10, 5], ['cha', 10, 5], ['leitura', 14, 1], ['bancada', 18, 2], ['cozinha', 2, 8], ['planta', 1, 5], ['planta', 19, 10], ['planta', 1, 11], ['quadro', 8, 0], ['quadro', 13, 0]] },
  solar: { w: 29, h: 18, jardim: 9, cor: { parede: '#5a7fb8', piso: '#d8b98a', cor: '#ffd76a' }, m: [['cama', 2, 2], ['bau', 7, 1], ['janela', 5, 0], ['janela', 12, 0], ['janela', 18, 0], ['janela', 24, 0], ['lareira', 14, 1], ['tapete', 14, 5], ['cha', 14, 5], ['leitura', 10, 1], ['bancada', 18, 2], ['cozinha', 25, 1], ['banho', 22, 5], ['treino', 5, 7], ['cofre', 9, 7], ['quadro', 9, 0], ['quadro', 21, 0], ['fonte', 14, 13], ['arvore', 3, 12], ['arvore', 25, 12], ['arvore', 6, 15], ['arvore', 22, 15], ['banco2', 10, 15], ['banco2', 18, 15]] },
  mansao: { w: 39, h: 24, jardim: 14, cor: { parede: '#8e3f56', piso: '#e6dcc8', cor: '#ffd23f' }, m: [['cama', 3, 2], ['bau', 9, 1], ['janela', 6, 0], ['janela', 12, 0], ['janela', 26, 0], ['janela', 32, 0], ['selos', 19, 0], ['lareira', 14, 1], ['lareira', 24, 1], ['tapete', 19, 5], ['cha', 19, 6], ['leitura', 28, 1], ['bancada', 32, 2], ['cozinha', 36, 1], ['banho', 33, 7], ['treino', 5, 8], ['cofre', 10, 8], ['musica', 28, 9], ['telescopio', 13, 11], ['estatua2', 16, 2], ['estatua2', 22, 2], ['planta', 1, 5], ['planta', 37, 5], ['planta', 1, 12], ['planta', 37, 12], ['fonte', 19, 18], ['arvore', 3, 17], ['arvore', 35, 17], ['arvore', 8, 20], ['arvore', 30, 20], ['arvore', 4, 21], ['arvore', 34, 21], ['banco2', 14, 20], ['banco2', 24, 20], ['estatua2', 11, 17], ['estatua2', 27, 17]] },
};
// quanto cada móvel ocupa no chão (largura, fundo); os que faltam ocupam 1 por 1, e os de parede não ocupam
const PEGADA = { cama: [2, 2], bau: [2, 1], cozinha: [2, 1], cha: [1, 1], lareira: [2, 1], leitura: [2, 1], bancada: [2, 1], banho: [3, 2], musica: [2, 1], fonte: [3, 2], cofre: [2, 1], janela: 0, quadro: 0, selos: 0, tapete: 0 };
const nomeMovel = o => ({ bau: 'Abrir o baú', cama: 'Descansar', bancada: 'Usar a bancada', fonte: 'Fonte', selos: 'Parede dos selos' })[o.k] || MOVEIS_LAZER[o.k]?.[1];
function mapaCasa(k) {
  const P = PLANTAS[k], w = P.w + 4, h = P.h + 4, m = { tipo: 'casa', paz: true, id: k, n: W.casas[k].n, w, h, s: P.w, t: new Uint8Array(w * h).fill(8), cor: P.cor, jardim: P.jardim ? P.jardim + 2 : 0, blocos: new Map(), salas: [], baus: [], guardas: [], postos: [], moveis: [] }, poe = (x, y, t) => { m.t[(y + 2) * w + x + 2] = t; };
  for (let y = -1; y <= P.h; y++) for (let x = -1; x <= P.w; x++) poe(x, y, x < 0 || y < 0 || x === P.w || y === P.h ? 6 : P.jardim && y === P.jardim ? Math.abs(x - (P.w >> 1)) < 2 ? 7 : 6 : P.jardim && y > P.jardim ? hash(x, y, 4) > .8 ? 1 : 0 : 7);
  const meio = P.w >> 1; poe(meio, P.h, 7); for (const [k2, x, y] of P.m) { const g = PEGADA[k2] ?? [1, 1], o = { k: k2, x: (x + 2) * T, y: (y + 2) * T, w: g ? g[0] : 1, h: g ? g[1] : 0 }; o.mx = o.x + o.w * 8; o.my = o.y + (o.h || 1) * T; if (g) for (let b = 0; b < g[1]; b++) for (let a = 0; a < g[0]; a++) poe(x + a, y + b, 14); m.moveis.push(o); }
  m.porta = { x: (meio + 2) * T + 8, y: (P.h + 2) * T + 8 }; m.ini = { x: m.porta.x, y: m.porta.y - 20 }; return m;
}

/* entrar e sair */
function trocaMapa(m, q, volta) { const cd = J.p.cd, cova = J.p.cova; limpaCena(); J.m = m; q = livre(q.x, q.y); J.p = Object.assign(novoP(q.x, q.y), { cd, cova }); J.dentro = { volta }; J.gente = []; J.npcs = []; J.soltos = []; for (const a of S.miss.at) delete a.pt; J.cam = null; J.mapaImg = null; J.lugar = null; J.op = null; hudTudo(); }
const voltaMundo = () => J.m.tipo === 'mundo' ? { x: J.p.x, y: J.p.y } : J.dentro?.volta || J.mundo?.ini;
function irPaco(q) { const v = voltaMundo(); trocaMapa(J.paco ||= mapaPaco(), q || (J.paco || mapaPaco()).ini, v); acharMoradores(); }
function irCasa(k) { const v = voltaMundo(), m = mapaCasa(k); S.monta = false; trocaMapa(m, m.ini, v); m.rua = (J.paco ||= mapaPaco()).predios.find(p => p.casa === k); const n = k === 'mansao' ? 7 : k === 'solar' ? 5 : 2; J.soltos = S.pets.filter(p => p.id !== S.pet).sort((a, b) => b.rar - a.rar || b.nv - a.nv).slice(0, n).map((p, i) => ({ p, ...livre(m.w * 8 + entre(-60, 60), (m.jardim ? m.jardim + 4 : m.h / 2) * T + entre(-20, 20), 30), t: i, esq: i % 2 > 0 })); Som.toca('ok'); letreiro(m.n, 'Sua casa'); }
const sairCasa = () => { const r = J.m.rua; irPaco({ x: r.px, y: r.py + 6 }); };
function comprarCasa(k) { const c = W.casas[k], n = preco(c.preco); if (temCasa(k) || S.ouro < n) return Som.toca('erro'), toast(temCasa(k) ? 'Esta casa já é sua.' : 'Falta ouro.'), false; S.ouro -= n; for (const p of J.paco?.predios || []) if (p.casa === k) p.im = null; S.casas[k] = 1; Som.toca('nivel'); letreiro('A casa é sua!', c.n); verFeitos(); salvar(); return true; }
function verCasa(k) {
  if (temCasa(k)) return irCasa(k); const c = W.casas[k], P = PLANTAS[k], usa = [...new Set(P.m.map(a => a[0]))].filter(a => MOVEIS_LAZER[a] || a === 'bancada').map(a => (MOVEIS_LAZER[a]?.[1] || 'Bancada de forja').toLowerCase()); pausar(true);
  telaPausa(h('h2', null, c.n), h('p', null, c.d), h('ul.det', null, h('li', null, `${mil(c.slots)} espaços no baú`), h('li', null, `${P.w * P.h} m² de casa${P.jardim ? ', com jardim para os pets' : ''}`), usa.length > 0 && h('li', null, 'Lazer: ' + usa.join(', '))), h('p.nota', null, 'O baú é um só para todas as suas casas, e os espaços somam. O que fica nele não se perde quando você cai.'), h('p', null, `Você tem ${mil(S.ouro)} de ouro.`), h('div.lin', null, bt('Agora não', soltaPausa, '.sec.cresce'), bt(`Comprar: ${mil(preco(c.preco))}`, () => { if (comprarCasa(k)) { soltaPausa(); irCasa(k); } }, '.pri.cresce', { disabled: S.ouro < preco(c.preco) })));
}
function darEfeito(n, k, v, min) { S.efs = S.efs.filter(e => e.n !== n); const a = S.hp / hpMax(); S.efs.push({ n, k, v: Math.round(v), t: min * 60 }); S.hp = hpMax() * a; Som.toca('cura'); toast(`${n}: +${Math.round(v)}% de ${BONUS.find(b => b[0] === k)[1]} por ${min} min.`); hudTudo(); }
function usarMovel(o) {
  if (o.k === 'bau') return servico('bau'); if (o.k === 'bancada') return servico('forja'); if (o.k === 'cama' || o.k === 'fonte') { S.hp = hpMax(); S.mp = mpMax(); J.p.cd = CAPITULOS.map(() => 0); Som.toca('cura'); return toast(o.k === 'cama' ? 'Você descansou. Vida e mana cheias.' : 'Água fresca. Vida e mana cheias.'); }
  if (o.k === 'selos') { pausar(true); return telaPausa(h('h2', null, 'Parede dos selos'), W.regioes.map((r, i) => h('p' + (S.selos[i] ? '' : '.nota'), null, (S.selos[i] ? '✓ ' : '') + r.n)), bt('Fechar', soltaPausa, '.pri')); }
  const [k, n, v] = MOVEIS_LAZER[o.k]; darEfeito(n, k, v * num(W.casas[J.m.id].forca, 1), W.regras.tempoLazer);
}

/* passo e ações nos lugares sem inimigos */
function lugarPaz(dt) {
  const m = J.m, p = J.p; let op = null; const perto = (o, d, x = o.x, y = o.y) => Math.hypot(x - p.x, y - p.y) < d;
  if (m.tipo === 'paco') {
    const b = BAIRROS[bairroEm(p.y / T)]; if (b.n !== J.lugar) { J.lugar = b.n; letreiro(b.n, b.d); } andarilhos(dt); for (const o of m.predios) if (o.abre && o.abre !== 'castelo' && perto(o, 19, o.px, o.py)) op = { r: o.casa ? temCasa(o.casa) ? 'Entrar em casa' : 'Ver a casa' : o.n, k: 'predio', q: o }; for (const o of m.postos) if (perto(o, 24)) op = { r: o.n, k: o.id, q: o }; if (perto({ x: PACO.cx * T + 8, y: 79 * T + 8 }, 52)) op = { r: 'Fonte', k: 'fonte' }; op ||= operacaoMissao(p);
  } else {
    for (const o of m.moveis) if (nomeMovel(o) && Math.abs(p.x - o.mx) < o.w * 8 + 12 && p.y > o.y - 12 && p.y < o.my + 16) op = { r: nomeMovel(o), k: 'movel', q: o }; if (perto(m.porta, 17)) op = { r: 'Sair', k: 'saircasa' };
    for (const o of J.soltos) { o.t -= dt; if (o.t <= 0) { o.t = entre(1.5, 5); const a = Math.random() * TAU; o.vx = Math.random() < .35 ? 0 : Math.cos(a) * 16; o.vy = o.vx ? Math.sin(a) * 11 : 0; } const x = o.x + num(o.vx) * dt, y = o.y + num(o.vy) * dt; if (o.vx && !SOLIDO.has(tile(m, x + Math.sign(o.vx) * 9, y)) && !SOLIDO.has(tile(m, x, y + 6))) { o.x = x; o.y = y; o.esq = o.vx < 0; } else o.vx = 0; }
  }
  if (J.op?.r !== op?.r || J.op?.q !== op?.q) { J.op = op; botaoAgir(); }
}
const pontoPaco = o => { const [x, y] = PACO_LUGARES[lim(W.npcs[o.id]?.lugar, 0, PACO_LUGARES.length - 1)]; for (let i = 0; i < 12; i++) { const q = { x: x * T + 8 + entre(-88, 88), y: y * T + 8 + entre(-6, 12) }; if ([-1, -.5, 0, .5, 1].every(k => !SOLIDO.has(tile(J.m, o.x + (q.x - o.x) * (k + 1) / 2, o.y + (q.y - o.y) * (k + 1) / 2)))) return q; } return { x: o.x, y: o.y }; };
function agirPaz(o) {
  if (o.k === 'predio') { if (o.q.casa) verCasa(o.q.casa); else servico(o.q.abre); } else if (o.k === 'movel') usarMovel(o.q); else if (o.k === 'saircasa') sairCasa(); else if (o.k === 'sairpaco') { sairMasmorra(); } else return false; return true;
}

/* cair: a mochila fica para trás */
function perderMochila() { // devolve o que se perdeu, para mostrar na queda
  if (!int(W.regras.perdeMochila)) return null; const itens = S.mochila, poc = { ...S.poc }; S.mochila = []; S.poc = { vida: 0, mana: 0 }; return { itens, poc };
}
const listaPerdas = p => p.itens.length || p.poc.vida || p.poc.mana ? [h('p.aviso', null, `Ficou para trás: ${[p.itens.length && `${mil(p.itens.length)} ${p.itens.length === 1 ? 'espaço da mochila' : 'espaços da mochila'}`, p.poc.vida && `${mil(p.poc.vida)} poções de vida`, p.poc.mana && `${mil(p.poc.mana)} poções de mana`].filter(Boolean).join(', ')}.`), p.itens.length > 0 && h('div.grade.perdas', null, [...p.itens].sort((a, b) => b.rar - a.rar).slice(0, 24).map(i => casa(i, null, { disabled: true }))), p.itens.length > 24 && h('p.nota', null, `E mais ${mil(p.itens.length - 24)}.`)] : h('p', null, 'Sua mochila estava vazia: nada se perdeu.');
function avisoMochila(depois) { // uma vez, para quem já jogava antes desta regra
  S.viuPerda = 1; if (!int(W.regras.perdeMochila)) return depois(); folha(h('h2', null, 'Mudou: cair agora custa a mochila'), h('p', null, 'Se você cair, perde tudo o que estiver na mochila: itens, materiais, ovos e poções.'), h('p', null, h('b', null, 'Não se perde: '), 'o que está equipado, a própria mochila, os pets e o que está guardado em casa.'), h('p', null, `Para guardar, vá ao Portão e entre em ${PACO.n}, a cidade do castelo. O primeiro barraco custa ${mil(preco(W.casas.barraco.preco))} de ouro e tem baú.`), h('p.nota', null, 'A mochila Buraco Negro agora só vem por uma missão longa. Se você já tem uma, ela continua sua. A regra de perder a mochila pode ser desligada no Admin.'), bt('Entendi', () => { fecharFolha(); salvar(); depois(); }, '.pri'));
}

/* missão da mochila Buraco Negro */
const passosHorizonte = () => { const R = W.regras, o = S.hor || { r: num(S.feitos.rasgos), f: num(S.feitos.final) }, est = W.mochilas.estante; return [[`Feche ${mil(R.horRasgos)} rasgos`, num(S.feitos.rasgos) - o.r, R.horRasgos], [`Derrote a Rasura na Última Página ${mil(R.horFinal)} vezes`, num(S.feitos.final) - o.f, R.horFinal], [`Junte ${mil(R.horFios)} de Fio de Horizonte`, qtdMat('fio'), R.horFios], [`Junte ${mil(R.horOuro)} de ouro`, S.ouro, R.horOuro], ...(est ? [[`Use a mochila ${est.n}`, S.bolsa === 'estante' ? 1 : 0, 1]] : [])]; };
function costurarBuraco(k) { if (!S.hor || !passosHorizonte().every(([, n, q]) => n >= q) || !tirarMat('fio', W.regras.horFios)) return false; S.ouro -= W.regras.horOuro; S.bolsa = k; S.hor = null; Som.toca('nivel'); letreiro('Costurada!', W.mochilas[k].n); salvar(); return true; }

/* mundo e jogo salvo */
function limparPaco(w) {
  for (const k in w.casas) if (!DADOS.casas[k]) delete w.casas[k]; for (const k in DADOS.casas) { const c = w.casas[k] ||= clone(DADOS.casas[k]); c.preco = Math.max(0, int(c.preco)); c.slots = lim(int(c.slots), 0, 9999); c.forca = lim(c.forca, 0, 20); }
  for (const e of Object.values(w.elixires)) { if (!BONUS.some(b => b[0] === e.k)) e.k = 'dano'; if (!w.materiais[e.mat]) e.mat = Object.keys(w.materiais)[0]; e.q = lim(int(e.q), 0, 9999); e.min = lim(e.min, 1, 1440); e.v = lim(e.v, 0, 500); e.ouro = Math.max(0, int(e.ouro)); }
  for (const r of Object.values(w.receitas)) { if (!ONDE_CRIA.some(o => o[0] === r.onde)) r.onde = ''; r.mais = lim(int(r.mais), 0, 15); } for (const b of Object.values(w.mochilas)) b.missao = b.missao === 'sim' ? 'sim' : ''; for (const n of Object.values(w.npcs)) if (n.loja && !Object.hasOwn(NOMES_LOJA, n.loja)) n.loja = '';
  const R = w.regras; R.perdeMochila = R.perdeMochila ? 1 : 0; for (const k of ['horRasgos', 'horFinal', 'horFios', 'horOuro', 'fioNivel']) R[k] = Math.max(0, int(R[k])); R.fioChance = lim(R.fioChance, 0, 100); R.tempoLazer = lim(R.tempoLazer, 1, 1440);
}
function limparFichaPaco(o, s) { o.casas = Object.fromEntries(ORDEM_CASAS.filter(k => obj(s.casas)[k]).map(k => [k, 1])); o.bau = (Array.isArray(s.bau) ? s.bau : []).map(limparItem).filter(Boolean); o.bauPoc = { vida: lim(int(s.bauPoc?.vida), 0, 999999), mana: lim(int(s.bauPoc?.mana), 0, 999999) }; o.hor = s.hor && typeof s.hor === 'object' ? { r: Math.max(0, int(s.hor.r)), f: Math.max(0, int(s.hor.f)) } : null; o.paco = s.paco && Number.isFinite(s.paco.x) && Number.isFinite(s.paco.y) ? { x: s.paco.x, y: s.paco.y } : null; o.viuPerda = s.viuPerda ? 1 : 0; }
