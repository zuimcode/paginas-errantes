// Raças: chances, bônus e a mecânica de cada uma. Os dados entram em DADOS, então o admin também muda tudo.
const BONUS = [['dano', 'dano'], ['vida', 'vida'], ['mana', 'mana'], ['def', 'defesa'], ['ritmo', 'velocidade de ataque'], ['vel', 'velocidade'], ['crit', 'chance de crítico'], ['xp', 'XP'], ['ouro', 'ouro'], ['sorte', 'sorte'], ['regen', 'recuperação de vida']];
// dom: a mecânica; forca multiplica o efeito dela; cd é a espera do poder ativo e dur a duração da forma, em segundos
const rc = (n, chance, rar, arte, pele, cor, b, d, cd = 0, dur = 0, voa = '') => ({ n, chance, rar, dom: arte, arte, pele, cor, d, forca: 1, cd, dur, voa, ...Object.fromEntries(BONUS.map(([k]) => [k, b[k] || 0])) });
DADOS.racas = {
  humano: rc('Humano', 24, 0, 'humano', '', '#d9a066', { xp: 10, ouro: 5, sorte: 5, dano: 5, vida: 5, mana: 5 }, 'Uma vez por luta, com pouca vida, junta forças e recupera 30% dela.'),
  goblin: rc('Goblin', 20, 0, 'goblin', '#7fae4a', '#7fae4a', { xp: 5, ouro: 10, sorte: 5, vel: 6 }, 'Às vezes pega material em dobro e paga 20% menos na Loja.'),
  anao: rc('Anão', 16, 0, 'anao', '', '#b5703c', { xp: 5, ouro: 5, sorte: 10, def: 20, vida: 8 }, 'A Forja cobra 25% menos, e o que você cria tem 20% de chance de sair uma raridade acima.'),
  orc: rc('Orc', 12, 2, 'orc', '#5f8f52', '#4f7f45', { xp: 20, ouro: 15, sorte: 10, vida: 12, dano: 6 }, 'Quanto menos vida, mais dano, até +50%. Derrotar um inimigo cura um pouco.'),
  elfo: rc('Elfo', 10, 2, 'elfo', '', '#5fc98a', { xp: 15, ouro: 10, sorte: 20, mana: 15, ritmo: 6 }, 'Magias 20% mais rápidas e com 20% mais alcance. A cada seis acertos seguidos, o próximo é crítico.'),
  druida: rc('Druida', 7, 2, 'druida', '', '#3f9a62', { xp: 15, ouro: 20, sorte: 15, vida: 8, mana: 10 }, 'Fora de luta a vida volta muito mais rápido. Seu pet fica 30% mais forte, e raízes prendem quem chega perto demais.'),
  elfonegro: rc('Elfo negro', 4.5, 3, 'elfonegro', '#75639c', '#75639c', { xp: 25, ouro: 25, sorte: 30, crit: 8, dano: 8, vel: 6 }, 'Poder: some nas sombras, e o primeiro golpe ao sair causa quatro vezes o dano. Também desvia de alguns golpes.', 16, 4),
  draconiano: rc('Draconiano', 3, 3, 'draconiano', '#c0603f', '#c0603f', { xp: 30, ouro: 40, sorte: 30, vida: 12, dano: 10, def: 10 }, 'Poder: um sopro em cone com o elemento do seu grimório. As escamas cortam 12% de todo dano.', 12, 1.2),
  anjo: rc('Anjo', 1.5, 4, 'anjo', '', '#ffe08a', { xp: 60, ouro: 45, sorte: 55, vida: 14, mana: 18, def: 10, regen: 50 }, 'Voa quando quiser. Lute para encher a barra e chamar uma chuva de luz, que fere os inimigos e cura você. Uma vez por masmorra, volta em vez de cair.', 0, 10, 'sim'),
  demonio: rc('Demônio', 1.5, 4, 'demonio', '#c4483f', '#c4483f', { xp: 50, ouro: 65, sorte: 45, dano: 16, crit: 6, vida: 8 }, 'Voa quando quiser. Lute para encher a barra. Na forma demoníaca, as magias gastam vida em vez de mana, o dano sobe 80% e cada golpe rouba vida. Almas dos derrotados prolongam a forma.', 0, 10, 'sim'),
  caido: rc('Anjo caído', .5, 5, 'caido', '#e2dbea', '#a98bff', { xp: 100, ouro: 100, sorte: 100, dano: 14, vida: 14, mana: 14, crit: 5, vel: 6 }, 'Voa quando quiser. Troca entre Luz, que cura e protege, e Trevas, que fere mais e rouba vida. Cada troca solta uma explosão. Com a barra cheia, vem o Eclipse: as duas formas juntas, uma asa de cada cor.', 5, 40, 'sim'),
};
const DOMS_RACA = [['', 'Nenhuma'], ...Object.entries(DADOS.racas).map(([k, r]) => [k, `A de ${r.n}`])], ARTES_RACA = Object.entries(DADOS.racas).map(([k, r]) => [k, r.n]);
const raridadeRaca = r => RARIDADES[r.rar] || ['Mítica', TXT_MITICO];
const PODER_RACA = { elfonegro: 'Sombra', draconiano: 'Sopro', anjo: 'Chuva de luz', demonio: 'Forma demoníaca', caido: 'Eclipse' }, CARREGA = new Set(['anjo', 'demonio', 'caido']);

