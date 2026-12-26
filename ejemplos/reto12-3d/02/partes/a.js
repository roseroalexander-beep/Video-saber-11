/* =====================================================================
   Video 02 · Reto 12 · Pregunta 02 · La campana del lunes (Nobsa, Boyacá, tarde de sol) · respuesta C
   Película 3D (estilo de los Retos 9–11, colores alegres) · arriba la matemática, abajo la historia · Guion de rodaje: rodaje.md
   ===================================================================== */
const cTar = [[0, '#4f8ad8'], [.42, '#94c2ec'], [.72, '#f6e2b8'], [1, '#a8b878']];
const ATM = { base: 'mediodia', cielo: cTar, sol: ['#ffe6b8', 2.6, [-12, 14, 9]], disco: ['#fff4d0', 2.0, [-90, 52, 60], false], relleno: ['#b8cce4', .9], hemi: ['#f6efe0', '#6a5a3a', 1.25], niebla: ['#e0e6e4', .004], expo: 1.08, polvo: .25, nubes: ['#ffffff', '#b8c4d4', 12], montes: ['#5a8a4a', '#7aa860', '#a8c890'], valle: '#c8d8b0', faroles: 0, grado: { sh: [.95, .97, 1.04], hi: [1.06, 1.02, .94], sat: 1.24, sel: 0, vig: .9, hatch: .03, mix: .2, clar: .62 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#2a2320', '--inkrgb': '42,35,32', '--data': '#c8643c' });
const VIDEO = { dur: 153.3, css: ZA.css };
const EN = ['Why is there metal left over?', 'The typical mistake is thinking the heaviest bell uses all the metal in the workshop.', 'Nobsa, Boyacá.', 'The furnace is already red-hot.',
  'Don Teodoro, a lifelong bell maker, must cast today the bell for a rural school that opens on Monday.', "His bronze recipe doesn't change:", '4 kilograms of copper for each kilogram of tin.',
  'On the table there are 60 kilos of copper and 18 of tin.', 'No metal is lost when melting.', 'How many kilograms will the heaviest bell weigh that can be cast without breaking the recipe?',
  'A:', '90.', 'B:', '78.', 'C:', '75.', 'D:', '72.', 'Pause and try it.', 'Step 1:', 'we check how much copper all the tin needs.', '18 times 4, 72 kilos.', 'And there are only 60:', 'the copper runs out first.',
  'Step 2:', 'copper rules.', '60 divided by 4, 15 kilos of tin.', 'Step 3:', 'we add what goes into the mix.', '60 + 15, 75 kilograms.', 'In the workshop:', '15 groups of 4 copper ingots with one of tin.',
  'The bell weighs 75 kilos, and 3 tin ingots are left on the table.', "But Yesid, the 19-year-old apprentice, can't stand seeing leftover metal.", 'While don Teodoro stokes the fire, he tosses the 3 ingots into the crucible:', '78 kilos.',
  'There are no longer 4 parts of copper for each part of tin.', 'They cast the test bell, don Teodoro strikes it… and it sounds like a soup pot.', 'They need more copper or must start over.',
  'The answer is C:', '75 kilograms.', 'A fails:', '90 assumes 72 kilos of copper, and there are only 60.', 'B fails:', '78 uses all the metal and breaks the recipe.', 'And D fails:',
  'it takes tin as a quarter of the bell, when 4 parts copper and one part tin make 5:', 'tin is one fifth.', 'The trick:', 'divide each metal by its part of the recipe.', 'The smaller one rules:', '15 groups of 5 kilos.',
  'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 2): receta 4 kg de cobre : 1 kg de estaño; 60 kg de cobre y 18 kg de estaño */
const CU = 60, SN = 18, PIDE = SN * 4, SNU = CU / 4, TOT = CU + SNU, SOB = SN - SNU, TODO = CU + SN, D72 = SN * 4;
if (PIDE !== 72 || SNU !== 15 || TOT !== 75 || SOB !== 3 || TODO !== 78 || TOT * 4 / 5 !== CU || 90 * 4 / 5 !== 72 || D72 !== 72 || Math.abs(CU / SN - 10 / 3) > 1e-9) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tNob = F(2).t0, tHor = F(3).t0, tTeo = F(4).t0, tLun = palabra('lunes', F(4).t0), tRec = F(5).t0, t4c = F(6).t0, tMes = F(7).t0, tFun = F(8).t0, tPre = F(9).t0;
const tO = [F(10).t0, F(12).t0, F(14).t0, F(16).t0], tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const tS1 = F(19).t0, tMir = F(20).t0, t72 = F(21).t0, tSol = F(22).t0, tAca = F(23).t0, tS2 = F(24).t0, tMan = F(25).t0, t15 = F(26).t0, tS3 = F(27).t0, tSum = F(28).t0, t75 = F(29).t0;
const tTal = F(30).t0, tGru = F(31).t0, tPes = F(32).t0, tQue = palabra('quedan', F(32).t0);
const tYes = F(33).t0, tAvi = F(34).t0, tEch = palabra('echa', F(34).t0), t78 = F(35).t0, tYa = F(36).t0, tCam = F(37).t0, tGol = palabra('golpea', F(37).t0), tOll = palabra('olla', F(37).t0), tToc = F(38).t0;
const tResp = F(39).t0, tRc = F(40).t0, tDa = F(41).t0, tDb = F(43).t0, tDd = F(45).t0, tQui = F(47).t0, tTru = F(48).t0, tDiv = F(49).t0, tMen = F(50).t0, t15b = F(51).t0, tOut = F(52).t0, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [tEch - .1, t78 - .05], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 82% 8%,rgba(255,236,180,.85),transparent 70%),radial-gradient(ellipse 70% 30% at 12% 92%,rgba(232,120,60,.22),transparent 72%),linear-gradient(180deg,#a8ccee 0%,#d4e6f2 34%,#f6eedc 70%,#fbe6c8 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: chispas de la fragua que suben despacio */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 16; i++) { const y = 500 - ((t * (16 + 10 * hash(i)) + hash(i * 5) * 520) % 520), x = 30 + 480 * hash(i * 13) + 14 * Math.sin(t * 1.3 + i), r = 1.4 + 1.6 * hash(i * 7); g.fillStyle = `rgba(${i % 3 ? '240,140,40' : '250,200,80'},${(.25 + .35 * hash(i * 3)) * cl(y / 200)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
const PI = Math.PI;
const INK = '#2a2320', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', COB = '#c8643c', ESTN = '#7f97a6', BRO = '#d39b3a', CRE = '#fffaf0', MOR = '#7a3ab0';
const cInt = [[0, '#4f8ad8'], [.42, '#94c2ec'], [.72, '#f6e2b8'], [1, '#a8b878']], cLun = [[0, '#3f86e0'], [.42, '#8cc6f0'], [.72, '#eef4ea'], [1, '#9cc488']];
const CFG = { ext: ['T', 'E'], montes: 1.0, valle: ['#c8d8b0', .4], umbral: .92, bloom: .22, far: 700, luces: {
  tar: { cielo: cTar, sol: ['#ffe6b8', 2.6, [-12, 14, 9]], hemi: ['#f6efe0', '#6a5a3a', 1.25], niebla: ['#e0e6e4', .004], relleno: .9, env: .7 },
  int: { cielo: cInt, sol: ['#ffe6b8', 2.2, [-12, 14, 9]], hemi: ['#f4e8d8', '#5a4030', 1.45], niebla: ['#e8dccc', .006], relleno: 1.0, env: .65 },
  lun: { cielo: cLun, sol: ['#fff4dc', 2.8, [-6, 17, 9]], hemi: ['#f6f4ea', '#4a7a3a', 1.25], niebla: ['#dce8e4', .004], relleno: .85, env: .72 } } };
