// Letreiros: os efeitos que fazem o título em cima da cabeça parecer vivo. Cada efeito desenha letra por letra: f(q, L, t, F), com L de armaLetreiro e F falso no celular leve.
// O título escolhe o seu no campo fx. Com as animações desligadas, o desenho fica parado; sem "Efeito do título" na Aparência, volta a ser só texto.
{
  const D = DADOS, z = Object.fromEntries(BONUS.map(([k]) => [k, 0])), t = (n, d, rar, fx, req, q, b, req2 = '', q2 = 0, cor = '') => ({ n, d, rar, fx, req, q, req2, q2, cor, ...z, ...b });
  Object.assign(D.titulos, {
    dedosnanquim: t('Dedos de Tinteiro', 'Tudo o que toca fica assinado.', 2, 'tinta', 'rasgos', 40, { dano: 6, mana: 6 }),
    gerundio: t('Sempre Chegando', 'Nunca chegou, nunca parou.', 2, 'eco', 'nivel', 200, { vel: 6, xp: 5 }),
    pavio: t('Pavio Curto', 'Acende antes de pensar.', 3, 'chamas', 'mortes', 10000, { dano: 12, ritmo: 3 }),
    primomar: t('Parente do Mar', 'Pelo lado da mãe.', 3, 'onda', 'peixes', 400, { mana: 14, regen: 14, sorte: 6 }),
    raizandante: t('Raiz Andante', 'Cria folha onde para.', 3, 'folhas', 'colhidos', 1500, { vida: 14, regen: 12 }),
    chavemestra: t('Chave-Mestra', 'As fechaduras abrem por educação.', 3, 'ouro', 'baus', 120, { ouro: 22, sorte: 10 }),
    refrao: t('Refrão do Reino', 'Já virou cantiga de roda.', 3, 'notas', 'acontot', 30, { xp: 14, vel: 5 }),
    decreto: t('Por Decreto', 'Lido em voz alta, com corneta.', 3, 'pergaminho', 'casas', 4, { ouro: 20, def: 10 }),
    trovaobolso: t('Trovão de Bolso', 'Faz barulho no troco.', 4, 'raio', 'nivel', 1200, { crit: 6, ritmo: 6, dano: 10 }),
    dormeneve: t('Quem Dorme na Neve', 'E reclama do calor.', 4, 'gelo', 'selos', 14, { def: 18, vida: 14 }),
    papelcoracao: t('Coração de Papel', 'Dobra, mas não rasga.', 4, 'pulso', 'missoes', 60, { vida: 22, regen: 18 }),
    ceuproprio: t('Céu Particular', 'As constelações têm hora marcada.', 4, 'ceu', 'almanaque', 40, { sorte: 18, crit: 4, xp: 10 }),
    segundavolta: t('Quem Deu Corda no Mundo', 'E guardou a chave.', 4, 'engrenagem', 'renasc', 2, { ritmo: 7, xp: 18 }),
    entrelinhas: t('Leitura das Entrelinhas', 'Lê o que ninguém escreveu.', 4, 'runas', 'torre', 350, { mana: 20, dano: 14 }),
    sombradona: t('Sombra com Dono', 'Às vezes ela vai na frente.', 4, 'sombra', 'abismo', 2, { vel: 7, crit: 6 }),
    cemanimais: t('Arca Ambulante', 'Cabe mais um. Sempre cabe.', 4, 'prisma', 'petmit', 8, { sorte: 20, vida: 14 }),
    riscado: t('Errata Ambulante', 'O texto tenta corrigir você. Desiste.', 4, 'rasura', 'final', 15, { dano: 18, def: 8 }),
    bilhao: t('Peso em Ouro', 'A balança pediu demissão.', 5, 'ouro', 'ouro', 1000000000, { ouro: 45, sorte: 20, vida: 12 }),
    incendio: t('Incêndio Educado', 'Pede licença e queima tudo.', 5, 'chamas', 'mundialtot', 60, { dano: 26, ritmo: 6, crit: 5 }),
    naoseca: t('Tinta que Não Seca', 'A última linha ainda pinga.', 5, 'tinta', 'chefes', 1500, { dano: 22, mana: 22, regen: 18 }),
    margens: t('Majestade das Margens', 'Reina onde o texto não chega.', 5, 'pergaminho', 'selos', 17, { def: 26, vida: 24, ouro: 18 }, 'abismo', 4),
    ultimaluz: t('Quem Apaga a Última Vela', 'E acende a primeira estrela.', 5, 'ceu', 'renasc', 7, { xp: 34, vida: 20, crit: 6 }),
    trovaocapa: t('Tempestade Encadernada', 'Abra com cuidado e com botas de borracha.', 5, 'raio', 'mortes', 100000, { dano: 24, ritmo: 8, vel: 8 }),
    maredupla: t('A Maré Inteira', 'Sobe quando quer.', 5, 'onda', 'abismo', 8, { vida: 28, mana: 24, def: 14 }),
  });
  for (const [fx, l] of Object.entries({
    chamas: ['lenda', 'adm'], tinta: ['novaguarda', 'capa3', 'semfundo'], ouro: ['maoouro', 'dono3', 'alb3', 'conjcheio'], gelo: ['inquilino', 'moderador'], raio: ['teto', 'plantao', 'fecha'], onda: ['mares'], pena: ['quinhentas', 'aerrata', 'edicao2', 'voraz'], rasura: ['fim', 'testador'], ceu: ['autor10', 'naturalista'],
    folhas: ['feras', 'estacoes', 'quatroest'], prisma: ['dono', 'alb4', 'setevozes'], runas: ['dev', 'letramiuda', 'testemunha'], engrenagem: ['maos100', 'oficio'], eco: ['algoz', 'vertigem', 'semdono'], notas: ['habitual', 'vivaldo'], pulso: ['lacofirme', 'vida5'], sombra: ['avessado', 'cincolendas'], pergaminho: ['mapa', 'selos', 'fundador', 'paginafalta'],
  })) for (const k of l) if (D.titulos[k]) D.titulos[k].fx = fx;
  if (D.titulos.vivaldo) D.titulos.vivaldo.n = 'Quatro Chefes, Um Ano'; EFEITOS_VER.fx = 'Efeito do título';
}

