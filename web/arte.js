// Arte em pixels, desenhada por código. Grades de meio corpo são espelhadas; o contorno é automático.
// b corpo, s sombra, l claro, c detalhe, w branco, x tinta, e olho
const TINTA = '#1a1830';
const mistura = (a, b, t) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const g = (s, c, o = {}) => ({ l: s.trim().split(/\s+/), c, ...o });
const SPR = {
  borrao: g('....bb ...bbb ..bblb .bbblb .bbbbb bbbwwb bbbxwb bbbbbb sbbbbb ssssss', '#ffffff'),
  traca: g('x.....x .x...x. bb...bb blb.bbb bclbbbb bbbbswx .bbbsbb ..bbbss .bbs.ss .bs..s.', '#f3e2a8', { cheio: 0 }),
  rabisco: g('...x..x x...x.b .x.xbbb ..xbbbb x.bbwwb .xbbwxb ..bbbbb .xsbbcc x.xsssc ..x.x.s .x..x..', '#ffd0b8'),
  virgula: g('...bbbb... ..bblbbb.. ..blwwbw.. ..bbxwbx.. ..bbbbbb.. ...sbbbb.. ....ssbbb. ......sbb. .....sbb.. ....sbs... ...ss.....', '#ffffff', { cheio: 1 }),
  cogumelo: g('....bbb ..bbbbb .bbccbb .bbccbb bbbbbbc bbbbbbc ssssssb ...wwww ...wxww ...wwww ....www', '#f7d4ff'),
  corvo: g('.....bb ....bbb ....bwb x...bxb bb..bbc bbbbbcc sbbbbbc .sbbbbb ..sbbbb ...sssb ....c..', '#f2b63c'),
  caranguejo: g('.cc..... cc.c.... cccc.xx. .cc..ww. .c.bbbbb .cbbblbb ..bblbbb ..bbbbbb x.sbbbbb .xssssss x..x.x..', '#ff9e7a'),
  cristal: g('....w ...wl ..wlb ..lbb .wlbb .lbbx .lbbx .sbbb ..sbb ..ssb ...ss ....s', '#ffffff'),
  miragem: g('....ww ..wwbb .wbbbb .bbxxb .bbexb .bbbbb ..bbbc ..sbbc ...sbb .s..sb ..s..s ....s.', '#fff3c9'),
  brasa: g('....c. ..c.cc ..cbcc .cbbbc .bbbbb cbbwwb cbbxwb .bbbbb .sbbcc ..sssc ....ss', '#ffd25a'),
  carneiro: g('.ccc.... ccccc... cc.ccbbb cc..bbbb .cc.bwxb ..cbbbbb ..bbbbbb .bbbbbll .bbbbbxl .sbbbbll .ssssssb ..xx.xx.', '#f3dcb8'),
  arauto: g('....cc ...ccc ...bbb ..bbbb ..bxxb ..bxex ..bbxx .cbbbb ccbbbc .bbbbc .bbbbb .sbbbb ssbbsb s.s..s', '#ffd98a'),
  vulto: g('...bbb ..bbbb .bbbbb .bbxxb .bbexb .bbxxb bbbbbb bsbbbb b.sbbb ..sbbb ...sbs ....s. .....s', '#b9a8ff', { olho: '#ffe14d' }),
  lanterneiro: g('...bbbb.... ..bbbbbb... ..bxxxxb... ..bxexeb... ...bbbb..x. ..bbccbb.x. .bbbccbbbx. .sbbbbbbxx. ..bbbbb.ccc ..bbbbb.cwc ..sbbbs.ccc ..ss.ss....', '#ffd45c', { cheio: 1, olho: '#ffd45c' }),
  coruja: g('.b...... .bb..... .bbbbbbb bbbwwwbb bbwwwwwb bbwwxxwb bbwwxxwc bbbwwwcc sbbbbbbc sbbllbbb sbblbbll .ssbbbbb ..ssssbb ....cc..', '#f0b24a'),
  livro: g('bbbbbbbbbbb bccccccccbb bbbbbbbbbbb bbwxbbwxbbb bbbbbbbbbbb wxwxwxwxwxb xxxxxxxxxxb xwxwxwxwxwb bbbbbbbbbbb sssssssssss', '#e9c46a', { cheio: 1 }),
  soldado: g('...ccc ..cccc ..cccc ..wwww ..wxww ..wwww .bbbbb bbbbbc bbbbbc wsbbbc ..xxxx ..sss. ..xx..', '#c7383f'),
  ossada: g('..wwww .wwwww .wxxww .wxxww .wwwwx ..wwww ..wxwx ...bbw .ww.bw w..wwb w...bw ...ww. ..ww..', '#ffffff'),
  nodoa: g('.......bb.. .....bbbbbb ....bbbbbbb ...bbblbbbb ...bblbbbbb ..bbbbbbbbb ..bbbwwwbbb ..bbbwxwbbb .bbbbwwwbbb .bbbbbbbbbb .bbbbbbxxxx bbbbbbxcccc bbbbbbbxxxx bbbbbbbbbbb sbbbbbbbbbb sbbbsbbbbbb ssbbssbbbsb .ss..sss.ss', '#e4507d'),
  coveiro: g('.......cccc .....cccccc ....ccccccc ..ccccccccc ....bwwwwww ....bwxxwww ....bwxxwwx ....bbwwwww .....bwxwxw ..bbbbbbbbb .bbbbbbbbbb bbbbsbbbbbc bbbb.sbbbbc wbb..sbbbbb ww...sbbbbb .....bbbbbb .....ssbbbs ....xxxx.xx', '#33382f'),
  maestro: g('........c.. .......ccc. ........c.. .....cccccc ....cwwwwww ...cwwwwwww ...cwwwwwxx ...cwwwxwxw ...cwwwwwww ....cwwwwww .....cccccc ..bbbbbbbbb .bbbbbcbbbb bbb.bbbbbbb bb..bbbcbbb ww..bbbbbbb ....sssbbbb .....xx.... ....xxx....', '#f4d06f'),
  voraz: g('...cc...... ..cccc.cc.. .cccccccccc .ccwccccccc cccccwccxxx cccccccxwxw .ccccxxxxxx .cccxxxxxxx ..ccxxwxwxw ...cccccccc .....cccccc .......bbbb ..bb...bbbb .bbbb..bbbb bbblbb.bbbb .bb.bbbbbbb ....sbbbbbb ..ssss.ssss', '#d9457a'),
  latao: g('........bbb .....bbbbbb ...bbbbllbb ..bbblwwwww ..bblwwwwww .bblwwwwccc .bblwwwcccc bbbwwwwccxx bbbwwwwccxx .bbwwwwwccc .bbbwwwwwcc ..bbbwwwwww ..sbbbbbbbb ...ssbbbbbb .....ssssss ....x..x..x ...x...x..x', '#4fb3ff'),
  martelo: g('.....cc.ccc ....ccccccc ....bbbbbbb ....bwwwwww ....bxxwwww ....bwwwwww .....bwwxxx xxx..bbbbbb xxxxbbbbbbb xxxxbbbccbb xxx.bbbbbbb .w..sbbccbb .w..sbbbbbb .w...bbbbbb .....bbbbbb .....sss.ss ....xxxx.xx', '#f7a13d'),
  rasura: g('b.....b...b.. bb...bbb.bbb. .bb.bbbbbbbbb ..bbbbbbbbbbb ..bbbxxbbbbbb .bbbxccxbbbbb .bbbxccxbbbbb bbbbbxxbbbbbx bbbbbbbbbbxcc bbbsbbbxxxccc .bs.bbbxwxwxw .b..bbbbxxxxx b...sbbbbbbbb ...bbbbsbbbbb ..bbs.bbbsbbb .bs..bb..bbsb b...bs..bs.bb ...b...b...s.', '#ff3b6b'),
  p_gota: g('...b ..bb ..bl .bbl bbbb bwxb bbbb .sss', '#fff'),
  p_corvo: g('...bb ...bw b..bx bbbbc .bbbb ..sbb ...c.', '#f2b63c'),
  p_caracol: g('.....x.x .bbb..c. bbbbb.cc bsssb.cx bsbsbccc bbbbbccc .ccccccc', '#ffe0a8', { cheio: 1 }),
  p_mariposa: g('...x. bb.x. bwbbx bbbbx .bbbw .bb.w bb...', '#fff'),
  p_raposa: g('b.....b. bb...bb. bbbbbbb. bxbbbxb. wbbbbbw. .wwxww.b ..bbb.bb .bbbbbbw .b.b.bw.', '#fff', { cheio: 1 }),
  p_tartaruga: g('..bbbb.... .bbcbbb.cc bbcbcbbccx bcbbbcbccc bbbbbbbcc. .cc..cc...', '#cfe6a8', { cheio: 1 }),
  p_relogio: g('..cc .ccc cwww cwwx cwwx cwww .ccc .x..', '#f4d06f'),
  p_estrela: g('...bb ...bb ..bbb bbbbb .bxbb ..bbb .bbbb .bb..', '#fff'),
  // ícones
  pena: g('.......ww .....wwbw ....wbbw. ...wbbw.. ..wbbbw.. ..wbbw... ..sww.... .s....... s........', '#fff', { cheio: 1 }),
  adaga: g('.......ww ......wbw .....wbw. ....wbw.. c..wbw... .cwbw.... ..cw..... .ccc..... cc..c....', '#e8b04a', { cheio: 1 }),
  cajado: g('.....bbb. ....bwbbb ....bbbbb .....bbb. ....cc... ...cc.... ..cc..... .cc...... cc.......', '#c08a55', { cheio: 1 }),
  carimbo: g('....w ...ww ...ww ....w ....w ..bbb .bbbb .bbbb .cccc', '#c7383f'),
  luneta: g('.......bb ......bwb ....ccbb. ...bbcc.. ..bbbc... .cbb..... cccb..... cc.......', '#e8b04a', { cheio: 1 }),
  manto: g('...cc ..bcc .bbbc .bbbb bbbbb bbbsb bbsbb bbsbb bs.sb', '#e8b04a'),
  casaco: g('..bb. .bbbw bbbbw bbbbb b.bbc b.bbb w.bbc ..bbb ..sss', '#e8b04a'),
  capadura: g('bbbbbb bccccc bcbbbb bcbbcc bcbccc bcbbcc sbbbbb .sbbbb ..ssbb', '#e8b04a'),
  fita: g('bbb.. bwbbb bbbbc bbbcc ..bbc .bbs. .bb.. .bs.. .s...', '#fff'),
  sinete: g('..ccc .c... c.... c.... c.... .c... ..cbb ..bbw ..bbb', '#e8b04a'),
  medalha: g('x.... .x... ..x.. ..ccc .cbbb .cbbw .cbww .cbbb ..ccc', '#e8b04a'),
  ovo: g('...ww ..www .wwbw .wbww wwwww wwwbw wbwww .wwww ..sss', '#fff'),
  pvida: g('..xxx ...wx ...ww ..www .wbbb .bbbb .bbwb .bbbb ..bbb', '#fff'),
};
const memo = new Map();
function pinta(nome, cor = '#888888', o = {}) {
  const k = nome + cor + (o.flash ? 'f' : ''); let c = memo.get(k); if (c) return c;
  const s = SPR[nome] || SPR.borrao, meio = s.cheio !== 1 && s.cheio !== 0, l = s.l, w = Math.max(...l.map(r => r.length)), W2 = (meio ? w * 2 : w === 7 && s.cheio === 0 ? 13 : w) + 2, H = l.length + 2;
  const cores = { b: cor, s: mistura(cor, TINTA, .38), l: mistura(cor, '#ffffff', .5), c: s.c.length === 4 ? '#ffffff' : s.c, w: '#fbf7ea', x: TINTA, e: s.olho || '#ff4d5e' }, g2 = Array.from({ length: H }, () => Array(W2).fill(null));
  l.forEach((r, y) => [...r].forEach((ch, x) => { const v = cores[ch]; if (!v) return; g2[y + 1][x + 1] = v; if (s.cheio !== 1) g2[y + 1][W2 - 2 - x] = v; }));
  c = document.createElement('canvas'); c.width = W2; c.height = H; const q = c.getContext('2d');
  for (let y = 0; y < H; y++) for (let x = 0; x < W2; x++) { const v = g2[y][x]; if (v) { q.fillStyle = o.flash ? '#ffffff' : v; q.fillRect(x, y, 1, 1); } else if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => g2[y + b]?.[x + a])) { q.fillStyle = TINTA; q.fillRect(x, y, 1, 1); } }
  if (memo.size > 600) memo.clear(); memo.set(k, c); return c;
}
// Pessoa: 14x19, três lados e dois passos.
function pessoa(v, lado = 'baixo', f = 0) {
  const k = 'P' + JSON.stringify(v) + lado + f; let c = memo.get(k); if (c) return c;
  c = document.createElement('canvas'); c.width = 16; c.height = 21; const q = c.getContext('2d'), r = (x, y, w, h, cor) => { q.fillStyle = cor; q.fillRect(x, y, w, h); }, es = x => mistura(x, TINTA, .32), cl = x => mistura(x, '#ffffff', .3), costas = lado === 'cima', perfil = lado === 'lado';
  // pernas
  const p1 = f === 1 ? 1 : 0, p2 = f === 2 ? 1 : 0; r(5, 17, 2, 3 - p1, '#2b2740'); r(9, 17, 2, 3 - p2, '#2b2740');
  // corpo e manto
  r(4, 11, 8, 7, v.roupa); r(4, 16, 8, 2, es(v.roupa)); r(3, 11, 1, 5, v.manto); r(12, 11, 1, 5, v.manto); r(3, 10, 10, 2, v.manto); r(3, 15, 1, 1, v.pele); r(12, 15, 1, 1, v.pele);
  if (costas) { r(4, 11, 8, 6, v.manto); r(7, 12, 2, 5, es(v.manto)); } else { r(perfil ? 10 : 7, 12, perfil ? 1 : 2, 4, cl(v.roupa)); r(4, 14, 8, 1, es(v.roupa)); }
  // cabeça
  r(4, 3, 8, 7, v.pele); r(4, 9, 8, 1, es(v.pele));
  if (!costas) { const X = perfil ? [8, 11] : [6, 9]; for (const x of X) { r(x, 6, 1, 2, TINTA); } r(perfil ? 9 : 7, 9, 2, 1, es(es(v.pele))); }
  const H = v.cabelo, h2 = cl(H), n = CORTES[v.corte];
  if (n === 'Raspado') { r(4, 2, 8, 2, H); if (costas) r(4, 2, 8, 6, H); }
  else {
    r(4, 1, 8, 3, H); r(3, 2, 1, 5, H); r(12, 2, 1, costas || !perfil ? 5 : 2, H); if (costas) r(4, 2, 8, 6, H); r(5, 1, 3, 1, h2);
    if (n === 'Franja') { if (!costas) r(4, 4, perfil ? 5 : 8, 1, H); r(3, 6, 1, 3, H); r(12, 6, 1, 3, H); }
    if (n === 'Espetado') { r(3, 0, 1, 2, H); r(6, 0, 1, 1, H); r(9, 0, 1, 1, H); r(12, 0, 1, 2, H); if (!costas) r(5, 4, 1, 1, H); }
    if (n === 'Comprido') { r(2, 3, 2, 9, H); r(12, 3, 2, costas || !perfil ? 9 : 1, H); if (costas) r(3, 4, 10, 9, H); else r(4, 4, 2, 1, H); }
    if (n === 'Topete') { r(5, 0, 7, 1, H); if (!costas) r(8, 4, 4, 1, H); }
  }
  const im = q.getImageData(0, 0, 16, 21), d = im.data, cheio = (x, y) => x >= 0 && y >= 0 && x < 16 && y < 21 && d[(y * 16 + x) * 4 + 3] > 0, borda = []; for (let y = 0; y < 21; y++) for (let x = 0; x < 16; x++) if (!cheio(x, y) && (cheio(x + 1, y) || cheio(x - 1, y) || cheio(x, y + 1) || cheio(x, y - 1))) borda.push([x, y]); for (const [x, y] of borda) r(x, y, 1, 1, TINTA);
  if (memo.size > 600) memo.clear(); memo.set(k, c); return c;
}
function livro(cor, f = 0) { const k = 'L' + cor + f; let c = memo.get(k); if (c) return c; c = document.createElement('canvas'); c.width = 11; c.height = 9; const q = c.getContext('2d'), r = (x, y, w, h, z) => { q.fillStyle = z; q.fillRect(x, y, w, h); }; r(0, 1, 11, 7, TINTA); r(1, 2, 9, 5, cor); r(1, 1 + f, 4, 5, '#fbf7ea'); r(6, 1 + f, 4, 5, '#fbf7ea'); r(2, 3, 2, 1, '#9aa0b8'); r(7, 3, 2, 1, '#9aa0b8'); r(2, 5, 2, 1, '#9aa0b8'); r(7, 5, 2, 1, cor); r(5, 1, 1, 6, cor); memo.set(k, c); return c; }
const copia = c => { const d = document.createElement('canvas'); d.width = c.width; d.height = c.height; d.getContext('2d').drawImage(c, 0, 0); return d; };
const iconeItem = i => i.t === 'ovo' ? copia(pinta('ovo', RARIDADES[i.rar][1])) : copia(pinta(({ arma: W.armas, armadura: W.armaduras, amuleto: W.amuletos }[i.t][i.base] || { arte: 'pena' }).arte, RARIDADES[i.rar][1]));
