/* =====================================================================
   Video 06 · Reto 10 · Pregunta 06 · Los tejidos de seda (taller de seda de Timbío, Cauca, sábado nublado por la tarde) · respuesta A
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'nublado', cielo: [[0, '#9fb4c6'], [.45, '#c6d2da'], [.75, '#e6e8e4'], [1, '#b9c6b0']], sol: ['#f4efe6', 1.8, [-8, 16, 10]], disco: null, relleno: ['#d2dce0', 1.0], hemi: ['#eef2f2', '#4e5e48', 1.55], niebla: ['#d6dcd8', .01], expo: 1.1, polvo: .12, nubes: ['#f4f6f6', '#b4bec4', 14], montes: ['#4e7a52', '#6a9468', '#8eb08a'], valle: '#c4d2bc', faroles: 0, grado: { sh: [.96, .98, 1.0], hi: [1.04, 1.01, .96], sat: 1.16, sel: 0, vig: .9, hatch: .06, mix: .3, clar: .6 } };
const ZA = P3D.zona('nublado'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#2a2440', '--inkrgb': '42,36,64', '--data': '#b8233a' });
const VIDEO = { dur: 137.0, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
/* subtítulos: las variables se escriben b y c, y las ecuaciones con signos */
fx(5, 'Llamemos b a las bufandas y c a los chales.'); fx(7, 'Opción A: 2b + 5c = 31 y 3b + 6c = 42.'); fx(8, 'Opción B: 2b + 3c = 31 y 5b + 6c = 42.'); fx(9, 'Opción C: las de la A, pero con los totales cambiados.'); fx(10, 'Y opción D: las de la B, con los totales cambiados.');
fx(14, '2b + 5c = 31.'); fx(16, '3b + 6c = 42.'); fx(20, '2b + 3c para la bufanda, 5b + 6c para el chal.'); fx(23, '«Mija, aquí tejemos bufandas, no las destejemos».'); fx(24, 'La respuesta es la opción A.');
const EN = ['Rows or columns: the system trap.', 'The typical mistake is believing that each row of the table is an equation.', "Saturday afternoon in a silk workshop in Timbío, Cauca, and the cooperative is closing the week's accounts.", 'Doña Aurora, the senior weaver, knows that each scarf uses 2 skeins of thread and 3 hours of work, and each shawl uses 5 skeins and 6 hours.', 'During the week, 31 skeins were used and 42 hours were worked, but nobody wrote down how many garments were made.', 'Let b be the scarves and c the shawls.',
  'Which system lets us find those quantities?', 'Option A: 2b + 5c = 31 and 3b + 6c = 42.', 'Option B: 2b + 3c = 31 and 5b + 6c = 42.', 'Option C: the ones in A, but with the totals swapped.', 'And option D: the ones in B, with the totals swapped.', 'Pause and try it.',
  'Step 1: one equation for the skeins and another for the hours.', 'Step 2: skeins: 2 per scarf, 5 per shawl, 31 in total.', '2b + 5c = 31.', 'Step 3: hours: 3 per scarf, 6 per shawl, 42 in total.', '3b + 6c = 42.', 'In the workshop: solving the system gives 8 scarves and 3 shawls.', 'Check: 16 + 15 = 31 skeins; 24 + 18 = 42 hours.',
  'But Mayerly, the granddaughter, copies the table row by row:', '2b + 3c for the scarf, 5b + 6c for the shawl.', 'She solves it, and the notebook says: −20 scarves.', 'Doña Aurora looks at her over her glasses:', '"Mija, here we weave scarves, we don\'t unweave them."',
  'The answer is option A.', 'B mixes the skeins and the hours of a single garment in one equation.', 'C sets the skeins equal to 42, which were hours.', 'And D makes both mistakes together.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 6): bufanda 2 madejas y 3 h; chal 5 madejas y 6 h; 31 madejas y 42 h → b = 8, c = 3. Por filas: b = −20 */
const SOL = (a, b, e, c, d, f) => { const D = a * d - b * c; return [(e * d - b * f) / D, (a * f - e * c) / D]; };
{ const [b, c] = SOL(2, 5, 31, 3, 6, 42), [bm, cm] = SOL(2, 3, 31, 5, 6, 42); if (b !== 8 || c !== 3 || 2 * b + 5 * c !== 31 || 3 * b + 6 * c !== 42 || bm !== -20 || Math.abs(cm - 71 / 3) > 1e-9 || Math.abs(SOL(2, 5, 42, 3, 6, 31)[0] + 97 / 3) > 1e-9 || Math.abs(SOL(2, 3, 42, 5, 6, 31)[0] + 53) > 1e-9 || 2 * 8 !== 16 || 5 * 3 !== 15 || 3 * 8 !== 24 || 6 * 3 !== 18) throw new Error('datos'); }

/* ------------------------------ tiempos de la voz ------------------------------ */
const tErr = 3.71, tSab = 7.92, tAur = 14.14, tBuf = 16.44, t2m = 17.18, t3h = 18.36, tChal = 20.52, t5m = 21.16, t6h = 22.1, tSem = 23.45, t31 = 24.64, t42 = 26.46, tNadie = 27.96, tVar = 30.79, tVb = 31.37, tVc = 32.65, tPre = 34.43;
const tO = [37.01, 44.0, 51.35, 55.19], tP0 = 58.69, tP1 = 60.9;
const tS1 = 61.0, tS2 = 65.21, t2b = 66.93, t5c = 67.93, t31b = 69.02, tEq1 = 69.43, tS3 = 73.41, t3b = 74.95, t6c = 75.99, t42b = 76.99, tEq2 = 77.78;
const tTall = 81.98, t8 = 84.65, t3c = 85.5, tComp = 86.65, t16 = 87.66, t15 = 88.19, t31c = 88.75, t24 = 90.14, t18 = 90.79, t42c = 91.47;
const tPero = 93.28, tFila = 94.93, tMal1 = 95.7, tMal2 = 98.21, tRes = 101.62, tMenos = 103.12, tGaf = 105.5, tMija = 107.9, tDest = 110.4;
const tResp = 111.57, tDa = 112.48, tDb = 113.48, tDc = 117.66, tDd = 121.36, tDos = 122.38, tOut = 124.23, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [101.9, 104.78], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 26% at 50% 3%,rgba(255,255,255,.78),transparent 72%),radial-gradient(ellipse 60% 30% at 88% 86%,rgba(200,16,46,.12),transparent 72%),radial-gradient(ellipse 55% 28% at 10% 70%,rgba(217,162,27,.16),transparent 72%),linear-gradient(180deg,#dfe7ee 0%,#eceff0 36%,#f6f1e6 68%,#fbf0de 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'nublado'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: hilos de seda que cruzan despacio de lado a lado, como en el telar */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488); g.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const y0 = 30 + i * 66 + 10 * Math.sin(t * .4 + i), c = ['rgba(200,16,46,.16)', 'rgba(217,162,27,.2)', 'rgba(63,138,74,.14)'][i % 3]; g.strokeStyle = c; g.lineWidth = 1.6; g.beginPath(); for (let x = -10; x <= 550; x += 18) { const y = y0 + 7 * Math.sin(x * .02 + t * .9 + i * 1.3); x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 4; i++) { const u = (t * (.035 + .01 * hash(i)) + hash(i * 5)) % 1, x = -30 + u * 600, y = 70 + 340 * hash(i * 11) + 6 * Math.sin(t * 1.4 + i); g.fillStyle = ['rgba(200,16,46,.26)', 'rgba(217,162,27,.3)'][i % 2]; g.beginPath(); g.ellipse(x, y, 13, 4.5, 0, 0, 7); g.fill(); } });
const PI = Math.PI;
const INK = '#2a2440', ROJ = '#c8102e', SED = '#b8233a', ORO = '#d9a21b', VER = '#2f8a4a', MON = '#3f8a4a', CRE = '#fffaf0', AZU = '#2f6fb8', TUR = '#0b8a96';
const cN = [[0, '#9fb4c6'], [.45, '#c6d2da'], [.75, '#e6e8e4'], [1, '#b9c6b0']];
const CFG = { ext: ['E'], montes: .75, valle: ['#c4d2bc', .4], umbral: .92, bloom: .16, far: 700, luces: {
  ext: { cielo: cN, sol: ['#f4efe6', 1.8, [-8, 16, 10]], hemi: ['#eef2f2', '#4e5e48', 1.55], niebla: ['#d6dcd8', .01], relleno: .95, env: .65 },
  int: { cielo: cN, sol: ['#f2ede4', 1.9, [-10, 6, -12]], hemi: ['#fff4e6', '#6a5a4c', 1.85], niebla: ['#efe6da', .002], relleno: 1.05, env: .75 },
  cu: { cielo: cN, sol: ['#f2ede4', 1.7, [-10, 6, -12]], hemi: ['#fff6ea', '#6a5a4c', 2.0], niebla: ['#efe6da', .001], relleno: 1.1, env: .8 },
  tur: { cielo: cN, sol: ['#f6f0e6', 1.8, [-6, 9, 6]], hemi: ['#fff8ee', '#6a5a4c', 2.05], niebla: ['#efe6da', .001], relleno: 1.1, env: .8 } } };
