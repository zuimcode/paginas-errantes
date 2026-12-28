// O desenho não pode apagar: se o aparelho soltar as imagens guardadas, ou se um desenho falhar, a cena é refeita na hora.
const olhoCena = document.createElement('canvas'); olhoCena.width = olhoCena.height = 1; const olhoQ = olhoCena.getContext('2d', { willReadFrequently: true });
let soltou = false; const perdida = c => !!c.solta || !!c.q2?.isContextLost?.();
const vigia = c => { c.q2 = c.getContext('2d'); const f = () => { c.solta = soltou = true; }; c.addEventListener('contextlost', f); c.addEventListener('contextrestored', f); return c; };
function vazia(c) { olhoQ.clearRect(0, 0, 1, 1); try { olhoQ.drawImage(c, 3, 3, 1, 1, 0, 0, 1, 1); } catch { return true; } return olhoQ.getImageData(0, 0, 1, 1).data[3] < 200; }
function refazImagens() { // esquece tudo o que estava pronto; cada coisa se desenha de novo quando aparecer
  for (const m of new Set([J.m, J.mundo, J.paco, ...Object.values(J.terras || {})])) m?.blocos?.clear(), m?.blocos2?.clear(); memo.clear(); artesObra.clear(); sombraTrofeu.clear(); for (const p of guardados) p.im = null; guardados.length = 0; for (const p of J.paco?.predios || []) p.im = null; for (const c of J.chao) c.im = null; J.mapaImg = null; telaLuz = null; if (J.nev?.b) pintaNevoa(); J.refeitas = (J.refeitas || 0) + 1;
}
const vistasFalhas = new Set();
function falhou(onde, e) { // guarda as últimas falhas neste aparelho, para dar para achar a causa depois
  const t = typeof e === 'string' ? e : String(e?.stack || e).slice(0, 420), k = onde + t; if (vistasFalhas.has(k) || vistasFalhas.size > 40) return; vistasFalhas.add(k); if (typeof e !== 'string') globalThis.reportError?.(e);
  const l = Banco.ler('falhas'); Banco.por('falhas', [{ em: new Date().toISOString(), onde, lugar: `${J.m?.tipo || ''} ${J.m?.id ?? ''}`, hora: S?.rel ? `${estAgora()} ${textoHora()} ${climaAgora()}` : '', t }, ...Array.isArray(l) ? l : []].slice(0, 12));
}
tela.addEventListener('contextlost', () => falhou('tela', 'O navegador soltou a tela do jogo.')); tela.addEventListener('contextrestored', refazImagens);
// de vez em quando, olha um ponto do chão: ele nunca pode estar transparente
let olhaEm = 0; function vigiaCena(agoraMs) { if (soltou) { soltou = false; falhou('imagens', 'O navegador soltou imagens guardadas.'); refazImagens(); } if (agoraMs < olhaEm || !J.m?.blocos) return; olhaEm = agoraMs + 1200; const l = [...J.m.blocos.values()], c = l[Math.random() * l.length | 0]; if (c && vazia(c)) { falhou('chao', 'As imagens guardadas ficaram vazias.'); refazImagens(); } }
document.addEventListener('visibilitychange', () => { olhaEm = 0; });
const verFalhas = () => { const l = Banco.ler('falhas'); if (!Array.isArray(l) || !l.length) return null; const t = l.map(f => `${f.em} | ${f.onde} | ${f.lugar} | ${f.hora}\n${f.t}`).join('\n\n'); return dobra('Falhas guardadas', () => [h('p.nota', null, 'Se algo estranho aconteceu, copie este texto e mande para quem está cuidando do jogo.'), h('textarea', { readOnly: true, rows: 8, value: t }), h('div.lin', null, bt('Copiar', () => { navigator.clipboard?.writeText(t).then(() => toast('Copiado.'), () => toast('Segure o texto para copiar.')); }, '.pri.cresce'), bt('Limpar', () => { Banco.por('falhas', null); vistasFalhas.clear(); painel(); }, '.sec.cresce'))], 'falhas'); };
