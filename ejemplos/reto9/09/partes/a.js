/* =====================================================================
   Video 09 · Reto 9 · Pregunta 09 · La miel de los tres apiarios (Socorro, Santander, mediodía) · respuesta B
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'mediodia', cielo: [[0, '#4a8ad8'], [.45, '#8ec0ee'], [.75, '#d8ecf8'], [1, '#b8c8a8']], sol: ['#fff6e0', 3.2, [8, 30, 10]], disco: ['#fffbe8', 2.4, [60, 120, -80], false], relleno: ['#b8d4f0', .8], hemi: ['#f4f8ff', '#5a6a3a', 1.2], niebla: ['#d8e8f0', .005], expo: 1.0, polvo: .2, nubes: ['#ffffff', '#c8d4e0', 6], montes: ['#3e6a3a', '#5a844e', '#86a878'], valle: '#a8c088', faroles: 0, grado: { sh: [.94, .96, 1.02], hi: [1.05, 1.02, .94], sat: 1.12, vig: .9, hatch: .06, mix: .3 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#23301c', '--inkrgb': '35,48,28', '--data': '#c88a10' });
const VIDEO = { dur: 143.6, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(1, null, 6.25, 7.76); fx(11, null, 49.19, 50.45); fx(12, null, 50.96, 52.43);
SENTS.splice(10, 1, { t0: 40.73, t1: 41.8, es: 'Las opciones son:' }, { t0: 41.87, t1: 43.5, es: 'A, 24 kilos;' }, { t0: 43.63, t1: 44.5, es: 'B, 22;' }, { t0: 44.54, t1: 45.6, es: 'C, 20;' }, { t0: 45.64, t1: 48.2, es: 'y D, 18.' });
SENTS.splice(0, 1, { t0: 0, t1: 1.59, es: 'Faltan 120 kilos de miel:' }, { t0: 2.11, t1: 5.24, es: 'el error típico es sumar 3 promedios, y dividir entre 3.' });
const EN = ['120 kilos of honey are missing:', 'the typical mistake is adding 3 averages, and dividing by 3.', 'Noon in Socorro, Santander.', 'The bees come and go, and the buyer comes up the path, with a contract under his arm.', 'Eulalia, the beekeeper, has to tell him how much honey, on average, each hive of the association gives.', 'Whatever she promises, she has to deliver.', 'The association has 3 apiaries.', 'In El Roble there are 10 hives, and each one produced, on average, 30 kilos in the year.', 'In La Loma there are 20 hives, of 24 kilos.', 'And in El Río there are 30 hives, of 18 kilos.',
  'The question: what was the average production per hive of the whole association?', 'The options are:', 'A, 24 kilos;', 'B, 22;', 'C, 20;', 'and D, 18.', 'Pause and try it.',
  'Step 1: we calculate all the honey.', '10 times 30, 300.', '20 times 24, 480.', '30 times 18, 540.', 'In total, 1,320 kilos.', 'Step 2: we count all the hives.', '10, plus 20, plus 30: 60.', 'Step 3: we share the honey among the hives.', '1,320 divided by 60: 22 kilos.', 'On the mountain:', 'the average goes down, because there are more hives right where less is produced.',
  'But Norberto, the accountant, already shook hands with the buyer.', 'He added 30, 24 and 18, divided by 3, and promised 24 kilos per hive.', 'For 60 hives, that is 1,440.', 'In the storehouse there are 1,320.', '120 kilos are missing, and the pen is already on the paper.', 'Norberto tries to explain it, and a bee lands on his nose.', 'He keeps talking, very seriously, without moving a muscle.', 'Eulalia crosses out the 24, writes 22, and the buyer signs.', 'The bee is in no hurry at all.',
  'The answer is B.', 'A averages the averages: it gives the same weight to 10 hives as to 30.', 'C averages the number of hives of each apiary, and not the honey.', 'And D is the value that repeats the most:', 'that is the mode, not the average.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length + ' :: ' + SENTS.map(q => q.es.slice(0, 12)).join('|'));
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 9, pregunta 9) */
const AP = [['El Roble', 10, 30], ['La Loma', 20, 24], ['El Río', 30, 18]], MIEL = AP.map(([, n, k]) => n * k), TOTM = MIEL.reduce((a, b) => a + b), TOTC = AP.reduce((a, [, n]) => a + n, 0), PROM = TOTM / TOTC;
if (MIEL.join() !== '300,480,540' || TOTM !== 1320 || TOTC !== 60 || PROM !== 22 || (30 + 24 + 18) / 3 !== 24 || (10 + 20 + 30) / 3 !== 20 || 24 * 60 !== 1440 || 1440 - TOTM !== 120) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tLug = 6.25, tAbe = 8.4, tCom = 10.43, tCon = 11.45, tEul = 13.29, tPro = 16.41, tEnt = 19.38, tAso = 21.82, tRob = 23.86, t30 = 27.63, tLom = 29.0, t24 = 30.68, tRio = 32.23, t18 = 34.42, tPre = 35.95, tOpc = 40.73, tO = [41.87, 43.63, 44.54, 45.64], tP0 = 49.19, tP1 = 50.96;
const tS1 = 50.96, tR1 = 53.34, tR2 = 55.1, tR3 = 58.0, tTot = 60.4, tS2 = 62.53, tC1 = 65.3, tC2 = 65.8, tC3 = 66.5, t60 = 67.3, tS3 = 68.27, tDiv = 71.6, t22 = 73.5;
const tMon = 74.96, tBaj = 76.34, tMen = 78.5, tNor = 80.48, tMan = 82.57, tSum = 84.14, tProm = 88.43, t24b = 88.83, t1440 = 91.0, tBod = 94.31, tFal = 97.2, tEsf = 99.1, tExp = 100.15, tAbj = 103.23, tNar = 104.23, tSig = 105.27, tTac = 108.92, tEsc = 110.44, tFir = 112.3, tAfa = 113.8;
const tResp = 116.49, tRb = 117.25, tDa = 118.1, tDc = 121.91, tDd = 126.47, tMod = 129.17, tOut = 131.76, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [88.3, 90.4], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .6 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 50% 22% at 84% 8%,rgba(255,250,210,.85),transparent 70%),radial-gradient(ellipse 70% 28% at 15% 85%,rgba(240,190,60,.28),transparent 72%),linear-gradient(180deg,#a8d0f0 0%,#cfe6f4 34%,#eef4e4 66%,#fbeccc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: abejas que cruzan en bucles y celdas de panal tenues en las esquinas */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  g.strokeStyle = 'rgba(200,138,16,.22)'; g.lineWidth = 1.5; for (let i = 0; i < 14; i++) { const cx = (i % 2 ? 520 : 20) + (i % 2 ? -1 : 1) * 22 * Math.floor(i / 4), cy = 40 + 24 * (i % 7) + (i % 4) * 8, r = 12; g.beginPath(); for (let k = 0; k <= 6; k++) { const a = k * Math.PI / 3; k ? g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)) : g.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } g.stroke(); }
  for (let i = 0; i < 7; i++) { const u = t * (.12 + .05 * hash(i)) + hash(i * 3), x = 270 + 230 * Math.sin(u * 2 * Math.PI + i) * Math.cos(u * 3.1), y = 240 + 200 * Math.sin(u * 4.3 + i * 2); g.save(); g.translate(x, y); g.rotate(Math.sin(u * 9) * .5); g.fillStyle = 'rgba(255,255,255,.75)'; const w = 5 + 3 * Math.sin(t * 60 + i); g.beginPath(); g.ellipse(-2, -4, 4, w, -.5, 0, 7); g.ellipse(2, -4, 4, w, .5, 0, 7); g.fill(); g.fillStyle = '#e8a818'; g.beginPath(); g.ellipse(0, 0, 6, 4, 0, 0, 7); g.fill(); g.fillStyle = '#2a1a08'; g.fillRect(-2.5, -4, 1.6, 8); g.fillRect(1, -4, 1.6, 8); g.restore(); } });
