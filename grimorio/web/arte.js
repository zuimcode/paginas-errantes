// Desenhos em SVG feitos por código. Só recebem cores e nomes das tabelas do jogo, nunca texto do jogador.
const hex = (c, p) => /^#[0-9a-f]{6}$/i.test(c) ? c : p;
const corEl = S => (ELEMENTOS.find(e => e[0] === S.elemento) || [0, '#ff7a45'])[1];
const svg = (w, h, c, x = '') => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" ${x}>${c}</svg>`;

function avatar(v, raca = '', el = '#ff7a45') {
  const p = hex(v.pele, CORES.pele[1]), c = hex(v.cabelo, CORES.cabelo[0]), o = hex(v.olhos, CORES.olhos[0]), k = hex(v.capa, CORES.capa[0]), n = v.corte | 0;
  const atras = { 2: `<path d="M26 50Q22 14 60 14T94 50L99 104Q60 116 21 104Z" fill="${c}"/>`, 4: `<path d="M82 34Q112 40 101 92Q94 74 84 62Z" fill="${c}"/>` }[n] || '';
  const frente = [
    `<path d="M28 56L18 40L31 38L25 20L42 25L46 7L59 19L74 5L78 22L96 17L91 36L104 40L92 56Q90 40 80 37L74 46L66 34L56 47L48 35L40 46Q31 44 28 56Z" fill="${c}"/>`,
    `<path d="M28 58Q22 15 60 15T92 58Q91 42 82 36Q58 46 38 35Q30 44 28 58Z" fill="${c}"/>`,
    `<path d="M27 68Q18 13 60 13T93 68Q91 44 62 25Q32 42 27 68Z" fill="${c}"/>`,
    `<path d="M27 62Q20 13 60 13T93 62L88 46L80 53L72 45L64 54L56 45L47 54L39 46L33 54Z" fill="${c}"/>`,
    `<path d="M28 56Q24 16 60 15T92 56Q88 34 60 30Q34 34 28 56Z" fill="${c}"/>`,
    `<path d="M30 50Q30 20 60 20T90 50Q84 31 60 30T30 50Z" fill="${c}" opacity=".75"/>`][n] || '';
  const elfo = /elfo/i.test(raca), dem = /dem[oô]nio/i.test(raca);
  const orelha = elfo ? `<path d="M31 56L8 45L31 71ZM89 56L112 45L89 71Z" fill="${p}"/><path d="M29 60L16 51L30 67ZM91 60L104 51L90 67Z" fill="#000" opacity=".16"/>` : `<circle cx="30" cy="62" r="7" fill="${p}"/><circle cx="90" cy="62" r="7" fill="${p}"/>`;
  return svg(120, 140, `<rect width="120" height="140" fill="#1d3a2e"/><circle cx="60" cy="58" r="50" fill="${el}" opacity=".2"/>
${atras}<path d="M6 140Q10 104 44 99H76Q110 104 114 140Z" fill="${k}"/><path d="M76 99Q110 104 114 140H82Z" fill="#000" opacity=".22"/>
<path d="M49 82H71V103Q60 113 49 103Z" fill="${p}"/><path d="M49 88Q60 98 71 88V96Q60 103 49 96Z" fill="#000" opacity=".2"/>
<path d="M40 101L60 121L80 101L88 105L60 134L32 105Z" fill="${el}"/><circle cx="60" cy="124" r="5" fill="#f3efe0"/>
${orelha}<path d="M31 48Q31 24 60 24T89 48V62Q88 88 60 94Q32 88 31 62Z" fill="${p}"/><path d="M74 27Q89 32 89 48V62Q88 85 64 93Q82 70 74 27Z" fill="#000" opacity=".09"/>
<path d="M39 55Q46 51 53 56M67 56Q74 51 81 55" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="47" cy="65" rx="5.5" ry="6.5" fill="#fff"/><ellipse cx="73" cy="65" rx="5.5" ry="6.5" fill="#fff"/><circle cx="48" cy="66" r="4.2" fill="${o}"/><circle cx="72" cy="66" r="4.2" fill="${o}"/><circle cx="48" cy="66" r="1.9" fill="#111"/><circle cx="72" cy="66" r="1.9" fill="#111"/><circle cx="49.5" cy="64" r="1.2" fill="#fff"/><circle cx="73.5" cy="64" r="1.2" fill="#fff"/>
<path d="M53 81Q61 86 69 79" stroke="#000" stroke-opacity=".55" stroke-width="2.2" fill="none" stroke-linecap="round"/>
${v.marca ? '<path d="M76 72L86 58M77 64L84 69" stroke="#a33" stroke-width="2.2" stroke-linecap="round"/>' : ''}${frente}${dem ? '<path d="M36 28Q22 20 24 3Q34 14 46 20ZM84 28Q98 20 96 3Q86 14 74 20Z" fill="#17141c"/>' : ''}`);
}

