// Molde dos grimórios novos: um só lugar que registra livro, conjunto, relíquia, mutações e voz de cada um.
// Também guarda os ganchos que eles usam na luta. Cada grimório tem o seu arquivo: grim-fios.js, grim-pintura.js e assim por diante.
const AO_FERIR = [], AO_MORRER = [], AO_PASSO = [], AO_LIMPAR = [], AO_SOFRER = [], MAIS_DANO = [], VER_INI = [], VER_CHAO = [], VER_CAMPO = [];
// VER_CHAO desenha por baixo das criaturas; VER_CAMPO, por cima de tudo o que está no chão e antes dos golpes
const ganchoVe = (l, q) => { for (const f of l) { q.save(); f(q, J.t); q.restore(); } };
const maisGrim = () => { let v = 1; if (J.p) for (const f of MAIS_DANO) v *= f(J.p); return v; };
// Grimório que paga com vida: `custo` da magia vira porcentagem da vida máxima. `texto` ignora o que está ativo agora.
const vidaPaga = (m, texto) => !familia('sangue') ? null : !texto && emForma('luarubra') ? 0 : m.custo / 100;
const familia = k => S.grim === k, comAtaque = a => G().ataque === a;
function grimPasso(dt, p) { const k = S.grim + ':' + (S.mutg?.[S.grim] || ''); if (p.grimK !== k) { if (p.grimK) for (const f of AO_LIMPAR) f(p); p.grimK = k; } for (const f of AO_PASSO) f(dt, p); }
AO_LIMPAR.push(() => { for (const e of J.ini) e.alto = 0; });

// tema do livro: peça que voa, cores, luz e som
const temaLivro = (k, v) => { TEMA[k] = v; const [peca, cores, cor, som] = v; SOM_LIVRO[k] = som; EXPLODE[k] = (x, y, f, o) => { if (f > .7) fx('luz', x, y, { t: .8 + f * .8, v: .32, cor }); fx('anel', x, y, { t: 8 + f * 14, v: .3, cor: cores[0] }); jorro(peca, x, y, 1.5 + f * 4, 90 + f * 35, { ...o, cor: cores, v: .52, g: ['poeira', 'risco', 'letra', 'petala', 'linha'].includes(peca) ? 0 : 80, t: .8 + f * .16 }); jorro('grao', x, y, 2 + f * 4, 110 + f * 25, { ...o, cor: cores, v: .42 }); if (f > 1.6) fx('clarao', x, y, { t: 12 + f * 9, v: .22, cor: cores[1], a: Math.random() }); }; };
const VOZES_NOVAS = {};
const CONJ_ORDEM = Object.keys(PECAS);
function novoGrimorio(k, o) {
  for (const [l, v] of Object.entries(o.livros)) { LIVROS[l] = v.n; DESENHO_LIVRO[l] = v.desenho; ANEL_LIVRO[l] = v.anel; temaLivro(l, v.tema); VOZES_NOVAS[l] = v.voz; }
  ATAQUES.push(...Object.entries(o.ataques).map(([a, v]) => [a, v[0]])); for (const [a, v] of Object.entries(o.ataques)) { ATAQUE_MUT[a] = v[2]; BASE_ATQ[a] = v[1]; if (v[3]) PERTO_ATQ.add(a); }
  DADOS.grimorios[k] = { ...o.dados, ...CAMPOS_FORMA, ...o.forma }; const c = o.conj, [dano, vida, def, mana, ritmo, vel] = c.bon, por = l => Object.fromEntries(CONJ_ORDEM.map((t, i) => [t, l[i]]));
  DADOS.conjuntos[k] = { n: c.n, d: c.d, grim: k, arte: k, cor: c.cor, cor2: c.cor2, pecas: por(c.pecas), base: por(c.base), at: c.at, dano, vida, def, mana, ritmo, vel, poder: c.poder, pd: c.pd, cd: c.cd, forca: 1 };
  ARTES_CONJ.push(k); PODER_CONJ[k] = c.faz; RASTRO_CONJ[k] = c.rastro; CHAPEU_CONJ[k] = c.chapeu; MANTO_CONJ[k] = c.manto; AURA_CONJ[k] = c.aura;
  const r = o.rel; SPR['m_rel' + k] = r.arte; DADOS.materiais['rel_' + k] = { n: r.n, arte: 'm_rel' + k, cor: r.cor, valor: 25000, rar: 4, pesca: '', d: r.d }; DADOS.despertar[k] = { item: 'rel_' + k, masm: r.masm, chefe: r.chefe, cor: r.corChefe || r.cor };
  for (const [id, m] of Object.entries(o.mut)) DADOS.mutagrim[id] = { grim: k, forca: 1, chefe: 1, a: 6, b: 88, ...CAMPOS_FORMA, fnivel: 1, ...m };
  Object.assign(ACOES, o.acoes); Object.assign(FORMAS, o.formas);
}

/* peças que os cinco usam */
// golpe marcado para um instante: fere uma vez, no tempo certo
const bateZ = (o, quando, d, op = {}) => mz({ ...o, passo(z, dt, b1) { o.passo?.(z, dt, b1); if (!z.bateu && z.t >= quando) { z.bateu = true; const l = ferirArea(z.x, z.y, z.r, d, op.f || {}); op.depois?.(z, l); } } });
const viraChao = (q, x, y, k = .5) => { q.translate(x, y); q.scale(1, k); };
const curvaD = (q, l, cor, w, borda = 2) => { q.lineCap = 'round'; q.lineJoin = 'round'; for (const [c, g] of borda ? [[TINTA, w + borda], [cor, w]] : [[cor, w]]) { q.strokeStyle = c; q.lineWidth = g; q.beginPath(); q.moveTo(l[0][0], l[0][1]); if (l.length === 3) q.quadraticCurveTo(l[1][0], l[1][1], l[2][0], l[2][1]); else for (const p of l.slice(1)) q.lineTo(p[0], p[1]); q.stroke(); } };
const eixoG = (x, y, a, s = 1) => { const c = Math.cos(a) * s, d = Math.sin(a) * s; return (u, v) => [x + c * u - d * v, y + d * u + c * v]; };
const semChefe = e => !e.chefe && !e.passivo && !e.morto && !e.sumido;
// Um inimigo que passa a lutar por você: leva o desenho dele, com tamanho limitado.
function corpoDe(e, cor) { const arte = SPR[e.b?.arte] ? e.b.arte : 'ossada', c = cor || e.b?.cor || '#efe6cf', im = pinta(arte, c); return { arte, cor: c, esc: Math.min(num(e.esc, 1), 46 / im.height), h: im.height * Math.min(num(e.esc, 1), 46 / im.height) }; }
const J_VISTA = () => [J.camx, J.camy, J.vw, J.vh];
