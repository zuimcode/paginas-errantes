// A aparência escolhida: corpo, rosto, cabelo, marcas, enfeites e roupa, desenhados por pessoa() (arte.js). Tudo fica em S.visual, e só o que é diferente do padrão é guardado: quem nunca escolheu nada continua igual.
// Cada opção tem os nomes em ordem. Nomes novos entram no fim, porque o jogo salvo guarda o número.
const FIG = {
  alt: { n: 'Altura', g: 'corpo', ops: ['Mediana', 'Baixa', 'Muito baixa', 'Alta', 'Muito alta'] },
  porte: { n: 'Porte', g: 'corpo', ops: ['Comum', 'Magro', 'Forte', 'Robusto'] },
  postura: { n: 'Postura parada', g: 'corpo', ops: ['Natural', 'Mãos na cintura', 'Braços cruzados', 'Mãos para trás', 'Punho no peito', 'Pronta para lutar'] },
  rosto: { n: 'Formato do rosto', g: 'rosto', cara: 1, ops: ['Reto', 'Redondo', 'Fino', 'Pontudo', 'Queixo largo'] },
  olho: { n: 'Olhos', g: 'rosto', cara: 1, ops: ['Simples', 'Grandes', 'Abertos', 'Afiados', 'Fechados', 'Sonolentos', 'Marcantes', 'De fera', 'Brilhantes'] },
  sobr: { n: 'Sobrancelhas', g: 'rosto', cara: 1, ops: ['Nenhuma', 'Finas', 'Bravas', 'Preocupadas', 'Juntas', 'Com falha'] },
  boca: { n: 'Boca', g: 'rosto', cara: 1, ops: ['Neutra', 'Sorriso', 'Riso aberto', 'Séria', 'Torta', 'Presa', 'Batom'] },
  barba: { n: 'Barba', g: 'rosto', cara: 1, ops: ['Natural', 'Por fazer', 'Cavanhaque', 'Bigode', 'Cheia', 'Longa', 'Costeletas', 'Trançada', 'Rosto liso'] },
  mecha: { n: 'Mechas', g: 'cabelo', cara: 1, ops: ['Nenhuma', 'Na frente', 'Pontas', 'Metade', 'Luzes'] },
  cic: { n: 'Cicatriz', g: 'marcas', cara: 1, ops: ['Nenhuma', 'No olho', 'Na bochecha', 'Três garras', 'Remendo', 'Queimadura', 'No nariz'] },
  tat: { n: 'Tatuagens e marcas', g: 'marcas', cara: 1, ops: ['Nenhuma', 'Sardas', 'Pinta', 'Pintura de guerra', 'Faixa nos olhos', 'Runa na testa', 'Lágrima', 'Riscos no queixo', 'Meio rosto', 'Ramo no rosto', 'Mãos pintadas'] },
  acess: { n: 'No rosto', g: 'enfeites', cara: 1, ops: ['Nada', 'Óculos redondos', 'Óculos retos', 'Óculos escuros', 'Monóculo', 'Tapa-olho', 'Lenço na boca', 'Venda', 'Meia máscara', 'Brincos'] },
  adorno: { n: 'Na cabeça e no pescoço', g: 'enfeites', cara: 1, ops: ['Nada', 'Faixa na testa', 'Flor', 'Pena', 'Tiara', 'Laço', 'Coroa de folhas', 'Orelhas de gato', 'Lápis na orelha', 'Lenço no pescoço', 'Cachecol'] },
  traje: { n: 'Roupa', g: 'roupa', ops: ['Do grimório', 'Túnica', 'Viagem', 'Nobre', 'Manto até o chão', 'Couraça leve', 'Macacão', 'Avental', 'Poncho', 'Farda', 'Caça', 'Quimono', 'Palco'] },
};
const CORES_FIG = {
  pele: ['#fbe3cf', '#f2cfa8', '#edc39f', '#d9a27a', '#c98f68', '#b87a52', '#8a5a3c', '#6f4630', '#5b3826', '#3f271d', '#a9c4d8', '#b9a5d6', '#9cc79a'],
  cabelo: ['#1f1b24', '#3b2a2a', '#6b2f3a', '#7a4a2a', '#b5703a', '#e9a13b', '#f4dc8a', '#c9ced8', '#fbf7ea', '#c7383f', '#c4568f', '#7a4fc0', '#2b2f63', '#3f8fd0', '#3f8a6b', '#8ac04a'],
  olho: ['#3a2418', '#8a5a2a', '#e0a52c', '#3f8a4b', '#3fb0a0', '#3f7fd0', '#6a4fc0', '#c04f9a', '#c7383f', '#7f879c'],
  pano: ['#1f6f6b', '#3d4358', '#5a4a5e', '#d8662f', '#3b3f8f', '#2c5a3f', '#8e2c4a', '#c7383f', '#e8b04a', '#e6e0cf', '#c9cfdd', '#b9c4ff', '#7fd0c4', '#8a5a3e', '#2a2740', '#1a1830'],
};
// campo: [nome, grupo, paleta, cor quando não se escolheu, só aparece se]
const CORFIG = {
  pele: ['Pele', 'corpo', 'pele'], cabelo: ['Cor do cabelo', 'cabelo', 'cabelo'], corMecha: ['Cor da mecha', 'cabelo', 'cabelo', () => '#e8b04a', v => v.mecha],
  corOlho: ['Cor dos olhos', 'rosto', 'olho', () => TINTA], corOlho2: ['Cor do outro olho', 'rosto', 'olho', v => v.corOlho || TINTA], corBarba: ['Cor da barba', 'rosto', 'cabelo', v => v.cabelo, v => v.barba && v.barba !== 8],
  corTat: ['Cor da marca', 'marcas', 'pano', () => '#7a2f8f', v => v.tat > 2], corAcess: ['Cor do enfeite do rosto', 'enfeites', 'pano', v => [1, 2, 4].includes(v.acess) ? '#b98a34' : v.acess === 9 ? '#ffd23f' : '#2a2740', v => v.acess], corAdorno: ['Cor do outro enfeite', 'enfeites', 'pano', v => ({ 2: '#f08ab8', 4: '#ffd23f', 6: '#6fbf5a', 7: v.cabelo, 8: '#e8b04a' }[v.adorno] || '#c7383f'), v => v.adorno],
  roupa: ['Cor da roupa', 'roupa', 'pano'], manto: ['Segunda cor', 'roupa', 'pano'], corCalca: ['Calça', 'roupa', 'pano', () => '#2b2740'], corBota: ['Botas', 'roupa', 'pano', () => '#5a3a2e', v => v.traje],
};
const VOZES = [['Sem voz'], ['Grave', 118, 'triangle', .07, .11], ['Suave', 262, 'sine', .07, .1], ['Aguda', 430, 'triangle', .045, .08], ['Rouca', 160, 'sawtooth', .028, .1, 1], ['Cantada', 330, 'sine', .07, .13, 0, 1], ['Miúda', 620, 'square', .018, .06], ['Sussurro', 0, '', .05, .1, 1], ['Ecoante', 196, 'triangle', .05, .13, 0, 0, 1]];
const CARA_FIG = Object.keys(FIG).filter(k => FIG[k].cara), SO_FIG = [...Object.keys(FIG), ...Object.keys(CORFIG).filter(k => CORFIG[k][3])], temFig = v => v.corte > 5 || SO_FIG.some(k => v[k]);
const corFig = (v, k) => v[k] || CORFIG[k][3]?.(v) || '#888888';
function limparFig(v, o) { for (const k in FIG) { const n = lim(int(v?.[k]), 0, FIG[k].ops.length - 1); if (n) o[k] = n; } for (const k in CORFIG) if (CORFIG[k][3] && corOk(v?.[k], '')) o[k] = v[k]; const z = lim(int(v?.voz), 0, VOZES.length - 1); if (z) o.voz = z; if (v?.tom) o.tom = 1; return o; }
EFEITOS_VER.traje = 'Roupa escolhida (cobre manto, calça e botas)';

