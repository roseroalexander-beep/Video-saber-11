/* =====================================================================
   Video 10 · Reto 9 · Pregunta 10 · Los silos de la misma lámina (Cereté, Córdoba, 4 p. m., antes del aguacero) · respuesta A
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'mediodia', cielo: [[0, '#5a7ab0'], [.42, '#8eb0d8'], [.7, '#f0e0b0'], [1, '#a8a878']], sol: ['#ffe8b8', 2.8, [-14, 18, 8]], disco: ['#fff4d0', 2.2, [-90, 50, 40], false], relleno: ['#a8bcd8', .8], hemi: ['#f4ecd8', '#5a6a3a', 1.15], niebla: ['#d8dcd0', .006], expo: 1.0, polvo: .2, nubes: ['#f0f0f4', '#7a8494', 12], montes: ['#6a8a5a', '#88a070', '#a8b890'], valle: '#b8c890', faroles: 0, grado: { sh: [.94, .96, 1.04], hi: [1.05, 1.02, .94], sat: 1.1, vig: .9, hatch: .06, mix: .3 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1e2a3a', '--inkrgb': '30,42,58', '--data': '#2a6ab0' });
const VIDEO = { dur: 132.9, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(2, '4:00 de la tarde en Cereté, Córdoba.'); fx(7, 'El silo 1 quedó de 3 metros de alto.'); fx(15, 'Paso 1: el contorno de la base mide 6 metros en el silo 1, y 3 en el 2.'); fx(21, 'En el silo 1 cabe el doble.'); fx(34, 'Y la D falla porque ¼ por 2 es ½:'); fx(20, 'Paso 3: 4 por ½, 2.');
SENTS.splice(13, 1, { t0: 39.82, t1: 45.9, es: 'A, no, porque el silo 1 tiene el doble de radio, que se eleva al cuadrado, y le cabe el doble;' }, { t0: 45.97, t1: 50.45, es: 'B, no, porque el silo 2 tiene el doble de altura, y le cabe el doble;' }, { t0: 50.49, t1: 53.6, es: 'C, sí, porque las paredes tienen la misma área;' }, { t0: 53.69, t1: 58.04, es: 'y D, sí, porque la altura que gana el silo 2 compensa el radio que pierde.' });
const EN = ['The tall silo falls short:', 'the typical mistake is believing that, with the same sheet, the same amount always fits.', '4:00 in the afternoon in Cereté, Córdoba.', 'The clouds are coming, and Don Eustaquio’s corn is still outside.', 'In the workshop, Libia finishes welding 2 cylindrical silos.', 'One must be chosen and filled, before the downpour.', 'The walls came from 2 equal sheets, 6 meters by 3, joining 2 opposite sides of each one.', 'Silo 1 ended up 3 meters tall.', 'Silo 2, 6.', 'Don Eustaquio claims:', 'since the sheets are equal, the same amount of corn fits in both silos.',
  'The question: is the claim true?', 'The options are:', 'A, no, because silo 1 has twice the radius, which is squared, and twice as much fits;', 'B, no, because silo 2 has twice the height, and twice as much fits;', 'C, yes, because the walls have the same area;', 'and D, yes, because the height silo 2 gains makes up for the radius it loses.', 'Pause and try it.',
  'Step 1: the outline of the base measures 6 meters in silo 1, and 3 in silo 2.', 'Twice the outline, twice the radius.', 'Step 2: the volume is pi, times radius squared, times height.', 'With twice the radius, the square gives 4.', 'With half the height, it becomes half.', 'Step 3: 4 times ½, 2.', 'Twice as much fits in silo 1.', 'In the yard: the short and wide one beats the tall and thin one.',
  'But Don Eustaquio thinks it makes no difference, and picks the tall one, because it looks more elegant.', 'The corn falls through the pipe, and the silo fills up super fast… and half the harvest is still on the ground.', 'The first drop falls.', 'Libia turns the pipe toward the short silo:', 'everything that was missing goes in, and there is still room left.', 'The downpour breaks, and the corn is safe.', 'Except for a handful.', 'A hen stands on top of it, and won’t let anyone pick it up.',
  'The answer is A.', 'B looks only at the height, and forgets the radius.', 'C confuses the sheet that is used with the corn that fits.', 'And D fails because ¼ times 2 is ½:', 'it does not make up for it.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length + ' :: ' + SENTS.map(q => q.es.slice(0, 12)).join('|'));
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 9, pregunta 10): lámina 6 × 3; silo 1 contorno 6, alto 3; silo 2 contorno 3, alto 6 */
const R1 = 6 / (2 * Math.PI), R2 = 3 / (2 * Math.PI), V1 = Math.PI * R1 * R1 * 3, V2 = Math.PI * R2 * R2 * 6;
if (Math.abs(R1 / R2 - 2) > 1e-9 || Math.abs(V1 / V2 - 2) > 1e-9 || Math.abs(V1 - 27 / Math.PI) > 1e-9 || 6 * 3 !== 18 || .25 * 2 !== .5 || 4 * .5 !== 2) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tLug = 6.82, tNub = 8.82, tMai = 10.21, tTal = 12.5, tSol = 14.02, tEsc = 16.0, tAgu = 18.07, tPar = 19.48, t63 = 21.51, tUni = 22.84, tS1 = 25.09, tS2s = 27.63, tAfi = 28.7, tCom = 30.73, tMis = 33.36, tPre = 35.17, tOpc = 38.32, tO = [39.82, 45.97, 50.49, 53.69], tP0 = 58.91, tP1 = 60.82;
const tPa1 = 60.82, tC6 = 62.91, tC3 = 64.5, tDob = 65.73, tPa2 = 67.93, tVol = 68.95, tR2 = 71.61, t4 = 73.79, tMit = 74.51, tPa3 = 76.85, t42 = 77.94, tD2 = 79.03, tCab = 79.78, tPat = 81.67, tBaj = 82.55, tAlt = 83.98;
const tEus = 85.51, tEle = 88.77, tTub = 89.83, tLle = 91.7, tMit2 = 93.11, tGot = 94.74, tGir = 97.04, tEnt = 99.16, tSob = 101.14, tAgua = 102.6, tSal = 104.46, tPun = 105.43, tGal = 106.63, tRec = 108.86;
const tResp = 110.03, tRa = 110.93, tDb = 111.67, tDc = 114.44, tDd = 117.72, tNoc = 120.46, tOut = 121.92, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [87.2, 89.4], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .6 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 24% at 18% 10%,rgba(255,240,190,.75),transparent 70%),radial-gradient(ellipse 80% 30% at 85% 6%,rgba(110,130,170,.35),transparent 72%),linear-gradient(180deg,#b8c8e0 0%,#dce4e8 34%,#f6eccc 68%,#fbe2a8 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: granos de maíz que caen despacio y, desde la gota, lluvia que se va volviendo aguacero */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 12; i++) { const y = ((t * (10 + 8 * hash(i)) + hash(i * 5) * 560) % 560) - 40, x = 30 + 480 * hash(i * 13) + 10 * Math.sin(t + i), a = t * 1.5 + i; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(246,190,40,.55)'; g.beginPath(); g.ellipse(0, 0, 4.5, 6, 0, 0, 7); g.fill(); g.restore(); }
  const k = t < tGot ? 0 : t < tAgua ? .25 : t < 121 ? 1 : Math.max(0, 1 - (t - 121) / 6); for (let i = 0; i < 60 * k; i++) { const sp = 260 + 140 * hash(i), y = ((t * sp + hash(i * 3) * 600) % 600) - 60, x = 540 * hash(i * 7) + y * .12; g.strokeStyle = 'rgba(120,150,200,.35)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y + 22); g.stroke(); } });
const PI = Math.PI;
const INK = '#1e2a3a', ROJ = '#c8102e', NAR = '#f07818', MAI = '#e8a818', MAc = '#f6c84a', TUR = '#0b7c86', MOR = '#6a3ab8', VER = '#3a8a3a', CRE = '#fffaf0', AZU = '#2a6ab0', GRS = '#8a94a0';
const cT = [[0, '#5a7ab0'], [.42, '#8eb0d8'], [.7, '#f0e0b0'], [1, '#a8a878']], cL = [[0, '#5a6a84'], [.45, '#8a98ac'], [.72, '#b8c0c8'], [1, '#7a8078']];
const CFG = { ext: ['T'], montes: .6, valle: ['#b8c890', .3], umbral: .93, bloom: .22, far: 1200, luces: {
  tarde: { cielo: cT, sol: ['#ffe8b8', 2.8, [-14, 18, 8]], hemi: ['#f4ecd8', '#5a6a3a', 1.15], niebla: ['#d8dcd0', .006], relleno: .8, env: .7 },
  nubla: { cielo: cL, sol: ['#e0e6ee', 1.5, [-10, 18, 6]], hemi: ['#dfe6ee', '#4a5040', 1.25], niebla: ['#b8c0c4', .012], relleno: .85, env: .6 },
  tur: { cielo: cT, sol: ['#fff0d0', 2.6, [-14, 18, 8]], hemi: ['#f8f0e0', '#5a6a3a', 1.25], niebla: ['#e0e0d4', .003], relleno: .85, env: .7 } } };