/* contas */
const raca = () => W.racas[S?.raca] || null, dom = k => raca()?.dom === k, bonus = k => (1 + num(raca()?.[k]) / 100) * (1 + bonusConj(k) + bonusFera(k) + bonusMut(k) + bonusExtra(k) + bonusPet(k)) * almaX(k), forcaRaca = () => num(raca()?.forca, 1);
const podeVoar = () => raca()?.voa === 'sim' || !!fusao(), voaRaca = () => !!S.voo && podeVoar();
const novaR = () => ({ cd: 0, barra: 0, forma: '', t: 0, tique: 0, lado: 'luz', seq: 0, ts: 0, emboscada: 0, calmo: 0, juntou: false, voltou: false });
const trevas = () => dom('caido') && (J.r.forma === 'eclipse' || J.r.lado === 'trevas'), luzCaida = () => dom('caido') && (J.r.forma === 'eclipse' || J.r.lado === 'luz');
const danoRaca = () => { const f = forcaRaca(); return (dom('orc') ? 1 + .5 * f * (1 - lim(S.hp / hpMax(), 0, 1)) : 1) * (J.r.forma === 'demonio' ? 1 + .8 * f : J.r.forma === 'eclipse' ? 1 + .6 * f : trevas() ? 1 + .25 * f : 1) * (J.p?.furia > 0 ? 1.6 : 1); };
const preco = n => Math.max(1, Math.round(n * (1 - Math.min(.9, bonusEvento('feira'))) * (dom('goblin') ? .8 : 1))), custoReceita = r => { const k = dom('anao') ? .75 : 1, mae = maeDe(r.faz), k2 = mae ? Math.max(.4, k * (1 - efMae(mae, 1))) : k; return { ouro: Math.round(r.ouro * k * descOficina()), p: Object.fromEntries(Object.entries(r.p).map(([m, q]) => [m, Math.ceil(q * k2)])) }; };
const meuVisual = () => { const v = S.ver.raca && raca() ? { ...S.visual, raca: raca().arte, pele: !S.visual.tom && raca().pele || S.visual.pele, forma: J.r.forma || (dom('caido') ? J.r.lado : ''), voo: voaRaca() || ['anjo', 'demonio', 'eclipse'].includes(J.r.forma) } : S.visual, f = formaAlma(); const d = fusao(), z = d ? { ...v, voo: true, fusao: verFus(d) } : v; return f ? { ...z, alma: f } : z; };