/* medidas: cada letra com o seu lugar, guardadas por texto e tamanho */
const medLetras = new Map(), FONTE_LET = s => `700 ${s}px Texto, sans-serif`;
function armaLetreiro(q, txt1, x, y, s, cor) {
  let M1 = medLetras.get(txt1); if (!M1 || !M1.ok) { q.save(); q.font = FONTE_LET(50); const l = []; for (let i = 0; i < txt1.length; i++) { const a = q.measureText(txt1.slice(0, i)).width; l.push([txt1[i], a / 50, q.measureText(txt1.slice(0, i + 1)).width / 50 - a / 50]); } M1 = { l, w: q.measureText(txt1).width / 50, ok: document.fonts?.check?.('700 12px Texto') ?? true }; q.restore(); if (medLetras.size > 200) medLetras.clear(); medLetras.set(txt1, M1); }
  const w = M1.w * s, x0 = x - w / 2; q.font = FONTE_LET(s); q.textAlign = 'center'; q.lineJoin = 'round'; q.lineCap = 'round'; return { l: M1.l.map(([c, a, b], i) => ({ c, i, x: x0 + (a + b / 2) * s, w: b * s, v: c !== ' ' })), n: txt1.length, w, x, x0, y, s, cor, topo: y - s * .72, txt: txt1 };
}
// escreve o título inteiro, letra por letra só quando elas se mexem
function letrasFx(q, L, fill, borda = TINTA, move) {
  q.lineWidth = L.s * .34; q.strokeStyle = borda; if (!move) { q.strokeText(L.txt, L.x, L.y); q.fillStyle = fill; q.fillText(L.txt, L.x, L.y); return; }
  const P = L.l.map(o => o.v && move(o)); for (const p of P) if (p) q.strokeText(p.c || '', p.x, p.y); P.forEach((p, i) => { if (!p) return; q.fillStyle = typeof fill === 'function' ? fill(L.l[i]) : fill; q.fillText(p.c || '', p.x, p.y); });
}
const degradeV = (q, L, ...c) => { const g1 = q.createLinearGradient(0, L.topo, 0, L.y + L.s * .12); c.forEach((k, i) => g1.addColorStop(i / (c.length - 1), k)); return g1; };
const brilhoFx = (q, x, y, r, c) => poli(q, c, [[x - r, y], [x - r * .2, y - r * .2], [x, y - r], [x + r * .2, y - r * .2], [x + r, y], [x + r * .2, y + r * .2], [x, y + r], [x - r * .2, y + r * .2]]);

