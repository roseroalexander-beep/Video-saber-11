/* =====================================================================
   Video 10 · Reto 10 · Pregunta 10 · La luz de las islas Feroe (granja de ovejas junto a los acantilados, junio, 9 p. m.) · respuesta C
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'atardecer', cielo: [[0, '#3d5f9a'], [.32, '#8fa6c8'], [.56, '#e8c4b0'], [.7, '#ffd89a'], [.78, '#f4b070'], [1, '#7a6a52']], sol: ['#ffc27a', 3.0, [-14, 3.4, -16]], relleno: ['#a8bcd8', .8], hemi: ['#f2dcc8', '#3f5a32', 1.2], niebla: ['#ecc8a6', .0022], expo: 1.04, polvo: .25, nubes: ['#ffe8d8', '#e8b8a8', 4], montes: ['#4a6468', '#5e7a78', '#7a928c'], valle: '#c8b8a0', faroles: 0, grado: { sh: [.92, .96, 1.04], hi: [1.06, 1.0, .92], mix: .35, sat: 1.12, sel: 0, hatch: .05, clar: .5, vig: .82 } };
const ZA = P3D.zona('atardecer'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1f3340', '--inkrgb': '31,51,64', '--data': '#2f7a5a' });
const VIDEO = { dur: 114.0, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(5, 'aquí las horas de luz de cada día se aproximan con la función L(t) = 12 + 7·sen(2πt/365), donde t son los días desde el 20 de marzo.');
const EN = ['Amplitude is not the difference.', 'The typical mistake is believing that the 7 in the formula is the gap between the longest and the shortest day.', 'It is 9 p.m. on a June day in the Faroe Islands, in northern Europe, and the sun is still up.', 'Mayra, an exchange student from Bucaramanga, cannot sleep.', 'Rói, the shepherd hosting her, explains:',
  'here the daylight hours of each day are approximated by L(t) = 12 + 7·sin(2πt/365), where t is the number of days since March 20.', 'Mayra wants to know how much the day changes, because she will come back in December to hike the cliffs.',
  'According to the function, approximately how many more hours of daylight does the longest day have than the shortest one?', 'A says 7; B, 12; C, 14; and D, 19.', 'Pause and try it.',
  'Step 1: the sine is always between minus one and one.', 'Step 2: the longest day is when the sine equals one:', '12 + 7 = 19 hours of daylight, around June 20.', 'The shortest, when it equals minus one:', '12 − 7 = 5 hours, around December 20.', 'Step 3: we subtract: 19 − 5 = 14 hours.',
  'On the farm:', 'in June, Rói has 19 hours of daylight to move his sheep; in December, only 5.', '14 hours of difference: twice the amplitude.', 'But Mayra reads the formula in a hurry and writes down:', 'the day only changes by 7 hours.', 'She plans an 8-hour hike for December, and she would be left in the dark halfway along the cliff.', 'For now, she stays awake waiting for nightfall… and the sun, in no hurry at all, does not go down.',
  'The answer is C: 14 hours.', 'A takes the amplitude, 7, which is only the distance from the center to the maximum.', 'B takes the 12, which is the center of the graph.', 'And D takes the longest day, 19, but does not subtract the shortest one.',
  'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 10): L(t) = 12 + 7·sen(2πt/365); sen ∈ [−1, 1] → máx 19 (t ≈ 91, 20 de junio), mín 5 (t ≈ 274, 20 de diciembre), diferencia 14 = 2 × 7 → C */
const Lf = t => 12 + 7 * Math.sin(2 * Math.PI * t / 365), LMAX = 12 + 7, LMIN = 12 - 7, DIF = LMAX - LMIN;
{ if (LMAX !== 19 || LMIN !== 5 || DIF !== 14 || DIF !== 2 * 7 || Math.abs(Lf(365 / 4) - 19) > 1e-9 || Math.abs(Lf(3 * 365 / 4) - 5) > 1e-9) throw new Error('datos'); }
/* las 24 horas del día en la cerca: junio 19 postes (3–21), diciembre 5 (10–14), centrados en el mediodía; diferencia 7 + 7 */
const JUN = [3, 21], DIC = [10, 14];
{ const n = ([a, b]) => b - a + 1, d = [...Array(24)].filter((_, i) => i >= JUN[0] && i <= JUN[1] && !(i >= DIC[0] && i <= DIC[1])).length; if (n(JUN) !== 19 || n(DIC) !== 5 || d !== 14) throw new Error('cerca'); }

