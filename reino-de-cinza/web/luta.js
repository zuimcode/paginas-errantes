// Luta por turnos: botões e animação do que as regras decidiram.
const espera = ms => new Promise(r => setTimeout(r, Banco.ler('rapido') ? ms * .45 : ms));
let agindo = false, menu = '', msg = '';
function lutaMede() { const L = J.luta, dt = innerWidth > innerHeight && innerHeight <= 560; L.larg = dt ? Math.round(J.vw * .56) : J.vw; L.alt = dt ? J.vh : Math.round(J.vh * .53); L.fundo = null; const e = $('luta'); if (e) e.style.top = dt ? 0 : L.alt * J.esc + 'px'; }
function comecarLuta(e) {
  const viz = [...new Set(J.m.ini.map(i => i.tipo))].filter(t => t !== e.tipo && W.inimigos[t] && !W.inimigos[t].chefe); pausar(true); Som.toca('luta');
  J.luta = { ...criarLuta(W, S, e.tipo, viz), origem: e, an: {}, eu: {}, fx: [], abre: 1, alvo: 0 }; agindo = false; menu = ''; msg = `${J.luta.ini.map(i => i.n).join(', ')} ${J.luta.ini.length > 1 ? 'aparecem' : 'aparece'}!`; hud(); $('letreiro')?.remove(); $('toast')?.remove(); if ($('acao')) $('acao').hidden = true; ui.append(h('div', { id: 'luta' })); lutaMede(); lutaTela();
}
function lutaTela() {
  const e = $('luta'), L = J.luta; if (!e || !L) return; if (!(L.ini[L.alvo]?.hp > 0)) L.alvo = Math.max(0, L.ini.findIndex(i => i.hp > 0)); const al = L.ini[L.alvo], arma = S.itens.find(i => i.eq && i.t === 'arma'), T = { dano: 'dano', area: 'todos', cura: 'cura', escudo: 'escudo' }; let bts;
  if (menu === 'fim') bts = [bt('Continuar', L.sair, '.pri')];
  else if (menu === 'magia') bts = [...S.magias.map((m, i) => bt([m.n, h('small', null, `${custo(S, m)} mana, ${T[m.t]} ${m.poder}`)], () => vez({ k: 'magia', i }), '', { disabled: agindo || S.mp < custo(S, m) })), bt('Voltar', () => { menu = ''; lutaTela(); }, '.sec')];
  else if (menu === 'item') bts = [...S.itens.map((x, i) => x.t === 'consumivel' && bt([`${x.n} ×${x.qtd}`, h('small', null, efeitos(x))], () => vez({ k: 'item', i }), '', { disabled: agindo })).filter(Boolean), bt('Voltar', () => { menu = ''; lutaTela(); }, '.sec')];
  else bts = [bt(['Atacar', h('small', null, `${arma?.n || 'Punhos'} em ${al.n}`)], () => vez({ k: 'atacar' }), '.pri', { disabled: agindo }), bt('Magias', () => { menu = 'magia'; lutaTela(); }, '', { disabled: agindo }), bt('Itens', () => { menu = 'item'; lutaTela(); }, '', { disabled: agindo || !S.itens.some(i => i.t === 'consumivel') }), bt(['Defender', h('small', null, 'recupera mana')], () => vez({ k: 'defender' }), '', { disabled: agindo }), bt('Fugir', () => vez({ k: 'fugir' }), '.sec', { disabled: agindo })];
  e.replaceChildren(h('div.bs', null, barra('var(--vida)', L.eu.hp ?? S.hp, hpMax(S), 'Vida'), barra('var(--mana)', S.mp, mpMax(S), 'Mana')), h('div.msg', { 'aria-live': 'polite', style: 'white-space:pre-line' }, msg), h('div.bts', null, bts), menu !== 'fim' && h('button.sec', { type: 'button', style: 'font-size:18px;min-height:44px;color:var(--fraco)', disabled: agindo, onclick: () => { L.ini.forEach(i => i.hp = 0); fimLuta('vitoria'); } }, 'Admin: vencer agora') || '');
}
function tocarLuta(e) { if (agindo) return; const L = J.luta, x = e.clientX / J.esc, y = e.clientY / J.esc; let m = -1, md = 40; L.ini.forEach((i, k) => { if (i.hp <= 0) return; const p = J.posIni(k), q = Math.hypot(p.x - x, p.y - p.h / 2 - y); if (q < Math.max(md, 0) || (Math.abs(p.x - x) < p.w / 2 && y < p.y && y > p.y - p.h && q < 60)) { md = q; m = k; } }); if (m >= 0) { L.alvo = m; lutaTela(); } }
const numero = (t, x, y, cl = '') => { const e = h('div.dano' + cl, { style: `left:${lim(x * J.esc, 34, innerWidth - 34)}px;top:${Math.max(30, y * J.esc)}px` }, t); ui.append(e); setTimeout(() => e.remove(), 950); };
async function vez(a) {
  const L = J.luta; if (agindo || !L) return; agindo = true; L.eu.hp = S.hp; L.ini.forEach((i, k) => { (L.an[k] ||= {}).hp = i.hp; L.an[k].vivo = i.hp > 0; }); const cargas = L.ini.map(i => i.carga), r = rodada(S, L, { ...a, alvo: L.alvo }); if (!r) { agindo = false; toast('Mana insuficiente.'); return; }
  const novas = L.ini.map(i => i.carga); L.ini.forEach((i, k) => i.carga = cargas[k]); menu = ''; const diz = t => { msg = t; lutaTela(); }, eu = J.posEu(), cor = corEl(S.elemento), dic = k => J.posIni(k);
  for (const e of r.ev) {
    if (J.luta !== L) return; if (e.q === 'eu') {
      if (e.t === 'age') { diz(`${S.nome}: ${e.n}!`); if (e.como === 'corpo') { L.eu.av = .33; await espera(150); } else { L.eu.br = .12; Som.toca('magia'); J.estouro(eu.x, eu.y - 30, cor, 10); const v = r.ev.filter(x => x.q === 'eu' && x.k != null); if (e.como === 'magia' && v.length) { for (const x of v) { const p = dic(x.k); L.fx.push({ k: 'bola', x: eu.x + 14, y: eu.y - 26, X: p.x, Y: p.y - p.h / 2, c: cor, t: 0, d: Banco.ler('rapido') ? .16 : .32 }); } await espera(330); } else await espera(260); } }
      else if (e.t === 'dano') { const p = dic(e.k), n = L.an[e.k]; n.br = .14; n.hp = e.hp; n.vivo = e.hp > 0; Som.toca('golpe'); J.estouro(p.x, p.y - p.h / 2, e.el ? cor : '#fff3c0', e.crit ? 24 : 12); numero(e.n, p.x, p.y - p.h - 8, e.crit ? '.crit' : ''); if (e.crit) L.treme = .25; diz(`${L.ini[e.k].n} perdeu ${e.n} de vida.${e.fraco ? ' É o ponto fraco!' : ''}${e.crit ? ' Golpe crítico!' : ''}${e.hp ? '' : ' Caiu!'}`); await espera(r.ev.filter(x => x.t === 'dano' && x.q === 'eu').length > 1 ? 260 : 560); }
      else if (e.t === 'erro') { const p = dic(e.k); Som.toca('erro'); numero('errou', p.x, p.y - p.h - 4); diz(`${L.ini[e.k].n} desviou.`); await espera(480); }
      else if (e.t === 'cura') { L.eu.hp = e.hp; Som.toca('cura'); J.estouro(eu.x, eu.y - 26, '#8ff0a0', 14); if (e.n) numero('+' + e.n, eu.x, eu.y - 66, '.cura'); diz([e.n && `+${e.n} de vida`, e.m && `+${e.m} de mana`].filter(Boolean).join(', ') || 'Nada mudou.'); await espera(520); }
      else if (e.t === 'escudo') { Som.toca('cura'); diz(`Um escudo absorve até ${e.n} de dano.`); await espera(560); } else if (e.t === 'defende') { diz(`Você se protege e recupera ${e.n} de mana.`); await espera(420); }
      else if (e.t === 'foge') { diz(e.ok ? 'Você escapou!' : e.chefe ? 'Não dá para fugir de um chefe!' : 'A fuga falhou!'); await espera(600); }
    } else {
      const n = L.an[e.k], nome = L.ini[e.k].n; if (e.t === 'prepara') { L.ini[e.k].carga = 2; n.br = .2; Som.toca('erro'); diz(`${nome} prepara ${e.n}. Defenda-se!`); await espera(850); continue; } L.ini[e.k].carga = novas[e.k]; n.av = .33; await espera(170);
      if (e.t === 'erro') { Som.toca('erro'); numero('errou', eu.x, eu.y - 62); diz(`${nome} errou.`); await espera(420); } else { L.eu.hp = e.hp; L.eu.br = .14; L.treme = e.forte || e.crit ? .4 : .15; Som.toca('dano'); J.estouro(eu.x, eu.y - 26, '#e0525c', 10); numero('−' + (e.n - e.abs), eu.x, eu.y - 62, '.meu'); diz(`${nome}${e.forte ? ` usa ${e.forte}!` : ' acertou:'} ${e.n} de dano${e.abs ? `, ${e.abs} no escudo` : ''}.`); await espera(560); }
    }
  }
  if (J.luta !== L) return; L.ini.forEach((i, k) => { i.carga = novas[k]; L.an[k].vivo = false; }); L.eu.hp = null; agindo = false; r.fim ? fimLuta(r.fim) : lutaTela();
}
function fimLuta(fim) {
  const L = J.luta, e = L.origem; L.eu.hp = null; agindo = false; menu = 'fim'; Object.values(L.an).forEach(a => a.vivo = false);
  if (fim === 'vitoria') { const antes = Object.keys(W.missoes).filter(k => cumprida(W, S, k)), r = espolio(W, S, L); if (e.x != null) e.morto = e.b.chefe ? 1e9 : 80; Som.toca(r.niveis ? 'nivel' : 'bau'); const nova = Object.keys(W.missoes).find(k => cumprida(W, S, k) && !antes.includes(k)); msg = `Vitória! +${r.xp} XP, +${r.ouro} de ouro${r.itens.length ? ', ' + r.itens.join(', ') : ''}.${r.niveis ? `\nVocê chegou ao nível ${S.nivel}! +${r.niveis * 3} pontos.` : ''}${r.magias.length ? `\nNova magia: ${r.magias.join(', ')}.` : ''}`; L.sair = () => { sairLuta(); if (nova) avisoMissao(nova); }; }
  else if (fim === 'fuga') { S.escudo = 0; L.sair = sairLuta; return sairLuta(); }
  else { S.escudo = 0; const p = Math.round(S.ouro * .1); S.ouro -= p; S.hp = Math.ceil(hpMax(S) * .6); S.mp = Math.ceil(mpMax(S) * .6); L.eu.hp = 0; msg = `Você caiu. Alguém carregou você até um lugar seguro.${p ? ` Perdeu ${p} de ouro.` : ''}`; L.sair = () => { sairLuta(); const c = S.casa; if (c && W.mapas[c.mapa]) irPara(c.mapa, c.x / 16 | 0, c.y / 16 | 0); else irPara(W.mapas.vila ? 'vila' : Object.keys(W.mapas)[0]); }; }
  salvar(); lutaTela();
}
function sairLuta() { const e = J.luta?.origem; J.luta = null; $('luta')?.remove(); document.querySelectorAll('.dano').forEach(x => x.remove()); J.livre = 2.5; J.fade = .7; if (e?.b?.chefe && S.chefes[e.tipo]) J.ini = J.ini.filter(i => i !== e); pausar(false); salvar(); hud(); }
