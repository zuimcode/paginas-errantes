// Torre infinita: um andar por vez, gerado na hora, chefe a cada dez e ventos que mudam as regras.
// Cair aqui só encerra a subida: a mochila e o ouro ficam.
{
  const D = DADOS, v = (n, d, desde, ef = '', o = {}) => ({ n, d, desde, ef, vida: 1, dano: 1, vel: 1, qtd: 1, tam: 1, xp: 1, ouro: 1, ...o });
  Object.assign(D.regras, { torreParada: 10, torreNivel: 1, torrePremio: 1, torreFolego: 30, torreRapido: 6, torreSalto: 10 });
  D.ventos = {
    pressa: v('Vento apressado', 'As criaturas correm mais.', 2, '', { vel: 1.35, xp: 1.1 }), couro: v('Capa grossa', 'As criaturas aguentam mais.', 2, '', { vida: 1.5, xp: 1.2 }), multidao: v('Casa cheia', 'Muito mais criaturas, um pouco mais fracas.', 3, '', { qtd: 1.7, vida: .75 }),
    furia: v('Tinta fervendo', 'Os golpes delas doem mais, mas elas caem mais rápido.', 4, '', { dano: 1.35, vida: .75, xp: 1.15 }), gigantes: v('Andar dos grandes', 'Poucas criaturas, todas enormes.', 6, '', { qtd: .5, vida: 2.1, dano: 1.15, tam: 1.6, vel: .85, xp: 1.8, ouro: 1.5 }),
    nevoa: v('Neblina de papel', 'Só dá para ver bem de perto.', 8, 'nevoa', { xp: 1.15 }), chuva: v('Goteiras', 'Tinta quente pinga do teto.', 11, 'chuva', { xp: 1.15 }), ecos: v('Ecos', 'Quem cai solta um último anel de tinta.', 14, 'ecos', { xp: 1.15 }),
    relogio: v('Contra o relógio', 'Termine em 45 segundos e um baú extra aparece.', 5, 'relogio'), seca: v('Ar seco', 'A mana volta pela metade.', 17, 'seca', { xp: 1.15 }), ferida: v('Página rasgada', 'As curas valem a metade.', 21, 'ferida', { xp: 1.2 }), ouro: v('Andar do tesoureiro', 'Muito mais ouro.', 5, '', { ouro: 3 }),
  };
  const p = (n, andar, ouro, rar, o = {}) => ({ n, andar, ouro, rar, ovo: '', conj: '', mat: '', q: 0, ...o });
  D.premiosTorre = {
    a10: p('Primeiro patamar', 10, 2, 2), a20: p('Vista da vila', 20, 2, 2, { ovo: 'comum' }), a30: p('Acima das árvores', 30, 3, 3), a50: p('Meia centena', 50, 5, 3, { ovo: 'mitico' }), a75: p('', 70, 5, 4), a100: p('Cem andares', 100, 10, 4, { ovo: 'mitico', mat: 'estelita', q: 20 }),
    a150: p('Ar rarefeito', 150, 12, 4, { conj: 'sim' }), a200: p('Acima das nuvens', 200, 15, 4, { conj: 'sim', ovo: 'mitico' }), a300: p('Onde o céu é papel', 300, 20, 4, { conj: 'sim', mat: 'fio', q: 3 }), a400: p('A letra miúda', 400, 25, 4, { conj: 'sim', mat: 'fio', q: 4 }), a500: p('O teto do mundo', 500, 40, 4, { conj: 'sim', ovo: 'mitico', mat: 'fio', q: 8 }),
  };
  D.premiosTorre.a75.n = 'Setenta degraus';
  D.inimigos.zelador = { n: 'Zelador da Torre', arte: 'zelador', escala: 2.4, chefe: true, cor: '#c98a2e', vida: 58, dano: 1.2, vel: 36, mov: 'orbita', mat: '', fases: [
    { ate: 1, at: [{ t: 'leque', n: 7, v: 70, cd: 1.7, abre: 1.2 }, { t: 'riscos', n: 4, cd: 3.4 }] },
    { ate: .66, at: [{ t: 'espiral', n: 3, v: 60, cd: .24, giro: .3 }, { t: 'cerco', n: 9, cd: 3.2 }, { t: 'investida', n: 1, v: 200, cd: 5 }] },
    { ate: .33, at: [{ t: 'riscos', n: 6, cd: 2.4 }, { t: 'anel', n: 16, v: 60, cd: 1.5 }, { t: 'mira', n: 4, v: 95, cd: 1.9 }] }] };
}
const EF_VENTO = [['', 'Só os números'], ['nevoa', 'Neblina'], ['chuva', 'Goteiras de tinta'], ['ecos', 'Anel ao cair'], ['relogio', 'Baú por rapidez'], ['seca', 'Mana mais lenta'], ['ferida', 'Cura pela metade']];
Object.assign(SPR, {
  zelador: g('....ccc ...cwww ..ccwee ..cwwww ..ccwww ...cccc ..xbbbb .bbbbbb bblbbbc bblbbbb bb.bbbc bb.bbbb cc.sbbb cc.sbbs ...ssss ...xx.. ..xxx..', '#ffe9a0'),
  andartorre: g('...bb ..bbb .bbbb bbbbb .xsss .xsww .xsss .xsss .xsxx .xsxx', '#ffd76a'),
});
const nvAndar = f => Math.max(1, Math.round((f + f * f * .008) * W.regras.torreNivel)), eChefeTorre = f => f % 10 === 0;
const paradas = () => W.regras.torreParada; // de quantos em quantos andares dá para voltar
// Quem já é forte não precisa subir desde o térreo: as paradas com criaturas até metade do seu nível ficam abertas.
function inicioTorre() { const p = paradas(), l = [1]; for (let f = p + 1; f <= 5000; f += p) if (S.torre.rec >= f - 1 || nvAndar(f) <= S.nivel / 2 || S.adm.tudo && f <= 501) l.push(f); else break; return l; }
function chefesTorre() { const fora = new Set([...Object.values(W.mundiais || {}).map(m => m.ini), 'duelista', 'zelador', 'revisor']); return Object.keys(W.inimigos).filter(k => W.inimigos[k].chefe && !fora.has(k) && !W.inimigos[k].exp).sort((a, b) => W.inimigos[a].vida - W.inimigos[b].vida || (a < b ? -1 : 1)); }
function ventosDe(f, R) { if (f < 2 || eChefeTorre(f) && f < 60) return []; const l = Object.keys(W.ventos).filter(k => W.ventos[k].desde <= f && !(eChefeTorre(f) && ['relogio', 'multidao', 'gigantes'].includes(k))), n = eChefeTorre(f) ? 1 : f >= 250 ? 3 : f >= 100 ? 2 : 1, o = []; while (o.length < n && l.length) o.push(...l.splice(R() * l.length | 0, 1)); return o; }
// Quem limpa o andar dentro da meta pode saltar vários de uma vez. O tempo cresce com as ondas e, no andar de chefe, vale por duas.
const metaTorre = o => W.regras.torreSalto > 1 ? W.regras.torreRapido * (eChefeTorre(o.f) ? 2 : o.ondas) : 0;
function salaTorre(f) {
  const s = Math.random() * 1e9 | 0, R = sorte(s), temas = Object.keys(W.masmorras).filter(k => !W.masmorras[k].final), id = temas[((f - 1) / 10 | 0) % temas.length], M = W.masmorras[id], chefe = eChefeTorre(f), aw = chefe ? 26 : 22 + (R() * 7 | 0), ah = chefe ? 21 : 17 + (R() * 5 | 0), w = aw + 8, h = ah + 8, x0 = 4, y0 = 4;
  const m = { tipo: 'masmorra', id, nv: nvAndar(f), w, h, t: new Uint8Array(w * h).fill(8), n: `Torre, andar ${f}`, cor: M, s, blocos: new Map(), baus: [] }, em = (x, y) => y * w + x;
  for (let y = y0 - 1; y <= y0 + ah; y++) for (let x = x0 - 1; x <= x0 + aw; x++) m.t[em(x, y)] = x < x0 || y < y0 || x === x0 + aw || y === y0 + ah ? 6 : 7;
  const cx = x0 + aw / 2, cy = y0 + ah / 2, poe = (x, y, a, b, t) => { for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const u = Math.round(x + i), v = Math.round(y + j); if (u > x0 && v > y0 && u < x0 + aw - 1 && v < y0 + ah - 1 && Math.hypot(u - cx, v - (y0 + ah - 3)) > 3 && Math.hypot(u - cx, v - cy) > 2.5) m.t[em(u, v)] = t; } };
  const jeito = R() * 7 | 0, t = R() < .5 ? 6 : 3; // seis plantas e o salão aberto
  if (jeito === 1) for (const [a, b] of [[.22, .28], [.72, .28], [.22, .66], [.72, .66]]) poe(x0 + aw * a, y0 + ah * b, 2, 2, t);
  if (jeito === 2) for (const a of [.2, .5, .78]) for (const b of [.25, .68]) poe(x0 + aw * a, y0 + ah * b, 2, 1, 6);
  if (jeito === 3) { poe(x0 + 3, cy, aw * .25, 2, 3); poe(x0 + aw * .72, cy, aw * .25, 2, 3); }
  if (jeito === 4) for (let i = 0; i < 9; i++) poe(x0 + 2 + R() * (aw - 5), y0 + 2 + R() * (ah - 5), 1 + (R() * 2 | 0), 1 + (R() * 2 | 0), t);
  if (jeito === 5) for (let i = 0; i < 40; i++) { const a = i * TAU / 40; if (i % 10 > 3) poe(cx + Math.cos(a) * aw * .3, cy + Math.sin(a) * ah * .32, 1, 1, 3); }
  if (jeito === 6) { poe(x0 + aw * .3, y0 + 3, 1, ah * .4, 6); poe(x0 + aw * .7, y0 + ah * .5, 1, ah * .4, 6); }
  const sala = { x: x0, y: y0, w: aw, h: ah, viu: true, nasceu: true }; m.salas = [sala]; m.ini = { x: cx * T, y: (y0 + ah - 2.5) * T };
  m.torre = { f, mods: ventosDe(f, R), onda: 0, ondas: chefe ? 1 : f < 5 ? 1 : f < 60 ? 2 : 3, espera: 1.3, t: 0, limpo: false, sala, gota: 2 }; return m;
}
const ventos = () => (J.m?.torre?.mods || []).map(k => W.ventos[k]).filter(Boolean), temVento = ef => ventos().some(v => v.ef === ef);
function irAndar(f) {
  const v = voltaMundo(), p0 = J.p, m = salaTorre(f); limpaCena(); J.m = m; J.p = Object.assign(novoP(m.ini.x, m.ini.y), { cd: p0.cd, cova: p0.cova, lado: 'cima' }); J.dentro = { volta: v }; J.gente = []; J.npcs = []; J.soltos = []; for (const a of S.miss.at) delete a.pt; J.cam = null; J.mapaImg = null; J.r.voltou = false;
  Som.toca('rasgo'); letreiro(eChefeTorre(f) ? `Andar ${f}: chefe` : `Andar ${f}`, ventos().map(v => v.n).join(' + ') || `Nível ${m.nv}`); if (ventos().length) toast(ventos().map(v => `${v.n}: ${v.d}`).join(' ')); hudTudo();
}
function nasceTorre(tipo, x, y, o = {}, k = 1) {
  const m = J.m, e = criarIni(tipo, x, y, m.nv, { sala: m.torre.sala, nasce: .9, ...o }); if (!e) return; const M = ventos().reduce((a, v) => { for (const c in a) a[c] *= num(v[c], 1); return a; }, { vida: k, dano: 1, vel: 1, tam: 1, xp: 1, ouro: 1 });
  e.b = { ...e.b, vel: e.b.vel * M.vel, dano: e.b.dano * M.dano }; e.hp = e.max = Math.max(1, Math.round(e.max * M.vida)); if (!e.chefe) { e.esc *= M.tam; e.r *= Math.sqrt(M.tam); } e.peso = M.xp; e.maisOuro = M.ouro; return e;
}
function ondaTorre() {
  const m = J.m, o = m.torre, s = o.sala, f = o.f; o.onda++; const lugar = perto => { for (let i = 0; i < 60; i++) { const x = (s.x + entre(1, s.w - 1)) * T, y = (s.y + entre(1, s.h - 1)) * T; if (!bateE(x, y, 9) && Math.hypot(x - J.p.x, y - J.p.y) > (perto || 80)) return { x, y }; } return { x: (s.x + s.w / 2) * T, y: (s.y + 3) * T }; };
  if (eChefeTorre(f)) { const l = chefesTorre(), x = (s.x + s.w / 2) * T, y = (s.y + s.h * .3) * T; nasceTorre(f % 50 === 0 && W.inimigos.zelador ? 'zelador' : l[(f / 10 - 1 - Math.floor(f / 50)) % l.length], x, y); if (f % 100 === 0) { const q = lugar(); nasceTorre(l[(f / 100 * 5) % l.length], q.x, q.y, {}, .45); } Som.toca('chefe'); return; }
  const M = W.masmorras[m.id], n = Math.max(2, Math.round((4 + Math.min(4, f / 12) + Math.random() * 2) * ventos().reduce((a, v) => a * v.qtd, 1))); for (let i = 0; i < n; i++) { const q = lugar(); nasceTorre(sorteio(M.bichos), q.x, q.y); }
  if (o.ondas > 1) toast(`Onda ${o.onda} de ${o.ondas}`);
}
function torrePasso(dt) {
  const m = J.m, o = m.torre; o.t += dt; if (o.limpo) return;
  if (temVento('chuva') && (o.gota -= dt) <= 0) { o.gota = 2.1; for (let i = 0; i < 3; i++) zona({ tipo: 'aviso', x: J.p.x + (i ? entre(-70, 70) : 0), y: J.p.y + (i ? entre(-70, 70) : 0), r: 17, dur: 1.15, atraso: i * .15, d: danoIni(m.nv) * .9, nv: m.nv, cor: VERMELHO }); }
  if (J.ini.some(e => !e.morto)) return; if ((o.espera -= dt) > 0) return; if (o.onda < o.ondas) { o.espera = .8; return ondaTorre(); } andarLimpo();
}
function andarLimpo() {
  const m = J.m, o = m.torre, s = o.sala, f = o.f, x = (s.x + s.w / 2) * T; o.limpo = true; J.t2 = []; J.zonas = J.zonas.filter(z => z.tipo !== 'aviso'); m.sobe = livre(x, (s.y + 2.5) * T); if (o.t <= metaTorre(o)) m.salta = livre(x - 46, (s.y + 2.5) * T); m.saida = livre(x + 62, (s.y + 2.5) * T); S.torre.rec = Math.max(S.torre.rec, f);
  if (f % 10 === 5 || temVento('relogio') && o.t < 45) { const q = livre(x - 96, (s.y + 3) * T); m.baus.push({ ...q, tipo: 'raro', sala: s }); toast(f % 10 === 5 ? 'Um baú apareceu.' : 'Rápido! Um baú extra apareceu.'); }
  curar(hpMax() * W.regras.torreFolego / 100); S.mp = Math.min(mpMax(), S.mp + mpMax() * W.regras.torreFolego / 100); Som.toca('nivel'); letreiro(m.salta ? 'Que rapidez!' : 'Andar vencido', m.salta ? `${segundosFinos(o.t)}. Você pode saltar ${W.regras.torreSalto} andares` : `A escada para o andar ${f + 1} desceu`); J.mapaImg = null; premioTorre(f); salvar();
}
function premioTorre(f) {
  if (f <= S.torre.pego || f % 10) return; const de = S.torre.pego; S.torre.pego = f; let ouro = 0; const itens = [], nv = Math.min(nvAndar(f), Math.max(cap(), S.nivel)), base = n => Math.round((3 + nvAndar(n) * 1.1) * 22 * W.regras.torrePremio * W.regras.ouro);
  for (let a = Math.floor(de / 10) * 10 + 10; a <= f; a += 10) { const P = Object.values(W.premiosTorre).find(p => p.andar === a), nvA = Math.min(nv, nvAndar(a)); ouro += base(a) * (P ? P.ouro : 2); if (a < f - 100 && !P) continue; const rar = P ? P.rar : Math.min(4, 2 + (a / 80 | 0)); if (rar >= 0 && a === f || P) itens.push(criarItem(nvA, { rar })); if (P?.ovo === 'comum') itens.push(criarOvo()); if (P?.ovo === 'mitico') itens.push(criarOvoMitico()); if (P?.conj === 'sim' || !P && a > 500 && a % 50 === 0) { const k = W.conjuntos[S.grim] ? S.grim : Object.keys(W.conjuntos)[0]; if (k) itens.push(criarConj(k, sorteio(Object.keys(PECAS)), Math.max(nvA, 1))); } if (P && W.materiais[P.mat] && P.q > 0) itens.push(criarMat(P.mat, P.q)); }
  const ess = essenciasAte(de, f); if (ess > 0) itens.push(criarMat('essencia', ess)); S.ouro += ouro; let fora = 0; for (const i of itens) if (!guardar(i)) { fora++; J.chao.push({ k: 'item', i, x: J.p.x + entre(-20, 20), y: J.p.y + entre(-14, 20), t: 0 }); }
  const P = Object.values(W.premiosTorre).find(p => p.andar === f); setTimeout(() => { if (J.vitrine || !S || J.pausa) return; pausar(true); telaPausa(h('h2', null, P?.n || `Andar ${f}`), h('p', null, `Você venceu o andar ${f} pela primeira vez.`), h('div.cart', null, h('p', null, `+${mil(ouro)} de ouro`), itens.map(i => h('div.lin', null, h('div.casa', { c: corItem(i) }, iconeItem(i)), nomeItem(i)))), fora ? h('p', null, `Sua mochila está cheia: ${fora} ficaram no chão, pegue antes de subir.`) : null, h('p.nota', null, `Agora você pode começar a subida no andar ${f + 1}.`), bt('Continuar', soltaPausa, '.pri')); }, 1500);
}
function torreMorte(e) { if (!J.m.torre) return; essenciaTorre(e); if (temVento('ecos') && !e.pouco) for (let i = 0; i < 9; i++) chuta({ ...e, chefe: false }, i * TAU / 9, 55); }
function caiuTorre() { const f = J.m.torre.f, p = paradas(); J.pausa = true; soltar(); $('hud') && ($('hud').hidden = true); const volta = Math.floor(S.torre.rec / p) * p + 1; salvarQueda(); telaPausa(h('h2', null, `Você caiu no andar ${f}`), h('p', null, 'A torre devolve quem cai, com tudo o que estava na mochila. Nada se perde aqui.'), h('p', null, `Recorde: ${S.torre.rec ? 'andar ' + S.torre.rec : 'nenhum andar ainda'}.`), h('div.lin', null, bt('Voltar à cidade', () => { deveVoltar(); irCidade(); pausar(false); salvar(); }, '.sec.cresce'), bt(`Tentar do ${volta}`, () => { deveVoltar(); irAndar(volta); pausar(false); }, '.pri.cresce'))); }
const deveVoltar = () => { S.hp = hpMax(); S.mp = mpMax(); J.p.morto = false; $('pausa')?.remove(); };
const segundosFinos = s => s.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' s';
const operacaoTorre = p => { const m = J.m; if (!m.torre || !m.sobe) return null; const a = dist(m.sobe, p), b = m.salta ? dist(m.salta, p) : 99, f = m.torre.f; if (b < 22 && b < a) return { r: `Saltar ao ${f + W.regras.torreSalto}`, k: 'saltar', q: m.salta }; return a < 22 ? { r: `Subir ao ${f + 1}`, k: 'subir', q: m.sobe } : null; };
function agirTorre(o) { if (o.k !== 'subir' && o.k !== 'saltar') return false; for (const c of J.chao) if (c.k === 'runa' && !c.fim) { c.fim = true; pegaRuna(c); } const de = J.m.torre.f, salto = o.k === 'saltar' ? W.regras.torreSalto : 1, f = de + salto; if (J.chao.some(c => c.k === 'item' && c.i.rar > 2)) toast('Os itens deixados no chão ficam para trás.'); irAndar(f); if (salto > 1) { S.torre.rec = Math.max(S.torre.rec, f - 1); const marco = Math.floor((f - 1) / 10) * 10; if (marco > de) premioTorre(marco); salvar(); } return true; }
function desenhaTorre(q, o) { // a torre some no alto da tela
  const D = J.des, r = (x, y, w, h, c) => { q.fillStyle = c; q.fillRect(o.x + x, o.y + y, w, h); }, P = '#8f97c4', S1 = '#6d74a3', L = '#c6cbea'; D.sombra(o.x, o.y + 10, 20);
  r(-17, -50, 34, 61, TINTA); r(-16, -49, 32, 59, P); r(-16, -49, 7, 59, L); r(9, -49, 7, 59, S1); for (let i = 0; i < 5; i++) { r(-16, -40 + i * 11, 32, 1, S1); r(-6 + (i % 2) * 7, -48 + i * 11, 1, 8, S1); }
  r(-20, -54, 40, 6, TINTA); r(-19, -53, 38, 4, L); for (let i = -19; i < 19; i += 9) { r(i - 1, -60, 8, 7, TINTA); r(i, -59, 6, 7, P); } r(-13, -78, 26, 24, TINTA); r(-12, -77, 24, 22, P); r(-12, -77, 5, 22, L); r(7, -77, 5, 22, S1); q.globalAlpha = .7; r(-13, -96, 26, 18, P); q.globalAlpha = .4; r(-13, -112, 26, 16, P); q.globalAlpha = .18; r(-13, -126, 26, 14, P); q.globalAlpha = 1;
  for (const [a, b] of [[-3, -72], [-3, -40]]) { r(a - 1, b - 1, 8, 11, TINTA); r(a, b, 6, 9, Math.sin(J.t * 2 + b) > -.6 ? '#ffd76a' : '#c98a2e'); } r(-8, -14, 16, 25, TINTA); r(-6, -12, 12, 22, '#3a3158'); const k = J.t * 20 % 22; q.globalAlpha = .6; r(-5, 9 - k, 10, 2, '#ffd76a'); q.globalAlpha = 1; D.rot(o.n, o.x, o.y + 20, '#fff');
}
function desenhaEscada(q) { umaEscada(q, J.m.sobe, 'Subir', '#ffe9a0', '#ffd76a', '#fff2c4'); if (J.m.salta) umaEscada(q, J.m.salta, `Saltar ${W.regras.torreSalto}`, '#a9f0ff', '#5fd0f0', '#e6fbff'); }
function umaEscada(q, s, nome, brilho, c1, c2) { if (!s) return; const D = J.des, r = (x, y, w, h, c) => { q.fillStyle = c; q.fillRect(s.x + x, s.y + y, w, h); }; D.sombra(s.x, s.y + 8, 15); q.globalAlpha = .25 + Math.sin(J.t * 4) * .08; r(-11, -60, 22, 66, brilho); q.globalAlpha = 1; for (let i = 0; i < 6; i++) { r(-12 + i, 4 - i * 6, 24 - 2 * i, 7, TINTA); r(-11 + i, 5 - i * 6, 22 - 2 * i, 4, i % 2 ? c1 : c2); } D.rot(nome, s.x, s.y - 38, brilho, 8); }
function telaTorre(q) { // neblina: escurece longe do personagem
  if (!temVento('nevoa')) return; const x = (J.p.x - J.camx) * J.R, y = (J.p.y - J.camy) * J.R, g1 = q.createRadialGradient(x, y, 46 * J.R, x, y, 128 * J.R); g1.addColorStop(0, 'rgba(214,218,236,0)'); g1.addColorStop(1, 'rgba(176,182,210,.96)'); q.fillStyle = g1; q.fillRect(0, 0, tela.width, tela.height);
}
// o relógio da torre fica no lugar da hora, no minimapa
function relogioTorre() { const e = $('hora'), o = J.m.torre; if (!e || !o) return; const meta = metaTorre(o), cor = o.t <= meta ? '#a9f0ff' : '#fbf7ea', t = `${o.t.toFixed(o.limpo ? 1 : 0)}${meta ? ' / ' + Math.round(meta) : ''} s`; if (e.dataset.t === t) return; e.dataset.t = t; e.replaceChildren(h('span', { style: `color:${cor}` }, t)); }
let andarEsc = 0;
SERV.torre = (de, paga, fim) => {
  if (!torreLivre()) return [h('p', null, 'Ninguém sabe quantos andares ela tem. A cada andar as criaturas ficam mais fortes, e a cada dez há um chefe.'), h('p.aviso', null, falta2(regraTv('tvTorre')))];
  const l = inicioTorre(), f = l.includes(andarEsc) ? andarEsc : l.at(-1), prox = Math.floor(S.torre.pego / 10) * 10 + 10, P = Object.values(W.premiosTorre).sort((a, b) => a.andar - b.andar).filter(p => p.andar > S.torre.pego).slice(0, 4), v = f <= 10 ? 1 : f;
  return [h('p', null, 'Ninguém sabe quantos andares ela tem. A cada andar as criaturas ficam mais fortes, e a cada dez há um chefe.'), h('div.cart', null, h('b', null, S.torre.rec ? `Recorde: andar ${mil(S.torre.rec)}` : 'Você ainda não venceu nenhum andar'), h('small', null, `Próximo prêmio no andar ${mil(prox)}. Cair aqui não custa ouro nem itens.`), metaTorre({ f: 1, ondas: 1 }) > 0 && h('small', null, `Limpe o andar dentro do tempo do minimapa para saltar ${W.regras.torreSalto} de uma vez. Os prêmios dos andares saltados vêm junto.`)),
    h('div.cart', null, h('h3', null, 'Começar de onde?'), h('div.lin', null, h('button', { type: 'button', disabled: l.indexOf(f) < 1, 'aria-label': 'Andar anterior', onclick: () => de(() => { andarEsc = l[l.indexOf(f) - 1]; }) }, '−'), h('div.cresce', { style: 'text-align:center' }, h('b', null, `Andar ${mil(f)}`), h('small', null, `Criaturas de nível ${mil(nvAndar(v))}${perigoso(nvAndar(v)) ? ', perigoso para você' : ''}`)), h('button', { type: 'button', disabled: l.at(-1) === f, 'aria-label': 'Próximo andar', onclick: () => de(() => { andarEsc = l[l.indexOf(f) + 1]; }) }, '+')), bt(`Subir do andar ${mil(f)}`, () => { fim(); irAndar(f); pausar(false); }, '.pri'), h('p.nota', null, `Há um ponto de volta a cada ${paradas()} andares vencidos. Andares com criaturas até metade do seu nível já ficam abertos.`)),
    P.length ? h('div.cart', null, h('h3', null, 'Prêmios à frente'), P.map(p => h('p', null, h('b', null, `Andar ${p.andar}: `), [`${p.n}`, p.rar >= 0 && `peça ${RARIDADES[p.rar][0].toLowerCase()}`, p.ovo === 'mitico' ? 'Ovo Mítico' : p.ovo && 'ovo', p.conj === 'sim' && 'peça mítica do seu grimório', W.materiais[p.mat] && p.q > 0 && `${p.q} ${W.materiais[p.mat].n}`].filter(Boolean).join(', ') + '.'))) : null];
};
const limparFichaTorre = (o, s) => { o.torre = { rec: Math.max(0, int(s.torre?.rec)), pego: Math.max(0, int(s.torre?.pego)) }; };
{ // títulos e aura da torre
  const z = Object.fromEntries(BONUS.map(([k]) => [k, 0])), t = (n, d, rar, q, b) => ({ n, d, rar, req: 'torre', q, req2: '', q2: 0, cor: '', ...z, ...b });
  MEDIDAS.torre = ['Andar da Torre infinita', n => `Vença o andar ${n} da Torre infinita`, () => S.torre?.rec];
  Object.assign(DADOS.titulos, { degrau: t('Degrau por Degrau', 'Parou para respirar só uma vez. Ou duas.', 1, 10, { vida: 5 }), inquilino: t('Inquilino da Torre', 'O zelador já guarda suas cartas.', 3, 100, { def: 12, vida: 10 }), vertigem: t('Sem Vertigem', 'Olhou para baixo e achou graça.', 4, 250, { dano: 14, crit: 4 }), teto: t('Quem Tocou o Teto', 'E deixou a marca dos dedos.', 5, 500, { dano: 22, vida: 22, xp: 15 }) });
}
