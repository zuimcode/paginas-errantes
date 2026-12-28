// Conteúdo original do jogo: povos, classes, itens, criaturas, pessoas e missões. Tudo aqui pode ser mudado também pelo painel de admin.
const TITULO = 'Reino de Cinza';
const ATTRS = {
  FOR: ['Força', 'golpes com arma'], AGI: ['Agilidade', 'defesa e fuga'], VIT: ['Vitalidade', 'vida máxima'],
  MAG: ['Magia', 'poder e mana máxima'], CON: ['Controle', 'magias mais baratas'], CAR: ['Carisma', 'preços melhores'],
};
const RACAS = [
  { n: 'Humano', d: 'Povo do vale. Aprende um pouco de tudo.', b: { FOR: 1, AGI: 1, VIT: 1, MAG: 1, CON: 1, CAR: 1 }, traco: '' },
  { n: 'Galhudo', d: 'Povo do bosque, de chifres que florescem na primavera.', b: { AGI: 2, CON: 2, CAR: 1 }, traco: 'galhos' },
  { n: 'Petreano', d: 'Nascido das pedreiras. Lento, firme e leal.', b: { VIT: 4, FOR: 2, AGI: -1 }, traco: 'pedra' },
  { n: 'Brumal', d: 'Filho da névoa. A mana passa por ele como vento.', b: { MAG: 3, CON: 2 }, traco: 'orelhas' },
];
const CLASSES = [
  { n: 'Lâmina rúnica', d: 'Espada numa mão, tomo na outra.', b: { FOR: 2, AGI: 2 }, arma: 'espada_velha', m: [['Corte de {e}', 'dano', 9, 5], ['Guarda de {e}', 'escudo', 12, 5]] },
  { n: 'Evocador', d: 'Pouca defesa, muito estrago.', b: { MAG: 3, CON: 1 }, arma: 'cajado_torto', m: [['Dardo de {e}', 'dano', 12, 6], ['Onda de {e}', 'area', 6, 8]] },
  { n: 'Sentinela', d: 'Fica de pé quando todos caem.', b: { VIT: 3, FOR: 1 }, arma: 'espada_velha', m: [['Muralha de {e}', 'escudo', 18, 6], ['Impacto de {e}', 'dano', 8, 5]] },
  { n: 'Tecelão', d: 'Costura feridas com mana.', b: { CON: 2, MAG: 2 }, arma: 'cajado_torto', m: [['Costura de {e}', 'cura', 16, 6], ['Agulha de {e}', 'dano', 9, 5]] },
];
const APRENDE = [[3, 'Chuva de {e}', 'area', 9, 9], [5, 'Casca de {e}', 'escudo', 26, 9], [7, 'Colosso de {e}', 'dano', 26, 14], [9, 'Alento de {e}', 'cura', 34, 12], [12, 'Tempestade de {e}', 'area', 26, 20]];
const ELEMENTOS = [['Fogo', '#ff7b3d'], ['Água', '#4aa8f0'], ['Vento', '#7fe0b8'], ['Terra', '#c98f55'], ['Raio', '#ffe04a'], ['Luz', '#fff2b8'], ['Sombra', '#9a78e8'], ['Raiz', '#8cc84a'], ['Gelo', '#a6e6ff'], ['Metal', '#c4ccd8'], ['Cinza', '#b9aebf'], ['Som', '#ff8fc0']];
const TOMOS = [{ n: 'Sol', d: '+2 em força e vitalidade', b: { FOR: 2, VIT: 2 } }, { n: 'Lua', d: '+2 em magia e controle', b: { MAG: 2, CON: 2 } }, { n: 'Eclipse', d: '+3 em força e magia, −2 em carisma', b: { FOR: 3, MAG: 3, CAR: -2 } }];
const CORES = {
  pele: ['#f4d3b4', '#e3ae86', '#c08558', '#8c5a3c', '#5c3a2a', '#a9a6b4'],
  cabelo: ['#2c2433', '#6e4128', '#d8a648', '#e8e2ea', '#b23a48', '#4668c0', '#7a4aa8', '#3d8a6a'],
  roupa: ['#4a5fa8', '#a83c48', '#3f7d5c', '#d08a34', '#6b4a8c', '#4a4654', '#c9c2cf', '#2f8a98'],
  capa: ['#33283f', '#8c2f3c', '#2f4a86', '#2f6a50', '#c2852f', '#8a86a0'],
};
const CABELOS = ['Curto', 'Espetado', 'Longo', 'Franja', 'Coque', 'Raspado'];
const TRACOS = [['', 'Nenhum'], ['galhos', 'Galhos'], ['pedra', 'Pedra no rosto'], ['orelhas', 'Orelhas longas'], ['barba', 'Barba'], ['capuz', 'Capuz'], ['chapeu', 'Chapéu de palha'], ['elmo', 'Elmo'], ['coroa', 'Coroa']];
const TIPOS_ITEM = [['arma', 'Arma'], ['armadura', 'Armadura'], ['acessorio', 'Acessório'], ['consumivel', 'Consumível'], ['outro', 'Outro']];
const TIPOS_MAGIA = [['dano', 'Dano em um alvo'], ['area', 'Dano em todos'], ['cura', 'Cura'], ['escudo', 'Escudo']];
const FORMAS = [['lodo', 'Lodo'], ['lobo', 'Lobo'], ['mariposa', 'Mariposa'], ['aranha', 'Aranha'], ['pessoa', 'Pessoa'], ['armadura', 'Armadura'], ['golem', 'Golem'], ['cervo', 'Cervo gigante'], ['arquivista', 'Arquivista']];
const PAPEIS = [['conversa', 'Só conversa'], ['loja', 'Vendedor'], ['pousada', 'Descanso']];

