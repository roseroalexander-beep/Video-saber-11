/* =====================================================================
   Video 05 · Reto 10 · Pregunta 05 · El aire del buceo (arrecife de San Andrés, 10 a. m.) · respuesta D
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'mediodia', cielo: [[0, '#3f86d6'], [.45, '#86bdee'], [.75, '#d4ecf8'], [1, '#c8e0dc']], sol: ['#fff6e2', 3.1, [10, 28, 14]], disco: ['#fffbe8', 2.4, [70, 120, 60], false], relleno: ['#b8d8f0', .85], hemi: ['#f2f8ff', '#6a8a8a', 1.25], niebla: ['#d8eef4', .004], expo: 1.0, polvo: .1, nubes: ['#ffffff', '#c8d6e4', 6], montes: ['#5f9a6a', '#7ab088', '#9cc4a8'], valle: '#cde8e0', faroles: 0, grado: { sh: [.94, .98, 1.03], hi: [1.04, 1.02, .97], sat: 1.15, sel: 0, vig: .9, hatch: .05, mix: .3 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#123a4a', '--inkrgb': '18,58,74', '--data': '#0b8a96' });
const VIDEO = { dur: 105.0, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(29, null, null, 96.55); fx(30, null, 96.58, 98.0);
const EN = ['Reserve air is not to be touched.', 'The typical mistake is believing that all the air in the tank can be used at the bottom.', '10 in the morning on a reef in San Andrés.', 'Instructor Shanice reaches the bottom and checks the pressure gauge:', 'the tank holds 2,400 liters of air.', 'The safety rule is clear: when 600 liters are left, the ascent begins.', 'At the surface she uses 20 liters per minute; at the bottom, because of the water pressure, she uses three times as much.',
  'At most, how many minutes can she stay at the bottom of the reef?', 'A says 120; B, 90; C, 40; and D, 30.', 'Pause and try it.', 'Step 1: the air that can be used down there is what she has minus the reserve:', '2,400 − 600 = 1,800 liters.', 'Step 2: at the bottom she uses three times 20:', '60 liters per minute.', 'Step 3: we divide the available air by the consumption:', '1,800 divided by 60, 30 minutes.',
  'On the reef:', 'at 10:30 the gauge reads 600 liters and Shanice starts going up, with just the right air to do it slowly and safely.', 'But Don Leopoldo, the tourist, does his own calculation:', '2,400 divided by 60, 40 minutes.', 'He wants to stay 10 more minutes to follow a turtle.', 'At minute 40 his tank would be empty, still at the bottom.', 'Shanice shows him the gauge, and a parrotfish nibbles his fins, as if saying:', 'up you go, sir.',
  'The answer is D: 30 minutes.', 'C, 40, divides the whole tank and uses up the reserve.', 'B, 90, uses the surface consumption, 20 liters, and forgets the triple.', 'And A, 120, divides the whole tank by 20:', 'it makes both mistakes together.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 5): 2.400 L, reserva 600 L, 20 L/min en superficie, el triple en el fondo */
