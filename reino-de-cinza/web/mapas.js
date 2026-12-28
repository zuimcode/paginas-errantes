// Mapas originais. Cada mapa tem duas camadas de letras (chão e objetos), construções, passagens, inimigos e baús.
const CHAOS = {
  '.': ['Grama', 0], ',': ['Grama seca', 0], t: ['Terra', 0], p: ['Calçada', 0], P: ['Praça clara', 0], c: ['Cinza', 0], h: ['Horta', 0], n: ['Tábua', 0], g: ['Chão de gruta', 0], q: ['Piso do castelo', 0], v: ['Tapete', 0],
  a: ['Água', 1], l: ['Brasa', 1], m: ['Rocha', 1], W: ['Muralha', 1], '#': ['Vazio', 1],
};
const OBJS = {
  A: ['Árvore', 1], N: ['Pinheiro', 1], O: ['Árvore de outono', 1], B: ['Arbusto', 1], H: ['Sebe', 1], R: ['Pedra', 1], C: ['Cerca', 1], L: ['Lampião', 1], X: ['Caixote', 1], T: ['Túmulo', 1], K: ['Cristal', 1], I: ['Pilar', 1], e: ['Estante', 1],
  f: ['Flores', 0], j: ['Capim', 0], z: ['Trigo', 0], o: ['Cogumelos', 0], s: ['Pedrinhas', 0], i: ['Vela', 0], u: ['Páginas soltas', 0],
};
const ESTRUTURAS = { // nome, largura, altura (em quadrados), aceita cor
  casa: ['Casa', 5, 3, 1], sobrado: ['Sobrado', 6, 4, 1], forja: ['Forja', 5, 3, 1], torre: ['Torre', 3, 3, 1], castelo: ['Castelo', 24, 8, 0], portao: ['Portão', 5, 2, 0], fonte: ['Fonte', 3, 3, 0], poco: ['Poço', 2, 2, 0],
  estatua: ['Estátua', 2, 2, 0], barraca: ['Barraca', 3, 2, 1], moinho: ['Moinho', 4, 3, 0], cripta: ['Cripta', 3, 3, 0], boca: ['Boca de gruta', 3, 2, 0], sino: ['Sino de pedra', 2, 2, 0], trono: ['Trono', 2, 2, 0], chama: ['Chama-Mãe', 3, 2, 0], tenda: ['Tenda', 3, 2, 1],
};
function semente(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
class Obra {
  constructor(n, w, h, chao, op, s) { Object.assign(this, { n, w, h, r: semente(s), g: Array.from({ length: h }, () => Array(w).fill(chao)), o: Array.from({ length: h }, () => Array(w).fill(' ')), est: [], port: [], ini: [], baus: [], op }); }
  ok(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
  ret(x, y, w, h, c) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (this.ok(i, j)) this.g[j][i] = c; return this; }
  oval(cx, cy, rx, ry, c, k = 'g') { for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) if (((i - cx) / rx) ** 2 + ((j - cy) / ry) ** 2 <= 1 + (this.r() - .5) * .12) this[k][j][i] = c; return this; }
  via(pts, c, l = 2) { // caminho por pontos, com largura l
    for (let k = 1; k < pts.length; k++) { let [x, y] = pts[k - 1]; const [a, b] = pts[k]; for (;;) { this.ret(x, y, l, l, c); if (x === a && y === b) break; if (x !== a && (y === b || this.r() < Math.abs(a - x) / (Math.abs(a - x) + Math.abs(b - y)))) x += Math.sign(a - x); else y += Math.sign(b - y); } }
    return this;
  }
  p(x, y, c) { if (this.ok(x, y)) this.o[y][x] = c; return this; }
  lin(x, y, w, h, c, passo = 1) { for (let j = y; j < y + h; j += passo) for (let i = x; i < x + w; i += passo) this.p(i, j, c); return this; }
  limpa(x, y, w, h) { return this.lin(x, y, w, h, ' '); }
  espalha(c, chance, sobre, x = 0, y = 0, w = this.w, h = this.h) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (this.ok(i, j) && this.o[j][i] === ' ' && sobre.includes(this.g[j][i]) && this.r() < chance && !this.est.some(e => i >= e.x - 1 && i <= e.x + e.w && j >= e.y - 1 && j <= e.y + e.h)) this.o[j][i] = c; return this; }
  borda(c, l, sobre = '.,c') { for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) if (Math.min(i, j, this.w - 1 - i, this.h - 1 - j) < l + (this.r() < .4 ? 1 : 0) && sobre.includes(this.g[j][i])) this.o[j][i] = c; return this; }
  e(t, x, y, cor = '', o = {}) { const [, w, h] = ESTRUTURAS[t]; this.est.push({ t, x, y, w, h, cor, txt: '', ...o }); for (let j = y - 1; j <= y + h; j++) for (let i = x - 1; i <= x + w; i++) if (this.ok(i, j)) this.o[j][i] = ' '; return this; }
  porta(x, y, w, h, mapa, tx, ty, o = {}) { this.port.push({ x, y, w, h, mapa, tx, ty, requer: '', msg: '', ...o }); this.limpa(x, y, w, h); return this; }
  i(tipo, ...ps) { for (const [x, y] of ps) { this.ini.push({ tipo, x, y }); this.limpa(x - 1, y - 1, 3, 3); } return this; }
  bau(x, y, item, qtd = 1, ouro = 0) { this.baus.push({ x, y, item, qtd, ouro }); this.p(x, y, ' '); return this; }
  fim() { return { n: this.n, w: this.w, h: this.h, chao: this.g.map(l => l.join('')), obj: this.o.map(l => l.join('')), est: this.est, port: this.port, ini: this.ini, baus: this.baus, clima: '', escuro: 0, tom: '', luta: 'campo', ...this.op }; }
}
const TELHA = { r: '#b8483e', a: '#4f6fb0', v: '#4a8a66', o: '#c98a38', x: '#77658c', c: '#8a8496' };
function mapasOriginais() {
  const M = {}; let m;
  // Cinzal: vila pobre ao pé do vulcão extinto
  m = new Obra('Vila de Cinzal', 40, 34, '.', { clima: 'cinza', tom: '#6a5a80', luta: 'vila', x0: 20, y0: 19 }, 11);
  m.oval(20, 0, 19, 5, 'c').ret(0, 0, 40, 3, 'm').oval(6, 1, 6, 4, 'm').oval(34, 1, 7, 4, 'm').oval(8, 30, 5, 3, 'a').espalha(',', 0, '');
  for (let k = 0; k < 7; k++) m.oval(3 + m.r() * 34, 6 + m.r() * 24, 2.5, 1.6, k % 2 ? 'c' : ',');
  m.oval(8, 30, 4.6, 2.6, 'a').ret(17, 14, 9, 6, 'p').via([[25, 16], [38, 16]], 't').via([[17, 17], [10, 13], [4, 13]], 't').via([[21, 19], [21, 25], [14, 26]], 't').via([[24, 14], [30, 12]], 't').via([[21, 24], [31, 25]], 't').ret(36, 16, 4, 2, 't');
  m.borda('N', 1).e('forja', 8, 9, TELHA.x, { txt: 'Forja de Tobias. O calor sai até pelas janelas.' }).e('casa', 18, 8, TELHA.v, { txt: 'Casa de Dona Quitéria. Há livros empilhados até no parapeito.' }).e('sobrado', 28, 8, TELHA.r, { txt: 'O Borralho, pousada. Cheira a sopa.' }).e('casa', 3, 17, TELHA.o, { txt: 'Trancada. Alguém ronca lá dentro.' }).e('casa', 12, 21, TELHA.a, { txt: 'A sua casa. A cama ainda está desarrumada.' }).e('casa', 29, 20, TELHA.o, { txt: 'Casa de Nico. Há um desenho de dragão na porta.' }).e('poco', 20, 16, '', { txt: 'O poço de Cinzal. A água está turva de cinza.' }).e('barraca', 24, 21, TELHA.r, { txt: 'Barraca vazia. Dia de feira é quinta.' });
  m.ret(3, 23, 6, 4, 'h').lin(2, 22, 8, 1, 'C').lin(2, 23, 1, 4, 'C').p(18, 14, 'L').p(25, 14, 'L').p(18, 19, 'L').p(25, 19, 'L').p(35, 15, 'L').p(35, 18, 'L').p(13, 11, 'X').p(14, 11, 'X').p(27, 11, 'X').bau(35, 6, 'pocao', 2).bau(37, 30, '', 1, 25);
  m.espalha('O', .03, '.,').espalha('f', .06, '.').espalha('j', .08, '.,').espalha('s', .06, 'c,').espalha('R', .015, '.,c').porta(39, 16, 1, 2, 'bosque', 2, 19);
  M.vila = m.fim();
  // Bosque dos Sussurros
  m = new Obra('Bosque dos Sussurros', 48, 40, '.', { clima: 'vagalume', tom: '#1f4a5a', luta: 'bosque', x0: 2, y0: 19 }, 23);
  for (let k = 0; k < 9; k++) m.oval(m.r() * 48, m.r() * 40, 4, 2.4, ',');
  m.oval(18, 28, 6, 3, 'a').ret(17, 24, 2, 9, 'n');
  for (let j = 0; j < 40; j++) for (let i = 0; i < 48; i++) if ('.,'.includes(m.g[j][i]) && m.r() < .34) m.o[j][i] = m.r() < .6 ? 'A' : 'N';
  m.borda('N', 2); const est1 = [[0, 19], [10, 19], [20, 16], [27, 19], [36, 17], [43, 18]], est2 = [[25, 18], [26, 9], [25, 0]], est3 = [[12, 19], [11, 30], [8, 33]], est4 = [[17, 18], [17, 23]], est5 = [[17, 33], [27, 34], [36, 30], [37, 18]];
  for (const e of [est1, est2, est3, est4, est5]) m.via(e, 't', 2);
  for (let j = 0; j < 40; j++) for (let i = 0; i < 48; i++) if (m.g[j][i] === 't' || m.g[j][i] === 'n') for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (m.ok(i + a, j + b)) m.o[j + b][i + a] = ' ';
  for (const [x, y, r] of [[8, 19, 4], [22, 17, 4], [28, 8, 4], [36, 30, 5], [27, 34, 3], [9, 33, 4], [38, 18, 4], [14, 9, 4]]) m.oval(x, y, r + 1, r, ' ', 'o');
  m.via([[16, 18], [14, 10]], 't', 1).limpa(13, 9, 4, 9).borda('N', 1, '.,').ret(44, 14, 4, 10, 'm').oval(46, 18, 4, 5, 'm').e('boca', 42, 16, '', { txt: '' }).ret(43, 18, 2, 2, 't').limpa(41, 18, 5, 3);
  m.porta(0, 19, 1, 2, 'vila', 37, 16).porta(25, 0, 2, 1, 'campos', 25, 37, { requer: 'sino', msg: 'O portão da estrada tem um selo antigo. Só Dona Quitéria pode abrir.' }).porta(43, 17, 1, 1, 'gruta', 5, 23);
  m.i('lodo', [9, 17], [13, 21], [8, 22], [20, 20]).i('lobo', [23, 15], [11, 28], [27, 13], [14, 8]).i('mariposa', [28, 21], [33, 19], [29, 33], [24, 35]).i('aranha', [36, 27], [39, 32], [38, 21]);
  m.bau(14, 6, 'tinta', 2).bau(40, 34, 'pocao_g').bau(6, 35, '', 1, 40).espalha('f', .05, '.').espalha('o', .05, '.,').espalha('j', .12, '.,').espalha('B', .02, '.,');
  M.bosque = m.fim();
  // Gruta do Sino
  m = new Obra('Gruta do Sino', 30, 27, '#', { clima: 'poeira', escuro: .78, tom: '#2a1f45', luta: 'gruta', x0: 5, y0: 23 }, 7);
  m.oval(5, 22, 4, 3.4, 'g').via([[6, 20], [7, 13], [14, 14]], 'g', 3).oval(8, 12, 4.5, 3, 'g').oval(16, 15, 4, 3, 'g').via([[17, 16], [24, 20]], 'g', 2).oval(24, 20, 3.5, 3, 'g').via([[17, 13], [20, 8]], 'g', 3).oval(20, 6, 7, 4.6, 'g').oval(8, 12, 1.3, .8, 'a').oval(24, 21, 1, .6, 'l');
  for (let j = 0; j < 26; j++) for (let i = 0; i < 30; i++) if (m.g[j][i] === '#' && (m.g[j + 1][i] !== '#' && m.g[j + 1][i] !== 'm')) { m.g[j][i] = 'm'; if (j && m.g[j - 1][i] === '#') m.g[j - 1][i] = 'm'; }
  m.e('sino', 19, 3, '', { txt: 'O sino está rachado. Há letras gravadas: "Auren cobra o que empresta".' }).i('aranha', [8, 15], [17, 15]).i('lobo', [7, 10], [22, 19]).i('cervo', [20, 7]).bau(26, 19, 'espada_forja').bau(4, 11, 'pocao', 2).p(3, 20, 'K').p(11, 10, 'K').p(14, 5, 'K').p(26, 5, 'K').p(19, 17, 'K').p(25, 7, 'i').p(15, 7, 'i').espalha('s', .1, 'g').espalha('o', .04, 'g').porta(4, 25, 3, 1, 'bosque', 43, 19).ret(4, 24, 3, 2, 'g');
  M.gruta = m.fim();
  // Campos Reais: fora das muralhas
  m = new Obra('Campos Reais', 52, 40, '.', { clima: 'petala', tom: '', luta: 'campo', x0: 25, y0: 37 }, 41);
  for (let k = 0; k < 8; k++) m.oval(m.r() * 52, m.r() * 36, 4, 2, ',');
  m.via([[0, 12], [14, 10], [30, 13], [51, 10]], 'a', 3).borda('A', 1, '.,').via([[25, 39], [26, 26], [25, 18], [25, 0]], 'p', 2).via([[26, 26], [14, 26]], 't').via([[26, 24], [40, 25], [44, 30]], 't').ret(25, 8, 2, 8, 'n').ret(4, 20, 8, 5, 'h').lin(4, 20, 8, 5, 'z').ret(4, 29, 10, 6, 'h').lin(4, 29, 10, 6, 'z').lin(3, 28, 12, 1, 'C').lin(3, 19, 10, 1, 'C');
  m.e('moinho', 14, 20, '', { txt: 'O moinho range. Lá dentro, sacos de trigo e de cinza, lado a lado.' }).e('casa', 18, 28, TELHA.r, { txt: 'Casa de Marta. Uma pá descansa na porta.' }).e('tenda', 28, 31, TELHA.a, { txt: 'Tenda do mascate.' }).e('tenda', 42, 26, TELHA.x, { txt: 'Acampamento dos saqueadores. Ainda há brasa.' }).e('torre', 36, 3, TELHA.a, { txt: 'Torre de vigia, trancada por dentro.' }).e('estatua', 21, 4, '', { txt: 'Rainha Ilma, a Primeira Lenha. "O fogo é de todos."' });
  m.lin(35, 18, 1, 4, 'I').p(38, 19, 'I').p(40, 21, 'I').p(23, 20, 'L').p(28, 20, 'L').p(23, 3, 'L').p(28, 3, 'L');
  m.i('saqueador', [40, 23], [45, 29], [38, 28], [46, 20]).i('lobo', [18, 17], [33, 30], [8, 16]).i('mariposa', [34, 5], [10, 5]).i('golem', [37, 21]).bau(47, 24, 'pocao_g', 2).bau(4, 5, '', 1, 80).bau(48, 4, 'gibao');
  m.porta(25, 39, 2, 1, 'bosque', 25, 2).porta(25, 0, 2, 1, 'capital', 30, 50).espalha('A', .03, '.,').espalha('O', .03, '.,').espalha('f', .09, '.').espalha('j', .08, '.,').espalha('B', .015, '.,');
  M.campos = m.fim();
  // Auren: a capital em volta do castelo
  m = new Obra('Auren, a capital', 60, 53, '.', { clima: 'petala', tom: '', luta: 'cidade', x0: 30, y0: 50 }, 77);
  m.ret(0, 0, 60, 3, 'W').ret(0, 0, 2, 53, 'W').ret(58, 0, 2, 53, 'W').ret(0, 46, 60, 2, 'W').ret(14, 4, 32, 13, 'a').ret(17, 4, 26, 10, 'p').ret(28, 14, 4, 4, 'n'); // fosso e ponte
  m.ret(4, 20, 52, 3, 'p').ret(28, 17, 4, 34, 'p').ret(19, 24, 22, 14, 'P').ret(4, 38, 52, 2, 'p').ret(10, 20, 2, 20, 'p').ret(48, 20, 2, 20, 'p').ret(6, 36, 1, 1, 'p');
  m.e('castelo', 18, 4, '', { txt: 'O castelo de Auren. Lá em cima, a janela da Chama-Mãe pisca.' }).e('portao', 27, 46).e('fonte', 24, 29, '', { txt: 'A Fonte das Páginas. A água vira folhas de pedra.' }).e('estatua', 35, 29, '', { txt: 'O Mago Sem Nome. A placa foi raspada há pouco tempo.' });
  m.e('barraca', 20, 35, TELHA.r).e('barraca', 24, 35, TELHA.a).e('barraca', 33, 35, TELHA.o).e('barraca', 37, 35, TELHA.v);
  m.e('forja', 12, 28, TELHA.x, { txt: 'Armaria de Mestre Lázaro.' }).e('casa', 3, 24, TELHA.r).e('casa', 3, 30, TELHA.v).e('casa', 13, 23, TELHA.a).e('casa', 13, 34, TELHA.o).e('sobrado', 42, 28, TELHA.r, { txt: 'A Pena e o Travesseiro, estalagem.' }).e('sobrado', 41, 23, TELHA.a, { txt: 'Sede da Ordem da Garça. Penas brancas marcam a soleira.' }).e('casa', 52, 24, TELHA.o).e('casa', 52, 30, TELHA.a).e('casa', 42, 34, TELHA.v).e('casa', 52, 34, TELHA.r);
  m.e('casa', 5, 41, TELHA.o).e('sobrado', 12, 41, TELHA.v).e('casa', 20, 41, TELHA.r).e('casa', 35, 41, TELHA.a).e('sobrado', 42, 41, TELHA.x).e('casa', 50, 41, TELHA.r).e('torre', 22, 42, TELHA.c).est.pop();
  m.ret(3, 6, 10, 11, '.').lin(3, 6, 10, 1, 'H').lin(3, 6, 1, 12, 'H').lin(12, 6, 1, 12, 'H').ret(7, 7, 2, 14, 'P').lin(5, 9, 1, 7, 'f').lin(10, 9, 1, 7, 'f').lin(4, 9, 1, 7, 'f').lin(11, 9, 1, 7, 'f').p(6, 8, 'H').p(9, 8, 'H').p(6, 16, 'L').p(9, 16, 'L').bau(7, 7, 'pocao_g', 2); // jardim
  m.ret(47, 5, 10, 13, ',').ret(51, 9, 2, 12, 't').lin(47, 5, 1, 13, 'C').e('cripta', 50, 6, '', { txt: '' }); for (let y = 10; y < 17; y += 2) for (const x of [48, 49, 54, 55]) m.p(x, y, 'T'); m.p(56, 6, 'N').p(56, 9, 'N').p(48, 6, 'N'); // cemitério
  for (const [x, y] of [[19, 24], [40, 24], [19, 37], [40, 37], [27, 18], [32, 18], [27, 41], [32, 41], [9, 23], [50, 23]]) m.p(x, y, 'L');
  m.ret(0, 48, 60, 5, '.').ret(28, 46, 4, 7, 'p').borda('W', 0, '').lin(0, 51, 27, 2, 'A').lin(33, 51, 27, 2, 'A').p(26, 49, 'B').p(33, 49, 'B').i('armadura', [49, 13], [54, 13]).bau(56, 16, 'amuleto').bau(4, 44, '', 1, 60);
  m.porta(30, 52, 2, 1, 'campos', 25, 2).porta(28, 52, 2, 1, 'campos', 25, 2).porta(51, 8, 1, 1, 'catacumbas', 16, 27, { requer: 'carta', msg: 'A cripta está lacrada com cera azul: "Por ordem da Garça".' }).porta(29, 11, 2, 1, 'salao', 10, 13, { requer: 'vozes', msg: 'O portão do castelo está fechado. A rainha não recebe ninguém hoje.' }).espalha('f', .1, '.').espalha('A', .05, '.', 2, 23, 56, 23).espalha('j', .04, '.,').espalha('B', .02, '.', 2, 23, 56, 23);
  M.capital = m.fim();
  // Catacumbas
  m = new Obra('Catacumbas de Auren', 34, 31, '#', { clima: 'pagina', escuro: .7, tom: '#1c2a4a', luta: 'catacumba', x0: 16, y0: 27 }, 5);
  m.ret(14, 24, 6, 5, 'q').ret(16, 18, 2, 7, 'q').ret(5, 16, 24, 3, 'q').ret(3, 11, 7, 6, 'q').ret(24, 11, 7, 6, 'q').ret(3, 21, 7, 6, 'q').ret(6, 18, 2, 4, 'q').ret(24, 21, 7, 6, 'q').ret(26, 18, 2, 4, 'q').ret(16, 11, 2, 6, 'q').ret(9, 3, 16, 9, 'q').ret(16, 4, 2, 24, 'v');
  for (let j = 0; j < 30; j++) for (let i = 0; i < 34; i++) if (m.g[j][i] === '#' && 'qv'.includes(m.g[j + 1][i])) { m.g[j][i] = 'm'; if (j) m.g[j - 1][i] === '#' && (m.g[j - 1][i] = 'm'); }
  m.lin(9, 3, 6, 1, 'e').lin(19, 3, 6, 1, 'e').lin(3, 11, 7, 1, 'e').lin(24, 11, 7, 1, 'e').lin(11, 6, 1, 5, 'I', 2).lin(22, 6, 1, 5, 'I', 2).lin(5, 23, 4, 1, 'e').lin(25, 23, 4, 1, 'e').p(15, 24, 'i').p(18, 24, 'i').p(14, 5, 'i').p(19, 5, 'i').p(5, 18, 'i').p(28, 18, 'i').i('armadura', [10, 17], [23, 17], [27, 14]).i('golem', [6, 14], [27, 25]).i('aranha', [6, 25]).i('arquivista', [16, 7]).bau(4, 26, 'pocao_g', 2).bau(30, 26, 'cota').bau(30, 13, 'tinta', 3).espalha('u', .12, 'qv').espalha('s', .05, 'q').porta(16, 28, 2, 1, 'capital', 51, 10);
  M.catacumbas = m.fim();
  // Salão do trono
  m = new Obra('Salão da Chama', 21, 16, '#', { clima: 'poeira', escuro: .25, tom: '#5a2a30', luta: 'catacumba', x0: 10, y0: 13 }, 3);
  m.ret(2, 3, 17, 12, 'q').ret(9, 4, 3, 11, 'v').ret(2, 1, 17, 2, 'm').e('chama', 9, 1, '', { txt: 'A Chama-Mãe. De perto, ela é menor do que nas histórias.' }).lin(5, 5, 1, 9, 'I', 4).lin(15, 5, 1, 9, 'I', 4).lin(2, 3, 3, 1, 'e').lin(16, 3, 3, 1, 'e').p(7, 4, 'i').p(13, 4, 'i').p(7, 10, 'i').p(13, 10, 'i').porta(9, 14, 3, 1, 'capital', 29, 13);
  M.salao = m.fim();
  return M;
}
function mapaNovo(n, w, h, chao) { const m = new Obra(n, w, h, chao, { x0: w >> 1, y0: h >> 1 }, Date.now() % 1e6); if ('.,'.includes(chao)) m.borda('A', 1).espalha('f', .05, '.').espalha('j', .06, '.,'); return m.fim(); }
// Vale para qualquer mapa: verdadeiro onde não dá para pisar.
function solidez(m) {
  const s = new Uint8Array(m.w * m.h);
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) s[y * m.w + x] = (CHAOS[m.chao[y][x]]?.[1] || OBJS[m.obj[y][x]]?.[1]) ? 1 : 0;
  const vao = { portao: [1, 0, 3, 2], boca: [1, 1, 1, 1], cripta: [1, 2, 1, 1], castelo: [11, 7, 2, 1] };
  for (const e of m.est) { const v = vao[e.t]; for (let j = 0; j < e.h; j++) for (let i = 0; i < e.w; i++) { const X = e.x + i, Y = e.y + j; if (X < 0 || Y < 0 || X >= m.w || Y >= m.h) continue; s[Y * m.w + X] = v && i >= v[0] && i < v[0] + v[2] && j >= v[1] && j < v[1] + v[3] ? 0 : 1; } }
  for (const b of m.baus) if (m.w * b.y + b.x < s.length) s[b.y * m.w + b.x] = 1;
  return s;
}
