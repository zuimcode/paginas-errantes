// Mecânica única de cada chefe: de tempos em tempos ele para de só atirar e propõe um problema, sempre com nome e dica na tela antes.
// Quem resolve deixa o chefe exposto (recebe mais dano). O chefe usa a mecânica escrita em `mec`, no intervalo `mecCd`, com a força `mecF`.
const MEC = {}, AVISO_MEC = 1.4;
// def: dur (s), ini(e, A), passo(e, A, dt) devolve true para acabar, fim(e, A), baixo(q, e, A) no chão, alto(q, e, A) por cima, golpe(e, A) multiplica o dano recebido, limpo: [texto, s] expõe o chefe se ninguém se feriu, firme: o chefe fica no lugar, calmo: ele não atira
const mecNova = (k, n, dica, dur, o) => { MEC[k] = { k, n, dica, dur, ...o }; };
Object.assign(J, { perigos: [], mq: {} });

/* perigos: áreas que avisam em vermelho e depois ferem */
// f: circ (r), linha (a, comp, larg, dois), cone (a, ab, r), anel (r, larg, vao, va), banda (r0, r1), fora (r), meia (a), xadrez (l, par)
const perigo = (e, A, o) => { const z = { f: 'circ', x: e.x, y: e.y, r: 20, av: 1, dur: .18, t: 0, d: A.d * (o.k ?? 1.4), nv: e.nv, dono: e, ...o }; J.perigos.push(z); return z; };
function dentroPerigo(z, p) {
  const dx = p.x - z.x, dy = p.y + 2 - z.y, d = Math.hypot(dx, dy); if (z.f === 'circ') return d < z.r + 3; if (z.f === 'fora') return d > z.r; if (z.f === 'banda') return d > z.r0 && d < z.r1; if (z.f === 'meia') return dx * Math.cos(z.a) + dy * Math.sin(z.a) > 0;
  if (z.f === 'cone') return d < z.r && Math.abs(dAng(Math.atan2(dy, dx), z.a)) < z.ab; if (z.f === 'anel') return Math.abs(d - z.r) < z.larg / 2 + 3 && !(z.vao && Math.abs(dAng(Math.atan2(dy, dx), z.va)) < z.vao); if (z.f === 'xadrez') return d < z.r && (Math.floor(dx / z.l) + Math.floor(dy / z.l) & 1) === z.par;
  const u = dx * Math.cos(z.a) + dy * Math.sin(z.a), v = Math.abs(dy * Math.cos(z.a) - dx * Math.sin(z.a)); return v < z.larg / 2 + 3 && u < z.comp && u > (z.dois ? -z.comp : 0);
}
function perigosPasso(dt) {
  const p = J.p; for (const z of J.perigos) { if (z.dono.morto || z.dono.sumiu) { z.fim = true; continue; } z.t += dt; z.anda?.(z, dt); if (z.t < z.av) continue; if (!z.soou) { z.soou = true; if (z.dur < 1) { J.treme = Math.max(J.treme, .1); Som.toca('corte'); } } z.prox = (z.prox || 0) - dt; if (z.prox <= 0 && !(p.fundo > 0) && dentroPerigo(z, p)) { z.prox = z.cada || 99; tocaMec(z, 1); z.aoBater?.(z); } if (z.t > z.av + z.dur) z.fim = true; }
  J.perigos = J.perigos.filter(z => !z.fim);
}
function formaPerigo(q, z) {
  q.beginPath(); if (z.f === 'circ') q.arc(z.x, z.y, z.r, 0, TAU); else if (z.f === 'fora') { q.rect(z.x - 900, z.y - 900, 1800, 1800); q.moveTo(z.x + z.r, z.y); q.arc(z.x, z.y, z.r, 0, TAU, true); } else if (z.f === 'banda') { q.arc(z.x, z.y, z.r1, 0, TAU); if (z.r0 > 0) q.moveTo(z.x + z.r0, z.y), q.arc(z.x, z.y, z.r0, 0, TAU, true); } else if (z.f === 'cone') { q.moveTo(z.x, z.y); q.arc(z.x, z.y, z.r, z.a - z.ab, z.a + z.ab); q.closePath(); }
  else if (z.f === 'anel') { const a = z.vao ? z.va + z.vao : 0, b = z.vao ? z.va - z.vao + TAU : TAU; q.arc(z.x, z.y, Math.max(1, z.r + z.larg / 2), a, b); q.arc(z.x, z.y, Math.max(.5, z.r - z.larg / 2), b, a, true); q.closePath(); }
  else if (z.f === 'xadrez') { const n = Math.ceil(z.r / z.l); for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) if ((i + j & 1) === z.par && Math.hypot((i + .5) * z.l, (j + .5) * z.l) < z.r) q.rect(z.x + i * z.l, z.y + j * z.l, z.l, z.l); }
  else { const c = Math.cos(z.a), s = Math.sin(z.a), l = z.f === 'meia' ? 900 : z.larg / 2, i = z.f === 'meia' ? 0 : z.dois ? -z.comp : 0, f = z.f === 'meia' ? 900 : z.comp; q.moveTo(z.x + c * i - s * l, z.y + s * i + c * l); q.lineTo(z.x + c * f - s * l, z.y + s * f + c * l); q.lineTo(z.x + c * f + s * l, z.y + s * f - c * l); q.lineTo(z.x + c * i + s * l, z.y + s * i - c * l); q.closePath(); }
}
function desenhaPerigos(q) {
  q.save(); q.lineJoin = 'round'; for (const z of J.perigos) { if (z.mudo) continue; formaPerigo(q, z); const on = z.t >= z.av, k = Math.min(1, z.t / (z.av || .01)); if (on) { q.globalAlpha = z.dur > .5 ? .62 : .85; q.fillStyle = z.cor || '#ff4a6e'; q.fill('evenodd'); q.globalAlpha = .9; q.lineWidth = 1.6; q.strokeStyle = '#ffe3ea'; q.stroke(); } else { q.globalAlpha = .12 + k * .22 + (z.av - z.t < .35 && Math.sin(J.t * 40) > 0 ? .2 : 0); q.fillStyle = VERMELHO; q.fill('evenodd'); q.globalAlpha = .95; q.lineWidth = 3; q.strokeStyle = TINTA; q.stroke(); q.lineWidth = 1.4; q.strokeStyle = '#ff6b82'; q.stroke(); if (z.f === 'circ' && z.r > 14) { q.globalAlpha = .3; q.fillStyle = VERMELHO; q.beginPath(); q.arc(z.x, z.y, z.r * k, 0, TAU); q.fill(); } } } q.restore();
}