const TQ = 2400, RES = 600, GS = 20, GF = 3 * GS, DISP = TQ - RES, MIN = DISP / GF;
if (DISP !== 1800 || GF !== 60 || MIN !== 30 || TQ / GF !== 40 || DISP / GS !== 90 || TQ / GS !== 120) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tDiez = 7.66, tSha = 10.32, tToca = 11.46, tMan = 12.59, tTan = 13.74, t2400 = 14.38, tReg = 16.48, t600 = 19.0, tSub = 20.11, tSup = 21.89, t20 = 23.28, tFon = 24.97, tTri = 27.2, tPre = 28.4, tO = [31.04, 32.59, 34.07, 35.8], tP0 = 36.38, tP1 = 38.1;
const tS1 = 38.18, tMenos = 41.14, t2400b = 42.42, t600b = 43.68, t1800 = 44.54, tS2 = 46.14, tTri2 = 47.85, t20b = 48.26, t60 = 48.87, tS3 = 50.65, tEntre = 52.76, t1800b = 53.88, t60b = 54.85, t30 = 55.6;
const tArr = 56.97, t1030 = 58.14, tMarca = 59.49, t600c = 59.75, tSubir = 61.0, tPero = 65.61, tCuen = 67.59, t2400c = 68.3, t60c = 69.34, t40 = 69.94, tQui = 71.33, tTor = 73.2, tMin40 = 74.44, tVac = 75.88, tMue = 78.49, tLoro = 79.65, tMord = 80.14, tArriba = 81.73;
const tResp = 82.9, tDd = 83.4, tDc = 84.96, tDb = 88.05, tDa = 91.52, tDos = 94.44, tOut = 95.92, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [71.6, 73.6], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 26% at 50% 3%,rgba(255,255,240,.8),transparent 72%),radial-gradient(ellipse 60% 30% at 88% 86%,rgba(255,128,102,.2),transparent 72%),linear-gradient(180deg,#bfe9f2 0%,#d8f3f2 36%,#eef8f0 68%,#fbf1dc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: burbujas que suben y peces de colores por los bordes */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 18; i++) { const x = (i % 2 ? 505 : 35) + 24 * Math.sin(t * 1.1 + i * 1.7), y = 488 - ((t * (16 + 9 * hash(i)) + hash(i * 7) * 520) % 520), r = 2.5 + 4 * hash(i * 3); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.4; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }
  for (let i = 0; i < 6; i++) { const u = ((t * (.03 + .01 * hash(i)) + hash(i * 5)) % 1), x = -40 + u * 620, y = 80 + 360 * hash(i * 11) + 8 * Math.sin(t * 2 + i), d = i % 2 ? 1 : -1; g.save(); g.translate(d > 0 ? x : 540 - x, y); g.scale(d, 1); g.fillStyle = ['rgba(255,128,102,.3)', 'rgba(11,138,150,.25)', 'rgba(242,178,51,.3)'][i % 3]; g.beginPath(); g.ellipse(0, 0, 10, 5, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-9, 0); g.lineTo(-16, -5 + Math.sin(t * 9 + i)); g.lineTo(-16, 5 + Math.sin(t * 9 + i)); g.fill(); g.restore(); } });
const PI = Math.PI;
const INK = '#123a4a', ROJ = '#c8102e', TUR = '#0b8a96', VER = '#2f8a4a', ORO = '#e8a818', AMB = '#f2b233', CRE = '#fffaf0', COR = '#ff7a5c', AZU = '#2f6fb8';
const cD = [[0, '#3f86d6'], [.45, '#86bdee'], [.75, '#d4ecf8'], [1, '#c8e0dc']], cS = [[0, '#0c5a7a'], [.45, '#1f8fb0'], [.75, '#5cc4d8'], [1, '#bff0f4']];
const CFG = { ext: ['B'], montes: .4, valle: ['#cde8e0', .3], umbral: .92, bloom: .2, far: 700, luces: {
  sub: { cielo: cS, sol: ['#e6fbff', 2.4, [4, 30, 6]], hemi: ['#b8f0f8', '#1a5a62', 1.6], niebla: ['#2fa8c4', .05], relleno: .85, env: .6 },
  cer: { cielo: cS, sol: ['#e6fbff', 2.2, [4, 30, 6]], hemi: ['#c8f4fa', '#2a6a6a', 1.8], niebla: ['#3ab4cc', .03], relleno: .95, env: .65 },
  sup: { cielo: cD, sol: ['#fff6e2', 3.1, [10, 28, 14]], hemi: ['#f2f8ff', '#6a8a8a', 1.25], niebla: ['#d8eef4', .004], relleno: .85, env: .7 },
  tur: { cielo: cS, sol: ['#e6fbff', 2.4, [4, 30, 6]], hemi: ['#d0f6fa', '#2a6a6a', 1.9], niebla: ['#3ab4cc', .025], relleno: 1.0, env: .7 } } };
