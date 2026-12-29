// Escolha de pets: uma grade de figuras, com busca, filtros, favoritos e os repetidos juntos. Serve para a aba Pets e para todo lugar em que se escolhe um pet.
const FUNCAO_PET = { ataque: 'Ataque', defesa: 'Defesa e controle', cura: 'Cura e mana', recursos: 'Recursos e fazenda', apoio: 'Apoio e velocidade' };
const FUNCAO_DOM = { defesa: 'escudo espinho selo bola gelado renasce raizes sono', cura: 'cura mana balsamo cha chuva', recursos: 'faro forja lanterna cava noz pesca sorte mel cofre', apoio: 'pressa marcador ligeiro repete' };
const funcaoPet = p => { const d = petEsp(p).dom; for (const k in FUNCAO_DOM) if (FUNCAO_DOM[k].split(' ').includes(d)) return k; return 'ataque'; };
const EP = { q: '', rar: '', fun: '', aj: '', ord: 'nivel', id: null, ver: 'pets' }, corPet = p => ehApo(p) ? COR_APO : mitico(p) ? COR_MITICO : RARIDADES[p.rar][1], rarPet = p => ehApo(p) ? 6 : mitico(p) ? 5 : p.rar;
const ORDEM_PETS = { nivel: ['Nível', p => p.nv * 10 + rarPet(p)], rar: ['Raridade', p => rarPet(p) * 1e5 + p.nv], forca: ['Força', p => petForca(p)], nome: ['Nome', null], novo: ['Mais recentes', p => S.pets.indexOf(p)] };
const cmpPets = () => { const f = ORDEM_PETS[EP.ord][1]; return (a, b) => !!b.fav - !!a.fav || (f ? f(b) - f(a) : petEsp(a).n.localeCompare(petEsp(b).n, 'pt-BR')) || rarPet(b) - rarPet(a) || b.nv - a.nv; };
const ondePet = p => S.pet === p.id || S.pet2 === p.id ? 'Com você' : S.est[p.id] ? 'No estábulo' : S.fica[p.id] ? nomeLugarT(S.fica[p.id].o) : S.meu && (S.meu.gm === p.id || S.meu.p.some(o => o.pet === p.id)) ? 'De guarda no reino' : '';
function gruposPets(l, aj) { // junta os da mesma espécie; o primeiro de cada grupo é o melhor na ordem escolhida
  const q = semAcento(EP.q.trim()), g = new Map(); l = l.filter(p => (!q || semAcento(`${p.nome} ${petEsp(p).n} ${mutDe(p)?.n || ''}`).includes(q)) && (EP.rar === '' || rarPet(p) === +EP.rar) && (aj ? !EP.aj || petEsp(p).ajuda === EP.aj : !EP.fun || funcaoPet(p) === EP.fun)).sort(cmpPets());
  for (const p of l) g.has(p.esp) ? g.get(p.esp).push(p) : g.set(p.esp, [p]); return [...g.values()];
}
const selecEP = (n, k, ops, ok) => h('select', { 'aria-label': n, title: n, onchange: e => { EP[k] = e.target.value; ok(); } }, ops.map(([v, t]) => h('option', { value: v, selected: String(EP[k]) === String(v) }, t)));
// o.lista: pets; o.at: escolhido; o.toca(p); o.aj: filtra pela ajuda nas casas e terras
function gradePets(o) {
  const g = h('div.grade.gpets', { role: 'group', 'aria-label': 'Pets' }), n = h('small'), enche = () => {
    const l = gruposPets(o.lista, o.aj), at = o.at(); n.textContent = l.length ? `${mil(l.reduce((s, x) => s + x.length, 0))} de ${mil(o.lista.length)}` : 'Nenhum pet com estes filtros.';
    g.replaceChildren(...l.map(x => { const p = x.find(p => p.id === at) || x[0], on = p.id === at; return h('button.casa.epet', { type: 'button', c: corPet(p), 'aria-pressed': String(on), title: petEsp(p).n, 'aria-label': `${p.nome}, nível ${p.nv}${x.length > 1 ? `, ${x.length} iguais` : ''}${p.fav ? ', favorito' : ''}`, onclick: () => { o.toca(p); enche(); } }, retratoPet(p), p.fav && h('i.fav', null, '★'), x.length > 1 && h('i.qtd', null, '×' + mil(x.length)), h('small', null, mil(p.nv)), ondePet(p) && h('i.uso', { title: ondePet(p) })); }));
  }; enche();
  return [h('div.filtrapets', null, h('input', { type: 'search', value: EP.q, placeholder: 'Buscar por nome', 'aria-label': 'Buscar pet por nome', oninput: e => { EP.q = e.target.value; enche(); } }), selecEP('Raridade', 'rar', [['', 'Toda raridade'], ...RARIDADES.slice(0, 5).map((r, i) => [i, r[0]]), [5, 'Mítica'], [6, 'Apócrifa']], enche),
    o.aj ? selecEP('O que melhora', 'aj', [['', 'Toda ajuda'], ...Object.entries(AJUDAS).map(([k, a]) => [k, a[0]])], enche) : selecEP('Função', 'fun', [['', 'Toda função'], ...Object.entries(FUNCAO_PET)], enche), selecEP('Ordem', 'ord', Object.entries(ORDEM_PETS).map(([k, v]) => [k, 'Ordem: ' + v[0].toLowerCase()]), enche)), g, n];
}
const estrelaPet = (p, ok) => h('button.sec.estrela', { type: 'button', 'aria-pressed': String(!!p.fav), 'aria-label': p.fav ? 'Tirar dos favoritos' : 'Marcar como favorito', title: p.fav ? 'Tirar dos favoritos' : 'Marcar como favorito', onclick: () => { p.fav = p.fav ? 0 : 1; Som.toca('ok'); ok(); } }, p.fav ? '★' : '☆');
// os outros da mesma espécie, para trocar de um para o outro
const iguaisPet = (p, l, toca) => { const x = l.filter(o => o.esp === p.esp).sort(cmpPets()); return x.length > 1 && h('div.chips.iguais', null, x.map(o => h('button', { type: 'button', 'aria-pressed': String(o === p), style: `--c:${corPet(o)}`, onclick: () => toca(o) }, `${o.fav ? '★ ' : ''}${o.nome !== petEsp(o).n ? o.nome + ', ' : ''}${mutDe(o) ? mutDe(o).n + ', ' : ''}nível ${mil(o.nv)}`))); };

