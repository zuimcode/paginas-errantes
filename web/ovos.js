// Queda de ovos: quase nada em inimigos comuns, e os míticos só em chefes. Mesma ideia da queda de equipamentos (runas.js): a sorte ajuda, com teto.
Object.assign(DADOS.regras, { ovoIni: .05, ovoChefe: 8, ovoBau: 5, ovoMitico: .2, ovoMitForte: .6, ovoMitMundial: 3, ovoMitArca: 1 });
const REGRAS_OVO = [['ovoIni', 'Ovo: inimigo comum'], ['ovoChefe', 'Ovo: chefe'], ['ovoBau', 'Ovo: baú do chefe da masmorra'], ['ovoMitico', 'Mítico: chefe'], ['ovoMitForte', 'Mítico: chefe de raid ou expedição'], ['ovoMitMundial', 'Mítico: chefe mundial'], ['ovoMitArca', 'Mítico: prêmio final de raid, caverna e masmorra de expedição']];
{ // criar um ovo mítico pede Fio de Horizonte, que só chefes fortes largam
  const R = DADOS.receitas, p = (k, ouro, q) => Object.assign(R[k], { ouro, p: q });
  p('mitico', 2e6, { nucleo: 300, linha: 300, brasa: 400, pano: 400, fio: 3 }); p('crmitico', 15e5, { nucleo: 200, gema: 40, seiva: 40, linha: 200, fio: 3 }); p('ovomundo', 1e6, { mbarba: 20, mcorda: 20, mescama: 20, msemente: 20, mvapor: 20 });
}
const limparOvos = w => { for (const [k] of REGRAS_OVO) w.regras[k] = lim(num(w.regras[k], DADOS.regras[k]), 0, 100); };
// raridade do ovo sorteado: a sorte conta só até um limite, como nas armaduras
function rarOvo(bom = 0) { const r = Math.random() / ((1 + (S ? curva(attr('sorte'), 200) * .002 : 0) + bom * .5) * (S ? sorteEq(bonus('sorte')) : 1)); return r < .003 ? 4 : r < .02 ? 3 : r < .1 ? 2 : r < .36 ? 1 : 0; }
const chanceMitico = e => J.m?.rr || J.m?.exp ? W.regras.ovoMitForte : W.regras.ovoMitico;
function ovosDoChefe(e, q, larga) { if (cai(W.regras.ovoChefe * (1 + bonusEvento('ovos')), q)) larga({ k: 'item', i: criarOvo('', rarOvo(.5)) }); if (!e.mundial && cai(chanceMitico(e), q)) larga({ k: 'item', i: criarOvoMitico() }); }
const arcaMitico = (bom, q) => bom >= 2 && cai(W.regras.ovoMitArca * (bom - 1), q);
const adminOvos = () => [dobra('Queda de ovos', () => [h('p.nota', null, 'Em %. A sorte aumenta a chance em até 2,5 vezes.'), duas(REGRAS_OVO.map(([k, n]) => campo(n, W.regras, k, 'num', mm({ max: 100 }))), regraN('Ovos iguais para juntar', 'fusaoOvos', { min: 2, max: 99 }))])];