/* acontecimentos da luta, chamados pelo motor */
function racaAntes(mult, o) { // multiplica o golpe que vai sair e diz se ele é crítico
  const r = J.r, x = { m: 1, crit: false }; if (o.fixo != null || o.quieto) return x;
  if (dom('elfo') && o.cor !== '#ff9a4a') { r.seq = J.t - r.ts > 2 ? 1 : r.seq + 1; r.ts = J.t; if (r.seq > 6) { x.crit = true; r.seq = 0; } }
  if (r.forma === 'sombra' || r.emboscada > 0) { if (r.forma === 'sombra') { r.forma = ''; r.emboscada = .12; } else r.emboscada = Math.min(r.emboscada, .12); x.m = 1 + 3 * forcaRaca(); }
  if (CARREGA.has(raca()?.dom) && (!r.forma) && r.barra < 1) { r.barra = Math.min(1, r.barra + Math.min(5, mult) / 110); if (r.barra >= 1) { Som.toca('nivel'); toast(`${PODER_RACA[raca().dom]}: pronto para usar!`); } }
  if (r.forma === 'demonio') curar(hpMax() * .005 * forcaRaca(), false); else if (trevas()) curar(hpMax() * .003 * forcaRaca(), false);
  return x;
}
function racaMorte(e) { if (dom('orc')) curar(hpMax() * .02 * forcaRaca(), false); if (J.r.forma === 'demonio') J.chao.push({ x: e.x, y: e.y, t: 0, k: 'alma' }); }
// Devolve o dano que sobra; 0 quando o golpe não pega.
function racaDefesa(d) {
  const p = J.p; d = defesaForma(d); if (dom('elfonegro') && Math.random() < .1 * forcaRaca()) { numero(p.x, p.y - 14, 'desviou', '#c9b6ff'); p.inv = .3; return 0; }
  if (dom('draconiano')) d *= Math.max(.1, 1 - .12 * forcaRaca()); if (p.escudo > 0) { const a = Math.min(p.escudo, d); p.escudo -= a; d -= a; numero(p.x, p.y - 14, 'escudo', '#efe6cf', .9); if (p.escudo <= 0) fimEscudo(); if (d <= 0) p.inv = .2; } return d;
}
function racaFerida() { const r = J.r; if (dom('humano') && !r.juntou && S.hp > 0 && S.hp < hpMax() * .25) { r.juntou = true; curar(hpMax() * .3 * forcaRaca()); zona({ tipo: 'onda', segue: true, r: 40, dur: .5, cor: '#ffd23f' }); toast('Você juntou forças e se recuperou.'); } }
function racaSalva() { if (!dom('anjo') || J.r.voltou || J.m.tipo !== 'masmorra') return false; J.r.voltou = true; S.hp = hpMax() * .5; J.p.inv = 2.5; zona({ tipo: 'onda', segue: true, r: 90, dur: .8, cor: '#fff2a8' }); J.t2 = []; Som.toca('cura'); toast('Suas asas seguraram a queda. Isso só acontece uma vez por masmorra.'); return true; }
function ganharEscudo(v, t) { J.p.escudo = Math.max(J.p.escudo || 0, v); J.p.escudoT = Math.max(J.p.escudoT || 0, t); }
function fimEscudo() { const p = J.p; p.escudo = p.escudoT = 0; if (p.estilhaca) { zona({ tipo: 'onda', x: p.x, y: p.y, r: 62, dur: .4, cor: '#efe6cf' }); ferirArea(p.x, p.y, 60, p.estilhaca, { empurra: 30 }); p.estilhaca = 0; } }

