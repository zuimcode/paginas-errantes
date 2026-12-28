// Tabelas do jogo: raças, classes, atributos, inícios. Mude aqui para mudar as opções da criação.
const ATTRS = {
  FOR: ['Força', 'golpes, erguer, resistir'], AGI: ['Agilidade', 'esquiva, furtividade, reflexo'],
  VIT: ['Vitalidade', 'vida máxima'], MAG: ['Poder mágico', 'magias e mana máxima'],
  CON: ['Controle', 'precisão da mana, custo menor'], CAR: ['Carisma', 'convencer, liderar, mentir'],
};
const RACAS = [
  { n: 'Humano', d: 'Versátil. Vence pela insistência.', b: { FOR: 1, AGI: 1, VIT: 1, MAG: 1, CON: 1, CAR: 1 } },
  { n: 'Elfo', d: 'Raça antiga, abençoada pela mana.', b: { MAG: 3, CON: 2 } },
  { n: 'Meio-anão', d: 'Corpo robusto e magia incomum.', b: { FOR: 2, VIT: 3, AGI: -1, MAG: 1 } },
  { n: 'Filho da floresta das bruxas', d: 'Criado entre bruxas, feitiços e maldições.', b: { CON: 3, CAR: 2, FOR: -1, MAG: 1 } },
  { n: 'Hospedeiro de demônio', d: 'Algo vive dentro de você, e tem um preço.', b: { FOR: 3, MAG: 3, CAR: -2 } },
];
const CLASSES = [
  { n: 'Espadachim mágico', d: 'Lâmina e mana num só golpe.', b: { FOR: 2, AGI: 2 }, arma: ['Espada curta', 3],
    m: [['Lâmina de {e}', 'Cobre a arma com {e} e corta à distância.', 'dano', 9, 6], ['Passo de {e}', 'Um manto de {e} desvia golpes.', 'escudo', 12, 5]] },
  { n: 'Mago de combate', d: 'Destruição a distância.', b: { MAG: 3, CON: 1 }, arma: ['Varinha gasta', 1],
    m: [['Lança de {e}', 'Uma lança concentrada de {e}.', 'dano', 12, 8], ['Rajada de {e}', 'Disparo rápido e barato.', 'dano', 7, 4]] },
  { n: 'Guardião', d: 'A muralha do esquadrão.', b: { VIT: 3, FOR: 1 }, arma: ['Maça de ferro', 2],
    m: [['Muralha de {e}', 'Ergue uma barreira de {e}.', 'escudo', 18, 6], ['Impacto de {e}', 'Um golpe pesado envolto em {e}.', 'dano', 8, 6]] },
  { n: 'Curandeiro', d: 'Mantém todos de pé.', b: { CON: 2, MAG: 1, CAR: 1 }, arma: ['Cajado de freixo', 1],
    m: [['Bálsamo de {e}', 'Fecha feridas com {e} morno.', 'cura', 16, 7], ['Espinho de {e}', 'Um disparo preciso.', 'dano', 8, 5]] },
  { n: 'Batedor', d: 'Vê primeiro, age primeiro.', b: { AGI: 3, CON: 1 }, arma: ['Par de adagas', 2],
    m: [['Agulha de {e}', 'Quase invisível, sempre no ponto fraco.', 'dano', 9, 5], ['Véu de {e}', 'Esconde você num véu de {e}.', 'escudo', 11, 4]] },
];
const ELEMENTOS = [
  ['Fogo', '#ff7a45'], ['Água', '#4fb4ff'], ['Vento', '#7fe0b0'], ['Terra', '#d09a62'], ['Raio', '#ffe14d'], ['Luz', '#fff3c4'],
  ['Trevas', '#a58bff'], ['Plantas', '#8fd14f'], ['Gelo', '#a8ecff'], ['Aço', '#c3ccd6'], ['Espaço', '#c08bff'], ['Antimagia', '#ff4d5e'],
];
const ORIGENS = ['Região Abandonada', 'Região Comum', 'Região Nobre', 'Fora do Reino Clover'];
const FOLHAS = [
  { n: 3, t: 'Três folhas', d: 'Fé, esperança e amor. O grimório da maioria.' },
  { n: 4, t: 'Quatro folhas', d: 'A sorte. Lendário. +2 em poder mágico.' },
  { n: 5, t: 'Cinco folhas', d: 'Um demônio mora ali. +3 em força, −1 em carisma.' },
];
const INICIOS = [
  { n: 'A cerimônia do grimório', d: 'Dia em que os jovens de 15 anos recebem seu grimório na torre.', cena: 'castelo',
    p: 'Comece na torre dos grimórios, no dia da cerimônia, instantes antes de o grimório do protagonista escolhê-lo. Algo inesperado interrompe a cerimônia.' },
  { n: 'O exame dos Cavaleiros Mágicos', d: 'Nove capitães observam. Só uma chance.', cena: 'cidade',
    p: 'Comece na arena do exame de admissão dos Cavaleiros Mágicos, na capital, diante dos capitães dos nove esquadrões, com um rival a poucos passos.' },
  { n: 'Masmorra na fronteira', d: 'Uma masmorra surgiu, e o Reino Diamante também a quer.', cena: 'masmorra',
    p: 'Comece na entrada de uma masmorra recém-surgida na fronteira com o Reino Diamante, com o protagonista em sua primeira missão.' },
  { n: 'Escrever o meu começo', d: 'Você decide onde e como tudo começa.', cena: 'campo', p: '' },
];
const CORES = {
  pele: ['#f6d7bd', '#e8b993', '#c98d62', '#96603f', '#5f3a28'],
  cabelo: ['#23232b', '#6b3f26', '#d9b45b', '#e9e6df', '#b8323e', '#4a6fd0', '#7d4fb0', '#3f8f68'],
  olhos: ['#3a7d4f', '#3b6fc4', '#7a4a2a', '#c23b48', '#8b5fd1', '#d9a520'],
  capa: ['#26262d', '#b8323e', '#2f5fae', '#2f7d57', '#e0b23c', '#7a4aa6', '#e6e6ea', '#3f9ab0'],
};
const CABELOS = ['Espetado', 'Curto', 'Longo', 'Franja', 'Preso', 'Raspado'];
const CENAS = ['vila', 'cidade', 'castelo', 'floresta', 'masmorra', 'montanha', 'campo', 'mar', 'ruinas', 'neve'];
const TIPOS_INIMIGO = ['mago', 'bandido', 'fera', 'demonio', 'golem'];
const MUNDO_PADRAO = `Universo de Black Clover, no Reino Clover. A mana está em tudo, e quase todos nascem com magia. Aos 15 anos, cada pessoa recebe um grimório, e as páginas ganham novas magias conforme o dono cresce. Os Cavaleiros Mágicos, divididos em nove esquadrões, respondem ao Rei Mago. O reino se separa em Região Nobre, Comum e Abandonada, e o preconceito de classe é forte. Os reinos vizinhos são Diamante, Espada e Copas. Há masmorras antigas, a Floresta das Bruxas, elfos do passado e demônios ligados a grimórios de cinco folhas.
Os personagens conhecidos do mangá existem e podem aparecer, mas o protagonista é o personagem do jogador, e a história dele é nova.`;