const trevo = (n, x, y, r, f) => Array.from({ length: n }, (_, i) => `<path transform="translate(${x} ${y}) rotate(${i * 360 / n}) scale(${r / 10 * [1, 1, 1, 1, .78, .62][n]} ${r / 10})" d="M0 0C-9 -4 -8 -12 -3 -12Q0 -12 0 -9Q0 -12 3 -12C8 -12 9 -4 0 0Z" fill="${f}"/>`).join('');
function grimorio(n, el) {
  return svg(320, 300, `<defs><linearGradient id="gcapa" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3b2a2c"/><stop offset="1" stop-color="#1c1417"/></linearGradient><radialGradient id="gluz"><stop stop-color="${el}" stop-opacity=".75"/><stop offset="1" stop-color="${el}" stop-opacity="0"/></radialGradient></defs>
<circle cx="160" cy="150" r="150" fill="url(#gluz)"/>
<g transform="rotate(-8 160 150)"><path d="M84 262L236 262L250 250V44L240 36Z" fill="#c9c2ab"/><path d="M238 46L250 50V250L238 260Z" fill="#8f8974"/><path d="M84 250H240M84 256H240" stroke="#8f8974"/>
<rect x="74" y="32" width="166" height="220" rx="7" fill="url(#gcapa)"/><rect x="74" y="32" width="24" height="220" rx="7" fill="#120d0f"/><path d="M98 32V252" stroke="#000" stroke-opacity=".5" stroke-width="3"/>
<rect x="108" y="44" width="122" height="196" rx="3" fill="none" stroke="${el}" stroke-width="2" opacity=".8"/><path d="M108 70L134 44M204 44L230 70M108 214L134 240M204 240L230 214" stroke="${el}" stroke-width="2" opacity=".8"/>
${trevo(n, 169, 142, 34, el)}<path d="M169 142Q174 176 160 196" stroke="${el}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M76 34H238" stroke="#fff" stroke-opacity=".22" stroke-width="2"/></g>
${[[40, 90, 3], [62, 214, 4], [276, 70, 4], [288, 196, 3], [20, 160, 2], [256, 24, 2.5], [112, 14, 3]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${el}"/>`).join('')}`);
}

function cenario(c) {
  const T = { // céu alto, céu baixo, longe, meio, perto
    vila: ['#2b5a7a', '#f0b98a', '#5b7d86', '#31594e', '#173428'], cidade: ['#34406f', '#f2a98c', '#6d6b8f', '#3d3f63', '#1f2140'], castelo: ['#2c3b6b', '#e8a5a0', '#6a6a94', '#393c66', '#1b2242'],
    floresta: ['#1f5b57', '#b9d79a', '#4c8a72', '#235443', '#0f2f25'], masmorra: ['#1a1a2b', '#4d4166', '#3a3352', '#29243d', '#141122'], montanha: ['#3d6a94', '#f3d2b4', '#7f94ab', '#4c6078', '#24344a'],
    campo: ['#4287a8', '#f7dca0', '#7fa67d', '#4b8558', '#24553a'], mar: ['#2b6a94', '#ffd0a0', '#4d8fb0', '#27678f', '#123f5f'], ruinas: ['#46365c', '#e79a83', '#7a6282', '#4b3b58', '#251c33'], neve: ['#5f86ab', '#f0e4e6', '#b5c7d8', '#89a3bb', '#e8eff5'] };
  const t = T[c] || T.campo, tri = (x, w, h, y, f) => `<path d="M${x} ${y}L${x + w / 2} ${y - h}L${x + w} ${y}Z" fill="${f}"/>`;
  const casa = (x, y, w, h, f) => `<path d="M${x} ${y}V${y - h}L${x + w / 2} ${y - h - w * .6}L${x + w} ${y - h}V${y}Z" fill="${f}"/><rect x="${x + w * .38}" y="${y - h * .75}" width="${w * .24}" height="${h * .4}" fill="#ffd98a"/>`;
  const torre = (x, y, w, h, f) => `<path d="M${x} ${y}V${y - h}H${x + w}V${y}Z" fill="${f}"/><path d="M${x - 3} ${y - h}L${x + w / 2} ${y - h - w * 1.7}L${x + w + 3} ${y - h}Z" fill="${f}"/><rect x="${x + w / 2 - 2}" y="${y - h + 8}" width="4" height="9" rx="2" fill="#ffd98a"/>`;
  const morro = (y, f, a = 14) => `<path d="M0 ${y}Q60 ${y - a} 130 ${y - 3}T270 ${y - 6}T400 ${y - 2}V120H0Z" fill="${f}"/>`;
  const pinho = (x, y, h, f) => `<path d="M${x} ${y}L${x + h * .28} ${y - h}L${x + h * .56} ${y}Z" fill="${f}"/>`;
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const D = {
    vila: () => morro(76, t[2]) + torre(300, 80, 14, 40, t[3]) + morro(92, t[3]) + R(5, i => casa(30 + i * 62, 100 - (i % 2) * 5, 34, 17, t[4])) + morro(108, t[4], 8),
    cidade: () => R(9, i => torre(i * 46 + 4, 90, 16, 24 + (i * 13) % 30, t[2])) + R(10, i => casa(i * 42 - 6, 108, 38, 22 + (i * 7) % 15, t[i % 2 ? 3 : 4])),
    castelo: () => tri(-30, 180, 60, 92, t[2]) + tri(260, 190, 54, 92, t[2]) + torre(140, 96, 20, 48, t[3]) + torre(186, 96, 28, 62, t[4]) + torre(238, 96, 20, 44, t[3]) + `<rect x="140" y="66" width="118" height="34" fill="${t[3]}"/>` + morro(100, t[4]),
    floresta: () => R(16, i => pinho(i * 27 - 10, 88, 44 + (i * 17) % 22, t[2])) + R(13, i => pinho(i * 34 - 16, 104, 50 + (i * 23) % 26, t[3])) + R(9, i => pinho(i * 52 - 20, 124, 46 + (i * 19) % 24, t[4])),
    masmorra: () => `<path d="M0 0H400V120H0Z" fill="${t[2]}"/>` + R(4, i => `<path d="M${i * 104 + 14} 120V52Q${i * 104 + 50} 8 ${i * 104 + 86} 52V120Z" fill="${t[4]}"/><circle cx="${i * 104 + 2}" cy="54" r="15" fill="#ff9d4a" opacity=".22"/><circle cx="${i * 104 + 2}" cy="54" r="4" fill="#ffc76b"/>`) + `<path d="M0 104H400V120H0Z" fill="${t[3]}"/>`,
    montanha: () => tri(-20, 170, 70, 100, t[2]) + tri(100, 220, 88, 100, t[2]) + `<path d="M184 38L210 12L236 38L222 34L210 42L198 33Z" fill="#fff"/>` + tri(250, 190, 62, 100, t[3]) + morro(102, t[4]),
    campo: () => morro(74, t[2], 20) + morro(90, t[3], 24) + pinho(320, 96, 34, t[4]) + morro(106, t[4], 12),
    mar: () => `<rect y="66" width="400" height="60" fill="${t[2]}"/><path d="M0 84Q50 78 100 84T200 84T300 84T400 84V120H0Z" fill="${t[3]}"/><path d="M236 80H290L280 92H248ZM262 78V42L286 74Z" fill="#f6ecd8"/><path d="M0 104Q50 97 100 104T200 104T300 104T400 104V120H0Z" fill="${t[4]}"/>`,
    ruinas: () => morro(80, t[2]) + R(6, i => `<rect x="${i * 66 + 14}" y="${50 + (i * 17) % 30}" width="14" height="70" fill="${t[3]}"/><rect x="${i * 66 + 10}" y="${46 + (i * 17) % 30}" width="22" height="6" fill="${t[3]}"/>`) + morro(106, t[4]),
    neve: () => tri(20, 180, 66, 96, t[2]) + tri(190, 220, 78, 96, t[2]) + R(9, i => pinho(i * 46, 104, 32 + (i * 13) % 18, t[3])) + morro(104, t[4]),
  };
  return svg(400, 120, `<defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t[0]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient></defs><rect width="400" height="120" fill="url(#ceu)"/>${c === 'masmorra' ? '' : '<circle cx="86" cy="46" r="15" fill="#fff1cf"/>'}${(D[c] || D.campo)()}`, 'preserveAspectRatio="xMidYMax slice"');
}

function inimigo(tipo) {
  const olhos = (x, y, g, c = '#ffe08a') => `<circle cx="${x - g}" cy="${y}" r="3.4" fill="${c}"/><circle cx="${x + g}" cy="${y}" r="3.4" fill="${c}"/>`;
  return svg(100, 100, `<ellipse cx="50" cy="93" rx="34" ry="5" fill="#000" opacity=".3"/>` + ({
    mago: `<path d="M50 10Q76 20 74 48Q88 66 86 92H14Q12 66 26 48Q24 20 50 10Z" fill="#5b4a86"/><path d="M50 10Q76 20 74 48Q88 66 86 92H60Q70 50 50 10Z" fill="#40336a"/><ellipse cx="50" cy="42" rx="16" ry="18" fill="#15111f"/>${olhos(50, 42, 6)}<rect x="30" y="66" width="22" height="16" rx="2" fill="#8a3340" transform="rotate(-10 41 74)"/>`,
    bandido: `<path d="M18 92Q20 60 50 58T82 92Z" fill="#7a5638"/><path d="M50 58Q80 60 82 92H56Z" fill="#5c3f29"/><circle cx="50" cy="38" r="21" fill="#dba57c"/><path d="M28 36Q28 12 52 14T72 36Q50 26 28 36Z" fill="#3b2a24"/><path d="M29 43H71Q70 60 50 61T29 43Z" fill="#9e3540"/>${olhos(50, 37, 8, '#1a1416')}<path d="M76 88L92 44L96 46L84 90Z" fill="#d5dbe0"/>`,
    fera: `<path d="M12 90Q8 54 36 46L30 22L46 36H56L74 22L68 46Q94 56 88 90L76 74L70 91L58 78L44 78L34 91L26 74Z" fill="#6f7d8c"/><path d="M56 36L74 22L68 46Q94 56 88 90L76 74L70 91L58 78Z" fill="#54616f"/>${olhos(50, 50, 10, '#ff6b5a')}<path d="M38 62H62L58 72L54 65L50 73L46 65L42 72Z" fill="#fff"/>`,
    demonio: `<path d="M50 30Q4 8 4 60Q18 52 28 66ZM50 30Q96 8 96 60Q82 52 72 66Z" fill="#7b1f33"/><path d="M26 92Q24 58 50 54T74 92Z" fill="#2b2030"/><circle cx="50" cy="40" r="19" fill="#3c2c44"/><path d="M34 30Q24 20 28 4Q38 14 44 24ZM66 30Q76 20 72 4Q62 14 56 24Z" fill="#e6dccb"/>${olhos(50, 40, 7, '#ff4d5e')}<path d="M42 50Q50 56 58 50" stroke="#ff4d5e" stroke-width="2.5" fill="none"/>`,
    golem: `<path d="M22 92V62L10 74V44L30 36V16L52 8L72 18V38L92 46V76L78 62V92H58V78H44V92Z" fill="#8c8a7c"/><path d="M52 8L72 18V38L92 46V76L78 62V92H58Z" fill="#6c6a5f"/><path d="M34 50L46 60L42 72M66 48L60 58" stroke="#55534a" stroke-width="3" fill="none"/>${olhos(50, 28, 9, '#7ff0d0')}`,
  }[tipo] || ''));
}
const IC = { hist: 'M4 5q4-2 8 1q4-3 8-1v14q-4-2-8 1q-4-3-8-1zM12 6v14', ficha: 'M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM4 21q1-7 8-7t8 7', grim: 'M6 3h12v18H6zM9 3v18M13.5 9v6M10.8 12h5.4', bolsa: 'M5 9h14l1 12H4zM8 9V7a4 4 0 0 1 8 0v2', adm: 'M3 8l4 4l5-7l5 7l4-4l-2 11H5z', env: 'M4 12L20 4l-5 16l-4-7z', mais: 'M12 5v14M5 12h14', x: 'M6 6l12 12M18 6L6 18', volta: 'M9 6L3 12l6 6M3 12h12a5 5 0 0 1 0 10', stop: 'M7 7h10v10H7z', dado: 'M12 2l9 5v10l-9 5l-9-5V7zM12 8l5 8H7zM12 2v6M3 7l4 9M21 7l-4 9' };
const icone = k => svg(24, 24, `<path d="${IC[k]}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`, 'class="ic"');
