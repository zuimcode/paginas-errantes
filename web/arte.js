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
  rato: g('.bb... bccb.. bccbbb .bbbbb .bbwxb .bbbbb ..bbbb ...bbc ..bbbb .bbbbb .sbbbb ..ssss', '#e8a0a8'),
  poeira: g('cbbbbbbbbbc .bbllbbbbb. ..bbbbbbb.. ..bxxbxxb.. ..bbbbbbb.. ...lbbbbs.. ...bbbbb... ....lbbs... ....bbb.... .....bs.... .....b.....', '#fff3cf', { cheio: 1 }),
  espantalho: g('.....cc ....ccc ....ccc .cccccc ...wwww ...wxww ...wwww ...wwxw cbbbbbb c.bbbbb c.bbcbb ..bbbbb ..sbbbb ..c.c.x ......x ......x', '#e3c04f'),
  sucata: g('...x... ...xccc ..bbbbb .bbllbb .bbbbbb .bxeebb .bbbbbb .bbxxxx bbbbbbb b.bcbbb b.bbbbb x.sssss ...xx.. ..xxx..', '#d9713a', { olho: '#ffd23f' }),
  novelo: g('....bbbb.... ..bblblbbb.. .bblblbbbcb. .blblbbbcbb. bblbbbbcbbbb bbwwbbbwwbbb bbwxbbbwxbbb sbbbbcbbbbbb .sbbcbbbbbs. .ssbbbbbbss. ...ssssss..c .........cc.', '#ffd0e0', { cheio: 1 }),
  gato: g('.b..... .bb.... .bcb.bb .bbbbbb .bbbbbb .bbcxbb .bbccbb ..bbbbx ...bbbb ..bbbbb ..bbbbb .bbbbbb .sbbsbb ..ww.ww', '#c8f25a'),
  tesoura: g('..w... ..ww.. ..lww. ..lww. ...lww ...lww ....lw ...bbc ..bbbc .cc.bb c..c.. c..c.. .cc...', '#e0466a'),
  aprendiz: g('.....bb ....bbb ....bbb ...bbbb ...cccc bbbbbbb ..xwwww ..xwxww ..xwwww ..xbbbb .bbbbcb .bbbbbb wbsbbbb ..sbbbb ..sbbbb .ssbbsb', '#f0b83c'),
  ra: g('..bb... .bwwb.. .bwxbbb .bbbbbb bbbbbbb bxxxxxx bbccccc .bccccc bbbcccc bbbbccc sbb.sbb ss..sss', '#dff2b0'),
  libelula: g('....ee ....bb ccc.bb cwccbb .cwcbb ..ccbb .cccbb cwc.bb cc..bs ....bb ....bs .....b .....s', '#c6f3ff', { olho: '#ff5a7a' }),
  aguaviva: g('...bbbb ..bblbb .bblbbb .bbbbbb bbbxbbb bbbxbbb bbbbbbb scscscs .c.c.c. .c..c.c c..c..c c..c.c. ...c...', '#ffd6f5'),
  lotus: g('.....bb ..b..bb .bb.bbl .bbbbbl bbbbbbl blbbbbb blbxxxx .bbxwxw .sbxxxx ..sbbbb cccsbbb .cccccc ...cccc', '#3f9a62'),
  lobo: g('.b..... .bb.... .blb... .bbbbbb bbbbbbb bbbeebb sbbbbbb .sbbwww ..bwwwx ...wwxx ..bbwww .bbbbbb .bbbbbb .sbbsbb ..ss.ss', '#ffffff', { olho: '#ffd23f' }),
  estilhaco: g('......w .....wl ..l..lb ..lb.lb ..sbbbb l..bbbb lb.beeb .sbbbbb ..sbbbb ...sbbb ....sbb .....sb ......s', '#ffffff', { olho: '#ff4d5e' }),
  sentinela: g('......c ..c..cc ..cbbbb ..bbbbb ..bllbb ..bxxxx ..bxeex ..bbbbx cbbbbbb ccbbbbb bb.bbcb bb.bccc ww.bbcb ...sbbb ...bb.. ..xxx..', '#a93248'),
  canhao: g('...xxxx ..xcccc ..xcxxx ..xcxxx ..xcccc ...xxxx ..bbbbb .bbllbb .bbbbbb bbbeebb bbbbbbb cbbbbbb cxcbbbb ccc.sss', '#9aa3bd'),
  reisucata: g('...c..c..c. ...cc.cc.cc ...cccccccc ....bbbbbbb ...bblbbbbb ...bbeebbbb ...bbeebbbb ...bbbbbbbb ...bbxwxwxw ..xxxxxxxxx bbbbbbbbbbb bblbbbccbbb bbb.bbbbbbb .bb.bbbbbcc .xx.bbbbbcc wwx.sbbbbbb w...sbbbbbb ....bbb.... ....xxx.... ...xxxx....', '#e2b13c', { olho: '#ff7a2f' }),
  agulha: g('.........bb .......bbbb ......bbbbb .....bbbbbb .....cccccc ..bbbbbbbbb bbbbbbbbbbb ...wwwwwwww ..wwwwxxwww ..wwwwxewww ..wwwwwwwww ...w.wwwwxx ....wwwwwww ...bbbbbbbb ..bbbbcbbbb .bbbbbcbbbb .bbbsbbcbbb .ww.sbbcbbb .w..sbbbbbb ....sbbbbbb ...ssbbssbb', '#ffb3d0', { olho: '#c8f25a' }),
  carpa: g('....w...... ....ww..... ..c..wbbbbb ..cc.bbbbbb ...cbbblbbb ...bbblbbbb ..bbbbbbbbb ..bbwwwbbbb ..bbwxwbbbb c.bbwwwbbbb ccbbbbbbbbb cccbbbbbbbb ccc.bbwwwww .cc.bwwxxxx ..w.bwwxxxx .w...swwwww .w....sbbbb ......cssbb .....ccc.ss ....ccc..cc', '#ffd25a'),
  imperatriz: g('.....c....c .....cc..cc .....ccc.cc .....cccccc ....bbbbbbb ...bbwwwwww ...bbwwwwww ...bbwxewww ...bbwwwwww ...bbbwwwxx ....bbbwwww .cc.bbbbbbb cccccbbbbbb .cbbbbbbccc .bbbsbbbbcb .bbbsbbbbbc .bwbsbbbbcb bbb.bbbbbbb bbs.bbbbbbb bb.sbbbbbbb bsssbbbsbbb sss.ssbsssb', '#b9c6e8', { olho: '#ff3b6b' }),
  mochila: g('...xx ..x.. .bbbb bblbb bbbbb bssss bbbcc bbbcc bbbbb sbbbb .ssss', '#e8c25a'),
  buraco: g('...ccc .ccwww cwwbbb cwbbbb cwbbbb cwbbbb cwwbbb .ccwww ...ccc', '#a98bff'),
  m_gota: g('...b ..bb ..lb .lbb .bbb bbbb bbbb sbbb .sss', '#ffffff'),
  m_asa: g('.......bb ....bbbbb ..bblbbb. .bblbbb.. bblbbb... blbbbb... bbbbs.... bbss..... ss.......', '#ffffff', { cheio: 1 }),
  m_folha: g('......bb ...bbbbb ..blbbcb .bbbbcb. .bbbcbb. bbbcbbb. bbcbbs.. bcbss... cs...... c.......', '#d7f2b0', { cheio: 1 }),
  m_pagina: g('bbbbbbb.. bbbbbbbb. bcccbbbbb bbbbbbbbb bcccccccb bbbbbbbbb bccccccbb bbbbbbbbb bccccbbbb sssssssss', '#8a7f66', { cheio: 1 }),
  m_osso: g('.bb...... bbbb..... bbbbb.... ..bbbb... ...bbbb.. ....bbbbb .....bbbb .....sbb. ......s..', '#ffffff', { cheio: 1 }),
  m_cristal: g('...l ..lb ..lb .lbb .lbb lbbb lbbs lbbs .bss ..ss', '#ffffff'),
  m_mola: g('bbbbbbb ......s .bbbbbs bs..... sbbbbb. ......s .bbbbbs bs..... sbbbbbb', '#ffffff', { cheio: 1 }),
  m_brasa: g('...c ..cc ..cb .ccb .cbb cbbb sbbx sxbb .sss', '#ffd25a'),
  m_pano: g('bbbbbbbb. blbbbbbbb bbbblbbbb bbbbbbbbs blbbbbbbs bbbbblbbs bbbbbbbs. bsbbsbbs. .s..s.s..', '#ffffff', { cheio: 1 }),
  m_po: g('...l ..lb .bbb bbbl bbbb slbb ssss', '#ffffff'),
  m_chapa: g('.bbbb bblbb bcbbb bbbbb bbbbb bcbbb sbbbb .ssss', '#1a1830'),
  m_linha: g('cccc .xxx bbbb llll bbbb llll bbbb .xxx cccc', '#c9a26a'),
  m_tufo: g('b..b bb.b bbbb blbb .bbb .bbb ..sb ...s', '#ffffff'),
  m_coracao: g('.bb. bllb blbb bbbb bbbb .bbb .sbb ..sb ...s', '#ffffff'),
  m_madeira: g('.......bb. .....bbblb ...bbbblbb .bbbblbbbs ccbbbbbss. cwcbbss... cwcss..... .cc.......', '#e6c08a', { cheio: 1 }),
  m_pedra: g('...bbbb.. ..blllbb. .blbbbbbb bblbbbbbs bbbbbsbbs bbbbbbbss .bbsbbss. ..sssss..', '#ffffff', { cheio: 1 }),
  m_minerio: g('....cc... ...cbbc.. .ccblbbc. cccblbbcc ccbbcccbc clbbcbbcc cbbccblcc .cccccccc ..cccccc.', '#5d6178', { cheio: 1 }),
  m_peixe: g('...ss...... ..bbbbb...b .bbllbbb.bb bbxbbbbbbbb bbbbblbbbb. .cccbbbb.bb ..cccbb...b ...s.......', '#fbf7ea', { cheio: 1 }),
  bau: g('.bbbbbb bblllll bbbbbbb bbbbbbb cccccxc bbbbbcc bbbbbbb bbbbbbb sssssss', '#ffd45c'),
  baua: g('.bbbbbb bssssss bssssss bxxxxxx xxxcxcx bcccwcc bbbbbbb bbbbbbb bbbbbbb sssssss', '#ffd45c'),
  mimico: g('..bbbbbb .bblllll bbbwwbbb bbbwebbb ccccccxc xwxwxwxw xxxxxxxx xxxxxsss xwxwxwss bbbbbbss bbbbbbbs ssssssss .xx..xx.', '#ffd45c', { olho: '#ff2f5e' }),
  carroca: g('..wwwwwwwwwwwwww...... .wwwwwwwwwwwwwwww..... .wcwwcwwcwwcwwcww..... .wwwwwwwwwwwwwwww..... .c..............c..... .c...cc..xxx....c..... bbbbbbbbbbbbbbbbbb.... bblbbbbblbbbbblbbbbbbb ssssssssssssssssss.... ..xxxx......s......... .xx..xx.....ss..xxxxx. .x.xx.x......s.xx.x.xx .xx..xx........x.xxx.x ..xxxx.........xxxxxxx', '#d9853b', { cheio: 1 }),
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
  gorro: g('....c ..bbb .bbbb .blbb bbbbb ccccc ccccc', '#fbf7ea'),
  aba: g('.....b ....bb ....bl ...bbb ...bbb ...ccc bbbbbb .sssss', '#e8b04a'),
  elmo: g('...cc .bbbb bblbb bbbbb bxxxx bbbbx bbbbx .sbbx', '#c7383f'),
  calca: g('cccc bbbb bbbb bblb bbbs bbb. bbb. bbb. sss.', '#e8b04a'),
  saiote: g('.cccc .bbbb .bbbb bbbsb bbbsb bbsbb bbsbb s.sss', '#e8b04a'),
  grevas: g('cccc bbbb bbbb bccb bccb bbb. bcc. bbb. sss.', '#dfe5f5'),
  luva: g('..b.b.b.. ..b.b.b.. b.bbbbb.. bblbbbb.. .bbbbbb.. ..bbbbb.. ..ccccc.. ..bbbbb.. ..sssss..', '#e8b04a', { cheio: 1 }),
  dedeira: g('..w.w.w.. ..b.b.b.. w.bbbbb.. bbbbbbb.. .bbcbbb.. ..bbbbb.. ...ccc... ...sss...', '#e8b04a', { cheio: 1 }),
  manopla: g('..l.l.l.. ..bxbxb.. b.bbbbb.. bbccccb.. .bbbbbb.. ..xxxxx.. .bbbbbbb. .bcccccb. .sssssss.', '#dfe5f5', { cheio: 1 }),
  bota: g('..cccc... ..bbbb... ..blbb... ..blbb... ..bbbb... ..bbbbbb. ..bbbbbbb ..sssssss', '#e8b04a', { cheio: 1 }),
  sandalia: g('..b...... ..bb..... ..b.b.... ..b..bb.. ..bbb..bb ccccccccc sssssssss', '#d9a760', { cheio: 1 }),
  sapatao: g('..cccc... ..bbbb... ..bbbb... ..blbbb.. ..bbbbccc .bbbbbccc .xxxxxxxx .x.x.x.xx', '#dfe5f5', { cheio: 1 }),
  corrente: g('c.... c.... .c... .c... ..c.. ...cc ...bb ...bl ...bb ....b', '#e8b04a'),
  contas: g('.b... b.... c.... b.... .b... .c... ..b.. ...bc ....b', '#fbf7ea'),
  gola: g('b.... bb... cbb.. .cbbb ..cbb ...cw ....w', '#e8b04a'),
  argola: g('..bb .bl. bb.. b... b... bs.. .bs. ..ss', '#e8b04a'),
  pedra: g('...w ..bl ..bb ..sb ..cc .c.. c... c... .c.. ..cc', '#e8b04a'),
  selo: g('.bbb .bcb .bcb .sss ..cc .c.. c... c... .c.. ..cc', '#e8b04a'),
  p_dragao: g('..........c.c. .........bbbb. .c......bbbbbb ccb....cbbwxbb .bb...cbbbbbbb ..bb.cbbbbll.. ..bbcbbbl..... ...bbbbll..... ....bbbb...... ....c..c......', '#f4c542', { cheio: 1 }),
  p_aranha: g('..s...... .s....... .s...s... ....s..bb ....sbblb .....bbbb sss.bbcbb ...sbbbbb .....bbbb ..ssbwwbb .s..bxwbb s....bbbb ......w..', '#ff9ad0'),
  p_fenix: g('c.....c bc....b bbc..bb cbbb.bx .bbbbbc .cbbbll ..cbbll ....bbl ....c.c ...c..c', '#ffd76a'),
  p_cobra: g('......bbbb.. .....bbbbbb. .....bbxbbbb .....bbbbllw ......bbll.. ......bbl... .bbbb.bbl... bbccbbbbl... bb..bbbbbbb. cbbbbccbbbbb .llbbbbbbcb. ..llllllll..', '#f0d45a', { cheio: 1 }),
  p_besouro: g('..c...c ...c..c ....bbb ..s.bxb .s.ssss ..sbbbc s.bbbbc .sbblbc s.bbbbc ..sbbbc .s..sss', '#ffb347'),
  d_lado: g('..c...c........ ..cc..cc....... c..bbbbbb...... cc.bbbbbbbb.... .ccbbwxbbbbbb.. cccbbbbbbbbbbbc .ccbbbbbbbbbbb. cc.bbwbwbwbw... ..clllllllll... .cc.lll..c..... ..c.......c....', '#f4c542', { cheio: 1 }),
  d_frente: g('..c.... ..cc... c.cbbbb ccbbbbb .cbwxbb cc.bbbb ..bbbbb .cbbbxb c..bbbb ..wlwlw ...llll', '#f4c542'),
  d_costas: g('..c.... ..cc... c.cbbbb ccbbbbc .cbbbbc cc.bbbc ..bbbbc ...bbbc', '#f4c542'),
  ovo: g('...ww ..www .wwbw .wbww wwwww wwwbw wbwww .wwww ..sss', '#fff'),
  pvida: g('..xxx ...wx ...ww ..www .wbbb .bbbb .bbwb .bbbb ..bbb', '#fff'),
};
// vermelho é só dos míticos; TXT é o mesmo tom, mais claro, para letras em fundo escuro
const COR_MITICO = '#ff4438', TXT_MITICO = '#ff7b6e';
const eMitico = i => i.rar === 5 || !!i.conj || !!W.pets[i.esp]?.monta, corItem = i => eMitico(i) ? COR_MITICO : RARIDADES[i.rar][1], corNome = i => eMitico(i) ? TXT_MITICO : RARIDADES[i.rar][1];
const memo = new Map(), sombraTrofeu = new Map();
function pinta(nome, cor = '#888888', o = {}) {
  const k = nome + cor + (o.flash ? 'f' : ''); let c = memo.get(k); if (c) return c;
  const s = SPR[nome] || SPR.borrao, meio = s.cheio !== 1 && s.cheio !== 0, l = s.l, w = Math.max(...l.map(r => r.length)), W2 = (meio ? w * 2 : w === 7 && s.cheio === 0 ? 13 : w) + 2, H = l.length + 2;
  const cores = { b: cor, s: mistura(cor, TINTA, .38), l: mistura(cor, '#ffffff', .5), c: s.c.length === 4 ? '#ffffff' : s.c, w: '#fbf7ea', x: TINTA, e: s.olho || '#ff4d5e' }, g2 = Array.from({ length: H }, () => Array(W2).fill(null));
  l.forEach((r, y) => [...r].forEach((ch, x) => { const v = cores[ch]; if (!v) return; g2[y + 1][x + 1] = v; if (s.cheio !== 1) g2[y + 1][W2 - 2 - x] = v; }));
  c = document.createElement('canvas'); c.width = W2; c.height = H; const q = c.getContext('2d');
  for (let y = 0; y < H; y++) for (let x = 0; x < W2; x++) { const v = g2[y][x]; if (v) { q.fillStyle = o.flash ? '#ffffff' : v; q.fillRect(x, y, 1, 1); } else if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => g2[y + b]?.[x + a])) { q.fillStyle = TINTA; q.fillRect(x, y, 1, 1); } }
  if (memo.size > 600) memo.clear(); memo.set(k, c); return c;
}
// O que se vê do equipamento: tecido pela faixa de nível, detalhes pela raridade.
const TECIDOS = ['#8c93a8', '#5f9a63', '#7fb0c9', '#b3443e', '#4b4590', '#a07c50', '#8a5cb0', '#3da3a0', '#3b4160'];
const ALTO_EQ = 6; // espaço acima da cabeça para os chapéus
function roupaDe(s) { const o = {}; let n = 0; for (const k in SLOT) { const t = TIPO_DE[k], i = s.eq[k]; if (i && s.ver[t]) { o[k] = [i.base, TECIDOS[TITULOS.findIndex(x => i.nv <= x[0])], RARIDADES[i.rar][1]]; const C = conjDe(i); if (C) o[k] = [i.base, C.cor, C.cor2, C.arte]; n++; } } if (s.ver.mochila && s.bolsa !== 'sacola') { o.mochila = [s.bolsa, W.mochilas[s.bolsa].cor]; n++; } const cp = capaDe(s); if (cp) { o.capa = [cp.arte, cp.cor, cp.cor2]; n++; } if (s.visual?.traje && s.ver.traje !== false) for (const k of ['manto', 'calca', 'botas']) if (o[k]) { delete o[k]; n--; } return n ? o : null; }
const eu = (lado, f) => J.f.t > 0 && S.ver.forma !== false ? pessoa(rostoForma(meuVisual()), lado, f, null) : pessoa(meuVisual(), lado, f, roupaDe(S));
// Pessoa: 14x19, três lados e dois passos. Com equipamento (eq), a tela ganha 4 pontos de cada lado e ALTO_EQ em cima.
function pessoa(v, lado = 'baixo', f = 0, eq = null) {
  const feitio = v.raca && v.raca !== 'humano' ? v.raca : '', fig = temFig(v), maior = eq || feitio || v.corpo || v.alma || v.fusao || fig, L = maior ? 4 : 0, LG = 16 + 2 * L, E = eq || {}, k = 'P' + JSON.stringify([v, eq]) + lado + f; let c = memo.get(k), C = maior ? ALTO_EQ : 0, AL = 21 + C; if (c) return c;
  c = document.createElement('canvas'); c.width = LG; c.height = AL; const q = c.getContext('2d'), r = (x, y, w, h, cor) => { q.fillStyle = cor; q.fillRect(x + L, y + C, w, h); }, es = x => mistura(x, TINTA, .32), cl = x => mistura(x, '#ffffff', .3), costas = lado === 'cima', perfil = lado === 'lado';
  if (!costas) tracosRaca(r, feitio, v, lado, 'tras');
  // pernas
  const p1 = f === 1 ? 1 : 0, p2 = f === 2 ? 1 : 0; const cc = v.corCalca || '#2b2740'; r(5, 17, 2, 3 - p1, cc); r(9, 17, 2, 3 - p2, cc);
  if (E.calca) { const [b, c1, c2] = E.calca; r(5, 17, 2, 3 - p1, c1); r(9, 17, 2, 3 - p2, c1); if (b === 'grevas') { r(5, 18, 2, 1, c2); r(9, 18, 2, 1, c2); } }
  if (E.botas) { const [b, c1, c2] = E.botas; for (const [x, p] of [[5, p1], [9, p2]]) { if (b === 'sandalia') { r(x, 18 - p, 2, 1, c1); r(x - 1, 19 - p, 4, 1, c2); } else { r(x - 1, 18 - p, 4, 2, c1); r(x - 1, b === 'sapatao' ? 19 - p : 18 - p, 4, 1, b === 'sapatao' ? c2 : cl(c1)); } } }
  if (E.mochila && perfil) { r(0, 10, 4, 7, E.mochila[1]); r(0, 10, 4, 2, cl(E.mochila[1])); if (E.mochila[0] === 'buraco') r(1, 12, 2, 3, '#a98bff'); }
  // corpo e manto
  r(4, 11, 8, 7, v.roupa); r(4, 16, 8, 2, es(v.roupa)); r(3, 11, 1, 5, v.manto); r(12, 11, 1, 5, v.manto); r(3, 10, 10, 2, v.manto); r(3, 15, 1, 1, v.pele); r(12, 15, 1, 1, v.pele);
  if (costas) { r(4, 11, 8, 6, v.manto); r(7, 12, 2, 5, es(v.manto)); } else { r(perfil ? 10 : 7, 12, perfil ? 1 : 2, 4, cl(v.roupa)); r(4, 14, 8, 1, es(v.roupa)); }
  if (fig && !v.corpo) trajeFig(r, v, lado, p1, p2);
  if (E.calca) { const [b, c1, c2] = E.calca; if (b === 'saiote') { r(4, 15, 8, 1, c2); r(3, 16, 10, 2, c1); r(6, 16, 1, 2, es(c1)); r(9, 16, 1, 2, es(c1)); } else { r(4, 15, 8, 1, c2); r(4, 16, 8, 2, c1); } }
  if (E.manto) {
    const [b, c1, c2, cj] = E.manto;
    if (b === 'manto') { r(4, 11, 8, 7, c1); r(2, 11, 2, 4, c1); r(12, 11, 2, 4, c1); r(3, 10, 10, 1, c2); r(4, 17, 8, 1, c2); if (!costas) r(perfil ? 10 : 7, 11, perfil ? 1 : 2, 7, es(c1)); }
    else if (b === 'capadura') { r(4, 11, 8, 6, c1); r(3, 11, 1, 4, es(c1)); r(12, 11, 1, 4, es(c1)); r(2, 10, 3, 3, c2); r(11, 10, 3, 3, c2); r(5, 12, 6, 1, cl(c1)); r(4, 16, 8, 1, es(c1)); if (!costas) r(perfil ? 9 : 7, 13, 2, 2, c2); }
    else { r(4, 11, 8, 6, c1); r(3, 11, 1, 4, c1); r(12, 11, 1, 4, c1); r(4, 10, 8, 1, cl(c1)); r(4, 15, 8, 1, es(c1)); if (!costas) { r(perfil ? 10 : 7, 11, 1, 6, c2); r(perfil ? 9 : 7, 15, 2, 1, c2); } }
    if (cj) MANTO_CONJ[cj](r, c1, c2, costas);
  }
  if (E.mochila && !perfil) { const [b, c1] = E.mochila; if (costas) { r(4, 11, 8, 6, c1); r(4, 11, 8, 2, cl(c1)); if (b === 'buraco') { r(6, 13, 4, 3, '#a98bff'); r(7, 13, 2, 3, '#05030c'); } else r(7, 13, 2, 1, '#e8c25a'); } else { r(5, 11, 1, 4, es(c1)); r(10, 11, 1, 4, es(c1)); } }
  if (E.capa) pintaCapa(r, E.capa, lado);
  const pose = fig && f === 0 && !v.corpo && posturaFig(q, r, v, lado, E, L, C); if (v.tat === 10 && !pose && !E.luvas) { const T1 = corFig(v, 'corTat'); r(3, 15, 1, 1, T1); r(12, 15, 1, 1, T1); }
  if (E.talisma) { const [b, , c2] = E.talisma, x = perfil ? 5 : 10; if (b === 'fita') { r(4, 14, 8, 1, c2); r(costas || perfil ? 4 : 10, 15, 2, 3, c2); } else if (!costas) { if (b === 'medalha') r(x, 14, 1, 1, '#1a1830'); r(x, 15, 2, 2, c2); r(x, 15, 1, 1, cl(c2)); } }
  if (E.colar) { const [b, , c2] = E.colar; r(5, 10, 6, 1, c2); if (!costas) { const x = perfil ? 9 : 7; if (b === 'corrente') { r(x, 11, 2, 2, c2); r(x, 11, 1, 1, cl(c2)); } else if (b === 'contas') { r(x - 1, 11, 1, 1, c2); r(x + 2, 11, 1, 1, c2); r(x, 12, 2, 1, c2); } else r(4, 9, 8, 1, c2); } }
  if (E.luvas && !pose) { const [b, c1, c2] = E.luvas; for (const x of [2, 12]) { r(x, 14, 2, 2, c1); r(x, 13, 2, 1, b === 'manopla' ? c2 : cl(c1)); if (b === 'dedeira') r(x, 15, 2, 1, v.pele); } }
  // cabeça
  if (fig) adornoFig(r, v, lado, !!E.chapeu, 'corpo');
  if (v.rosto) cabecaFig(r, v); else { r(4, 3, 8, 7, v.pele); r(4, 9, 8, 1, es(v.pele)); }
  if (fig) rostoFig(r, v, lado); else if (!costas) { const X = perfil ? [8, 11] : [6, 9]; for (const x of X) { r(x, 6, 1, 2, TINTA); } r(perfil ? 9 : 7, 9, 2, 1, es(es(v.pele))); }
  const H = v.cabelo, h2 = cl(H), n = CORTES[v.corte], antes = v.mecha ? q.getImageData(0, 0, LG, AL) : null;
  if (n === 'Raspado') { r(4, 2, 8, 2, H); if (costas) r(4, 2, 8, 6, H); }
  else if (CORTES_FIG[n] && SEM_BASE.has(n)) corteFig(r, n, v, lado, !!E.chapeu);
  else {
    r(4, 1, 8, 3, H); r(3, 2, 1, 5, H); r(12, 2, 1, costas || !perfil ? 5 : 2, H); if (costas) r(4, 2, 8, 6, H); r(5, 1, 3, 1, h2);
    if (n === 'Franja') { if (!costas) r(4, 4, perfil ? 5 : 8, 1, H); r(3, 6, 1, 3, H); r(12, 6, 1, 3, H); }
    if (n === 'Espetado') { r(3, 0, 1, 2, H); r(6, 0, 1, 1, H); r(9, 0, 1, 1, H); r(12, 0, 1, 2, H); if (!costas) r(5, 4, 1, 1, H); }
    if (n === 'Comprido') { r(2, 3, 2, 9, H); r(12, 3, 2, costas || !perfil ? 9 : 1, H); if (costas) r(3, 4, 10, 9, H); else r(4, 4, 2, 1, H); }
    if (n === 'Topete') { r(5, 0, 7, 1, H); if (!costas) r(8, 4, 4, 1, H); }
    if (CORTES_FIG[n]) corteFig(r, n, v, lado, !!E.chapeu);
  }
  if (antes) mechaFig(q, v, lado, antes, L, C, LG, AL); if (fig) { sobrFig(r, v, lado); acessFig(r, v, lado); adornoFig(r, v, lado, !!E.chapeu, 'cabeca'); }
  if (E.chapeu) {
    const [b, c1, c2, cj] = E.chapeu;
    if (cj) CHAPEU_CONJ[cj](r, c1, c2, lado); else if (b === 'gorro') { r(4, 0, 8, 3, c1); r(5, -1, 6, 1, cl(c1)); r(3, 3, 10, 1, c2); r(7, -3, 2, 2, c2); }
    else if (b === 'aba') { r(5, -2, 6, 4, c1); r(6, -4, 4, 2, c1); r(perfil ? 5 : 8, -5, 2, 1, c1); r(6, -4, 1, 4, cl(c1)); r(5, 1, 6, 1, c2); r(1, 2, 14, 2, c1); r(1, 3, 14, 1, es(c1)); }
    else { r(4, -1, 8, 4, c1); r(3, 1, 1, 7, c1); r(12, 1, 1, costas || !perfil ? 7 : 3, c1); r(5, -1, 3, 1, cl(c1)); r(3, 3, 10, 1, c2); if (costas) r(4, 4, 8, 5, c1); else if (!perfil) r(7, 4, 2, 2, c1); r(7, -4, 2, 4, c2); }
  }
  for (const [k, x, y] of [['anel1', 13, 15], ['anel2', 2, 15], ['anel3', 12, 14]]) if (E[k]) r(x, y, 1, 1, E[k][2]);
  if (v.corpo) FORMAS[v.corpo].pele(r, v, lado); else if (v.alma) peleAlma(r, v, lado);
  tracosRaca(r, feitio, v, lado, 'frente', !!E.chapeu); if (costas) tracosRaca(r, feitio, v, lado, 'tras'); if (v.fusao) tracosFusao(r, v.fusao, lado);
  if (v.alt || v.porte) { const n = moldaFig(c, v, L, C); C += n.height - AL; AL = c.height = n.height; q.drawImage(n, 0, 0); }
  const im = q.getImageData(0, 0, LG, AL), d = im.data, cheio = (x, y) => x >= 0 && y >= 0 && x < LG && y < AL && d[(y * LG + x) * 4 + 3] > 0, borda = []; for (let y = 0; y < AL; y++) for (let x = 0; x < LG; x++) if (!cheio(x, y) && (cheio(x + 1, y) || cheio(x - 1, y) || cheio(x, y + 1) || cheio(x, y - 1))) borda.push([x, y]); for (const [x, y] of borda) r(x - L, y - C, 1, 1, TINTA);
  if (memo.size > 600) memo.clear(); memo.set(k, c); return c;
}
// Traços de cada raça, em volta do corpo e da cabeça. De perfil só aparece o lado de trás.
function tracosRaca(r, k, v, lado, parte, chapeu) {
  if (!k) return; const perfil = lado === 'lado', costas = lado === 'cima', P = v.pele, e = mistura(P, TINTA, .3), par = (x, y, w, h, c) => { r(x, y, w, h, c); if (!perfil) r(16 - x - w, y, w, h, c); };
  if (parte === 'tras') {
    if (v.voo) { if (k === 'demonio') r(perfil ? 1 : 12, 16, 3, 1, P); return; }
    if (k === 'anjo' || k === 'caido') { const esc = '#3a3158', cl = '#fbf7ea', [a, b] = k === 'anjo' ? [cl, cl] : v.forma === 'luz' ? [cl, cl] : v.forma === 'trevas' ? [esc, esc] : [cl, esc]; for (const [c, s] of perfil ? [[a, 0]] : [[a, 0], [b, 1]]) for (const [x, y, w, h] of [[-1, 9, 4, 3], [-3, 10, 3, 4], [-2, 14, 3, 2], [0, 12, 3, 3]]) r(s ? 16 - x - w : x, y, w, h, x < -1 ? mistura(c, k === 'anjo' ? '#b9c4ff' : TINTA, .25) : c); }
    if (k === 'draconiano') { r(perfil ? 1 : 12, 15, 3, 2, P); r(perfil ? -1 : 14, 16, 3, 2, e); r(perfil ? -2 : 16, 14, 2, 3, P); }
    if (k === 'demonio') { const a = '#8f2430'; for (const s of perfil ? [0] : [0, 1]) for (const [x, y, w, h] of [[-3, 9, 2, 2], [-2, 10, 5, 2], [-3, 12, 2, 2], [0, 12, 2, 2]]) r(s ? 16 - x - w : x, y, w, h, a); r(perfil ? 1 : 12, 16, 3, 1, P); r(perfil ? 0 : 15, 13, 1, 4, P); r(perfil ? -1 : 14, 11, 3, 2, '#1a1830'); }
    return;
  }
  if (k === 'goblin') { par(1, 5, 3, 3, P); par(-1, 4, 2, 2, P); par(2, 6, 1, 1, e); if (!costas) r(perfil ? 11 : 7, 7, 2, 2, e); }
  if (k === 'elfo' || k === 'elfonegro') { par(2, 5, 2, 3, P); par(1, 4, 1, 2, P); par(0, 3, 1, 2, P); if (k === 'elfonegro' && !costas) { r(perfil ? 8 : 5, 8, 1, 1, '#f4d9ff'); r(perfil ? 11 : 10, 8, 1, 1, '#f4d9ff'); } }
  if (k === 'anao' && !costas && !v.barba) { const H = v.cabelo, l = mistura(H, '#ffffff', .3); r(4, 8, 8, 4, H); r(perfil ? 7 : 5, 12, 6, 2, H); r(perfil ? 9 : 7, 14, 2, 1, H); r(perfil ? 9 : 7, 9, 2, 1, mistura(P, TINTA, .5)); r(perfil ? 8 : 6, 11, 1, 2, l); r(perfil ? 11 : 9, 11, 1, 2, l); r(perfil ? 9 : 7, 13, 2, 1, '#e8b04a'); }
  if (k === 'orc') { par(2, 6, 2, 2, P); if (!costas) { r(perfil ? 8 : 5, 7, 1, 2, '#fbf7ea'); r(perfil ? 11 : 10, 7, 1, 2, '#fbf7ea'); r(perfil ? 7 : 5, 5, perfil ? 5 : 6, 1, e); } }
  if (k === 'druida') { const g = '#8a5f3c', f = '#6fbf5a', y = chapeu ? -2 : 0; par(3, -2 + y, 1, 4, g); par(2, -4 + y, 1, 3, g); par(4, -4 + y, 1, 2, g); par(1, -3 + y, 1, 1, f); par(5, -4 + y, 1, 1, f); if (!chapeu) { r(4, 2, 8, 1, f); r(6, 1, 1, 1, '#e8b04a'); } }
  if (k === 'draconiano') { const o = '#f4c542'; par(3, 0, 2, 3, o); par(2, -2, 1, 3, o); par(1, -3, 1, 2, mistura(o, TINTA, .25)); if (!costas) { r(perfil ? 10 : 6, 7, perfil ? 3 : 4, 2, mistura(P, '#ffffff', .25)); r(4, 8, 1, 1, e); r(11, 5, 1, 1, e); } }
  if (k === 'demonio') { const o = '#2b2032'; par(3, 0, 2, 3, o); par(2, -3, 2, 4, o); par(3, -4, 1, 1, mistura(o, '#ffffff', .3)); if (!costas && !v.olho && !v.corOlho && ![3, 5, 7].includes(v.acess)) { r(perfil ? 8 : 6, 6, 1, 1, '#ffd23f'); r(perfil ? 11 : 9, 6, 1, 1, '#ffd23f'); } }
  if (k === 'anjo' || k === 'caido') { const y = chapeu ? -6 : -3, c = k === 'anjo' || v.forma === 'luz' ? '#ffd84d' : '#8f7fd0'; r(5, y, 6, 1, c); r(4, y + 1, 1, 1, c); if (k === 'anjo' || v.forma === 'luz' || v.forma === 'eclipse') { r(11, y + 1, 1, 1, c); r(5, y + 2, 6, 1, c); } else r(5, y + 2, 2, 1, c); }
}
const marcas = new WeakMap(), marcaDica = (c, o) => { marcas.set(c, o); return c; }; // o que cada ícone representa, para o quadrinho do mouse (dica.js)
const copia = c => { const d = document.createElement('canvas'); d.width = c.width; d.height = c.height; d.getContext('2d').drawImage(c, 0, 0); if (marcas.has(c)) marcas.set(d, marcas.get(c)); return d; };
// Ovo na cor da raridade, com o pet que vai nascer no canto.
function iconeOvo(i) { const e = W.pets[i.esp], o = pinta('ovo', e?.monta ? COR_MITICO : RARIDADES[i.rar][1]); if (!e) return copia(o); const p = pinta(e.arte, e.cor), c = document.createElement('canvas'), q = c.getContext('2d'), k = 3, l = o.width * k * .62, a = l * p.height / p.width; c.width = o.width * k + 12; c.height = o.height * k; q.imageSmoothingEnabled = false; q.drawImage(o, 12, 0, o.width * k, o.height * k); q.drawImage(p, 0, c.height - a, l, a); return c; }
const iconeItem = i => marcaDica(i.t === 'mat' ? copia(pinta(W.materiais[i.m].arte, W.materiais[i.m].cor)) : i.t === 'ovo' ? iconeOvo(i) : SPR[W.unicos[i.unico]?.arte] ? copia(pinta(W.unicos[i.unico].arte, W.unicos[i.unico].cor)) : copia(pinta((modelos(i.t)[i.base] || { arte: 'pd_quartzo' }).arte, conjDe(i) ? (lum => lum(conjDe(i).cor) < 90 ? mistura(conjDe(i).cor2, conjDe(i).cor, .25) : conjDe(i).cor)(c => parseInt(c.slice(1, 3), 16) * .3 + parseInt(c.slice(3, 5), 16) * .59 + parseInt(c.slice(5, 7), 16) * .11) : RARIDADES[i.rar][1])), i);