const EF_TIT = {
  chamas: ['Letras em chamas', (q, L, t, F) => {
    for (const [c, k] of [['#c2281e', 1], ['#ff7a24', .72], ['#ffd257', .4]]) for (const o of L.l) { if (!o.v) continue; for (const d of F ? [-.25, .25] : [0]) { const f = .55 + .45 * Math.sin(t * 7 + o.i * 2.3 + d * 9) * Math.sin(t * 4.1 + o.i), h1 = L.s * (.45 + .75 * f) * k, x = o.x + d * o.w, w = Math.max(1, o.w * .42) * (.6 + k * .5), b = L.topo + L.s * .3; poli(q, c, [[x - w, b], [x - w * .45, b - h1 * .5], [x + Math.sin(t * 6 + o.i) * w * .5, b - h1 - L.s * .12], [x + w * .5, b - h1 * .45], [x + w, b]]); } }
    letrasFx(q, L, degradeV(q, L, '#ff8a2a', '#ffe07a', '#fff8d8'), '#3a0d12'); if (F) for (let i = 0; i < 6; i++) { const k = (t * .7 + acaso(i * 3)) % 1; q.globalAlpha = 1 - k; q.fillStyle = i % 2 ? '#ffd257' : '#ff7a24'; const r = L.s * .13 * (1.2 - k); q.fillRect(L.x0 + acaso(i * 7 + Math.floor(t * .7 + acaso(i * 3))) * L.w + Math.sin(t * 3 + i) * 2, L.topo - k * L.s * 1.7, r, r); } q.globalAlpha = 1;
  }],
  tinta: ['Tinta escorrendo', (q, L, t) => {
    const c = '#7a55f0', gota = (o, e) => { const k = (t * .3 + acaso(o.i * 5)) % 1, q1 = Math.min(1, k * 1.7), h1 = L.s * (.35 + 1.05 * acaso(o.i * 11)) * q1, r = L.s * .1, x = o.x + o.w * (acaso(o.i * 3) - .5) * .5, y = L.y - L.s * .06; q.globalAlpha = k > .8 ? (1 - k) * 5 : 1; q.strokeStyle = e ? TINTA : c; q.fillStyle = q.strokeStyle; q.lineWidth = r * (e ? 3.2 : 1.6); q.beginPath(); q.moveTo(x, y); q.lineTo(x, y + h1); q.stroke(); q.beginPath(); q.arc(x, y + h1, r * (e ? 2.2 : 1.45), 0, TAU); q.fill(); if (k > .6) { q.beginPath(); q.arc(x, y + h1 + (k - .6) * L.s * 3.4, r * (e ? 1.7 : 1), 0, TAU); q.fill(); } q.globalAlpha = 1; };
    for (const e of [true, false]) for (const o of L.l) if (o.v && acaso(o.i * 13) > .42) gota(o, e); letrasFx(q, L, degradeV(q, L, '#efe8ff', '#c4adff', c));
  }],
  ouro: ['Ouro polido', (q, L, t, F) => {
    const p = (t * .38) % 1.5, g1 = q.createLinearGradient(L.x0, L.topo, L.x0 + L.w, L.y), st = (a, c) => g1.addColorStop(lim(a, 0, 1), c); st(0, '#ffc93a'); if (p - .12 > 0 && p - .12 < 1) st(p - .12, '#ffb524'); if (p > 0 && p < 1) st(p, '#ffffff'); if (p + .12 < 1) st(p + .12, '#ffb524'); st(1, '#ffc93a'); letrasFx(q, L, g1, '#4a2708');
    q.globalAlpha = .55; q.fillStyle = '#fff3b8'; q.save(); q.beginPath(); q.rect(L.x0 - 2, L.topo - 1, L.w + 4, L.s * .3); q.clip(); q.fillText(L.txt, L.x, L.y); q.restore(); q.globalAlpha = 1; for (let i = 0; i < (F ? 4 : 2); i++) { const n = Math.floor(t * .8 + i * .37), k = (t * .8 + i * .37) % 1; brilhoFx(q, L.x0 + acaso(n * 7 + i * 31) * L.w, L.topo + acaso(n * 3 + i) * L.s * .7, L.s * .42 * Math.sin(k * Math.PI), '#ffffff'); }
  }],
  gelo: ['Pingentes de gelo', (q, L, t, F) => {
    for (const o of L.l) { if (!o.v) continue; for (const d of [-.28, .22]) { const h1 = L.s * (.22 + .5 * acaso(o.i * 9 + d * 10)), x = o.x + d * o.w, w = L.s * .13; poli(q, '#1d3f66', [[x - w * 1.8, L.y - 1], [x, L.y + h1 + L.s * .16], [x + w * 1.8, L.y - 1]]); poli(q, '#bdeeff', [[x - w, L.y - 1], [x, L.y + h1], [x + w, L.y - 1]]); } }
    letrasFx(q, L, degradeV(q, L, '#ffffff', '#c9f1ff', '#6cc4f5'), '#1d3f66'); q.strokeStyle = '#ffffff'; q.lineWidth = L.s * .13; q.beginPath(); for (const o of L.l) if (o.v) { q.moveTo(o.x - o.w * .3, L.topo - L.s * .06); q.quadraticCurveTo(o.x, L.topo - L.s * (.1 + .16 * acaso(o.i)), o.x + o.w * .3, L.topo - L.s * .06); } q.stroke();
    if (F) for (let i = 0; i < 7; i++) { const k = (t * .3 + acaso(i * 4)) % 1; q.globalAlpha = Math.sin(k * Math.PI); q.fillStyle = '#ffffff'; q.fillRect(L.x0 + acaso(i * 9) * L.w + Math.sin(t * 2 + i) * 3, L.topo - L.s * .6 + k * L.s * 2.3, L.s * .15, L.s * .15); } q.globalAlpha = 1;
  }],
  raio: ['Eletricidade', (q, L, t, F) => {
    const n = Math.floor(t * 9), on = acaso(n) > .45; letrasFx(q, L, o => acaso(n * 3 + o.i) > .86 ? '#ffffff' : '#ffe65a', '#1c2470', o => ({ c: o.c, x: o.x, y: L.y + (acaso(n + o.i * 7) > .93 ? -L.s * .1 : 0) }));
    if (on) for (let j = 0; j < (F ? 2 : 1); j++) { const a = acaso(n * 5 + j) * .7, b = a + .15 + acaso(n * 7 + j) * .3, P = Array.from({ length: 7 }, (_, i) => [L.x0 + (a + (b - a) * i / 6) * L.w, L.topo + L.s * .36 + (i % 6 ? (acaso(n * 11 + i + j * 40) - .5) * L.s * 1.5 : 0)]); for (const [c, w] of [['#5a8cff', .3], ['#ffffff', .12]]) { q.strokeStyle = c; q.lineWidth = L.s * w; q.beginPath(); for (const p of P) q.lineTo(...p); q.stroke(); } }
  }],
  onda: ['Letras na maré', (q, L, t, F) => {
    const m = i => Math.sin(t * 2.6 - i * .55) * L.s * .17; letrasFx(q, L, degradeV(q, L, '#e9fbff', '#6fd8ff', '#2f8fe8'), '#0c2c5a', o => ({ c: o.c, x: o.x, y: L.y + m(o.i) })); for (const [c, w, d] of [['#0c2c5a', .4, 0], ['#58c8f8', .19, 0]]) { q.strokeStyle = c; q.lineWidth = L.s * w; q.beginPath(); for (let i = 0; i <= 16; i++) q.lineTo(L.x0 - 2 + (L.w + 4) * i / 16, L.y + L.s * .34 + d + Math.sin(t * 2.6 - i / 16 * L.n * .55 + .6) * L.s * .13); q.stroke(); }
    if (F) for (let i = 0; i < 4; i++) { const k = (t * .8 + i * .25) % 1, x = L.x0 + acaso(i * 5 + Math.floor(t * .8 + i * .25)) * L.w; q.globalAlpha = 1 - k; q.fillStyle = '#d8f6ff'; q.beginPath(); q.arc(x + k * 3, L.topo + L.s * .2 - Math.sin(k * Math.PI) * L.s * .7, L.s * .09, 0, TAU); q.fill(); } q.globalAlpha = 1;
  }],
  pena: ['Escrito à pena', (q, L, t) => {
    const c = L.n * .11, T1 = t % (c + 5.4), k = Math.min(1, T1 / c) * L.n, sai = lim((T1 - c - 4.8) / .6, 0, 1); q.globalAlpha = 1 - sai; letrasFx(q, L, '#fbf3d6', TINTA, o => o.i < k && { c: o.c, x: o.x, y: L.y }); q.globalAlpha = 1; const o = L.l[Math.min(L.n - 1, Math.floor(k))]; q.strokeStyle = L.cor; q.lineWidth = L.s * .13; const xs = Math.min(1, T1 / c); q.globalAlpha = 1 - sai; q.beginPath(); q.moveTo(L.x0, L.y + L.s * .34); q.quadraticCurveTo(L.x0 + L.w * xs * .5, L.y + L.s * .5, L.x0 + L.w * xs, L.y + L.s * .3); q.stroke(); q.globalAlpha = 1;
    if (k < L.n) { q.save(); q.translate(o.x, L.y - L.s * .1 + Math.sin(t * 22) * L.s * .14); q.rotate(.55 + Math.sin(t * 11) * .08); const s = L.s; poli(q, TINTA, [[-.1 * s, .12 * s], [-.36 * s, -1 * s], [-.1 * s, -1.95 * s], [.42 * s, -1.3 * s], [.24 * s, -.3 * s]]); poli(q, L.cor, [[0, -.25 * s], [-.2 * s, -1 * s], [-.04 * s, -1.7 * s], [.26 * s, -1.2 * s], [.12 * s, -.4 * s]]); risca(q, 0, 0, .02 * s, -1.4 * s, '#ffffff', s * .08); q.restore(); }
  }],
  rasura: ['Texto riscado', (q, L, t) => {
    const n = Math.floor(t * 7), mau = (t % 3.4) < .7, X = 'ÆØ#¶§&ß?'; if (mau) for (const [c, d] of [['#ff3358', -.16], ['#39e0ff', .16]]) { q.globalAlpha = .8; q.fillStyle = c; q.fillText(L.txt, L.x + d * L.s * (1 + acaso(n)), L.y); } q.globalAlpha = 1;
    letrasFx(q, L, '#ffffff', TINTA, o => ({ c: acaso(n * 5 + o.i * 3) > (mau ? .72 : .97) ? X[(n + o.i) % X.length] : o.c, x: o.x, y: L.y + (mau ? (acaso(n + o.i) - .5) * L.s * .22 : 0) })); const k = lim((t % 3.4 - .9) / .5, 0, 1), f = 1 - lim((t % 3.4 - 2.5) / .5, 0, 1); if (k > 0 && f > 0) { q.globalAlpha = f; q.strokeStyle = '#ff3358'; q.lineWidth = L.s * .17; q.beginPath(); for (let i = 0; i <= 12 * k; i++) q.lineTo(L.x0 - L.s * .2 + (L.w + L.s * .4) * i / 12, L.y - L.s * .26 + (acaso(i * 3) - .5) * L.s * .3); q.stroke(); q.globalAlpha = 1; }
  }],
  ceu: ['Pedaço de céu', (q, L, t, F) => {
    letrasFx(q, L, degradeV(q, L, '#ffffff', '#d5c9ff', '#8d7bff'), '#171042'); const n = F ? 11 : 5; for (let i = 0; i < n; i++) { const x = L.x0 - L.s * .5 + acaso(i * 7) * (L.w + L.s), y = L.topo - L.s * .55 + acaso(i * 3) * L.s * 1.9, b = Math.max(0, Math.sin(t * (1.6 + acaso(i)) + i * 1.9)); q.globalAlpha = b; brilhoFx(q, x, y, L.s * (.16 + .2 * acaso(i * 5)), i % 3 ? '#ffffff' : '#ffe9a0'); } const k = (t % 4.2) / .8; if (k < 1) { q.globalAlpha = 1 - k; const x = L.x0 + k * L.w, y = L.topo - L.s * .7 + k * L.s * .5; risca(q, x, y, x - L.s * 1.6, y - L.s * .5, '#ffffff', L.s * .12); } q.globalAlpha = 1;
  }],
  folhas: ['Folhas que caem', (q, L, t, F) => {
    q.strokeStyle = '#1c4a2a'; const vinha = (c, w) => { q.strokeStyle = c; q.lineWidth = L.s * w; q.beginPath(); for (let i = 0; i <= 14; i++) q.lineTo(L.x0 + L.w * i / 14, L.y + L.s * .3 + Math.sin(i * 1.3) * L.s * .1); q.stroke(); }; vinha('#143a22', .34); vinha('#5fb95a', .14); letrasFx(q, L, degradeV(q, L, '#f2ffd8', '#a5e07a', '#4fae58'), '#143a22');
    const folha1 = (x, y, a, c) => { q.save(); q.translate(x, y); q.rotate(a); const s = L.s * .3; poli(q, '#143a22', [[-s * 1.4, 0], [0, -s * .9], [s * 1.4, 0], [0, s * .9]]); poli(q, c, [[-s, 0], [0, -s * .52], [s, 0], [0, s * .52]]); q.restore(); }; for (let i = 0; i < 4; i++) folha1(L.x0 + L.w * (i + .5) / 4, L.y + L.s * .34, Math.sin(t * 1.4 + i) * .4 + i, ['#7fd068', '#e0a53a', '#7fd068', '#e57a3a'][i]); if (F) for (let i = 0; i < 5; i++) { const k = (t * .28 + acaso(i * 6)) % 1; q.globalAlpha = Math.min(1, (1 - k) * 3, k * 5); folha1(L.x0 + acaso(i * 8 + 2) * L.w + Math.sin(t * 2 + i * 2) * L.s * .7, L.topo - L.s * .5 + k * L.s * 2.8, t * 2 + i, ['#7fd068', '#e0a53a', '#e57a3a'][i % 3]); } q.globalAlpha = 1;
  }],
  prisma: ['Todas as cores', (q, L, t, F) => { letrasFx(q, L, o => `hsl(${(t * 70 + o.i * 21) % 360} 95% 72%)`, TINTA, o => ({ c: o.c, x: o.x, y: L.y })); if (F) for (let i = 0; i < 5; i++) { const k = (t * .6 + i * .2) % 1; q.globalAlpha = Math.sin(k * Math.PI); brilhoFx(q, L.x0 + acaso(i * 4 + Math.floor(t * .6 + i * .2) * 9) * L.w, L.topo - L.s * .1 + (acaso(i) - .3) * L.s, L.s * .28, `hsl(${i * 72 + t * 40} 95% 85%)`); } q.globalAlpha = 1; }],
  runas: ['Letras que viram runas', (q, L, t) => {
    const p = (t * .32) % 1.6 * L.n * 1.1 - 2, mud = o => Math.abs(o.i - p) < 2.2; letrasFx(q, L, degradeV(q, L, '#f0fffb', '#9ff5e0', '#3fc7b0'), '#0c3a40', o => !mud(o) && { c: o.c, x: o.x, y: L.y });
    for (const o of L.l) if (o.v && mud(o)) { const n = o.i * 7 + 3, s = L.s, X = o.x, a = Math.max(o.w, s * .5) * .32, y0 = L.y, y1 = L.topo, P = [[X - a, y0], [X - a, y1], [X + a, y1 + s * .25 * (1 + acaso(n))], [X - a, y1 + s * .5], ...(acaso(n * 2) > .5 ? [[X + a, y0]] : [])]; for (const [c, w] of [['#0c3a40', .4], ['#b8fff0', .15]]) { q.strokeStyle = c; q.lineWidth = s * w; q.beginPath(); for (const v of P) q.lineTo(...v); q.stroke(); } }
  }],
  engrenagem: ['Mecanismo', (q, L, t) => {
    const tq = Math.floor(t * 2), k = lim((t * 2 % 1) * 5, 0, 1), rod = (x, y, r, s) => { const a0 = s * (tq + k) * .4; for (const [c, e] of [[TINTA, L.s * .13], ['#c9924a', 0]]) { q.fillStyle = c; q.beginPath(); for (let i = 0; i < 16; i++) { const a = a0 + i * TAU / 16, R = (i % 4 < 2 ? r : r * .74) + e; q.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } q.fill(); } q.fillStyle = TINTA; q.beginPath(); q.arc(x, y, r * .3, 0, TAU); q.fill(); }; const y = L.topo + L.s * .38; rod(L.x0 - L.s * .75, y, L.s * .5, 1); rod(L.x0 - L.s * 1.3, y + L.s * .55, L.s * .3, -1.6); rod(L.x0 + L.w + L.s * .75, y, L.s * .5, -1); rod(L.x0 + L.w + L.s * 1.3, y + L.s * .55, L.s * .3, 1.6);
    letrasFx(q, L, degradeV(q, L, '#fff0cf', '#e8b064', '#a8672c'), '#2c1a10', o => ({ c: o.c, x: o.x, y: L.y - (o.i % L.n === tq % L.n ? Math.sin(k * Math.PI) * L.s * .3 : 0) }));
  }],
  eco: ['Eco', (q, L, t, F) => { q.lineWidth = L.s * .1; for (let i = F ? 3 : 2; i > 0; i--) { const k = (t * .55 + i / 3) % 1; q.globalAlpha = (1 - k) * .55; q.save(); q.translate(L.x, L.y - L.s * .3); q.scale(1 + k * .3, 1 + k * 1.1); q.strokeStyle = L.cor; q.strokeText(L.txt, 0, L.s * .3); q.restore(); } q.globalAlpha = 1; letrasFx(q, L, mistura(L.cor, '#ffffff', .45)); }],
  notas: ['Cantiga', (q, L, t, F) => {
    const nota = (x, y, s, c, d) => { for (const [k, e] of [[TINTA, .16], [c, 0]]) { q.fillStyle = q.strokeStyle = k; q.lineWidth = s * (.16 + e * 1.6); q.beginPath(); q.ellipse(x, y, s * (.3 + e), s * (.22 + e), -.4, 0, TAU); q.fill(); q.beginPath(); q.moveTo(x + s * .26, y); q.lineTo(x + s * .26, y - s); q.lineTo(x + s * (d ? .75 : .6), y - s * (d ? .8 : .7)); q.stroke(); } }; for (let i = 0; i < (F ? 5 : 3); i++) { const k = (t * .4 + i * .2) % 1; q.globalAlpha = Math.min(1, (1 - k) * 2.2, k * 6); nota(L.x0 + L.w * ((i * .618 + .1) % 1) + Math.sin(t * 2.4 + i) * L.s * .4, L.topo + L.s * .1 - k * L.s * 1.5, L.s * .72, ['#ffe27a', '#ff9ad5', '#9fe8ff'][i % 3], i % 2); } q.globalAlpha = 1;
    letrasFx(q, L, degradeV(q, L, '#fff6d8', '#ffc4e6'), TINTA, o => ({ c: o.c, x: o.x, y: L.y - Math.max(0, Math.sin(t * 5 - o.i * .8)) * L.s * .2 }));
  }],
  pulso: ['Coração batendo', (q, L, t, F) => {
    const b = t * 1.15 % 1, k = Math.max(0, 1 - b * 5) + Math.max(0, 1 - Math.abs(b - .28) * 7) * .7, e = 1 + k * .09; if (F) luz(q, L.x, L.y - L.s * .3, L.w * .62, '#ff3a5e', .25 + k * .4); q.save(); q.translate(L.x, L.y - L.s * .3); q.scale(e, e); const M1 = { ...L, x: 0, y: L.s * .3, topo: -L.s * .42 }; letrasFx(q, M1, degradeV(q, M1, '#ffe3e6', '#ff8296', '#e0304f'), '#3c0a1c'); q.restore();
    for (const s of [-1, 1]) { const x = L.x + s * (L.w * .5 * e + L.s * .75), y = L.y - L.s * .3, r = L.s * .4 * (1 + k * .4); for (const [c, d] of [['#3c0a1c', 1.45], ['#ff4d6e', 1]]) { q.fillStyle = c; q.beginPath(); q.moveTo(x, y + r * d); q.bezierCurveTo(x - r * 1.7 * d, y - r * .2 * d, x - r * .7 * d, y - r * 1.2 * d, x, y - r * .4 * d); q.bezierCurveTo(x + r * .7 * d, y - r * 1.2 * d, x + r * 1.7 * d, y - r * .2 * d, x, y + r * d); q.fill(); } }
  }],
  sombra: ['Sombra solta', (q, L, t) => {
    const ab = Math.sin(t * 1.1) * L.s * .5; q.globalAlpha = .85; for (const o of L.l) if (o.v) { q.fillStyle = '#4a2b8c'; q.fillText(o.c, o.x + ab + Math.sin(t * 3 + o.i) * L.s * .1, L.y + L.s * .3 + Math.sin(t * 2.2 + o.i * .7) * L.s * .16); } q.globalAlpha = 1; letrasFx(q, L, '#efe6ff', '#120a2a'); const n = Math.floor(t / 2.6), k = t / 2.6 % 1, o = L.l[Math.floor(acaso(n * 3) * L.n)]; if (o && k < .75) { const y = L.topo - L.s * .28 * Math.min(1, k * 6, (.75 - k) * 8), ab1 = Math.abs(k - .4) < .03 ? .2 : 1; q.fillStyle = '#120a2a'; q.beginPath(); q.arc(o.x, y + L.s * .12, L.s * .5, Math.PI, 0); q.fill(); q.fillStyle = '#ff5a86'; for (const s of [-1, 1]) q.fillRect(o.x + s * L.s * .2 - L.s * .08, y - L.s * .1, L.s * .16, L.s * .18 * ab1); }
  }],
  pergaminho: ['Faixa de pergaminho', (q, L, t) => {
    const s = L.s, a = L.x0 - s * .55, b = L.x0 + L.w + s * .55, y0 = L.topo - s * .3, y1 = L.y + s * .38, on = x => Math.sin(t * 1.8 + (x - L.x) / s * .5) * s * .09; for (const d of [-1, 1]) { const x = d < 0 ? a : b, w = d * s * .95, dy = s * .32 + on(x + w); poli(q, TINTA, [[x - d * s * .5, y0 + dy - 1], [x + w + d, y0 + dy - 1], [x + w * .62, (y0 + y1) / 2 + dy], [x + w + d, y1 + dy + 1], [x - d * s * .5, y1 + dy + 1]]); poli(q, mistura(L.cor, '#2a1430', .35), [[x - d * s * .4, y0 + dy], [x + w - d, y0 + dy], [x + w * .5, (y0 + y1) / 2 + dy], [x + w - d, y1 + dy], [x - d * s * .4, y1 + dy]]); }
    for (const [c, e] of [[TINTA, 1], ['#f5e6bd', 0]]) { q.fillStyle = c; q.beginPath(); for (let i = 0; i <= 12; i++) { const x = a - e + (b - a + 2 * e) * i / 12; q.lineTo(x, y0 - e + on(x)); } for (let i = 12; i >= 0; i--) { const x = a - e + (b - a + 2 * e) * i / 12; q.lineTo(x, y1 + e + on(x)); } q.fill(); } q.fillStyle = '#3a2238'; for (const o of L.l) if (o.v) q.fillText(o.c, o.x, L.y + on(o.x));
  }],
};
function desenhaLetreiro(q, t, x, y, s, T1, F = cheio()) { q.save(); q.globalAlpha = 1; (EF_TIT[t.fx] || EF_TIT.eco)[1](q, armaLetreiro(q, t.n, x, y, s, corTitulo(t)), nivelAnima() < 1 ? 1.62 : T1, F); q.restore(); }
// quanto sobra em cima e embaixo de cada letreiro, em tamanhos de letra
const PE_TIT = { tinta: .75, gelo: .35, onda: .2, folhas: .3, pena: .2, engrenagem: .15, sombra: .25, pergaminho: .5 };

