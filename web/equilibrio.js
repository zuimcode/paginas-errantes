// Equilíbrio entre os grimórios e as mutações: a força de cada um, medida na mesma arena. Fica por último para valer sobre os outros arquivos.
// [força, contra chefes, força da transformação]. Tudo isto se muda no admin.
const EQUIL = {
  grimorios: { tempo: [1.25, 1.1, 1], vazio: [1, 1.2, 1], palavra: [1, 1.1, 1], ruptura: [1.3, 0.7, 1], pintura: [1, 0.9, 1], sangue: [1.1, 1, 0.9], cartas: [1, 1, 0.65], sombras: [0.9, 1, 1] },
  mutagrim: { tfaminto: [0.85, 2.48, 1], ojardim: [1.83, 0.99, 0.9], lespelhos: [1.38, 1.17, 1], lsolnegro: [1.07, 1.54, 1], ehorizonte: [1.3, 1.72, 0.85], eviva: [1.28, 1.41, 1], ppoema: [3.16, 0.99, 1], respelho: [2.3, 0.79, 1], rtormenta: [2.61, 0.84, 1], fteatro: [1.15, 0.85, 1], fnavalha: [0.6, 1.5, 0.8], pnegra: [0.9, 1.3, 1], caposta: [1.1, 1.35, 1], ctaro: [1.1, 1.35, 0.9], slamina: [1, 1.1, 1], ssede: [1.3, 1, 1.25] },
};
const EQ_CAMPOS = ['forca', 'chefe', 'fforca'], EQ_ANTES = {};
for (const p in EQUIL) for (const k in DADOS[p]) { const o = DADOS[p][k]; o.forca ??= 1; o.chefe ??= 1; EQ_ANTES[p + k] = EQ_CAMPOS.map(c => o[c]); o.eq = 2; (EQUIL[p][k] || []).forEach((v, i) => { o[EQ_CAMPOS[i]] = v; }); }
Object.assign(DADOS.regras, { chefeVida: 1.2, ouroAlto: .6 });
MAIS_DANO.push(() => mutGrim() ? 1 : num(W.grimorios[S.grim]?.forca, 1));
// Jogo salvo: só recebe o número novo quem ainda estava com o antigo
function limparEquil(w) {
  w.regras.chefeVida = lim(num(w.regras.chefeVida, 1.2), 0, 20); w.regras.ouroAlto = lim(num(w.regras.ouroAlto, .6), 0, 2);
  for (const p in EQUIL) for (const [k, o] of Object.entries(obj(w[p]))) { if (!o || typeof o !== 'object') continue; const a = EQ_ANTES[p + k], d = DADOS[p][k]; if (a && num(o.eq) < 1) EQ_CAMPOS.forEach((c, i) => { if (o[c] == null || Math.abs(num(o[c]) - a[i]) < 1e-9) o[c] = d[c]; });
    if (k === 'tpartido' && num(o.eq) === 1) { if (num(o.forca) === .6) o.forca = d.forca; if (num(o.fforca) === .75) o.fforca = d.fforca; } // a primeira rodada enfraqueceu o Ponteiro Partido, e isso foi desfeito
    o.eq = 2; o.forca = lim(num(o.forca, 1), 0, 100); o.chefe = lim(num(o.chefe, 1), 0, 100); }
}