/* peças usadas pelas mecânicas */
const chaoMec = (x, y) => !SOLIDO.has(tile(J.m, x, y)) && !SOLIDO.has(tile(J.m, x - 6, y + 5)) && !SOLIDO.has(tile(J.m, x + 6, y + 5)) && !(J.m.tipo === 'mundo' && naCidade(x, y));
const abertoMec = (a, b) => { const d = Math.hypot(b.x - a.x, b.y - a.y), n = Math.ceil(d / 8); for (let i = 1; i < n; i++) if (SOLIDO.has(tile(J.m, a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n))) return false; return true; }; // dá para ir de um ponto ao outro em linha reta
const lugarMec = (c, r0, r1, a) => { for (let i = 0; i < 26; i++) { const g = a == null ? Math.random() * TAU : a + (i ? entre(-.5, .5) * (1 + i / 8) : 0), r = entre(r0, r1) * (i > 14 ? .7 : 1), x = c.x + Math.cos(g) * r, y = c.y + Math.sin(g) * r; if (chaoMec(x, y) && abertoMec(J.p, { x, y })) return { x, y }; } return { x: J.p.x, y: J.p.y }; };
const roda5 = (n, c, r0, r1) => { const g = Math.random() * TAU; return Array.from({ length: n }, (_, i) => lugarMec(c, r0, r1, g + i * TAU / n)); }; // n pontos bem espalhados em volta de c
const angMec = e => Math.atan2(J.p.y - e.y, J.p.x - e.x), centroMec = e => e.sala ? { x: e.sala.x * T + e.sala.w * T / 2, y: e.sala.y * T + e.sala.h * T / 2 } : e;
function expor(e, s = 4, t = 'Exposto!') { e.exposto = J.t + s; e.tonto = Math.max(e.tonto, Math.min(2.2, s * .5)); e.prep = e.carga = 0; e.fila = []; numero(e.x, e.y - e.r - 12, t, '#8ff0a0', 1.7); zona({ tipo: 'onda', x: e.x, y: e.y, r: e.r + 34, dur: .5, cor: '#8ff0a0' }); Som.toca('nivel'); J.treme = Math.max(J.treme, .2); }
const curaChefe = (e, f, t = 'Ele se curou') => { const v = e.max * f; e.hp = Math.min(e.max, e.hp + v); numero(e.x, e.y - e.r - 12, t, '#ffb36b', 1.3); faisca(e.x, e.y, '#8ff0a0', 16, 60); };
// coisa: algo que se quebra batendo; não persegue nem encosta. A vida acompanha a força de quem joga: hp 1 é cerca de um segundo de ataque comum
function coisa(e, x, y, o = {}) { const n = criarIni('borrao', x, y, e.nv, { dono: e, pouco: true, passivo: true, sala: e.sala, nasce: .25, r: o.r || 9, esc: o.esc || 1, desM: o.des, ...o.mais }); if (!n) return null; n.b = { ...n.b, n: o.n || 'Alvo', arte: SPR[o.arte] ? o.arte : 'borrao', cor: o.cor || e.b.cor, vel: 0, mov: 'parado', at: [], fases: undefined, mat: '', chefe: false }; n.cds = []; n.chefe = false; n.hp = n.max = Math.max(1, Math.round(Math.min(vidaIni(e.nv), danoBase() * ritmo()) * (o.hp ?? 1) * num(e.b.mecF, 1))); return n; }
const vivasMec = A => (A.l || []).filter(o => o && !o.morto && !o.sumiu);
const vaiPara = (o, x, y, v, dt) => { const d = Math.hypot(x - o.x, y - o.y) || 1, k = Math.min(1, v * dt / d); o.x += (x - o.x) * k; o.y += (y - o.y) * k; return d; };
const pegos = (A, r, f) => { for (const o of A.it || []) if (!o.ok && dist(o, J.p) < r) { o.ok = true; Som.toca('item'); faisca(o.x, o.y, o.cor || '#ffd23f', 10, 60); f?.(o); } return (A.it || []).every(o => o.ok); };
const tocaMec = (A, k) => { const h = S.hp; machucar(A.d * k, A.nv); if (S.hp < h) for (const e of J.ini) if (e.mA) e.mA.falhou = true; };
function empurraMec(vx, vy, dt) { const p = J.p; if (p.fundo > 0 || domMontado() === 'raizes') return; if (!bate(p.x + vx * dt, p.y)) p.x += vx * dt; if (!bate(p.x, p.y + vy * dt)) p.y += vy * dt; }
function mecMove(mx, my, dt) { // muda os controles enquanto alguma mecânica pede
  const Q1 = J.mq; Q1.x = mx; Q1.y = my; if (Q1.inverte > 0) { Q1.inverte -= dt; mx = -mx; my = -my; } if (Q1.preso > 0) return [0, 0]; if (Q1.gelo > 0) { Q1.gelo -= dt; const k = Math.min(1, dt * 1.5); Q1.vx = (Q1.vx || 0) + (mx * 1.15 - (Q1.vx || 0)) * k; Q1.vy = (Q1.vy || 0) + (my * 1.15 - (Q1.vy || 0)) * k; return [Q1.vx, Q1.vy]; } Q1.vx = mx; Q1.vy = my; if (Q1.lento > 0) { Q1.lento -= dt; mx *= .6; my *= .6; } return [mx, my];
}
const mexeu = () => Math.hypot(J.mq.x || 0, J.mq.y || 0) > .2 || !!(J.p.corre || J.p.dsh);
function mecGolpe(e) { if (e.sumido) return 0; const A = e.mA, X = A?.on && MEC[A.k]; return (e.exposto > J.t ? W.regras.mecExpoe : 1) * (X?.golpe ? X.golpe(e, A) : 1); }

