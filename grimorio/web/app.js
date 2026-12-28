// Telas do jogo: início, criação, história, combate, ficha, grimório, mochila e administrador.
{
const app = document.getElementById('app'), DEV = Math.random().toString(36).slice(2);
let S = null, T = [], saves = null, C = null, tela = 'inicio', aba = 'hist', modo = 'acao', rascunho = '', alvo = 0, sub = null;
let ocupado = false, ctl = null, erro = null, maisAntigos = false, solta = null, relogio = 0;

const h = (tag, p, ...f) => {
  const [t, ...cl] = tag.split('.'), e = document.createElement(t || 'div'); if (cl.length) e.className = cl.join(' ');
  for (const k in p || {}) {
    const v = p[k]; if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'svg') e.innerHTML = v; // só desenhos de arte.js
    else if (k === 'c') e.style.setProperty('--c', v); else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...f.flat(9).filter(x => x != null && x !== false && x !== '')); return e;
};
const press = b => ({ 'aria-pressed': String(!!b) });
const bt = (t, on, cl = '', p) => h('button' + cl, { type: 'button', onclick: on, ...p }, t);
const ib = (ic, nome, on, cl = '', p) => h('button.qd' + cl, { type: 'button', onclick: on, 'aria-label': nome, title: nome, svg: icone(ic), ...p });
const certeza = (t, on, cl = '') => { let tm; const b = bt(t, () => { if (tm) { clearTimeout(tm); on(); } else { b.textContent = 'Toque de novo para confirmar'; tm = setTimeout(() => { tm = null; b.textContent = t; }, 3500); } }, cl); return b; };
let tt; const toast = (m, a, f) => { document.getElementById('toast')?.remove(); clearTimeout(tt); const e = h('div', { id: 'toast', role: 'status' }, m, a && bt(a, () => { e.remove(); f(); })); app.append(e); tt = setTimeout(() => e.remove(), 5000); };
Banco.aviso = m => toast(m);
const folha = (...f) => { fecha(); app.append(h('div', { id: 'folha', onclick: e => e.target.id === 'folha' && fecha() }, h('div.pilha', { role: 'dialog' }, ...f, bt('Fechar', fecha, '.sec')))); };
const fecha = () => document.getElementById('folha')?.remove();
const salvar = () => { S.at = Date.now(); S.dev = DEV; saves = saves?.map(x => x.id === S.id ? S : x); Banco.gravar('saves/' + S.id, S); };
const cor = x => document.documentElement.style.setProperty('--el', corEl(x));