function racaPasso(dt) {
  const p = J.p, r = J.r, R = raca(); r.cd = Math.max(0, r.cd - dt); r.emboscada = Math.max(0, r.emboscada - dt); if (p.escudo > 0 && (p.escudoT -= dt) <= 0) fimEscudo();
  r.calmo = J.ini.some(e => !e.fora) ? 0 : r.calmo + dt; if (r.calmo > 3) r.juntou = false; if (!R) { r.forma = ''; return; }
  if (r.forma && (r.t -= dt) <= 0) { if (r.forma === 'sombra') r.emboscada = 1.5; else if (r.forma !== 'sopro') { r.barra = 0; toast('Sua forma voltou ao normal.'); } r.forma = ''; }
  const f = forcaRaca(), bate1 = (r.tique -= dt) <= 0;
  if (dom('druida')) { if (r.calmo > 0) S.hp = Math.min(hpMax(), S.hp + hpMax() * .03 * f * dt); for (const e of perto(p.x, p.y, 20)) if (!e.chefe && !(e.raiz > J.t) && !(e.nasce > 0)) { e.raiz = J.t + 6; e.tonto = Math.max(e.tonto, 1.6); ferir(e, .4 * f, { cor: '#8fd06a' }); zona({ tipo: 'raiz', x: e.x, y: e.y, r: e.r + 5, dur: 1.6, cor: '#5f8f45' }); } }
  if (r.forma === 'sopro') { for (; r.tique <= 0; r.tique += .045) { const g = r.mira + entre(-.42, .42), v = entre(150, 200), c = G().cor; J.t1.push({ x: p.x + Math.cos(r.mira) * 8, y: p.y - 3 + Math.sin(r.mira) * 8, vx: Math.cos(g) * v, vy: Math.sin(g) * v, r: 7, vida: .6, t: 0, fura: 6, d: .75 * f, cor: c, cores: [mistura(c, TINTA, .35), c, mistura(c, '#ffffff', .65)], forma: 'chama', efeito: elementoSopro, apaga: PERTO_ATQ.has(G().ataque), alto: tiroAlto(), hits: new Set() }); } return; }
  if (r.forma === 'anjo' && bate1) { r.tique = .45; curar(hpMax() * .025 * f, false); for (let i = 0; i < 3; i++) coluna(1.5 * f); }
  if (dom('caido')) {
    if (luzCaida()) S.hp = Math.min(hpMax(), S.hp + hpMax() * .012 * f * dt);
    if (bate1) { r.tique = r.forma ? .8 : 2; const a = alvo(170); if (a) { if (luzCaida()) coluna(1.2 * f, a); if (trevas()) for (const s of [-.5, .5]) tiro({ a: Math.atan2(a.y - p.y, a.x - p.x) + s, v: 130, d: .7 * f, vida: 1.6, r: 5, forma: 'estrela', guia: 6, cor: '#6a4fb0' }); } }
  }
}
function coluna(d, a) { const l = J.ini.filter(e => !e.fora && !e.morto && dist(e, J.p) < 160), e = a || sorteio(l); if (e) zona({ tipo: 'coluna', x: e.x, y: e.y, r: 18, dur: .5, pancada: d, cor: '#ffe27a' }); }
const elementoSopro = e => ({ eco: () => { e.frio = Math.max(e.frio, 2.5); }, corte() { }, lamina: () => { if (!e.chefe) e.tonto = Math.max(e.tonto || 0, .3); }, costela: () => { if (!e.chefe) { const a = Math.atan2(e.y - J.p.y, e.x - J.p.x); e.kx += Math.cos(a) * 60; e.ky += Math.sin(a) * 60; } }, raio: () => { e.fogo = Math.max(e.fogo, 3); }, estrela: () => { if (!e.chefe) e.tonto = Math.max(e.tonto, .5); }, letra: () => { Math.random() < .5 ? e.fogo = Math.max(e.fogo, 3) : e.frio = Math.max(e.frio, 2.5); } })[BASE_ATQ[G().ataque] || G().ataque]?.();

/* voo: ligado e desligado quando quiser, com as mesmas regras do dragão */
function voar() { if (J.pausa || J.p.morto || !podeVoar()) return; S.voo = !S.voo; if (S.voo) S.monta = false; Som.toca('ok'); faisca(J.p.x, J.p.y + 6, raca()?.cor || '#8fb8ff', 14, 70); hudTudo(); }
const alturaVoo = () => S && apoMontado() ? (apertado() ? 5 : 15 + Math.sin(J.t * 2.7) * 3) + num(J.apoSobe) : voaFus() ? (apertado() ? 5 : 13 + Math.sin(J.t * 4) * 2.4) + num(J.apoSobe) : voaRaca() || voaTp() && !montado() ? 9 + Math.sin(J.t * 4) * 1.5 : J.p?.dsh?.alto || 0;