/* janela de escolha, usada nas casas, nas terras, no estábulo, no reino e no admin */
// o.t: título; o.lista; o.info(p): texto; o.acao(p): [texto do botão, por que não pode]; o.ok(p)
function folhaPets(o) {
  let at = o.lista.some(p => p.id === o.at) ? o.at : o.lista[0] && gruposPets(o.lista, o.aj)[0]?.[0].id || o.lista[0]?.id; const det = h('div.pilha.detpet'), grade = h('div.pilha');
  const refaz1 = () => grade.replaceChildren(...gradePets({ lista: o.lista, aj: o.aj, at: () => at, toca }).filter(Boolean)), toca = p => { at = p.id; mostra(); }, mostra = () => { const p = o.lista.find(p => p.id === at); if (!p) return det.replaceChildren(h('p.nota', null, o.vazio || 'Nenhum pet disponível.')); const [t, nao] = o.acao(p), e = petEsp(p); det.replaceChildren(...[h('div.lin', null, h('div.casa', { c: corPet(p) }, retratoPet(p)), h('div.cresce', null, h('b', null, p.nome), h('small', null, `${nomeForma(p)}, nível ${mil(p.nv)}, ${ehApo(p) ? 'apócrifo' : mitico(p) ? 'mítico' : RARIDADES[p.rar][0].toLowerCase()}`)), estrelaPet(p, () => { refaz1(); mostra(); })), bt(nao || t, () => { fecharFolha(); o.ok(p); }, '.pri', { disabled: !!nao }), iguaisPet(p, o.lista, p => { toca(p); refaz1(); }), h('p.ef', null, o.info?.(p) || textoFera(p) || e.d), ondePet(p) && h('p.nota', null, `Agora: ${ondePet(p)}.`)].filter(Boolean)); };
  refaz1(); mostra(); folha(h('div.lin', null, h('h2.cresce', null, o.t), o.solta && bt(o.solta[0], () => { fecharFolha(); o.solta[1](); }, '.sec'), bt('Fechar', fecharFolha, '.sec')), h('div.escpets', null, grade, det)); $('folha').firstChild.classList.add('larga');
}