/* prévias nas telas (títulos e auras): um relógio só, que pula o que está fora da vista */
const previasTit = new Set(); let relogioTit = 0, olhoTit = null;
function amostraTitulo(t, larg = 250) {
  const c = h('canvas.letreiro', { role: 'img', 'aria-label': t.n }), d = Math.min(2, devicePixelRatio || 1), alt = 42; c.width = larg * d; c.height = alt * d; c.style.width = larg + 'px'; c.style.height = alt + 'px'; const q = c.getContext('2d');
  return vivaPrevia(c, T1 => { q.setTransform(d, 0, 0, d, 0, 0); q.clearRect(0, 0, larg, alt); let s = 15; const w = armaLetreiro(q, t.n, 0, 0, s, '#fff').w + s * 2.6; if (w > larg) s *= larg / w; desenhaLetreiro(q, t, larg / 2, 27, s, T1); });
}
function vivaPrevia(c, pinta) { c.pinta = pinta; pinta(1.62); c.t0 = performance.now(); olhoTit ||= new IntersectionObserver(l => { for (const e of l) e.target.vista = e.isIntersecting; }); olhoTit.observe(c); previasTit.add(c); if (!relogioTit) relogioTit = requestAnimationFrame(passaTit); return c; }
let ultTit = 0;
function passaTit(a) { relogioTit = 0; if (a - ultTit > 40) { ultTit = a; for (const c of previasTit) { if (!c.isConnected) { if (a - c.t0 > 2000) { olhoTit.unobserve(c); previasTit.delete(c); } continue; } if (c.vista && nivelAnima() > 0) c.pinta((a - c.t0) / 1000 + 1.62); } } if (previasTit.size) relogioTit = requestAnimationFrame(passaTit); }
const nomeTitulo = (t, larg) => EF_TIT[t.fx] ? amostraTitulo(t, larg) : h('b', { style: `color:${corTitulo(t)}` }, t.n);