const PI = Math.PI;
const INK = '#23301c', ROJ = '#c8102e', NAR = '#f07818', MIE = '#d8920a', MIc = '#f6c040', TUR = '#0b7c86', MOR = '#6a3ab8', VER = '#3a7a34', CRE = '#fffaf0', AZU = '#2a6ab0', CAF = '#7a4a20';
const cM = [[0, '#4a8ad8'], [.45, '#8ec0ee'], [.75, '#d8ecf8'], [1, '#b8c8a8']];
const CFG = { ext: ['A'], montes: 1.0, valle: ['#a8c088', .4], umbral: .93, bloom: .2, far: 1400, luces: {
  dia: { cielo: cM, sol: ['#fff6e0', 3.2, [8, 30, 10]], hemi: ['#f4f8ff', '#5a6a3a', 1.2], niebla: ['#d8e8f0', .005], relleno: .8, env: .7 },
  bod: { cielo: cM, sol: ['#ffe8c0', 1.5, [6, 10, 6]], hemi: ['#fff0d8', '#6a5030', 1.2], niebla: ['#e8d8b8', .006], relleno: .75, env: .6 },
  tur: { cielo: cM, sol: ['#fff6e0', 3.0, [8, 30, 10]], hemi: ['#f4f8ff', '#5a6a3a', 1.3], niebla: ['#d8e8f0', .003], relleno: .85, env: .7 } } };