/* poder ativo */
const nomePoder = () => { const d = raca()?.dom; return d === 'caido' && J.r.barra < 1 && !J.r.forma ? J.r.lado === 'luz' ? 'Trevas' : 'Luz' : PODER_RACA[d]; };
function poderRaca() {
  const R = raca(), r = J.r, p = J.p; if (J.pausa || p.morto || !R || !PODER_RACA[R.dom] || r.forma) return; const f = forcaRaca(), solto = S.adm.semEspera, nega = t => { Som.toca('erro'); toast(t); }, muda = (k, cor) => { r.forma = k; r.t = Math.max(.3, R.dur); r.tique = 0; zona({ tipo: 'onda', segue: true, r: 80, dur: .6, cor }); faisca(p.x, p.y, cor, 26, 110); J.treme = Math.max(J.treme, .2); Som.toca('ordem'); };
  if (R.dom === 'anjo' || R.dom === 'demonio') { if (r.barra < 1 && !solto) return nega('Lute para encher a barra antes de se transformar.'); muda(R.dom, R.dom === 'anjo' ? '#fff2a8' : '#e0433a'); letreiro(PODER_RACA[R.dom], R.n); return; }
  if (R.dom === 'caido' && (r.barra >= 1 || solto && r.lado === 'trevas')) { muda('eclipse', '#a98bff'); ganharEscudo(hpMax() * .3 * f, R.dur); ferirArea(p.x, p.y, 80, 5 * f, { empurra: 40 }); letreiro('Eclipse', 'Luz e Trevas juntas'); return; }
  if (r.cd > 0 && !solto) return; r.cd = solto ? .5 : R.cd;
  if (R.dom === 'elfonegro') { muda('sombra', '#75639c'); J.t2 = J.t2.filter(b => dist(b, p) > 60); }
  else if (R.dom === 'draconiano') { const e = alvo(170); r.mira = mira(e); r.forma = 'sopro'; r.t = Math.max(.3, R.dur); r.tique = 0; J.treme = .2; Som.toca('ordem'); }
  else { r.lado = r.lado === 'luz' ? 'trevas' : 'luz'; const luz = r.lado === 'luz', cor = luz ? '#ffe9a0' : '#6a4fb0'; zona({ tipo: 'onda', x: p.x, y: p.y, r: 66, dur: .45, cor }); faisca(p.x, p.y, cor, 20, 90); ferirArea(p.x, p.y, 64, 2.5 * f, { empurra: 30 }); if (luz) ganharEscudo(hpMax() * .15 * f, 6); Som.toca('ordem'); }
}

/* desenho em volta do personagem: asas das formas, escudo e aura */
function asas(q, x, y, cores, tam, morcego) { for (const [i, s] of [[0, -1], [1, 1]]) { const c = cores[i], bat = Math.sin(J.t * 9) * .22; q.save(); q.translate(x + s * 3, y - 2); q.scale(s * tam, tam); q.rotate(-.35 + bat); for (const [cor, o] of [[TINTA, 1.4], [c, 0]]) { q.fillStyle = cor; if (morcego) { q.beginPath(); q.moveTo(-1 - o, 1 + o); q.lineTo(14, -13 - o); q.lineTo(24 + o, -8 - o); q.lineTo(21 + o, 2 + o); q.lineTo(16, -2 + o); q.lineTo(12, 6 + o); q.lineTo(8, 1 + o); q.lineTo(3, 6 + o); q.closePath(); q.fill(); } else for (let k = 0; k < 5; k++) { q.beginPath(); q.ellipse(9 + k * 1.2, -7 + k * 3.6, 12 - k * 1.7 + o, 2.9 + o, -.55 + k * .24, 0, TAU); q.fill(); } } if (!morcego) { q.fillStyle = mistura(c, '#ffffff', .45); q.beginPath(); q.ellipse(7, -6, 6, 1.4, -.55, 0, TAU); q.fill(); } q.restore(); } }
function auraRaca(q, frente) {
  const p = J.p, r = J.r, f = r.forma, costas = p.lado === 'cima'; if (frente) { if (p.escudo > 0) { q.globalAlpha = .55 + Math.sin(J.t * 6) * .15; q.lineWidth = 2; q.strokeStyle = '#fbf3dc'; q.beginPath(); q.ellipse(p.x, p.y - 1, 15, 17, 0, 0, TAU); q.stroke(); q.globalAlpha = 1; } }
  const T1 = ['anjo', 'demonio', 'eclipse'].includes(f), ar = voaRaca(); if (!T1 && !ar || S.ver.asas === false || !T1 && fusao()) return; if (!frente && T1) { q.globalAlpha = .3; q.fillStyle = { anjo: '#fff2a8', demonio: '#e0433a', eclipse: '#a98bff' }[f]; q.beginPath(); q.arc(p.x, p.y, 21 + Math.sin(J.t * 7) * 2, 0, TAU); q.fill(); q.globalAlpha = 1; }
  if (frente === costas && !fusao()) { const cl = '#fbf7ea', esc = '#3a3158', k = raca().arte; asas(q, p.x, p.y, k === 'demonio' ? ['#8f2430', '#8f2430'] : k === 'caido' ? f === 'eclipse' ? [cl, esc] : r.lado === 'luz' ? [cl, cl] : [esc, esc] : k === 'anjo' ? [cl, cl] : [raca().cor, raca().cor], T1 ? 1.05 : .8, k === 'demonio' || k === 'draconiano'); }
}