/* desenho. r pinta no quadro de pessoa(); X.k diz o lado: 'baixo', 'lado' ou 'cima' */
const escF = (c, k = .32) => mistura(c, TINTA, k), claF = (c, k = .3) => mistura(c, '#ffffff', k);
// pinta no rosto: as medidas são as de frente; de perfil o rosto anda dois pontos para o lado
const noRosto = (r, lado) => (x, y, w, h, c) => { if (lado === 'cima') return; if (lado === 'lado') x += 2; const b = Math.min(x + w, 12); x = Math.max(x, 4); if (b > x) r(x, y, b - x, h, c); };
function cabecaFig(r, v) { const P = v.pele, e = escF(P), l = { 1: [[5, 3, 6, 7], [4, 4, 8, 5]], 2: [[4, 3, 8, 5], [5, 8, 6, 2]], 3: [[4, 3, 8, 5], [5, 8, 6, 1], [6, 9, 4, 1]], 4: [[4, 3, 8, 7], [4, 10, 8, 1]] }[v.rosto] || [[4, 3, 8, 7]]; for (const a of l) r(...a, P); if (v.rosto === 4) r(4, 10, 8, 1, e); else if (v.rosto === 3) r(6, 9, 4, 1, e); else r(v.rosto ? 5 : 4, 9, v.rosto ? 6 : 8, 1, e); }
// olhos: dois pontos de largura, de fora para dentro. t tinta, c cor, w branco, b brilho
const OLHOS = [null, ['tt', 'wc', 'wc'], ['..', 'wc', 'wc'], ['t.', 'tc', '.c'], ['..', 't.', 'tt'], ['..', 'tt', 'wc'], ['t.', 'tc', 'tc'], ['..', 'ct', 'ct'], ['..', 'cb', 'cc']];
function olhosFig(R, v, tinge) {
  const cs = [corFig(v, 'corOlho'), corFig(v, 'corOlho2')], D = OLHOS[v.olho || 0]; if (!D) { [6, 9].forEach((x, i) => { R(x, 6, 1, 2, TINTA); if (v.corOlho || i && v.corOlho2) R(x, 7, 1, 1, cs[i]); }); return; }
  D.forEach((l, j) => { for (let i = 0; i < 2; i++) for (let s = 0; s < 2; s++) { const k = l[i]; if (k !== '.') R(s ? 10 - i : 5 + i, 5 + j, 1, 1, k === 't' ? TINTA : k === 'w' ? '#fffdf5' : k === 'b' ? '#ffffff' : v.corOlho || s && v.corOlho2 ? cs[s] : k === 'c' && v.olho === 8 ? '#8fe0ff' : v.olho === 7 ? '#e0a52c' : '#3a2418'); } });
}
function rostoFig(r, v, lado) {
  if (lado === 'cima') return; const R = noRosto(r, lado), P = v.pele, escura = parseInt(P.slice(1, 3), 16) < 130, H = v.cabelo, cic = escura ? mistura(P, '#f0b0a0', .5) : mistura(P, '#a8323e', .5), T1 = corFig(v, 'corTat'), B = v.corBarba || H, eb = escF(P, .54);
  if (v.cic === 5) { R(9, 5, 3, 4, mistura(P, '#b83a30', .4)); R(9, 7, 1, 1, mistura(P, '#b83a30', .6)); }
  if (v.tat === 4) R(4, 6, 8, 2, T1); if (v.tat === 8) R(8, 3, 4, 7, mistura(P, T1, .8));
  if (v.barba === 1) { const c = mistura(P, B, .38); R(4, 8, 8, 2, c); } if (v.barba === 4 || v.barba === 5 || v.barba === 7) { R(4, 7, 1, 3, B); R(11, 7, 1, 3, B); R(4, 8, 8, 2, B); R(5, 10, 6, 1, B); R(6, 8, 1, 2, claF(B, .22)); if (v.barba === 5) { R(5, 11, 6, 2, B); R(6, 13, 4, 1, B); R(7, 14, 2, 1, B); R(6, 10, 1, 3, claF(B, .22)); R(9, 10, 1, 3, escF(B)); } if (v.barba === 7) { R(7, 11, 2, 4, B); R(7, 12, 2, 1, '#e8b04a'); R(7, 14, 2, 1, '#e8b04a'); } }
  if (v.barba === 2) { R(7, 9, 2, 2, B); } if (v.barba === 3 || v.barba === 2) R(6, 8, 4, 1, B); if (v.barba === 3) { R(5, 9, 1, 1, B); R(10, 9, 1, 1, B); } if (v.barba === 6) { R(4, 5, 1, 4, B); R(11, 5, 1, 4, B); R(5, 8, 1, 1, B); R(10, 8, 1, 1, B); }
  olhosFig(R, v);
  const by = 9; if (v.barba !== 2 || v.boca) switch (v.boca) {
    case 1: R(7, by, 2, 1, eb); R(6, 8, 1, 1, eb); R(9, 8, 1, 1, eb); break; case 2: R(6, 8, 4, 1, '#fffdf5'); R(7, by, 2, 1, '#8a2434'); break; case 3: R(6, by, 4, 1, eb); break; case 4: R(7, by, 2, 1, eb); R(9, 8, 1, 1, eb); break; case 5: R(6, by, 4, 1, eb); R(9, by, 1, 1, '#ffffff'); break; case 6: R(7, by, 2, 1, '#c2304c'); break; default: R(7, by, 2, 1, eb);
  }
  if (v.cic === 1) { R(9, 5, 1, 1, cic); R(10, 8, 1, 1, cic); R(10, 4, 1, 1, cic); R(11, 7, 1, 1, cic); } if (v.cic === 2) { R(4, 7, 1, 1, cic); R(5, 8, 1, 1, cic); R(6, 9, 1, 1, cic); } if (v.cic === 3) for (const [x, y] of [[9, 8], [10, 8], [11, 8], [8, 9], [9, 9], [10, 9], [11, 7]]) (x + y) % 2 && R(x, y, 1, 1, cic); if (v.cic === 4) { R(4, 8, 2, 2, claF(P, .28)); R(4, 8, 1, 1, TINTA); R(5, 9, 1, 1, TINTA); } if (v.cic === 6) R(6, 8, 4, 1, cic);
  if (v.tat === 1) for (const x of [4, 6, 9, 11]) R(x, 8, 1, 1, escF(P, .3)); if (v.tat === 2) R(10, 8, 1, 1, TINTA); if (v.tat === 3) { R(4, 8, 2, 1, T1); R(10, 8, 2, 1, T1); } if (v.tat === 5) { R(7, 4, 2, 1, T1); R(7, 5, 1, 1, T1); } if (v.tat === 6) { R(6, 8, 1, 1, T1); R(6, 9, 1, 1, T1); } if (v.tat === 7) for (const x of [5, 7, 8, 10]) R(x, 9, 1, 1, T1); if (v.tat === 9) for (const [x, y] of [[11, 9], [11, 8], [10, 8], [11, 6], [11, 5], [10, 9]]) R(x, y, 1, 1, T1);
}
function sobrFig(r, v, lado) { if (!v.sobr) return; const R = noRosto(r, lado), c = mistura(v.cabelo, TINTA, .35), y = [1, 3, 6].includes(v.olho) ? 4 : 5; if (v.sobr === 4) return R(5, y, 6, 1, c); if (v.sobr === 5) { R(5, y, 2, 1, c); R(9, y, 1, 1, c); return R(11, y, 1, 1, c); } const d = { 2: [0, 1], 3: [1, 0] }[v.sobr] || [0, 0]; if (y === 5 && d[1] || y === 5 && !d[0]) { R(5, y - d[1], 1, 1, c); R(10, y - d[1], 1, 1, c); R(6, y, 1, 1, c); R(9, y, 1, 1, c); } else { R(5, y, 1, 1, c); R(10, y, 1, 1, c); R(6, y - d[0], 1, 1, c); R(9, y - d[0], 1, 1, c); } }
function acessFig(r, v, lado) {
  const c = corFig(v, 'corAcess'), R = noRosto(r, lado), K = lado === 'cima', P = lado === 'lado', a = v.acess; if (!a) return;
  if (a === 9) { if (!P) r(3, 8, 1, 1, c); r(12, 8, 1, 1, c); if (P) r(6, 8, 1, 1, c); return; } if (K) { if (a === 5 || a === 7 || a === 6) r(3, a === 6 ? 8 : 6, 10, a === 7 ? 2 : 1, c); if (a === 7 || a === 6) r(9, a === 6 ? 9 : 8, 1, 3, c); return; }
  const aro = (x, b) => { R(x, 5, b ? 3 : 2, 1, c); R(x, 8, b ? 3 : 2, 1, c); R(x - 1, b ? 5 : 6, 1, b ? 4 : 2, c); R(x + 2, b ? 5 : 6, 1, b ? 4 : 2, c); };
  if (a === 1) { aro(5); aro(9); R(4, 6, 1, 1, c); R(11, 6, 1, 1, c); } if (a === 2) { R(4, 5, 8, 1, c); R(4, 8, 3, 1, c); R(9, 8, 3, 1, c); for (const x of [4, 7, 8, 11]) R(x, 5, 1, 4, c); } if (a === 3) { R(4, 5, 8, 1, escF(c)); R(4, 6, 3, 2, c); R(9, 6, 3, 2, c); R(5, 6, 1, 1, claF(c, .5)); R(10, 6, 1, 1, claF(c, .5)); } if (a === 4) { aro(9); r(P ? 11 : 12, 9, 1, 2, c); }
  if (a === 5) { R(4, 5, 8, 1, c); R(9, 5, 3, 3, c); } if (a === 6) { R(4, 8, 8, 2, c); R(5, 10, 6, 1, escF(c)); R(5, 8, 2, 1, claF(c)); } if (a === 7) { R(4, 6, 8, 2, c); R(5, 6, 3, 1, claF(c)); } if (a === 8) { R(4, 5, 8, 3, c); R(4, 5, 8, 1, claF(c)); R(4, 4, 1, 1, c); R(11, 4, 1, 1, c); olhosFig(R, { ...v, olho: v.olho === 1 ? 2 : v.olho }); }
}
function adornoFig(r, v, lado, chapeu, parte) {
  const a = v.adorno, c = corFig(v, 'corAdorno'), K = lado === 'cima', P = lado === 'lado'; if (!a) return; if (a > 8 !== (parte === 'corpo') || a < 9 && chapeu) return;
  if (a === 1) { r(3, 4, 10, 1, c); r(4, 4, 3, 1, claF(c)); if (K) { r(8, 5, 1, 4, c); r(10, 5, 1, 3, escF(c)); } if (P) { r(1, 5, 2, 1, c); r(0, 6, 2, 1, c); } } if (a === 2) { const x = P ? 4 : 11; r(x, 1, 3, 1, c); r(x + 1, 0, 1, 3, c); r(x + 1, 1, 1, 1, '#ffe27a'); } if (a === 3) { const x = P ? 3 : 11; r(x, 0, 1, 3, c); r(x + 1, -3, 1, 4, c); r(x + 2, -4, 1, 3, claF(c)); r(x, 2, 1, 1, TINTA); } if (a === 4) { r(4, 2, 8, 1, c); if (!K) { r(P ? 10 : 7, 1, 2, 1, c); r(P ? 10 : 7, 2, 2, 1, claF(c, .7)); } }
  if (a === 5) { const x = P ? 3 : 8; r(x - 3, -1, 2, 3, c); r(x + 2, -1, 2, 3, c); r(x - 1, 0, 3, 1, escF(c)); r(x, 0, 1, 1, claF(c)); } if (a === 6) for (let i = 0; i < 10; i++) { r(3 + i, i % 2 ? 1 : 2, 1, 2, i % 3 ? c : claF(c)); } if (a === 7) for (const x of P ? [5] : [3, 10]) { r(x, 0, 3, 1, c); r(x + (x > 8 ? 1 : 0), -1, 2, 1, c); r(x + (x > 8 ? 2 : 0), -2, 1, 1, c); if (!K) r(x + 1, 0, 1, 1, '#f2a6b8'); } if (a === 8 && !K) { const x = P ? 5 : 11; r(x, 4, 2, 1, c); r(x + 2, 3, 1, 1, '#f2cfa8'); r(x - 1, 5, 1, 1, '#f2a6b8'); }
  if (a === 9) { r(4, 10, 8, 1, c); if (K) { r(6, 11, 4, 2, c); r(7, 13, 2, 1, c); } else { r(P ? 9 : 7, 11, 2, 1, escF(c)); r(P ? 8 : 6, 12, 1, 1, c); r(P ? 11 : 9, 12, 1, 1, c); } } if (a === 10) { r(3, 9, 10, 1, claF(c)); r(3, 10, 10, 1, c); if (K) r(5, 11, 2, 6, c); else { r(P ? 5 : 10, 11, 2, 5, c); r(P ? 5 : 10, 15, 2, 1, escF(c)); } }
}
// cabelos novos, do sétimo em diante. t só pinta quando não há chapéu, para nada furar a aba
const CORTES_FIG = {
  'Coque'(r, t, H, h2, K) { t(6, -2, 4, 3, H); t(7, -2, 2, 1, h2); t(6, 1, 4, 1, escF(H)); },
  'Rabo de cavalo'(r, t, H, h2, K, P) { if (P) { r(1, 3, 2, 2, H); r(0, 5, 2, 5, H); r(1, 10, 1, 1, H); r(2, 3, 1, 1, '#e8b04a'); } else if (K) { r(7, 3, 2, 1, '#e8b04a'); r(6, 4, 4, 9, H); r(7, 13, 2, 1, H); r(7, 5, 1, 6, h2); } else { r(13, 3, 2, 6, H); r(14, 9, 1, 1, H); } },
  'Tranças'(r, t, H, h2, K, P) { for (const x of P ? [3] : [2, 12]) for (let i = 0; i < 4; i++) { r(x, 6 + i * 2, 2, 1, H); r(x, 7 + i * 2, 2, 1, i === 3 ? '#e8b04a' : escF(H, .2)); } if (K) r(4, 7, 8, 1, H); },
  'Ondulado'(r, t, H, h2, K, P) { for (const s of P ? [0] : [0, 1]) for (let i = 0; i < 7; i++) { const x = i % 4 < 2 ? 2 : 1; r(s ? 14 - x : x, 3 + i, 2, 1, H); } if (P) r(3, 3, 2, 7, H); if (K) { r(3, 4, 10, 7, H); for (const x of [4, 7, 10]) r(x, 5, 1, 4, h2); } else r(4, 4, 3, 1, H); },
  'Volumoso'(r, t, H, h2, K, P) { t(4, -2, 8, 1, H); t(2, -1, 12, 3, H); r(1, 2, 3, 6, H); r(P ? 11 : 12, 2, P ? 1 : 3, P ? 3 : 6, H); for (const [x, y] of [[4, 0], [8, -1], [11, 1], [2, 3], [2, 6]]) (y < 2 ? t : r)(x, y, 1, 1, h2); if (K) { r(2, 2, 12, 7, H); for (const [x, y] of [[4, 4], [8, 3], [11, 6], [6, 7]]) r(x, y, 1, 1, h2); } else for (const x of [4, 6, 9, 11]) r(x, 4, 1, 1, H); },
  'Moicano'(r, t, H, h2, K, P) { if (P) { t(4, -2, 7, 3, H); t(3, -1, 1, 3, H); t(5, -3, 1, 1, H); t(8, -3, 1, 1, H); t(5, -1, 5, 1, h2); } else { t(6, -3, 4, 5, H); t(7, -4, 2, 1, H); t(7, -2, 1, 3, h2); } r(P ? 4 : 6, 2, P ? 6 : 4, 1, H); if (K) r(6, 2, 4, 6, H); },
  'Lados raspados'(r, t, H, h2, K, P, v) { const m = mistura(v.pele, H, .5); r(4, 3, 1, 3, m); if (!P) r(11, 3, 1, 3, m); r(4, 1, 8, 2, H); t(5, 0, 7, 1, H); t(6, 0, 3, 1, h2); if (K) { r(4, 3, 8, 4, m); r(4, 2, 8, 2, H); } else r(9, 3, 3, 1, H); },
  'Chanel'(r, t, H, h2, K, P) { r(2, 3, 2, 6, H); r(3, 9, 1, 1, H); if (!P) { r(12, 3, 2, 6, H); r(12, 9, 1, 1, H); } if (P) r(3, 3, 3, 6, H); if (K) { r(3, 3, 10, 7, H); r(4, 9, 8, 1, escF(H)); } else r(4, 4, 8, 1, H); },
  'Longo com franja'(r, t, H, h2, K, P) { r(2, 3, 2, 11, H); if (!P) r(12, 3, 2, 11, H); if (K) { r(3, 4, 10, 11, H); r(5, 5, 1, 8, h2); r(9, 5, 1, 8, h2); } else { r(4, 4, 8, 1, H); r(4, 5, 1, 2, H); if (!P) r(11, 5, 1, 2, H); } },
  'Repartido'(r, t, H, h2, K, P, v) { if (!K) { r(P ? 9 : 7, 3, 2, 1, v.pele); r(4, 4, P ? 3 : 2, 1, H); if (!P) r(10, 4, 2, 1, H); r(4, 5, 1, 1, H); if (!P) r(11, 5, 1, 1, H); } r(3, 6, 1, 2, H); if (!P) r(12, 6, 1, 2, H); },
  'Selvagem'(r, t, H, h2, K, P) { for (const [x, y] of [[2, 2], [1, 3], [2, 5], [2, 7], [13, 2], [14, 3], [13, 5], [13, 7]]) if (!P || x < 8) r(x, y, 2 - (x > 12), 1, H); for (const [x, y, h1] of [[4, -1, 2], [7, -2, 3], [10, -1, 2], [12, 0, 2]]) t(x, y, 1, h1, H); t(5, 0, 7, 1, H); if (K) for (const x of [4, 6, 8, 10]) r(x, 8, 1, 2, H); else for (const x of [4, 6, 8, 11]) r(x, 4, 1, 1, H); },
  'Dreads'(r, t, H, h2, K, P) { const l = K ? [3, 5, 7, 9, 11, 12] : P ? [2, 3, 5] : [2, 3, 12, 13]; l.forEach((x, i) => { const n = x === 5 && P ? 4 : 7 + i % 2; r(x, 4, 1, n, i % 2 ? escF(H, .25) : H); r(x, 3 + n, 1, 1, i % 3 ? H : '#e8b04a'); }); if (!K) r(4, 4, 1, 1, H); },
  'Sem cabelo'(r, t, H, h2, K, P, v) { r(6, 3, 2, 1, claF(v.pele)); r(5, 2, 6, 1, v.pele); if (K) r(4, 3, 8, 6, v.pele); },
  'Coque alto'(r, t, H, h2, K, P) { t(P ? 5 : 7, -3, 2, 1, H); t(P ? 4 : 6, -2, 4, 2, H); t(P ? 5 : 7, 0, 2, 1, '#e8b04a'); r(3, 3, 1, 6, H); if (!P) r(12, 3, 1, 6, H); r(4, 4, 1, 2, H); },
  'Um olho coberto'(r, t, H, h2, K, P) { if (K) return; if (P) { r(7, 4, 3, 2, H); r(7, 6, 2, 2, H); } else { r(4, 4, 5, 1, H); r(4, 5, 4, 2, H); r(4, 7, 3, 1, H); r(5, 4, 1, 3, h2); } r(3, 7, 1, 2, H); },
  'Maria-chiquinha'(r, t, H, h2, K, P) { for (const x of P ? [0] : [0, 13]) { r(x, 3, 3, 4, H); r(x + (x ? 1 : 0), 7, 2, 2, H); r(x + 1, 4, 1, 2, h2); } r(P ? 3 : 2, 3, 1, 1, '#e2506a'); if (!P) r(13, 3, 1, 1, '#e2506a'); if (!K) r(4, 4, 3, 1, H); },
  'Tigela'(r, t, H, h2, K, P) { r(3, 1, 10, 4, H); r(3, 5, 1, 1, H); if (!P) r(12, 5, 1, 1, H); r(4, 4, 8, 1, escF(H, .18)); r(5, 1, 3, 1, h2); if (K) r(3, 2, 10, 5, H); },
  'Penteado para trás'(r, t, H, h2, K, P) { t(5, 0, 6, 1, H); for (const x of [5, 7, 9]) r(x, 1, 1, 2, h2); r(3, 3, 1, 5, H); if (P) r(2, 4, 1, 4, H); else r(12, 3, 1, 5, H); if (K) r(4, 2, 8, 8, H); },
};
const SEM_BASE = new Set(['Moicano', 'Lados raspados', 'Sem cabelo']);
CORTES.push(...Object.keys(CORTES_FIG)); const CORTES_ANTIGOS = 6; // gente sorteada continua só com os seis primeiros
function corteFig(r, n, v, lado, chapeu) { const t = (...a) => { if (!chapeu) r(...a); }; CORTES_FIG[n](r, t, v.cabelo, claF(v.cabelo), lado === 'cima', lado === 'lado', v); }
function mechaFig(q, v, lado, antes, L, C, LG, AL) { // troca a cor dos pontos que o cabelo acabou de pintar
  const im = q.getImageData(0, 0, LG, AL), d = im.data, a = antes.data, M = corFig(v, 'corMecha'), m = [1, 3, 5].map(i => parseInt(M.slice(i, i + 2), 16)), m2 = m.map(c => Math.round(c + (255 - c) * .3)), H = [1, 3, 5].map(i => parseInt(v.cabelo.slice(i, i + 2), 16)); let fundo = 0; for (let i = 0; i < d.length; i += 4) if (d[i] !== a[i] || d[i + 1] !== a[i + 1] || d[i + 2] !== a[i + 2] || d[i + 3] !== a[i + 3]) fundo = Math.max(fundo, (i / 4 / LG | 0) - C);
  for (let y = 0; y < AL; y++) for (let x = 0; x < LG; x++) { const i = (y * LG + x) * 4; if (d[i] === a[i] && d[i + 1] === a[i + 1] && d[i + 2] === a[i + 2] && d[i + 3] === a[i + 3]) continue; const X = x - L, Y = y - C, e = lado === 'lado' ? X > 7 && X < 10 : X > 8 && X < 11; if ({ 1: lado === 'cima' ? false : e && Y < 6, 2: Y >= Math.max(3, fundo - 2), 3: X < 8, 4: (X * 2 + Y) % 5 === 0 }[v.mecha]) { const c = d[i] === H[0] && d[i + 1] === H[1] ? m : m2; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; } } q.putImageData(im, 0, 0);
}
/* roupas: cobrem o corpo desenhado antes. A é a roupa, B a segunda cor, K a calça */
const TRAJES = [null,
  (r, A, B, K, o) => { r(4, 16, 8, 3, A); r(4, 18, 8, 1, B); r(4, 14, 8, 1, B); r(5, 10, 6, 1, B); if (!o.costas) r(o.x, 14, 2, 1, claF(B, .5)); },
  (r, A, B, K, o) => { r(4, 11, 8, 5, '#efe6d2'); r(3, 11, 1, 4, '#efe6d2'); r(12, 11, 1, 4, '#efe6d2'); if (o.costas) r(4, 11, 8, 5, A); else { r(4, 11, o.perfil ? 5 : 3, 5, A); r(o.perfil ? 11 : 9, 11, o.perfil ? 1 : 3, 5, A); } r(4, 10, 8, 1, B); r(4, 15, 8, 1, escF(A, .5)); if (!o.costas) r(o.x, 15, 2, 1, '#e8b04a'); },
  (r, A, B, K, o) => { r(4, 16, 8, 2, A); r(4, 17, 8, 1, B); r(3, 10, 2, 1, B); r(11, 10, 2, 1, B); r(3, 14, 1, 1, B); r(12, 14, 1, 1, B); if (o.costas) r(7, 14, 2, 4, escF(A)); else { r(o.x, 10, 2, 2, '#fffdf5'); r(o.x - 1, 12, 1, 5, B); r(o.x + 2, 12, 1, 5, B); r(o.x, 12, 2, 6, escF(A, .18)); } },
  (r, A, B, K, o) => { r(3, 15, 10, 4, A); r(4, 19, 8, 1, escF(A)); r(3, 18, 10, 1, B); r(4, 10, 8, 1, B); r(2, 13, 2, 2, A); r(12, 13, 2, 2, A); r(2, 14, 1, 1, B); r(13, 14, 1, 1, B); if (!o.costas) r(o.x, 11, 2, 7, B); else for (const [x, y] of [[6, 12], [9, 14], [6, 16]]) r(x, y, 1, 1, B); },
  (r, A, B, K, o) => { r(4, 10, 8, 5, B); r(4, 10, 8, 1, claF(B)); r(4, 14, 8, 1, escF(B)); r(2, 10, 3, 3, B); r(2, 10, 3, 1, claF(B)); r(4, 15, 8, 1, escF(A, .5)); r(4, 16, 8, 1, A); if (!o.costas) r(o.x, 11, 2, 2, escF(B, .45)); },
  (r, A, B, K, o) => { r(4, 10, 8, 4, B); r(3, 10, 1, 5, B); r(12, 10, 1, 5, B); r(4, 14, 8, 4, A); if (o.costas) { r(5, 10, 1, 4, A); r(10, 10, 1, 4, A); } else { r(o.perfil ? 7 : 5, 12, 6 - (o.perfil ? 1 : 0), 2, A); r(5, 10, 1, 3, A); r(10, 10, 1, 3, A); r(o.x, 13, 2, 1, claF(A)); } r(5, 18, 2, 1, A); r(9, 18, 2, 1, A); },
  (r, A, B, K, o) => { if (o.costas) { r(4, 14, 8, 1, B); r(7, 14, 2, 3, B); r(6, 10, 1, 1, B); r(9, 10, 1, 1, B); } else { r(o.perfil ? 7 : 5, 11, o.perfil ? 5 : 6, 8, B); r(o.perfil ? 7 : 5, 14, o.perfil ? 5 : 6, 1, escF(B, .25)); r(o.x, 16, 2, 1, escF(B, .4)); } },
  (r, A, B, K, o) => { r(4, 10, 8, 1, A); r(3, 11, 10, 2, A); r(2, 13, 12, 2, A); r(5, 15, 6, 1, A); r(7, 16, 2, 1, A); r(3, 12, 10, 1, B); r(2, 14, 12, 1, B); r(5, 10, 6, 1, claF(A)); },
  (r, A, B, K, o) => { r(3, 10, 2, 1, B); r(11, 10, 2, 1, B); r(4, 16, 8, 1, A); r(4, 15, 8, 1, TINTA); if (o.costas) r(7, 11, 1, 4, escF(A)); else { r(o.x, 15, 2, 1, '#e8b04a'); r(o.x - 1, 11, 1, 1, B); r(o.x - 1, 13, 1, 1, B); r(o.x + 2, 11, 1, 1, B); r(o.x + 2, 13, 1, 1, B); r(o.x, 10, 2, 1, '#fffdf5'); } },
  (r, A, B, K, o) => { r(3, 11, 1, 4, escF(A, .25)); r(12, 11, 1, 4, escF(A, .25)); r(4, 9, 8, 1, B); r(3, 10, 10, 1, B); for (let i = 0; i < 6; i++) r(o.costas ? 10 - i : 5 + i, 11 + (i * .8 | 0), 1, 1, '#4a2f20'); r(4, 15, 8, 1, '#4a2f20'); r(4, 16, 8, 1, A); if (o.costas) r(6, 11, 4, 2, B); },
  (r, A, B, K, o) => { r(4, 15, 8, 4, A); r(2, 12, 2, 3, A); r(12, 12, 2, 3, A); r(2, 14, 2, 1, B); r(12, 14, 2, 1, B); r(4, 14, 8, 2, B); if (o.costas) r(6, 13, 4, 3, escF(B, .2)); else { r(5, 10, 1, 1, B); r(6, 11, 1, 1, B); r(7, 12, 1, 1, B); r(8, 11, 1, 1, B); r(9, 10, 1, 1, B); r(7, 16, 1, 3, escF(A)); } },
  (r, A, B, K, o) => { for (let i = 0; i < 8; i++) r(4 + i, 11, 1, 6, i % 2 ? B : A); r(3, 11, 1, 2, B); r(12, 11, 1, 2, A); r(2, 11, 2, 2, A); r(12, 11, 2, 2, B); r(4, 10, 8, 1, '#fffdf5'); r(4, 15, 8, 1, TINTA); r(4, 17, 3, 1, A); r(9, 17, 3, 1, B); },
];
function trajeFig(r, v, lado, p1, p2) {
  if (!v.traje) return; const A = v.roupa, B = v.manto, costas = lado === 'cima', perfil = lado === 'lado', bt1 = corFig(v, 'corBota'), O = { costas, perfil, x: perfil ? 9 : 7 };
  r(5, 18 - p1, 2, 2, bt1); r(9, 18 - p2, 2, 2, bt1); r(3, 10, 10, 1, A); r(4, 11, 8, 6, A); r(3, 11, 1, 4, A); r(12, 11, 1, 4, A); r(4, 17, 8, 1, corFig(v, 'corCalca')); TRAJES[v.traje](r, A, B, corFig(v, 'corCalca'), O);
}
function posturaFig(q, r, v, lado, E, L, C) { // só com a pessoa parada; de perfil o corpo não muda
  const k = v.postura, K = lado === 'cima', M = E.luvas ? E.luvas[1] : v.pele, S1 = E.manto ? E.manto[1] : v.traje && v.traje !== 5 ? v.roupa : v.manto, tira = (x, y, h1) => q.clearRect(x + L, y + C, 1, h1); if (!k || lado === 'lado') return false;
  if (k === 1) { for (const s of [0, 1]) { const x = s ? 13 : 2; tira(s ? 12 : 3, 15, 1); tira(s ? 12 : 3, 12, 2); r(x, 11, 1, 3, S1); r(s ? 12 : 3, 14, 1, 1, M); r(s ? 11 : 4, 14, 1, 1, M); } }
  if (k === 2) { tira(3, 14, 2); tira(12, 14, 2); if (!K) { r(3, 12, 10, 1, claF(S1, .12)); r(3, 13, 10, 1, S1); r(4, 14, 8, 1, escF(S1, .45)); r(4, 13, 2, 1, M); r(10, 12, 2, 1, M); } }
  if (k === 3) { tira(3, 15, 1); tira(12, 15, 1); if (K) { r(4, 14, 8, 1, S1); r(4, 13, 1, 1, S1); r(11, 13, 1, 1, S1); r(7, 14, 2, 1, M); } }
  if (k === 4) { tira(12, 14, 2); if (!K) { r(9, 13, 4, 1, S1); r(9, 14, 4, 1, escF(S1, .45)); r(7, 12, 2, 2, M); } }
  if (k === 5) { for (const s of [0, 1]) { tira(s ? 12 : 3, 14, 2); r(s ? 13 : 2, 12, 1, 2, S1); r(s ? 13 : 1, 13, 2, 2, M); } } return true;
}
// altura e porte: repete ou tira linhas e colunas da figura pronta, para peças e traços de raça acompanharem
const ALT_FIG = [null, { tira: [13, 18] }, { tira: [12, 14, 18] }, { dobra: [13, 17] }, { dobra: [12, 14, 17, 18] }];
function moldaFig(c, v, L, C) {
  const A = ALT_FIG[v.alt || 0], W1 = c.width, H1 = c.height, l = []; for (let y = 0; y < H1; y++) { if (A?.tira?.includes(y - C)) continue; l.push(y); if (A?.dobra?.includes(y - C)) l.push(y); } while (l.length < H1) l.unshift(-1);
  const n = document.createElement('canvas'), q = n.getContext('2d'); n.width = W1; n.height = l.length; l.forEach((y, Y) => { if (y < 0) return; const g = y - C, p = g < 10 ? 0 : v.porte; if (!p || p < 3 && g > 17 || p === 2 && g > 14) return q.drawImage(c, 0, y, W1, 1, 0, Y, W1, 1); const m = L + 8; if (p === 1) { q.drawImage(c, 0, y, m - 3, 1, 1, Y, m - 3, 1); q.drawImage(c, m - 2, y, 4, 1, m - 2, Y, 4, 1); q.drawImage(c, m + 3, y, W1 - m - 3, 1, m + 2, Y, W1 - m - 3, 1); } else { q.drawImage(c, 1, y, m - 1, 1, 0, Y, m - 1, 1); q.drawImage(c, m - 1, y, 2, 1, m - 1, Y, 2, 1); q.drawImage(c, m, y, W1 - m - 1, 1, m + 1, Y, W1 - m - 1, 1); } }); return n;
}