/* ---------- início ---------- */
async function inicio() {
  sub?.(); sub = null; tela = 'inicio'; S = null; C = null; erro = null; fecha();
  document.documentElement.style.setProperty('--el', '#ff7a45');
  const lugar = h('div.saves', null, h('p.nota', null, 'Procurando suas aventuras…'));
  app.replaceChildren(h('div.tela', null, h('div.capa', null, h('div.livro', { svg: grimorio(4, '#ff7a45') }), h('h1', null, 'Grimório'),
    h('p', null, 'Um RPG de texto no mundo de Black Clover. A IA narra, você decide.'), bt('Nova aventura', () => criar(), '.pri', { style: 'width:100%;min-height:54px;font-size:19px' }), lugar,
    h('p.nota', null, IA.noClaude() ? 'Projeto de fã, para uso pessoal. A narração usa a sua conta do Claude.' : 'Projeto de fã, para uso pessoal. A narração usa o Gemini, com a sua chave.'))));
  if (!saves) {
    try { saves = await Banco.listar(); } catch { if (tela === 'inicio') lugar.replaceChildren(h('div.aviso', null, 'Não consegui carregar suas aventuras.', bt('Tentar de novo', inicio))); return; }
  }
  if (tela !== 'inicio') return;
  saves.sort((a, b) => b.at - a.at);
  lugar.replaceChildren(...saves.map(s => h('div.save', null,
    h('button.abre', { type: 'button', onclick: () => abrir(s) }, h('div', { svg: avatar(s.visual, s.raca, corEl(s)) }), h('div', null, h('b', null, s.nome), h('small', null, `${s.classe}, nível ${s.nivel}. ${s.local}`))),
    ib('x', 'Apagar ' + s.nome, () => folha(h('h2', null, `Apagar ${s.nome}?`), h('p', null, 'A história inteira some e não dá para recuperar.'),
      bt('Apagar para sempre', async () => { fecha(); try { await Banco.apagar(s.id); saves = saves.filter(x => x !== s); inicio(); } catch { toast('Não consegui apagar agora. Tente de novo.'); } }, '.perigo')), '.sec'))));
  if (IA.noClaude()) { if (!Banco.db) lugar.append(h('p.nota', null, 'Sem conexão com sua conta: o jogo fica salvo só neste aparelho.')); return; }
  const abre = h('input', { type: 'file', id: 'copia', accept: '.json,application/json', hidden: true, onchange: e => e.target.files[0] && restaurar(e.target.files[0]) });
  lugar.append(bt(IA.chave() ? 'Chave da IA' : 'Colocar a chave da IA', () => folha(...telaChave()), IA.chave() ? '.sec' : ''),
    h('div.lin', null, saves.length > 0 && bt('Baixar cópia', copiar, '.sec.cresce'), bt('Abrir uma cópia', () => abre.click(), '.sec.cresce'), abre), h('p.nota', null, 'O jogo fica salvo só neste aparelho. Baixe uma cópia de vez em quando: se o jogo for desinstalado, ela traz tudo de volta.'));
}
function telaChave() {
  const i = h('input', { id: 'chave-ia', type: 'password', autocomplete: 'off', spellcheck: false, placeholder: IA.chave() ? 'Chave já salva. Cole outra para trocar.' : 'Cole a chave aqui' }), st = h('p.nota', { role: 'status' });
  const salva = bt('Testar e salvar', async () => {
    const k = i.value.trim(); if (!k) return i.focus(); salva.disabled = true; st.textContent = 'Testando…';
    try { await IA.listar(k); if (!Banco.por('chave', k)) throw { code: 'guardar' }; IA.pausa = {}; fecha(); toast('Chave salva. A IA gratuita está pronta.'); if (tela === 'inicio') inicio(); else if (aba === 'adm') painel(); }
    catch (e) { st.textContent = e?.code === 'guardar' ? 'Este navegador não deixou salvar. Saia do modo anônimo.' : ERROS[e?.code] || ERROS.rede; salva.disabled = false; }
  }, '.pri');
  return [h('h2', null, 'Chave da IA gratuita'), h('p', null, '1. Abra o Google AI Studio e entre com sua conta Google. 2. Toque em "Create API key" e copie. 3. Volte aqui e cole.'),
    h('a.botao', { href: 'https://aistudio.google.com/apikey', target: '_blank', rel: 'noopener noreferrer' }, 'Abrir o Google AI Studio'), h('label', { htmlFor: 'chave-ia' }, 'Sua chave', i), st, salva,
    IA.chave() && certeza('Apagar a chave deste aparelho', () => { Banco.por('chave', null); Banco.por('modelos2', null); fecha(); if (tela === 'inicio') inicio(); }, '.sec.perigo'),
    h('p.nota', null, 'A chave fica só neste aparelho e só é enviada ao Google. Não ative cobrança no projeto dela, para o uso continuar gratuito. No plano gratuito, o Google pode usar os textos do jogo para melhorar os produtos dele, e pessoas podem lê-los: não escreva dados pessoais.')].filter(Boolean);
}
function copiar() {
  const dado = { grimorio: 1, saves: saves.map(s => ({ save: s, turnos: Banco.ler('turnos/' + s.id) || [] })) }, nome = `grimorio-${new Date().toLocaleDateString('sv')}.json`;
  if (window.Android?.salvar) return window.Android.salvar(nome, JSON.stringify(dado));
  const u = URL.createObjectURL(new Blob([JSON.stringify(dado)], { type: 'application/json' }));
  const a = h('a', { href: u, download: nome }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
}
async function restaurar(arq) {
  try {
    const j = JSON.parse(await arq.text()); if (j.grimorio !== 1 || !Array.isArray(j.saves)) throw 0;
    const bons = j.saves.filter(x => /^[a-z0-9]+$/.test(x?.save?.id) && x.save.attrs && x.save.adm && Array.isArray(x.save.itens) && Array.isArray(x.turnos)); if (!bons.length) throw 0;
    let n = 0; for (const { save, turnos } of bons) { const a = saves.find(s => s.id === save.id); if (a && a.at >= save.at) continue; Banco.por('turnos/' + save.id, turnos); Banco.gravar('saves/' + save.id, save); n++; }
    saves = null; await inicio(); toast(n ? 'Cópia aberta.' : 'As aventuras daqui já são as mais novas.');
  } catch { toast('Este arquivo não é uma cópia do jogo.'); }
}
async function abrir(s, dados) {
  app.replaceChildren(h('div.tela.capa', null, h('h2', null, 'Abrindo o grimório…')));
  try { T = dados || await Banco.turnos(s.id); } catch { app.replaceChildren(h('div.tela.pilha', null, h('div.aviso', null, 'Não consegui carregar a história. Confira a conexão.', bt('Tentar de novo', () => abrir(s)), bt('Voltar', inicio, '.sec')))); return; }
  maisAntigos = T.length >= 30; S = clone(s); tela = 'jogo'; aba = 'hist'; cor(S); jogo(); escutar();
}
function escutar() { // se a mesma aventura avançar em outro aparelho, atualiza aqui
  sub?.(); sub = null; if (!Banco.db) return; const id = S.id;
  sub = Banco.db.doc('saves/' + id).onSnapshot(async n => {
    const x = n.exists && n.data(); if (!x || n.metadata.fromCache || n.metadata.hasPendingWrites || ocupado || !S || S.id !== id || x.dev === DEV || x.at <= S.at) return;
    try { const t = await Banco.turnos(id); if (ocupado || S?.id !== id || x.at <= S.at) return; S = clone(x); T = t; saves = saves?.map(o => o.id === id ? S : o); jogo(); toast('Atualizado a partir de outro aparelho.'); } catch { }
  }, () => { });
}

/* ---------- criação ---------- */
const PASSOS = ['Raça', 'Classe', 'Magia', 'Aparência', 'Atributos', 'Começo'];
function criar(volta) {
  tela = 'criar';
  C = volta || { passo: 0, raca: 0, classe: 0, rn: '', rd: '', cn: '', cd: '', elemento: 'Fogo', elx: '', folhas: 3, nome: '', origem: ORIGENS[0], passado: '', visual: { pele: CORES.pele[1], cabelo: CORES.cabelo[0], olhos: CORES.olhos[0], capa: CORES.capa[0], corte: 0, marca: false }, pts: { FOR: 0, AGI: 0, VIT: 0, MAG: 0, CON: 0, CAR: 0 }, ini: 0, livre: '' };
  passo();
}
const racaC = () => C.raca < 0 ? { n: C.rn || 'Raça própria', d: C.rd, b: {} } : RACAS[C.raca];
const classeC = () => C.classe < 0 ? { n: C.cn || 'Classe própria', d: C.cd, b: {} } : CLASSES[C.classe];
const totalPts = () => 10 + (C.raca < 0 ? 5 : 0) + (C.classe < 0 ? 4 : 0);
const elemC = () => C.elx.trim() || C.elemento;
const bonus = b => Object.entries(b).map(([k, v]) => `${sinal(v)} ${ATTRS[k][0]}`).join(', ');
const entrada = (id, rot, val, on, p) => h('label', { htmlFor: id }, rot, h('input', { id, value: val, maxLength: 60, autocomplete: 'off', oninput: e => on(e.target.value), ...p }));
const area = (id, rot, val, on, p) => h('label', { htmlFor: id }, rot, h('textarea', { id, value: val, rows: 3, maxLength: 1500, oninput: e => on(e.target.value), ...p }));
function editarVisual(v, raca, el, muda) {
  const r = h('div', { svg: avatar(v, raca, el) }), wrap = h('div.pilha');
  const cores = (k, rot) => h('div.pilha', { style: 'gap:7px' }, h('h3', null, rot), h('div.chips', null, CORES[k].map((c, i) => h('button.cor', { type: 'button', c, 'aria-label': `${rot} ${i + 1}`, ...press(v[k] === c), onclick: () => { v[k] = c; desenha(); } }))));
  const desenha = () => {
    r.innerHTML = avatar(v, raca, el);
    wrap.replaceChildren(h('h3', null, 'Cabelo'), h('div.chips', null, CABELOS.map((n, i) => bt(n, () => { v.corte = i; desenha(); }, '.chip', press(v.corte === i)))), cores('cabelo', 'Cor do cabelo'), cores('pele', 'Pele'), cores('olhos', 'Olhos'), cores('capa', 'Capa'),
      h('label.ck', null, h('input', { type: 'checkbox', checked: v.marca, onchange: e => { v.marca = e.target.checked; desenha(); } }), 'Cicatriz no rosto')); muda?.();
  };
  desenha(); return [r, wrap];
}
function passo() {
  const p = C.passo, corpo = h('div.tela.pilha'), op = (sel, on, ...f) => h('button.op', { type: 'button', ...press(sel), onclick: on }, ...f), vai = f => () => { const y = corpo.scrollTop; f(); passo(); app.querySelector('.tela').scrollTop = y; };
  corEl({ elemento: elemC() }); cor({ elemento: elemC() });
  corpo.append(h('div.passos', { 'aria-label': `Passo ${p + 1} de ${PASSOS.length}` }, PASSOS.map((_, i) => h('i' + (i <= p ? '.on' : '')))));
  if (p === 0 || p === 1) {
    const L = p ? CLASSES : RACAS, k = p ? 'classe' : 'raca', a = p ? 'c' : 'r', extra = p ? 4 : 5;
    corpo.append(h('h2', null, p ? 'Como você luta?' : 'De que povo você é?'), h('div.ops', null, L.map((o, i) => op(C[k] === i, vai(() => C[k] = i), h('b', null, o.n), h('small', null, o.d), h('i', null, bonus(o.b)))),
      op(C[k] < 0, vai(() => C[k] = -1), h('b', null, 'Criar a minha'), h('small', null, 'Você inventa.'), h('i', null, `+${extra} pontos livres`))));
    if (C[k] < 0) corpo.append(entrada('c-' + k, p ? 'Nome da classe' : 'Nome da raça', C[a + 'n'], v => C[a + 'n'] = v), area('c-' + k + 'd', 'Descreva para a IA', C[a + 'd'], v => C[a + 'd'] = v, { maxLength: 400 }));
  } else if (p === 2) {
    corpo.append(h('h2', null, 'Qual é a sua magia?'), h('div.chips', null, ELEMENTOS.map(([n, c]) => bt([h('u', { c }), n], vai(() => { C.elemento = n; C.elx = ''; }), '.chip', press(!C.elx.trim() && C.elemento === n)))),
      entrada('c-elx', 'Ou invente uma', C.elx, v => C.elx = v, { placeholder: 'Ex.: Sombras, Som, Papel', maxLength: 30, onchange: () => { } }),
      h('h3', null, 'Seu grimório'), h('div.ops', null, FOLHAS.map(f => op(C.folhas === f.n, vai(() => C.folhas = f.n), h('div', { svg: svg(40, 40, trevo(f.n, 20, 20, 15, corEl({ elemento: elemC() })), 'width="40"') }), h('b', null, f.t), h('small', null, f.d)))));
  } else if (p === 3) {
    const [r, w] = editarVisual(C.visual, racaC().n, corEl({ elemento: elemC() }));
    corpo.append(h('div.retrato', null, r, h('div.cresce', { style: 'flex:1' }, entrada('c-nome', 'Nome do personagem', C.nome, v => C.nome = v, { maxLength: 40 }))), w,
      h('h3', null, 'Origem'), h('div.chips', null, ORIGENS.map(o => bt(o, vai(() => C.origem = o), '.chip', press(C.origem === o)))), area('c-pas', 'Passado e personalidade (opcional)', C.passado, v => C.passado = v, { placeholder: 'De onde veio, o que quer, quem perdeu…' }));
  } else if (p === 4) {
    const resta = totalPts() - Object.values(C.pts).reduce((a, b) => a + b, 0), f = novaFicha(ficha());
    corpo.append(h('h2', null, 'Atributos'), h('p', null, resta > 0 ? `Você tem ${resta} ${resta === 1 ? 'ponto' : 'pontos'} para distribuir.` : resta < 0 ? `Tire ${-resta} para continuar.` : 'Tudo distribuído.'),
      h('div', null, Object.entries(ATTRS).map(([k, [n, ds]]) => h('div.attr', null, h('div', null, h('b', null, n), h('br'), h('small', null, ds)), h('div.v', null,
        h('button.qd', { type: 'button', 'aria-label': 'Menos ' + n, disabled: C.pts[k] <= 0, onclick: vai(() => C.pts[k]--) }, '−'), h('b', null, String(f.attrs[k])), h('button.qd', { type: 'button', 'aria-label': 'Mais ' + n, disabled: resta <= 0, onclick: vai(() => C.pts[k]++) }, '+'))))),
      h('div.nums', null, h('div', null, h('b', null, String(hpMax(f))), 'vida'), h('div', null, h('b', null, String(mpMax(f))), 'mana'), h('div', null, h('b', null, String(defesa(f))), 'defesa')));
  } else {
    corpo.append(h('h2', null, 'Onde a história começa?'), h('div.ops', null, INICIOS.map((o, i) => op(C.ini === i, vai(() => C.ini = i), h('b', null, o.n), h('small', null, o.d)))),
      area('c-ini', C.ini === 3 ? 'Conte o começo da sua história' : 'Quer acrescentar algo? (opcional)', C.livre, v => C.livre = v, { rows: 4 }));
  }
  const fim = p === PASSOS.length - 1;
  app.replaceChildren(corpo, h('div.rodape', null, bt(p ? 'Voltar' : 'Cancelar', () => { if (!p) return inicio(); C.passo--; passo(); }, '.sec'), bt(fim ? 'Começar' : 'Continuar', () => {
    if (p === 3 && !C.nome.trim()) { toast('Dê um nome ao personagem.'); document.getElementById('c-nome').focus(); return; }
    if (p === 4 && Object.values(C.pts).reduce((a, b) => a + b, 0) > totalPts()) return toast('Há pontos a mais. Tire alguns.');
    if (p === 5 && C.ini === 3 && !C.livre.trim()) return toast('Conte como a história começa.');
    if (!fim) { C.passo++; return passo(); }
    if (!IA.noClaude() && !IA.chave()) return folha(...telaChave());
    comecar();
  }, '.pri')));
}
const ficha = () => ({ id: 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nome: C.nome.trim() || 'Herói', raca: racaC(), classe: classeC(), pts: C.pts, elemento: elemC(), folhas: C.folhas, origem: C.origem, passado: C.passado.trim(), visual: clone(C.visual), inicio: INICIOS[C.ini] });
function comecar() {
  S = novaFicha(ficha()); T = []; maisAntigos = false; (saves ||= []).push(S); tela = 'jogo'; aba = 'hist'; modo = 'acao'; rascunho = ''; erro = null;
  const nota = `ABERTURA. ${INICIOS[C.ini].p} ${C.livre.trim()}\nApresente o lugar e o protagonista em ação, crie um gancho forte e ao menos um personagem com nome. Sem luta neste primeiro turno.`; C = null;
  jogo(); escutar(); enviar({ k: 'inicio', a: '', nota });
}

/* ---------- jogo ---------- */
const barra = (c, v, m, r) => h('div.barra', { c }, h('i', { style: `width:${lim(100 * v / (m || 1), 0, 100)}%` }), h('span', null, `${r} ${v}/${m}`));
function jogo() {
  if (tela !== 'jogo' || !S) return;
  app.replaceChildren(h('div.topo', { id: 'topo' }), aba === 'hist' ? h('div', { id: 'hist' }) : h('div.tela.pilha.g', { id: 'painel' }), aba === 'hist' && h('div.baixo', { id: 'baixo' }) || '', h('nav.abas', { id: 'abas' }));
  topo(); if (aba === 'hist') { historia(); baixo(); fimDaTela(); } else painel();
}
function topo() {
  const t = document.getElementById('topo'); if (!t) return; cor(S);
  t.innerHTML = cenario(S.cena);
  t.append(bt('‹ Aventuras', () => { if (ocupado) return toast('Espere o narrador terminar.'); inicio(); }, '.sair'), h('div.info', null, h('button.av', { type: 'button', 'aria-label': 'Ver ficha', onclick: () => ir('ficha'), svg: avatar(S.visual, S.raca, corEl(S)) }),
    h('div.d', null, h('span', null, `${S.nome}, nível ${S.nivel}. ${S.local}${S.quando ? ', ' + S.quando : ''}`), h('div.barras', null, barra('var(--vida)', S.hp, hpMax(S), 'Vida'), barra('var(--mana)', S.mp, mpMax(S), 'Mana')))));
  document.getElementById('abas').replaceChildren(...[['hist', 'História'], ['ficha', 'Ficha'], ['grim', 'Grimório'], ['bolsa', 'Diário'], ['adm', 'Admin']].map(([k, n]) => h('button' + (k === 'ficha' && S.pontos > 0 ? '.pt' : ''), { type: 'button', 'aria-current': aba === k ? 'page' : null, onclick: () => ir(k) }, h('span', { svg: icone(k) }), n)));
}
function ir(k) { fecha(); aba = k; jogo(); }
const fimDaTela = () => { const e = document.getElementById('hist'); if (e) e.scrollTop = e.scrollHeight; };
const prosa = t => h('div.prosa', null, t.split(/\n+/).map(x => x.replace(/\*+|^#+\s*/g, '').trim()).filter(Boolean).map(x => h('p', null, x)));
const verTeste = t => h('div.teste' + (t.ok ? '.ok' : '.nao'), null, h('span', { svg: icone('dado') }), h('span', null, `${ATTRS[t.a][0]}: ${t.dado} ${sinal(t.mod)} = `, h('b', null, String(t.total)), ` contra ${t.dif}. ${t.ok ? 'Sucesso' : 'Falha'}`));
const fala = t => [t.a && h('div.eu' + (t.k === 'mestre' ? '.m' : ''), null, t.k === 'mestre' ? h('small', null, 'Para o mestre', h('br')) : '', t.a), t.teste && verTeste(t.teste), t.luta?.length && h('details.lutou', null, h('summary', null, 'Ver os golpes da luta'), t.luta.map(x => h('div', null, x)))];
function blocoTurno(t, ult) {
  return h('div.turno' + (t.k === 'mestre' ? '.mestre' : ''), null, fala(t), prosa(t.p), t.muda?.length && h('div.muda', null, t.muda.map(m => h('span', null, m))),
    ult && !ocupado && !S.pend && !S.combate && escolhas(),
    ult && t.antes && !ocupado && !S.pend && h('div.lin', null, certeza('Desfazer', desfazer, '.sec'), t.ped && certeza('Narrar de novo', refazer, '.sec')));
}
const escolhas = () => h('div.esc', null, (S.opcoes.length ? S.opcoes : [{ t: 'Continuar' }, { t: 'Observar ao redor' }]).map(o => bt([h('span', null, o.t), o.a && h('em', null, `${ATTRS[o.a][0]} ${o.dif}`)], () => enviar({ k: 'acao', a: o.t, teste: o.a ? testar(S, o.a, o.dif) : null }))));
function historia() {
  const e = document.getElementById('hist'); if (!e) return;
  e.replaceChildren(...[maisAntigos && bt('Ver turnos anteriores', async ev => {
    ev.target.disabled = true;
    try { const v = await Banco.turnos(S.id, T[0].n); maisAntigos = v.length >= 30; T = [...v, ...T]; const a = e.scrollHeight; historia(); e.scrollTop = e.scrollHeight - a; } catch { ev.target.disabled = false; toast('Não consegui carregar agora.'); }
  }, '.sec'), ...T.map((t, i) => blocoTurno(t, i === T.length - 1))].filter(Boolean));
  if (S.combate && !S.pend) e.append(h('div.arena', { id: 'luta' }));
  if (S.pend) {
    e.append(solta = h('div.turno' + (S.pend.k === 'mestre' ? '.mestre' : ''), null, fala(S.pend)));
    if (ocupado) solta.append(h('div.pensa', { role: 'status' }, h('span', { svg: icone('dado') }), h('span', null, h('span.txt', null, S.pend.k === 'mestre' ? 'O mestre está pensando…' : 'O narrador está pensando…'), h('span.seg'))));
    else solta.append(h('div.aviso', null, erro || 'Este turno ficou pela metade.', bt('Continuar daqui', gerar, '.pri'), !IA.noClaude() && bt('Chave da IA', () => folha(...telaChave()), '.sec'), !['inicio', 'fim'].includes(S.pend.k) && bt('Cancelar esta ação', () => { S.pend = null; erro = null; salvar(); historia(); baixo(); fimDaTela(); }, '.sec')));
  }
}
function baixo() {
  const b = document.getElementById('baixo'); if (!b) return; b.replaceChildren();
  if (ocupado) { b.append(bt([h('span', { svg: icone('stop'), style: 'display:inline-block;vertical-align:middle;margin-right:8px' }), 'Parar'], () => ctl?.abort(), '.sec')); return; }
  if (S.pend) { b.hidden = true; return; } b.hidden = false;
  document.getElementById('luta')?.replaceChildren(...(S.combate ? luta() : []));
  const t = h('textarea', { id: 'fala', rows: 1, value: rascunho, maxLength: 2000, 'aria-label': modo === 'acao' ? 'Sua ação' : 'Pedido ao mestre', placeholder: modo === 'acao' ? (S.combate ? 'Tentar algo diferente na luta…' : 'Ou escreva o que você faz…') : 'Mude a história, o mundo ou a ficha…', oninput: () => { rascunho = t.value; t.style.height = 'auto'; t.style.height = t.scrollHeight + 3 + 'px'; } });
  const mandar = () => { const a = t.value.trim(); if (!a) return t.focus(); rascunho = ''; enviar(modo === 'mestre' ? { k: 'mestre', a } : { k: 'livre', a, dado: d(20) }); };
  b.append(h('div.modo', null, bt('Agir', () => { modo = 'acao'; baixo(); }, '', press(modo === 'acao')), bt('Falar com o mestre', () => { modo = 'mestre'; baixo(); document.getElementById('fala').focus(); }, '', press(modo === 'mestre'))), h('div.fala', null, t, ib('env', 'Enviar', mandar, '.pri')));
  if (rascunho) t.dispatchEvent(new Event('input'));
}
function luta() {
  const c = S.combate; if (!(c.inimigos[alvo]?.hp > 0)) alvo = Math.max(0, c.inimigos.findIndex(i => i.hp > 0));
  const fazer = a => {
    const r = rodada(S, { ...a, alvo }); if (!r) return toast('Mana insuficiente.'); fecha();
    if (r.fim) { const antes = c.antes, golpes = c.log.slice(-30), f = encerrar(S, r.fim); if (f.niveis) toast(`Você chegou ao nível ${S.nivel}!`); return enviar({ k: 'fim', a: f.t, nota: f.nota, luta: golpes, antes, ganhos: [f.xp && `+${f.xp} XP`, f.niveis && `Nível ${S.nivel}! +${f.niveis * 3} pontos`].filter(Boolean) }); }
    salvar(); topo(); baixo(); fimDaTela();
  };
  const itens = S.itens.map((x, i) => [x, i]).filter(([x]) => x.t === 'consumivel'), arma = S.itens.find(i => i.eq && i.t === 'arma');
  const golpes = c.log.slice(c.vistos || 0).slice(-5); c.vistos = c.log.length >= 40 ? Math.max(0, c.log.length - 4) : c.log.length;
  return [h('div.inis', null, c.inimigos.map((i, k) => h('button.ini', { type: 'button', disabled: i.hp <= 0, ...press(k === alvo), onclick: () => { alvo = k; c.vistos = Math.max(0, c.log.length - 4); baixo(); } }, h('div', { svg: inimigo(i.tipo) }), h('b', null, i.n), barra('var(--vida)', i.hp, i.max, '')))),
    h('div.golpes', { 'aria-live': 'polite' }, golpes.length ? golpes.map(x => h('div', null, x)) : `Rodada ${c.rodada}. Escolha o alvo e a ação.`, S.escudo > 0 && h('div', null, `Escudo: ${S.escudo}`)),
    h('div.acoes', null, bt(['Atacar', h('small', null, arma?.n || 'Punhos')], () => fazer({ k: 'atacar' }), '.pri'), S.magias.slice(0, 5).map((m, i) => bt([m.n, h('small', null, `${{ dano: 'dano', cura: 'cura', escudo: 'escudo' }[m.t]} ${m.poder}, ${custo(S, m)} mana`)], () => fazer({ k: 'magia', i }), '', { disabled: S.mp < custo(S, m) })),
      S.magias.length > 5 && bt('Mais magias', () => folha(h('h2', null, 'Magias'), S.magias.map((m, i) => bt(`${m.n}, ${custo(S, m)} mana`, () => fazer({ k: 'magia', i }), '', { disabled: S.mp < custo(S, m) })))),
      itens.length > 0 && bt('Usar item', () => folha(h('h2', null, 'Usar item'), itens.map(([x, i]) => bt(`${x.n} ×${x.qtd}`, () => fazer({ k: 'item', i }))))), bt(['Defender', h('small', null, 'recupera mana')], () => fazer({ k: 'defender' })), bt('Fugir', () => fazer({ k: 'fugir' })))];
}

/* ---------- conversa com a IA ---------- */
const ERROS = { sem_chave: 'Falta a chave da IA gratuita. Toque em "Chave da IA" para colocar a sua.', chave: 'O Google recusou a sua chave. Confira se ela foi copiada inteira.', limite: 'O uso gratuito acabou por enquanto. Espere um minuto; se continuar, a cota do dia volta de madrugada, à meia-noite da Califórnia.', lenta: 'A IA gratuita demorou demais e não respondeu. Sua ação está guardada: toque em continuar para tentar de novo.', parou: 'A IA parou no meio do texto. Toque em continuar para ela escrever de novo.', ocupada: 'A IA gratuita está cheia agora. Espere um pouco e continue.', regiao: 'O Google diz que o uso gratuito não vale na região desta conexão. Se estiver usando VPN, desligue.', sem_modelo: 'Sua chave não mostrou nenhum modelo gratuito de texto.', rede: 'A conexão com a IA falhou. Nada se perdeu.', not_granted: 'O jogo precisa da sua permissão para usar o Claude. Recarregue a página e toque em permitir.', sampling_disabled: 'O Claude não está disponível nesta conta.', rate_limited: 'Muitos pedidos em pouco tempo ou limite de uso atingido. Espere um pouco e continue.', session_expired: 'Sua sessão expirou. Entre de novo no Claude.', refused: 'O narrador não quis seguir por esse caminho. Cancele e tente com outras palavras.', cancelled: 'Você parou a narração.', empty_completion: 'O narrador ficou sem palavras. Tente de novo.' };
function enviar(p) { if (ocupado) return; aba = 'hist'; erro = null; S.pend = p; salvar(); gerar(); }
async function gerar() {
  if (ocupado || !S?.pend) return;
  ocupado = true; erro = null; const p = S.pend, id = S.id; jogo();
  const sem = clone(S); sem.pend = null; const base = JSON.stringify(sem);
  try {
    ctl = new AbortController(); let area = null;
    const ultimos = T.slice(-6).map(t => ({ k: t.k, a: t.a || '(abertura)', p: t.p.slice(0, 2600) }));
    const ini = Date.now(); relogio = setInterval(() => { const e = solta?.querySelector('.pensa .seg'), n = Math.round((Date.now() - ini) / 1000); if (e && n > 4) e.textContent = ` ${n} s`; }, 1000);
    const q = { signal: ctl.signal, qualidade: S.adm.ia, onEstado: m => { const e = solta?.querySelector('.pensa .txt'); if (e) e.textContent = m; }, onText: ({ text }) => {
      const e = prosa(separar(text).prosa); if (!solta?.isConnected) return;
      if (area) area.replaceWith(e); else { solta.querySelector('.pensa')?.remove(); solta.append(e); } area = e;
    } };
    const r = await IA.perguntar(montarPrompt(S, ultimos, [p.a, p.nota].filter(Boolean).join('\n'), p.k, p.teste, p.dado), q);
    const { prosa: tx, j } = separar(r.text), mestre = p.k === 'mestre';
    if (!tx && !j) throw { code: 'empty_completion' };
    const lutava = !!S.combate; S.pend = null; S.turno++;
    if (!mestre && !lutava) S.mp += Math.ceil(mpMax(S) * .1);
    const muda = [...(p.ganhos || []), ...aplicar(S, j, mestre)];
    if (!j && !mestre) S.opcoes = [];
    if (S.combate && !lutava) { S.combate.antes = null; S.combate.antes = JSON.stringify(S); alvo = 0; }
    if (S.combate && !vivos(S).length) { const ops = S.opcoes, f = encerrar(S, 'vitoria'); S.opcoes = ops; if (f.xp) muda.push(`+${f.xp} XP`); if (f.niveis) muda.push(`Nível ${S.nivel}! +${f.niveis * 3} pontos`); }
    const { antes, ...ped } = p, t = { id: String(S.turno).padStart(6, '0'), n: S.turno, k: p.k, a: p.a, teste: p.teste || null, luta: p.luta || null, p: tx || 'Feito.', muda, antes: antes || base, base: antes ? base : null, ped };
    T.push(t); Banco.gravar(`saves/${id}/turnos/${t.id}`, t); salvar();
    const v = T[T.length - 11]; if (v?.antes) { v.antes = v.base = v.ped = null; Banco.gravar(`saves/${id}/turnos/${v.id}`, v); } // só os 10 últimos podem ser desfeitos
    if (r.truncated || (!j && !mestre)) toast('A resposta veio incompleta; a ficha pode não ter mudado.');
    if (mestre) modo = 'acao';
  } catch (e) { if (!e?.code) console.error(e); S.pend = p; erro = e?.code === 'sem' ? 'Não consegui falar com o Claude. Abra o jogo pelo link, no app ou no site do Claude, com a sua conta.' : ERROS[e?.code] || 'A conexão falhou no meio da narração. Nada se perdeu.'; }
  clearInterval(relogio); ocupado = false; ctl = null;
  if (tela !== 'jogo') return;
  if (aba !== 'hist') { topo(); toast(erro ? 'A narração parou.' : 'A história continuou.', 'Ver', () => ir('hist')); return; }
  const y = document.getElementById('hist').scrollTop; topo(); historia(); baixo();
  const H = document.getElementById('hist'), u = H.lastElementChild; H.scrollTop = erro ? H.scrollHeight : Math.max(y, u.offsetTop - H.offsetTop - 12);
}
function voltar(json) { const at = S.at; S = JSON.parse(json); S.at = at; const t = T.pop(); Banco.gravar(`saves/${S.id}/turnos/${t.id}`, null); saves = saves.map(x => x.id === S.id ? S : x); erro = null; }
function desfazer() { voltar(T.at(-1).antes); if (S.combate) S.combate.antes ||= JSON.stringify(S); salvar(); jogo(); toast('Turno desfeito.'); }
function refazer() { const t = T.at(-1); voltar(t.base || t.antes); enviar({ ...t.ped, ...(t.base ? { antes: t.antes } : {}) }); }

/* ---------- painéis ---------- */
const sec = (t, ...f) => h('section.pilha', { style: 'gap:10px' }, h('h2', null, t), ...f);
const vazio = t => h('p.nota', null, t);
const pronto = () => { ajustar(S); salvar(); topo(); };
function painel() { const e = document.getElementById('painel'); if (!e) return; const y = e.scrollTop; e.replaceChildren(...{ ficha: pFicha, grim: pGrim, bolsa: pDiario, adm: pAdmin }[aba]()); e.scrollTop = y; }
function pFicha() {
  return [h('div.retrato', { style: 'position:static' }, h('div', { svg: avatar(S.visual, S.raca, corEl(S)) }), h('div', null, h('h2', null, S.nome), h('p', null, `${S.raca}, ${S.classe}`), h('p.nota', null, `Magia de ${S.elemento}. ${S.origem}.`), bt('Mudar aparência', () => { const [r, w] = editarVisual(S.visual, S.raca, corEl(S), () => S && pronto()); folha(h('div.retrato', null, r), w); }, '.sec'))),
    h('div.pilha', { style: 'gap:8px' }, h('b', null, `Nível ${S.nivel}`), barra('var(--el)', S.xp, xpProx(S), 'XP'), h('div.nums', null, h('div', null, h('b', null, String(defesa(S))), 'defesa'), h('div', null, h('b', null, String(S.ouro)), 'ouro'), h('div', null, h('b', null, String(S.pontos)), 'pontos'))),
    sec('Atributos', S.pontos > 0 && h('p', null, `Você tem ${S.pontos} para gastar.`), h('div', null, Object.entries(ATTRS).map(([k, [n, ds]]) => h('div.attr', null, h('div', null, h('b', null, n), h('br'), h('small', null, ds)), h('div.v', null, h('em', null, sinal(mod(S, k))), h('b', null, String(atributo(S, k))),
      S.pontos > 0 && h('button.qd.pri', { type: 'button', 'aria-label': 'Aumentar ' + n, onclick: () => { const a = hpMax(S), m = mpMax(S); S.attrs[k]++; S.pontos--; S.hp += hpMax(S) - a; S.mp += mpMax(S) - m; pronto(); painel(); } }, '+')))))),
    S.passado && sec('Passado', h('p', null, S.passado))].filter(Boolean);
}
function pGrim() {
  return [h('div', { style: 'width:min(58vw,220px);margin:-6px auto -14px', svg: grimorio(S.folhas, corEl(S)) }), sec(`Magia de ${S.elemento}`, S.magias.length ? S.magias.map(m => h('div.cart', null, h('div.lin.fim', null, h('h3', null, m.n), h('b', null, `${custo(S, m)} mana`)), h('p', null, m.d), h('small', null, `${{ dano: 'Dano', cura: 'Cura', escudo: 'Escudo' }[m.t]}, poder ${m.poder}`),
    !S.combate && m.t === 'cura' && bt('Usar em mim', () => { const c = custo(S, m); if (S.mp < c) return toast('Mana insuficiente.'); S.mp -= c; S.hp += num(m.poder) + d(6) + mod(S, 'MAG'); pronto(); painel(); }, '.sec', { disabled: ocupado }))) : vazio('Nenhuma magia ainda.'), vazio('Novas páginas surgem quando você sobe de nível.'))];
}
function pDiario() {
  const M = { ativa: 'Em andamento', concluida: 'Concluída', falhou: 'Falhou' };
  return [sec('Mochila', S.itens.length ? S.itens.map((i, k) => h('div.cart', null, h('div.lin.fim', null, h('h3', null, i.n + (i.qtd > 1 ? ` ×${i.qtd}` : '')), i.eq && h('b', { style: 'color:var(--el)' }, 'Equipado')), i.d && h('p', null, i.d),
    h('small', null, [i.atk && `ataque +${i.atk}`, i.def && `defesa +${i.def}`, i.cura && `vida +${i.cura}`, i.mana && `mana +${i.mana}`, i.b && bonus(i.b)].filter(Boolean).join(', ')), !S.combate && (i.t === 'consumivel' ? bt('Usar', () => { toast(usarItem(S, k)); pronto(); painel(); }, '.sec', { disabled: ocupado }) : i.t !== 'outro' && bt(i.eq ? 'Guardar' : 'Equipar', () => { equipar(S, i); pronto(); painel(); }, '.sec', { disabled: ocupado })))) : vazio('Vazia.')),
  sec('Missões', S.missoes.length ? S.missoes.slice().reverse().map(m => h('div.cart', null, h('h3', null, m.n), h('p', null, m.d), h('small', null, M[m.s]))) : vazio('Nenhuma missão por enquanto.')),
  sec('Pessoas', S.npcs.length ? S.npcs.slice().reverse().map(n => h('div.cart', null, h('div.lin.fim', null, h('h3', null, n.n), h('small', null, `${n.rel > 60 ? 'Leal' : n.rel > 20 ? 'Amigável' : n.rel < -60 ? 'Inimigo' : n.rel < -20 ? 'Hostil' : 'Neutro'} (${n.rel})`)), h('p', null, n.d))) : vazio('Você ainda não conheceu ninguém.')),
  S.resumo && sec('Até aqui', h('p', null, S.resumo))].filter(Boolean);
}
let seq = 0;
const campo = (r, o, k, tipo = 'num', ops) => {
  const id = `f${++seq}`, on = e => { const x = e.target; if (tipo === 'ck') o[k] = x.checked; else if (tipo === 'num') { o[k] = num(x.value, num(o[k])); x.value = o[k]; } else if (tipo === 'dec') { o[k] = lim(parseFloat(x.value) || 1, 0, 20); } else o[k] = x.value; pronto(); };
  if (tipo === 'ck') return h('label.ck', null, h('input', { type: 'checkbox', checked: !!o[k], onchange: on }), r);
  const v = o[k] ?? '';
  return h('label', { htmlFor: id }, r, tipo === 'sel' ? h('select', { id, onchange: on }, ops.map(([a, b]) => h('option', { value: a, selected: String(a) === String(v) }, b))) : tipo === 'area' ? h('textarea', { id, value: v, rows: ops || 3, onchange: on }) : h('input', { id, value: v, type: tipo === 'num' ? 'number' : 'text', inputMode: tipo === 'num' ? 'numeric' : null, onchange: on }));
};
const grade = (n, ...f) => h('div.' + n, null, ...f);
const dobra = (t, ...f) => h('details.ed', { open: abertos.has(t), ontoggle: e => e.target.open ? abertos.add(t) : abertos.delete(t) }, h('summary', null, t), h('div.pilha', null, ...f));
const abertos = new Set();
const listaEd = (t, L, novo, campos) => dobra(t, L.map((o, i) => h('details.ed', { open: o === aberto }, h('summary', null, o.n || 'Sem nome'), h('div.pilha', null, ...campos(o), certeza('Remover', () => { L.splice(i, 1); pronto(); painel(); }, '.sec.perigo')))), bt('Adicionar', () => { L.push(aberto = novo()); pronto(); painel(); }, '.sec'));
let aberto = null;
function pAdmin() {
  if (ocupado) return [h('h2', null, 'Administrador'), h('p', null, 'O narrador está escrevendo. O painel abre assim que ele terminar.'), bt('Atualizar', () => painel(), '.sec')];
  const max = { get hp() { return hpMax(S); }, set hp(v) { S.hpBonus += v - hpMax(S); }, get mp() { return mpMax(S); }, set mp(v) { S.mpBonus += v - mpMax(S); } }, A = S.adm;
  for (const i of S.itens) i.b ||= {};
  return [h('div.pilha', { style: 'gap:8px' }, h('h2', null, 'Administrador'), h('p', null, 'Você manda em tudo aqui. As mudanças valem na hora e o narrador as respeita.')),
    h('div.acoes', null, bt('Curar tudo', () => { S.hp = hpMax(S); S.mp = mpMax(S); pronto(); painel(); toast('Vida e mana cheias.'); }), bt('Subir 1 nível', () => { ganharXp(S, xpProx(S) - S.xp); pronto(); painel(); toast(`Nível ${S.nivel}. +3 pontos.`); }), bt('+100 de ouro', () => { S.ouro += 100; pronto(); painel(); }), bt('+5 pontos', () => { S.pontos += 5; pronto(); painel(); }),
      S.combate && bt('Vencer a luta', () => { S.combate.inimigos.forEach(i => i.hp = 0); const c = S.combate, f = encerrar(S, 'vitoria'); enviar({ k: 'fim', a: f.t, nota: f.nota, luta: c.log, antes: c.antes, ganhos: [`+${f.xp} XP`] }); })),
    h('div.pilha', { style: 'gap:10px' },
      dobra('Poderes', campo('Imortal: a vida nunca chega a zero', A, 'imortal', 'ck'), campo('Mana infinita', A, 'manaInf', 'ck'), campo('Todo teste dá certo', A, 'sempre', 'ck'), campo('Força dos inimigos', A, 'dif', 'sel', [[0.5, 'Fraca'], [1, 'Normal'], [1.5, 'Forte'], [2.5, 'Brutal']])),
      dobra('Personagem', campo('Nome', S, 'nome', 'txt'), grade('duas', campo('Raça', S, 'raca', 'txt'), campo('Classe', S, 'classe', 'txt'), campo('Magia', S, 'elemento', 'txt'), campo('Origem', S, 'origem', 'txt')), campo('Folhas do grimório', S, 'folhas', 'sel', FOLHAS.map(f => [f.n, f.t])), campo('Poderes da raça', S, 'racaD', 'area', 2), campo('Poderes da classe', S, 'classeD', 'area', 2), campo('Passado e personalidade', S, 'passado', 'area')),
      dobra('Números', grade('tres', campo('Nível', S, 'nivel'), campo('XP', S, 'xp'), campo('Pontos', S, 'pontos')), grade('duas', campo('Vida', S, 'hp'), campo('Vida máxima', max, 'hp'), campo('Mana', S, 'mp'), campo('Mana máxima', max, 'mp')), campo('Ouro', S, 'ouro'), grade('duas', Object.entries(ATTRS).map(([k, [n]]) => campo(n, S.attrs, k)))),
      listaEd('Magias', S.magias, () => ({ n: 'Nova magia', d: '', t: 'dano', poder: 10, custo: 5 }), o => [campo('Nome', o, 'n', 'txt'), campo('Descrição', o, 'd', 'area', 2), campo('Tipo', o, 't', 'sel', [['dano', 'Dano'], ['cura', 'Cura'], ['escudo', 'Escudo']]), grade('duas', campo('Poder', o, 'poder'), campo('Custo', o, 'custo'))]),
      listaEd('Itens', S.itens, () => ({ n: 'Novo item', d: '', t: 'arma', atk: 0, def: 0, cura: 0, mana: 0, b: {}, qtd: 1, eq: false }), o => [campo('Nome', o, 'n', 'txt'), campo('Descrição', o, 'd', 'area', 2), grade('duas', campo('Tipo', o, 't', 'sel', [['arma', 'Arma'], ['armadura', 'Armadura'], ['acessorio', 'Acessório'], ['consumivel', 'Consumível'], ['outro', 'Outro']]), campo('Quantidade', o, 'qtd'), campo('Ataque', o, 'atk'), campo('Defesa', o, 'def'), campo('Cura vida', o, 'cura'), campo('Dá mana', o, 'mana')), h('b', null, 'Bônus quando equipado'), grade('tres', Object.entries(ATTRS).map(([k, [n]]) => campo(n, o.b, k)))]),
      S.combate && listaEd('Inimigos da luta', S.combate.inimigos, () => ({ n: 'Novo inimigo', tipo: 'mago', hp: 25, max: 25, atk: 3, def: 11, xp: 20 }), o => [campo('Nome', o, 'n', 'txt'), campo('Aparência', o, 'tipo', 'sel', TIPOS_INIMIGO.map(x => [x, x === 'demonio' ? 'demônio' : x])), grade('duas', campo('Vida', o, 'hp'), campo('Vida máxima', o, 'max'), campo('Ataque', o, 'atk'), campo('Defesa', o, 'def'), campo('XP', o, 'xp'))]),
      listaEd('Pessoas', S.npcs, () => ({ n: 'Nova pessoa', d: '', rel: 0 }), o => [campo('Nome', o, 'n', 'txt'), campo('Quem é', o, 'd', 'area', 2), campo('Relação com você (−100 a 100)', o, 'rel')]),
      listaEd('Missões', S.missoes, () => ({ n: 'Nova missão', d: '', s: 'ativa' }), o => [campo('Nome', o, 'n', 'txt'), campo('Objetivo', o, 'd', 'area', 2), campo('Situação', o, 's', 'sel', [['ativa', 'Em andamento'], ['concluida', 'Concluída'], ['falhou', 'Falhou']])]),
      dobra('História e mundo', campo('O mundo', S, 'mundo', 'area', 9), linhas('Regras que o narrador deve seguir (uma por linha)', 'diretrizes'), linhas('Fatos que ele lembra (um por linha)', 'fatos'), campo('Resumo até aqui', S, 'resumo', 'area', 6), grade('duas', campo('Lugar', S, 'local', 'txt'), campo('Momento', S, 'quando', 'txt')), campo('Paisagem no topo', S, 'cena', 'sel', CENAS.map(c => [c, c === 'ruinas' ? 'ruínas' : c]))),
      dobra('Narrador', campo('Tom da narração', A, 'tom', 'area', 2), campo('Tamanho dos textos', A, 'tam', 'sel', [['curta', 'Curtos'], ['media', 'Médios'], ['longa', 'Longos']]), ...(IA.noClaude() ? [campo('Qualidade da IA', A, 'ia', 'sel', [['rapida', 'Mais rápida'], ['equilibrada', 'Equilibrada'], ['caprichada', 'Caprichada (mais lenta, gasta mais)']])] :
        [h('label', { htmlFor: 'modelo' }, 'Modelo do Gemini', h('select', { id: 'modelo', onchange: e => Banco.por('modelo', e.target.value || null) }, ['', ...(Banco.ler('modelos2')?.l || [])].map(m => h('option', { value: m, selected: m === (Banco.ler('modelo') || '') }, m || 'Automático')))), IA.usado && vazio(`Última narração: ${IA.usado}.`), bt('Chave da IA', () => folha(...telaChave()), '.sec')])),
      dobra('Ficha completa em código', ...codigo()))];
}
const linhas = (r, k) => { const id = 'l-' + k; return h('label', { htmlFor: id }, r, h('textarea', { id, rows: 5, value: S[k].join('\n'), onchange: e => { S[k] = e.target.value.split('\n').map(x => x.trim()).filter(Boolean); pronto(); } })); };
function codigo() {
  const { combate, pend, ...r } = S, t = h('textarea', { id: 'cod', rows: 12, spellcheck: false, value: JSON.stringify(r, null, 1), 'aria-label': 'Ficha em JSON', style: 'font:14px/1.4 monospace' });
  return [vazio('Para quem quer mexer em tudo de uma vez.'), t, bt('Aplicar código', () => {
    try {
      const j = JSON.parse(t.value), novo = { ...clone(S), ...j, id: S.id, combate, pend, attrs: { ...S.attrs, ...j.attrs }, adm: { ...S.adm, ...j.adm } };
      for (const k of ['itens', 'magias', 'npcs', 'missoes', 'fatos', 'diretrizes', 'opcoes']) if (!Array.isArray(novo[k])) throw 0;
      for (const k of ['nivel', 'xp', 'pontos', 'hp', 'mp', 'ouro', 'hpBonus', 'mpBonus', 'turno']) novo[k] = num(novo[k], S[k]);
      for (const k in ATTRS) novo.attrs[k] = num(novo.attrs[k], S.attrs[k]);
      novo.nivel = Math.max(1, novo.nivel); novo.itens = novo.itens.map(limparItem); novo.magias = novo.magias.map(limparMagia); novo.visual = { ...S.visual, ...j.visual }; hpMax(novo);
      saves = saves.map(x => x.id === S.id ? novo : x); S = novo; pronto(); painel(); toast('Código aplicado.');
    } catch { toast('O código tem um erro; nada mudou.'); }
  }, '.sec')];
}

/* ---------- app Android: botão voltar e avisos ---------- */
window.jogoApp = {
  aviso: m => toast(m),
  voltar() {
    if (document.getElementById('folha')) { fecha(); return true; }
    if (tela === 'criar') { if (C.passo) { C.passo--; passo(); } else inicio(); return true; }
    if (tela === 'jogo') { if (aba !== 'hist') ir('hist'); else if (ocupado) toast('Espere o narrador terminar.'); else inicio(); return true; }
    return false;
  },
};

/* ---------- partida ---------- */
addEventListener('online', () => Banco.escoar());
async function partida(d0) {
  await Banco.abrir();
  if (d0?.C) return criar(d0.C);
  await inicio(); const s = d0?.id && saves?.find(x => x.id === d0.id);
  if (s) { await abrir(s); if (d0.rascunho || d0.modo) { rascunho = d0.rascunho || ''; modo = d0.modo || 'acao'; } if (d0.aba) ir(d0.aba); }
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ C, id: S?.id, aba, modo, rascunho }));
if (hot?.ready) hot.ready(partida); else partida(hot?.data);
}