/* roleta */
const chances = () => { const l = Object.entries(W.racas), t = l.reduce((s, [, r]) => s + r.chance, 0); return l.map(([k, r]) => [k, t > 0 ? r.chance / t : 1 / l.length]); };
const custoGiro = () => S.giros ? 300 + S.nivel * 40 : 0, pct = p => (p * 100).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
const textoBonus = r => BONUS.filter(([k]) => r[k] && !['xp', 'ouro', 'sorte'].includes(k)).map(([k, n]) => `${r[k] > 0 ? '+' : ''}${r[k].toLocaleString('pt-BR')}% de ${n}`).join(', ');
const ganhos = r => h('div.ganhos', null, [['xp', 'XP'], ['ouro', 'Ouro'], ['sorte', 'Sorte']].map(([k, n]) => h('span', null, `${n} ${r[k] < 0 ? '' : '+'}${r[k].toLocaleString('pt-BR')}%`)));
const retratoRaca = r => copia(pessoa({ ...S.visual, raca: r.arte, pele: r.pele || S.visual.pele, forma: '' }));
function sortearRaca() { let x = Math.random(); const l = chances(); for (const [k, p] of l) if ((x -= p) < 0) return k; return l.filter(c => c[1] > 0).at(-1)[0]; }
function fatias() { const l = chances().sort((a, b) => b[1] - a[1]), o = []; while (l.length) { o.push(l.shift()); if (l.length) o.push(l.pop()); } let a = 0; return o.map(([k, p]) => { const f = { k, a, b: a + p * TAU }; a = f.b; return f; }); }
function desenhaRoda(c, giro) {
  const q = c.getContext('2d'), m = c.width / 2, R = m - 14; q.clearRect(0, 0, c.width, c.height); q.fillStyle = TINTA; q.beginPath(); q.arc(m, m, R + 10, 0, TAU); q.fill(); q.fillStyle = '#fbf7ea'; q.beginPath(); q.arc(m, m, R + 5, 0, TAU); q.fill();
  for (const f of fatias()) { const r = W.racas[f.k]; q.fillStyle = r.cor; q.beginPath(); q.moveTo(m, m); q.arc(m, m, R, f.a + giro, f.b + giro); q.closePath(); q.fill(); q.lineWidth = f.b - f.a < .12 ? 1.5 : 3; q.strokeStyle = TINTA; q.stroke(); if (f.b - f.a > .17) { q.save(); q.translate(m, m); q.rotate((f.a + f.b) / 2 + giro); q.font = '700 24px Texto, sans-serif'; q.textAlign = 'right'; q.textBaseline = 'middle'; q.lineWidth = 6; q.lineJoin = 'round'; q.strokeStyle = TINTA; q.strokeText(r.n, R - 14, 0); q.fillStyle = '#fff'; q.fillText(r.n, R - 14, 0); q.restore(); } }
  q.fillStyle = TINTA; q.beginPath(); q.arc(m, m, 44, 0, TAU); q.fill(); q.fillStyle = G().cor; q.beginPath(); q.arc(m, m, 36, 0, TAU); q.fill(); q.fillStyle = TINTA; q.beginPath(); q.moveTo(m - 26, 0); q.lineTo(m + 26, 0); q.lineTo(m, 50); q.fill(); q.fillStyle = '#ffd23f'; q.beginPath(); q.moveTo(m - 16, 5); q.lineTo(m + 16, 5); q.lineTo(m, 38); q.fill();
}
let girando = false, giroAtual = 0;
function girarRoleta() {
  if (girando || S.nova) return; const n = custoGiro(); if (S.ouro < n) { Som.toca('erro'); return toast('Falta ouro.'); } S.ouro -= n; S.giros++; S.nova = sortearRaca(); salvar(); const f = fatias().find(f => f.k === S.nova), id = S.id, alvo1 = -Math.PI / 2 - (f.a + (f.b - f.a) * entre(.15, .85)), ini = giroAtual, fim = alvo1 + Math.ceil((ini - alvo1) / TAU + 5) * TAU, dur = Op.calmo ? 300 : 4200, c = $('roda'), t0 = performance.now(); let casaAnt = 0; girando = true; for (const b of $('painel').querySelectorAll('.girar')) b.disabled = true;
  const passo1 = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3.4; giroAtual = ini + (fim - ini) * e; if (!c.isConnected || k >= 1) { girando = false; giroAtual = fim; if (S.id === id && c.isConnected) { Som.toca(W.racas[S.nova]?.rar > 2 ? 'nivel' : 'item'); servico('roleta'); } return; } desenhaRoda(c, giroAtual); const z = giroAtual / (TAU / 16) | 0; if (z !== casaAnt) { casaAnt = z; Som.toca('ok'); } requestAnimationFrame(passo1); }; requestAnimationFrame(passo1);
}
function trocarRaca(k) { const vida = S.hp / hpMax(), mana = S.mp / mpMax(); S.raca = k; S.voo = false; J.r = novaR(); S.hp = hpMax() * vida; S.mp = mpMax() * mana; ajustar(); }
const cartRaca = (k, p) => { const r = W.racas[k], [n, cor] = raridadeRaca(r); return h('div.cart' + (k === S.raca ? '.minha' : ''), null, h('div.lin', null, h('div.casa.raca', { c: cor }, retratoRaca(r)), h('div.cresce', null, h('b', { style: `color:${cor}` }, r.n), h('small', null, `${n}${k === S.raca ? ', a sua raça' : ''}`)), p != null && h('b', null, pct(p))), ganhos(r), h('p', null, r.d), textoBonus(r) && h('p.nota', null, textoBonus(r) + '.')); };
function telaRoleta(de) {
  const n = custoGiro(), c = h('canvas', { id: 'roda', width: 560, height: 560, 'aria-label': 'Roleta das raças' }), N = S.nova && !girando ? S.nova : ''; if (girando) return h('p', null, 'A roleta está girando.'); desenhaRoda(c, giroAtual); const aceita = () => de(() => { trocarRaca(N); S.nova = ''; toast(`Agora você é ${raca().n}.`); });
  return [h('div.roda', null, c), N ? [h('h2.centro', null, N === S.raca ? `Saiu ${W.racas[N].n} de novo` : `Você tirou ${W.racas[N].n}!`), cartRaca(N), N === S.raca ? bt('Continuar', () => de(() => { S.nova = ''; }), '.pri.girar') : S.raca ? h('div.lin', null, bt(`Manter ${raca().n}`, () => de(() => { S.nova = ''; }), '.sec.cresce'), bt(`Virar ${W.racas[N].n}`, aceita, '.pri.cresce')) : bt(`Virar ${W.racas[N].n}`, aceita, '.pri.girar')] : bt(n ? `Girar por ${mil(n)} de ouro` : 'Girar de graça', girarRoleta, '.pri.girar'),
    h('p.nota', null, 'Ao tirar uma raça nova, você escolhe entre ela e a atual. A sorte aumenta a chance de cair item, material e ovo, e a de o item vir mais raro. Ela não muda a roleta.'), h('h3', null, 'Raças e chances'), chances().sort((a, b) => b[1] - a[1]).map(([k, p]) => cartRaca(k, p))];
}
const abrirRoleta = () => { $('painel')?.remove(); fecharFolha(); servico('roleta'); };
function convidarRoleta() { if (S.raca || S.nova || S.giros) return; folha(h('h2', null, 'Qual é a sua raça?'), h('p', null, 'Você tem um giro grátis na roleta das raças. São onze, e cada uma luta de um jeito.'), h('div.lin', null, bt('Depois', fecharFolha, '.sec.cresce'), bt('Abrir a roleta', abrirRoleta, '.pri.cresce'))); }