/* aba Pets */
const vagaPet = (id, n) => { const p = S.pets.find(p => p.id === id); return p ? h('button.vagapet', { type: 'button', 'aria-pressed': String(EP.id === p.id && EP.ver === 'pets'), onclick: () => verPet(p) }, h('span.casa', { c: corPet(p) }, retratoPet(p)), h('span', null, h('b', null, p.nome), h('small', null, `Nível ${mil(p.nv)}`))) : h('div.vagapet.vazia', null, h('small', null, `${n}: escolha um pet e toque em Levar`)); };
const estreito = () => !matchMedia('(min-width:700px)').matches, verPet = p => { EP.id = p.id; EP.ver = 'pets'; painel(estreito()); };
TELAS.pets = () => {
  const ovos = S.mochila.filter(i => i.t === 'ovo').sort((a, b) => a.esp < b.esp ? -1 : a.esp > b.esp ? 1 : b.rar - a.rar), nEsp = Object.keys(W.espiritos).filter(k => S.esp.tem[k]).length; if (sel?.t === 'ovo' && S.mochila.includes(sel)) EP.ver = 'ovos'; else if (!S.pets.length && (ovos.length || comecouApo()) && EP.ver === 'pets') EP.ver = 'ovos';
  const abas = h('div.chips', null, [['pets', 'Pets', S.pets.length], ['ovos', 'Ovos', ovos.reduce((s, i) => s + num(i.q, 1), 0) + S.apo.ovo], ['esp', 'Espíritos', nEsp]].map(([k, t, n]) => h('button', { type: 'button', 'aria-pressed': String(EP.ver === k), onclick: () => { EP.ver = k; sel = null; painel(true); } }, `${t} ${mil(n)}`)));
  if (EP.ver === 'esp') return [abas, h('div.pilha', null, cartaEspiritos()), h('p.nota', null, 'Um espírito anda com você junto com os dois pets.')];
  if (EP.ver === 'ovos') return [abas, h('div.pilha', null, comecouApo() && cartaApo(), ovos.length ? h('div.grade', null, ovos.map(i => casa(i, () => { sel = i; painel(estreito()); }))) : h('p', null, 'Você não tem ovos. Eles caem de chefes, e o Viveiro e a Vovó Casca vendem.')), sel?.t === 'ovo' && S.mochila.includes(sel) ? cartOvo(sel) : h('p.nota', null, 'Toque em um ovo para chocar ou juntar com outros iguais.')];
  if (!S.pets.length) return [abas, h('p', null, 'Você ainda não tem pets. Ovos caem de chefes e também são vendidos no Viveiro.'), null];
  const p = S.pets.find(p => p.id === EP.id) || petsAtivos()[0] || S.pets.slice().sort(cmpPets())[0]; EP.id = p.id;
  return [h('div.usopets', null, abas, h('div.vagas', null, vagaPet(S.pet, 'Primeiro'), vagaPet(S.pet2, 'Segundo'))), h('div.pilha', null, gradePets({ lista: S.pets, at: () => EP.id, toca: verPet })), h('div.detpet', null, cartPet(p, iguaisPet(p, S.pets, verPet)), petsAtivos().length > 1 && h('p.nota', null, `Com dois pets, cada um rende ${W.regras.petDupla}% da força.`))];
};