/* desenhos simples */
const circ2 = (q, x, y, r, cor, larg = 2, enche = 0) => { q.beginPath(); q.arc(x, y, r, 0, TAU); if (enche) { const g = q.globalAlpha; q.globalAlpha = g * enche; q.fillStyle = cor; q.fill(); q.globalAlpha = g; } q.lineWidth = larg + 2; q.strokeStyle = TINTA; q.stroke(); q.lineWidth = larg; q.strokeStyle = cor; q.stroke(); };
const riscoM = (q, x, y, u, v, cor, l = 2) => { q.lineCap = 'round'; for (const [c, w] of [[TINTA, l + 2.4], [cor, l]]) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(x, y); q.lineTo(u, v); q.stroke(); } q.lineCap = 'butt'; };
const bolinha = (q, x, y, r, cor) => { q.fillStyle = TINTA; q.beginPath(); q.arc(x, y, r + 1.5, 0, TAU); q.fill(); q.fillStyle = cor; q.beginPath(); q.arc(x, y, r, 0, TAU); q.fill(); q.fillStyle = 'rgba(255,255,255,.6)'; q.beginPath(); q.arc(x - r * .3, y - r * .3, r * .3, 0, TAU); q.fill(); };
const caixaM = (q, x, y, w, a, cor) => { q.fillStyle = TINTA; q.fillRect(x - w / 2 - 1, y - 1, w + 2, a + 2); q.fillStyle = cor; q.fillRect(x - w / 2, y, w, a); };
const seguro = (q, x, y, r) => circ2(q, x, y, r, '#5fe08a', 2, .22 + Math.sin(J.t * 6) * .06), pulaY = i => Math.abs(Math.sin(J.t * 4 + i)) * -3;
const barraM = (q, x, y, k, cor) => { caixaM(q, x, y, 44, 5, '#3a3558'); q.fillStyle = cor; q.fillRect(x - 22, y, 44 * lim(k, 0, 1), 5); };
function escuro(q, forca, luzes) { q.save(); q.globalAlpha = forca; q.fillStyle = '#080614'; q.beginPath(); q.rect(J.camx - 20, J.camy - 20, J.vw + 40, J.vh + 40); for (const [x, y, r] of luzes) { q.moveTo(x + r, y); q.arc(x, y, r, 0, TAU, true); } q.fill('evenodd'); q.restore(); }