const it = (n, t, preco, o = {}) => ({ n, t, d: '', atk: 0, def: 0, cura: 0, mana: 0, preco, b: {}, ...o });
const ITENS0 = {
  pocao: it('Poção de vida', 'consumivel', 12, { d: 'Tem gosto de ferrugem e mel.', cura: 30 }),
  pocao_g: it('Poção de vida forte', 'consumivel', 40, { d: 'Borbulha sozinha.', cura: 90 }),
  tinta: it('Tinta de mana', 'consumivel', 14, { d: 'Tinta azul que o tomo bebe.', mana: 25 }),
  pao: it('Pão de cinza', 'consumivel', 5, { d: 'Assado no borralho. Melhor do que parece.', cura: 12 }),
  espada_velha: it('Espada velha', 'arma', 15, { d: 'Foi de alguém corajoso.', atk: 3 }),
  cajado_torto: it('Cajado torto', 'arma', 15, { d: 'Galho que não aceitou ser lenha.', atk: 1, b: { MAG: 1 } }),
  espada_forja: it('Espada da forja', 'arma', 90, { d: 'Tobias assina cada lâmina.', atk: 7 }),
  cajado_lume: it('Cajado de lume', 'arma', 95, { d: 'A ponta nunca esfria.', atk: 3, b: { MAG: 3 } }),
  lamina_auren: it('Lâmina de Auren', 'arma', 320, { d: 'Aço claro da capital.', atk: 14, b: { FOR: 2 } }),
  cajado_garca: it('Cajado da Garça', 'arma', 330, { d: 'Feito para os magos da Ordem.', atk: 6, b: { MAG: 6, CON: 2 } }),
  gibao: it('Gibão de couro', 'armadura', 60, { d: 'Cheira a chuva.', def: 2 }),
  cota: it('Cota de escamas', 'armadura', 240, { d: 'Leve para o que protege.', def: 5, b: { VIT: 2 } }),
  amuleto: it('Amuleto de sal', 'acessorio', 70, { d: 'Afasta coisas famintas.', b: { CON: 2, VIT: 1 } }),
  broche: it('Broche da Garça', 'acessorio', 0, { d: 'Marca quem serve à Ordem da Garça.', def: 2, b: { MAG: 2, CAR: 2 } }),
  coracao_oco: it('Coração oco', 'acessorio', 0, { d: 'Bate uma vez por dia.', b: { FOR: 2, VIT: 3 } }),
  flor_lume: it('Flor-de-lume', 'outro', 3, { d: 'Brilha quando alguém mente.' }),
};
const ini = (n, forma, nivel, hp, atk, def, xp, ouro, o = {}) => ({ n, forma, nivel, hp, atk, def, xp, ouro, cor: '', fraco: '', golpe: '', bando: 2, drop: '', chance: 25, chefe: false, ...o });
const INIMIGOS0 = {
  lodo: ini('Lodo de cinza', 'lodo', 1, 16, 2, 9, 16, 4, { fraco: 'Água', drop: 'pao' }),
  lobo: ini('Lobo de brasa', 'lobo', 2, 24, 4, 11, 24, 6, { fraco: 'Água', drop: 'pocao' }),
  mariposa: ini('Mariposa-véu', 'mariposa', 3, 22, 5, 13, 28, 7, { fraco: 'Fogo', drop: 'flor_lume', chance: 60 }),
  aranha: ini('Aranha de vidro', 'aranha', 4, 34, 6, 12, 38, 10, { fraco: 'Som', drop: 'tinta', golpe: 'Teia cortante' }),
  saqueador: ini('Saqueador', 'pessoa', 5, 42, 7, 13, 48, 22, { cor: '#8c2f3c', drop: 'pocao', golpe: 'Golpe baixo' }),
  armadura: ini('Armadura oca', 'armadura', 7, 60, 9, 15, 70, 20, { fraco: 'Raio', drop: 'pocao_g', golpe: 'Investida' }),
  golem: ini('Golem de tijolo', 'golem', 8, 84, 10, 13, 90, 26, { fraco: 'Água', drop: 'pocao_g', golpe: 'Desabamento', bando: 1 }),
  cervo: ini('O Cervo Oco', 'cervo', 5, 135, 8, 12, 180, 80, { fraco: 'Luz', drop: 'coracao_oco', chance: 100, golpe: 'Galhada do inverno', bando: 1, chefe: true }),
  arquivista: ini('O Arquivista', 'arquivista', 10, 320, 13, 15, 500, 300, { fraco: 'Fogo', drop: 'cajado_garca', chance: 100, golpe: 'Página arrancada', bando: 1, chefe: true }),
};
const vis = (pele, cabelo, corte, roupa, capa = '', traco = '') => ({ pele: CORES.pele[pele], cabelo: CORES.cabelo[cabelo], corte, roupa: CORES.roupa[roupa], capa: capa === '' ? '' : CORES.capa[capa], traco });
const pes = (n, mapa, x, y, v, falas, o = {}) => ({ n, mapa, x, y, dir: 'baixo', v, forma: '', falas, papel: 'conversa', loja: [], anda: false, d: '', ...o });
const PESSOAS0 = {
  quiteria: pes('Dona Quitéria', 'vila', 21, 14, vis(3, 3, 4, 4, 0), ['A cinza cai desde ontem. O vulcão dorme há cem anos, então ela vem de outro lugar.', 'Seu tomo abriu na hora certa, criança.'], { d: 'Anciã da vila, seca e carinhosa. Já serviu à rainha e não conta por quê.' }),
  tobias: pes('Tobias', 'vila', 11, 13, vis(2, 1, 5, 3, '', 'barba'), ['Ferro bom não mente. Dá uma olhada.'], { papel: 'loja', loja: ['pocao', 'tinta', 'espada_forja', 'cajado_lume', 'gibao', 'amuleto'], d: 'Ferreiro que fala com as próprias ferramentas.' }),
  iara: pes('Iara', 'vila', 30, 13, vis(1, 4, 2, 2), ['Cama limpa, sopa quente. Para quem é da vila, de graça.'], { papel: 'pousada', d: 'Dona da pousada O Borralho. Sabe todas as fofocas.' }),
  nico: pes('Nico', 'vila', 25, 23, vis(2, 0, 1, 7), ['Quando meu tomo abrir, vou ter magia de dragão!', 'Dragão é um elemento, sim.'], { anda: true, d: 'Menino de nove anos com um gato chamado Prefeito.' }),
  celso: pes('Celso', 'vila', 9, 25, vis(3, 3, 0, 5, '', 'chapeu'), ['A horta está cinza, mas nabo é bicho teimoso.', 'O bosque fica a leste. Não vá sem poção.'], { d: 'Horticultor pessimista.' }),
  prefeito: pes('Prefeito, o gato', 'bosque', 9, 33, vis(0, 0, 0, 0), ['Miau.', 'Ele olha para você como quem cobra um imposto.'], { forma: 'gato', d: 'Gato cinzento e arrogante.' }),
  bento: pes('Bento', 'bosque', 28, 7, vis(1, 2, 0, 2, 3, 'capuz'), ['A estrada para Auren é ao norte. A gruta é a leste, e eu não iria.', 'As mariposas detestam fogo.'], { d: 'Guarda-florestal cansado.' }),
  marta: pes('Marta', 'campos', 13, 25, vis(3, 0, 4, 3, '', 'chapeu'), ['Os saqueadores levam o trigo e deixam a cinza.'], { d: 'Moleira dos campos reais.' }),
  sabino: pes('Sabino', 'campos', 27, 34, vis(1, 2, 0, 5, 4), ['Mercadoria boa, preço de estrada!'], { papel: 'loja', loja: ['pocao', 'pocao_g', 'tinta', 'pao'], d: 'Mascate que nunca dorme no mesmo lugar.' }),
  ondina: pes('Capitã Ondina', 'capital', 30, 27, vis(2, 5, 3, 6, 2), ['A Ordem da Garça vigia a cidade. Quem vigia o que está debaixo dela?'], { d: 'Capitã da Ordem da Garça. Rígida, justa, insone.' }),
  lazaro: pes('Mestre Lázaro', 'capital', 16, 31, vis(0, 3, 5, 1, '', 'barba'), ['Aço de Auren. Se quebrar, você mentiu sobre como quebrou.'], { papel: 'loja', loja: ['lamina_auren', 'cajado_garca', 'cota', 'pocao_g'], d: 'Armeiro da capital.' }),
  belmira: pes('Belmira', 'capital', 47, 32, vis(1, 6, 2, 4), ['A Pena e o Travesseiro! Dorme-se bem, sonha-se melhor.'], { papel: 'pousada', d: 'Estalajadeira que coleciona sonhos dos hóspedes.' }),
  joca: pes('Joca', 'capital', 26, 38, vis(3, 0, 1, 1), ['Dizem que a chama do castelo pisca. Chama não pisca!', 'Peixe fresco! Fresco de ontem!'], { anda: true, d: 'Vendedor de peixe da praça.' }),
  guarda1: pes('Guarda do portão', 'capital', 28, 49, vis(2, 0, 0, 5, 2, 'elmo'), ['Bem-vindo a Auren. Limpe a cinza das botas.'], { d: 'Guarda do portão sul.' }),
  guarda2: pes('Guarda do castelo', 'capital', 28, 18, vis(1, 0, 0, 5, 1, 'elmo'), ['A rainha recebe quem tem algo a dizer.'], { d: 'Guarda do castelo.' }),
  irma: pes('Irmã Cecília', 'capital', 52, 17, vis(4, 0, 0, 6, 5, 'capuz'), ['Os mortos daqui eram quietos. Agora viram páginas a noite toda.'], { d: 'Zeladora do cemitério real.' }),
  florinda: pes('Florinda', 'capital', 9, 17, vis(2, 4, 2, 2), ['As roseiras do jardim só abrem com a Chama-Mãe acesa.'], { d: 'Jardineira real.' }),
  aurelia: pes('Rainha Aurélia', 'salao', 10, 5, vis(3, 3, 2, 3, 1, 'coroa'), ['A Chama-Mãe aquece o reino há mil anos. Eu só carrego a lenha.'], { d: 'Rainha de Auren. Cansada, irônica, corajosa.' }),
  conselheiro: pes('Conselheiro Fausto', 'salao', 14, 7, vis(0, 0, 3, 5, 0), ['Majestade está ocupada. Majestade está sempre ocupada.'], { d: 'Conselheiro que sabe mais do que diz.' }),
};
const mis = (n, de, tipo, alvo, qtd, d, inicio, durante, fim, o = {}) => ({ n, de, entrega: de, tipo, alvo, qtd, d, inicio, durante, fim, xp: 40, ouro: 20, item: '', requer: '', principal: false, s: '', prog: 0, ...o });
const MISSOES0 = {
  pagina: mis('A primeira página', 'quiteria', 'derrotar', 'lodo', 3, 'Derrote 3 lodos de cinza no Bosque dos Sussurros, a leste da vila.', 'A cinza está criando pernas. Há lodos na entrada do bosque, a leste. Derrube três e volte inteiro.', 'Os lodos ficam logo na entrada do bosque, a leste.', 'Inteiro e sujo. Bom sinal. Leve isto.', { xp: 50, ouro: 30, item: 'pocao', principal: true }),
  sino: mis('O sino da gruta', 'quiteria', 'derrotar', 'cervo', 1, 'Encontre a gruta no leste do bosque e enfrente o que toca o sino lá dentro.', 'Ouça: um sino, embaixo da terra. Era do Cervo que guardava o bosque. Algo o deixou oco. Dê descanso a ele.', 'A gruta fica na beira leste do bosque. Leve poções.', 'O sino parou. Mas alguém escreveu nos ossos dele, e essa letra é da capital. Vá a Auren. Vou abrir o portão da estrada com meu selo.', { xp: 80, ouro: 60, item: 'amuleto', requer: 'pagina', principal: true }),
  carta: mis('Uma carta para Auren', 'quiteria', 'falar', 'ondina', 1, 'Siga a estrada ao norte do bosque, cruze os campos reais e fale com a Capitã Ondina, na praça da capital.', 'Entregue esta carta à Capitã Ondina, da Ordem da Garça. Ela me deve um favor de trinta anos.', 'Bosque, estrada ao norte, campos, Auren. Ondina fica na praça.', 'Quitéria? Achei que ela tivesse morrido de teimosia. Você trouxe notícia ruim, então trouxe a certa.', { entrega: 'ondina', xp: 90, ouro: 60, requer: 'sino', principal: true }),
  vozes: mis('Vozes sob o castelo', 'ondina', 'derrotar', 'arquivista', 1, 'Entre nas catacumbas pelo cemitério, a leste do castelo, e detenha o Arquivista.', 'Alguém nas catacumbas arranca páginas de tomos e queima no lugar da Chama. A entrada é no cemitério, a leste do castelo. Vá preparado.', 'O cemitério fica a leste do castelo. Compre poções fortes antes.', 'Acabou? Então a cinza era isto: magia de outras pessoas. Use este broche. A rainha vai querer ouvir de você.', { xp: 250, ouro: 200, item: 'broche', requer: 'carta', principal: true }),
  audiencia: mis('Audiência com a rainha', 'ondina', 'falar', 'aurelia', 1, 'Entre no castelo e fale com a rainha Aurélia.', 'O castelo está aberto para você. Fale com a rainha, e não se curve demais.', 'A rainha espera no salão do castelo.', 'Então ele queimava a magia do povo para esconder que a Chama estava morrendo. E a ordem veio de dentro deste salão. Descanse. Amanhã, começamos a procurar quem assinou.', { entrega: 'aurelia', xp: 300, ouro: 300, requer: 'vozes', principal: true }),
  gato: mis('O Prefeito fugiu', 'nico', 'falar', 'prefeito', 1, 'Encontre o gato de Nico no sul do bosque e volte para contar.', 'O Prefeito fugiu! É meu gato. Ele foi para o bosque, lá embaixo. Você acha ele?', 'Ele gosta do sul do bosque. E de peixe. E de ninguém.', 'Ele voltou sozinho e fingiu que nada aconteceu. Obrigado!', { xp: 35, ouro: 10, item: 'tinta' }),
  trigo: mis('Trigo contado', 'marta', 'derrotar', 'saqueador', 4, 'Expulse 4 saqueadores dos campos reais.', 'Quatro saqueadores rondam o moinho. Eu tenho uma pá. Você tem um tomo. Faz a conta.', 'Eles ficam perto das ruínas, do lado leste.', 'Agora o trigo é nosso de novo. Tome, é justo.', { xp: 120, ouro: 90, item: 'pocao_g', requer: 'sino' }),
  flores: mis('Luz para os quietos', 'irma', 'coletar', 'flor_lume', 3, 'Traga 3 flores-de-lume. As mariposas do bosque costumam carregá-las.', 'Quero três flores-de-lume para os túmulos. As mariposas-véu do bosque carregam o pólen e as flores.', 'Três flores bastam. As mariposas ficam no meio do bosque.', 'Olhe: eles se aquietaram. Obrigada.', { xp: 140, ouro: 60, item: 'pocao_g' }),
};
const INTRO0 = ['No reino de Auren, a magia dorme dentro de livros. Cada pessoa nasce com um tomo em branco, e um dia ele abre.', 'O seu abriu esta manhã, em Cinzal, a vila mais pobre do vale. No mesmo instante, começou a cair cinza do céu limpo.', 'Dona Quitéria espera por você perto do poço.'];
const LORE0 = 'Reino de Auren. A Chama-Mãe, no castelo da capital, mantém viva a magia guardada nos tomos. Cinzal é uma vila pobre ao pé de um vulcão extinto. Ordens de magos, como a da Garça, protegem o reino. Há dias cai cinza do céu, e ninguém sabe de onde vem.';