/* ------------------------------ tiempos de la voz ------------------------------ */
const tCtx = 8.74, tFer = 11.15, tSolA = 13.22, tMay = 14.0, tBuc = 16.29, tRoi = 17.91, tAqui = 21.05, tHor = 21.48, tFun = 23.62, tL = 24.0, t12 = 24.86, t7 = 25.29, tSen = 25.91, tArg = 26.29, t365 = 27.05, tDonde = 28.71, tMar = 29.85;
const tQui = 31.34, tCam = 32.27, tDic = 33.7, tAcan = 34.7, tPre = 35.95, tO = [41.37, 42.33, 43.26, 44.37], tP0 = 45.85, tP1 = 46.73;
const tS1 = 47.68, tEnt = 49.27, tS2 = 50.91, tVale1 = 53.16, t19 = 54.58, tJun = 56.49, tCorto = 57.2, tVm1 = 58.24, t5 = 60.44, tDicb = 61.28, tS3 = 62.25, t14 = 64.69;
const tGra = 66.05, TUR0 = 66.4, TUR1 = 72.4, tDob = 72.53, tAmp = 73.1, tPero = 74.31, tAnota = 75.7, tNota = 76.34, t7b = 77.26, tPlan = 78.36, t8 = 79.85, tOsc = 81.35, tAhora = 83.43, tSolb = 85.83, tNoBaja = 87.43;
const tResp = 88.83, t14r = 89.86, tDa = 91.1, tDb = 95.08, tDd = 97.95, tResta = 100.6, tOut = 102.14, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [80.6, 82.75], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 26% at 18% 4%,rgba(255,236,200,.9),transparent 72%),radial-gradient(ellipse 60% 30% at 88% 86%,rgba(47,122,90,.18),transparent 72%),radial-gradient(ellipse 55% 28% at 10% 70%,rgba(244,176,112,.22),transparent 72%),linear-gradient(180deg,#c8d4ec 0%,#f2dcd0 38%,#f8e4c8 68%,#f4ecd8 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'atardecer'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
const osc = h('div', { class: 'abs', style: 'inset:0;z-index:2;pointer-events:none;opacity:0;background:linear-gradient(180deg,rgba(10,16,34,.9) 0%,rgba(14,22,44,.72) 55%,rgba(8,12,24,.86) 100%)' }, MW);   /* diciembre: cae la oscuridad a mitad del acantilado */
/* arriba: líneas suaves de colinas verde musgo y gaviotas que planean, con la luz dorada del sol bajo */
CUSTOM.push(t => { osc.style.opacity = (t >= 80.6 && t < 83.43 ? .82 * sm(80.75, 82.2, t) : 0).toFixed(3); vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let k = 0; k < 2; k++) { g.strokeStyle = k ? 'rgba(47,122,90,.16)' : 'rgba(31,51,64,.12)'; g.lineWidth = 1.5; g.beginPath(); for (let x = 0; x <= 540; x += 8) g.lineTo(x, 470 - k * 14 + 10 * Math.sin(x * .011 + k * 2 + t * .05) + 5 * Math.sin(x * .03 + k)); g.stroke(); }
  for (let i = 0; i < 3; i++) { const x = ((t * (9 + 3 * i) + i * 190) % 620) - 40, y = 40 + i * 26 + 6 * Math.sin(t * .8 + i), a = 4 * Math.sin(t * 3.2 + i * 2); g.strokeStyle = 'rgba(31,51,64,.35)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - 9, y - a); g.quadraticCurveTo(x - 4, y - 3 - a, x, y); g.quadraticCurveTo(x + 4, y - 3 - a, x + 9, y - a); g.stroke(); } });
const PI = Math.PI;
const INK = '#1f3340', ROJ = '#c8102e', ORO = '#e8a818', VER = '#2f7a5a', MUS = '#5a7a3a', CRE = '#fffaf0', AZU = '#2f5f9a', NOC = '#24345a', COR = '#e8603a', TUR = '#138a86';
const cF = [[0, '#3d5f9a'], [.32, '#8fa6c8'], [.56, '#e8c4b0'], [.7, '#ffd89a'], [.78, '#f4b070'], [1, '#7a6a52']];
const cD = [[0, '#5a6e90'], [.4, '#a8b4c8'], [.62, '#d8c4c4'], [.74, '#f0c0a0'], [.8, '#c89a88'], [1, '#5a5a5a']];
const cN = [[0, '#0e1830'], [.3, '#16223e'], [.5, '#1e2c4a'], [.7, '#2c3c5e'], [.8, '#3a4a66'], [1, '#141820']];
const CFG = { ext: ['E', 'D'], montes: .5, valle: ['#c8b8a0', .25], umbral: .9, bloom: .22, far: 900, luces: {
  ext: { cielo: cF, sol: ['#ffc27a', 3.0, [-14, 3.4, -16]], hemi: ['#f2dcc8', '#3f5a32', 1.25], niebla: ['#ecc8a6', .0022], relleno: .85, env: .7 },
  cue: { cielo: cF, sol: ['#ffc27a', 2.8, [-12, 4.2, -6]], hemi: ['#f6e2d0', '#4a5a3a', 1.5], niebla: ['#ecc8a6', .003], relleno: .95, env: .75 },
  tur: { cielo: cF, sol: ['#ffd29a', 2.6, [-8, 9, -6]], hemi: ['#fff0e0', '#4a5a3a', 1.6], niebla: ['#ecc8a6', .002], relleno: 1.0, env: .8 },
  int: { cielo: cF, sol: ['#ffc890', 2.6, [-3, 2.4, -8]], hemi: ['#fff0e0', '#6a5a48', 1.7], niebla: ['#f4e6d4', .002], relleno: 1.0, env: .75 },
  cu: { cielo: cF, sol: ['#ffc890', 2.4, [-3, 2.4, -8]], hemi: ['#fff2e2', '#6a5a48', 1.85], niebla: ['#f4e6d4', .001], relleno: 1.05, env: .8 },
  dic: { cielo: cD, sol: ['#ffb890', 1.7, [-14, 1.6, -10]], hemi: ['#c8d4e8', '#3a4040', 1.05], niebla: ['#b8c4d4', .006], relleno: .75, env: .6 },
  osc: { cielo: cN, sol: ['#8aa0d0', .4, [-10, 6, -4]], hemi: ['#4a5a80', '#101418', .6], niebla: ['#1a2438', .01], relleno: .4, env: .3 } } };