/* o andamento */
function mecPasso(dt) {
  perigosPasso(dt); let algum = false; for (const e of J.ini) {
    const X = MEC[e.b.mec]; if (!e.chefe || !X && !e.mA || e.morto) continue; if (e.fora || S.adm.invisivel || !W.regras.mecanicas) { if (e.mA) acabaMec(e, true); continue; } let A = e.mA;
    if (!A) { if (e.tonto > 0 || e.nasce > 0) continue; e.mT = (e.mT ?? 5) - dt; if (e.mT > 0 || dist(e, J.p) > 190 || sumiuDeVista() || J.ini.some(o => o.mA)) continue; A = e.mA = { k: e.b.mec, t: -AVISO_MEC, x0: e.x, y0: e.y, d: danoIni(e.nv) * e.b.dano * num(e.b.mecF, 1), nv: e.nv }; const viu = (J.mecVisto ||= {}); viu[X.k] = (viu[X.k] || 0) + 1; J.mecAviso = { n: X.n, dica: viu[X.k] > 3 ? '' : X.dica, t: 0 }; e.prep = e.carga = 0; e.fila = []; if (e.fora === false) Som.toca('tique'); zona({ tipo: 'onda', x: e.x, y: e.y, r: e.r + 26, dur: AVISO_MEC, cor: '#ffd23f' }); }
    algum = true; const Y = MEC[A.k]; A.t += dt; if (A.t < 0) continue; if (!A.on) { A.on = true; Y.ini?.(e, A); } const acabou = Y.passo?.(e, A, dt); if (e.morto) continue; if (acabou || A.t >= Y.dur) { if (!acabou) Y.fim?.(e, A); if (Y.limpo && !A.falhou && !(e.exposto > J.t)) expor(e, Y.limpo[1] || 4, Y.limpo[0]); acabaMec(e); }
  }
  if (J.mecAviso && (J.mecAviso.t += dt) > AVISO_MEC + 2.3) J.mecAviso = null; if (!algum) J.mq.preso = 0;
}
function acabaMec(e, fugiu) { const A = e.mA; if (!A) return; e.mA = null; e.sumido = e.manso = false; if (bateE(e.x, e.y, e.r) && !bateE(A.x0, A.y0, e.r)) { e.x = A.x0; e.y = A.y0; } e.mT = num(e.b.mecCd, 16) * (e.fase ? .8 : 1); for (const o of A.l || []) if (o && !o.morto) { o.sumiu = true; faisca(o.x, o.y, o.b.cor, 6, 40); } if (fugiu) { J.perigos = J.perigos.filter(z => z.dono !== e); J.mecAviso = null; } J.mq = {}; A.solta?.(); }
const mecParado = e => e.mA && (e.mA.t < 0 || MEC[e.mA.k].firme), mecCalmo = e => e.mA && (e.mA.t < 0 || MEC[e.mA.k].calmo);
function limpaMec() { for (const e of J.ini || []) e.mA?.solta?.(); J.perigos = []; J.mq = {}; J.mecAviso = null; }
function mecMorte(e) { if (!e.chefe) return; const A = e.mA; e.mA = null; A?.solta?.(); J.perigos = J.perigos.filter(z => z.dono !== e); J.mq = {}; J.mecAviso = null; }
function desenhaMecBaixo(q) { desenhaPerigos(q); for (const e of J.ini) if (e.mA?.on && !e.morto) { q.save(); MEC[e.mA.k].baixo?.(q, e, e.mA); q.restore(); } }
function desenhaMecAlto(q) { for (const e of J.ini) { if (e.exposto > J.t && !e.morto) { q.save(); q.globalAlpha = .55 + Math.sin(J.t * 12) * .25; circ2(q, e.x, e.y, e.r + 6, '#8ff0a0', 2); q.restore(); } if (e.mA && !e.morto) { q.save(); if (e.mA.on) MEC[e.mA.k].alto?.(q, e, e.mA); else { J.des.rot('!', e.x, e.y - e.r - 8 + pulaY(0), '#ffd23f', 18); } q.restore(); } } }
function telaMec(q) { // nome e dica, no alto da tela; depois da terceira vez, só o nome
  const o = J.mecAviso; if (!!o !== !!J.mecLig) { J.mecLig = !!o; document.body.classList.toggle('mec', !!o); } if (!o || J.pausa) return; const w = tela.width, h = tela.height, em = h > w, R = J.R0, f = Math.min(1, o.t * 5, (AVISO_MEC + 2.3 - o.t) * 3), s1 = 13 * R, s2 = 9 * R; q.save(); q.globalAlpha = Math.max(0, f); q.textAlign = 'center'; q.font = `700 ${s2}px Texto, sans-serif`; const max = Math.min(w * (em ? .71 : .46), 300 * R), X0 = !em && h / R < 230 ? w * .46 : w / 2, ls = []; let l = ''; for (const p of o.dica.split(' ')) { if (q.measureText(l + ' ' + p).width > max - 16 * R && l) { ls.push(l); l = p; } else l = l ? l + ' ' + p : p; } if (l) ls.push(l);
  const alt = s1 + ls.length * s2 * 1.25 + 14 * R, y = h * (em ? .215 : h / R < 230 ? .155 : .125); q.fillStyle = 'rgba(26,24,48,.86)'; q.fillRect(X0 - max / 2, y, max, alt); q.fillStyle = '#ffd23f'; q.fillRect(X0 - max / 2, y, max, 2 * R); q.font = `700 ${s1}px Titulo, Texto, sans-serif`; q.fillStyle = '#ffd23f'; q.fillText(o.n, X0, y + s1 + 3 * R); q.font = `700 ${s2}px Texto, sans-serif`; q.fillStyle = '#fff'; ls.forEach((t, i) => q.fillText(t, X0, y + s1 + 6.5 * R + (i + 1) * s2 * 1.22)); q.restore();
}

/* admin */
const camposMec = o => o.chefe ? [duas(campo('Mecânica única', o, 'mec', 'sel', mm({ ops: [['', 'Nenhuma'], ...Object.values(MEC).map(m => [m.k, m.n])], ok: () => { mundoMudou(); painel(); } })), o.mec && campo('Repete a cada (s)', o, 'mecCd', 'num', mm({ min: 3, max: 999 })), o.mec && campo('Força da mecânica (vezes)', o, 'mecF', 'num', mm({ min: .1, max: 20 }))), MEC[o.mec] && h('p.nota', null, MEC[o.mec].dica)] : null;
function limparMecs(w) { w.regras.mecanicas = !!w.regras.mecanicas; w.regras.mecExpoe = lim(num(w.regras.mecExpoe, 1.6), 1, 20); for (const e of Object.values(w.inimigos)) { if (!MEC[e.mec]) e.mec = ''; e.mecCd = lim(num(e.mecCd, 16), 3, 999); e.mecF = lim(num(e.mecF, 1), .1, 20); } }
