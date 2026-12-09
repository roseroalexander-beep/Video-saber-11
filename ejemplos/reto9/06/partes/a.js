/* =====================================================================
   Video 06 · Reto 9 · Pregunta 06 · El camino de los alimentos (banco de alimentos de Soacha, 11 a. m., nublado) · respuesta A
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'nublado', cielo: [[0, '#a9bccb'], [.5, '#cdd8de'], [.75, '#eceeec'], [1, '#b8b8a8']], sol: ['#f4f2ec', 1.9, [-8, 14, 8]], disco: null, relleno: ['#d0dce2', 1.0], hemi: ['#e4ecee', '#5a5a4a', 1.6], niebla: ['#cdd4d2', .012], expo: 1.1, polvo: .12, nubes: ['#ffffff', '#c4cacd', 12], montes: ['#86a484', '#9cb698', '#bccab8'], valle: '#cfd2c4', faroles: 0, grado: { sh: [.96, 1, 1.02], hi: [1.04, 1.0, .96], sat: 1.06, vig: .9, hatch: .08, mix: .3 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf2', '--ink': '#24301e', '--inkrgb': '36,48,30', '--data': '#3f8a3a' });
const VIDEO = { dur: 133.3, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(2, '11:00 de la mañana en un banco de alimentos de Soacha.'); fx(39, 'Guarda la lista de reproducción para tus repasos, y sigue a AlexRMate.');
SENTS.splice(12, 1, { t0: 43.22, t1: 46.05, es: 'A: 40, 28, 12 y 20;' }, { t0: 46.12, t1: 49.35, es: 'B: 50, 35 y 15, sin compostaje;' }, { t0: 49.44, t1: 52.0, es: 'C: 30, 35, 15 y 20;' }, { t0: 52.11, t1: 54.27, es: 'y D: 10, 7, 3 y 80.' });
const EN = ['The 35 % that is not 35 %:', 'the typical mistake is putting percentages of different totals in the same circle.', '11:00 in the morning at a food bank in Soacha.', 'The boxes come in through one door, and go out through 4.', 'Jacinta, the coordinator, is expecting the donors at noon.', 'At the entrance there is a poster with the destination of everything they donated.', 'Of everything.', 'If something is missing, they will ask.',
  'This month, 80 % of the food is fit for consumption, and the remaining 20 % goes to compost.', 'Of the fit food, 50 % goes to school cafeterias, 35 to homes, and 15 to shelters.', 'The question: which pie chart represents the destination of all the food?', 'The options, in the order cafeterias, homes, shelters and compost, are:', 'A: 40, 28, 12 and 20;', 'B: 50, 35 and 15, with no compost;', 'C: 30, 35, 15 and 20;', 'and D: 10, 7, 3 and 80.', 'Pause and try it.',
  'Step 1: imagine that 100 kilos arrive.', '80 are fit, and 20 go to compost.', 'Step 2: we split only the 80.', 'Half, 40, to cafeterias.', '35 % of 80, 28, to homes.', 'And 15 %, 12, to shelters.', 'Step 3: we check.', '40, plus 28, plus 12, plus 20: 100.', 'In the warehouse: what goes to homes is only 28 % of everything received.',
  'But Maxi, the volunteer, already hung another poster:', '50, 35, and 15.', 'It adds up to 100, and it looks perfect.', 'The donors arrive.', 'Maxi walks by with an overripe squash, and a lady asks him:', 'and that one, where does it go?', 'Maxi searches the circle.', 'His squash does not exist.', 'He stays there, hugging it, until Jacinta changes the poster.', 'Now the squash has somewhere to go.',
  'The answer is A.', 'B shows only the fit food.', 'C takes the 20 points away only from the cafeterias, so that everything adds up to 100.', 'And D inverts the base: it splits the 20, and sends the 80 to compost.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length + ' :: ' + SENTS.map(q => q.es.slice(0, 12)).join('|'));
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 9, pregunta 6): 100 kg, 80 % aptos (50 / 35 / 15) y 20 % a compostaje */
const KG = 100, APT = KG * .8, COM = KG - APT, DES = [APT * .5, APT * .35, APT * .15, COM], OPS = { A: [40, 28, 12, 20], B: [50, 35, 15, 0], C: [30, 35, 15, 20], D: [10, 7, 3, 80] };
if (APT !== 80 || COM !== 20 || DES.join() !== '40,28,12,20' || DES.reduce((a, b) => a + b) !== 100 || OPS.A.join() !== DES.join() || OPS.C.reduce((a, b) => a + b) !== 100 || OPS.D.join() !== [COM * .5, COM * .35, COM * .15, APT].join()) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tLug = 7.85, tCaj = 10.53, tSal = 12.05, tJac = 13.79, tMdd = 15.88, tCar = 16.95, tTod = 19.93, tFal = 20.73, tMes = 22.67, t80 = 23.33, t20 = 26.36, tCom = 27.57, tApt = 28.73, t50 = 29.53, t35 = 31.59, t15 = 33.02;
const tPre = 34.63, tCir = 36.1, tOpc = 39.01, tO = [43.22, 46.12, 49.44, 52.11], tP0 = 54.95, tP1 = 56.96;
const tS1 = 56.96, t100 = 58.67, t80b = 59.56, t20b = 60.64, tS2 = 62.24, tSolo = 63.71, tMit = 65.2, t40 = 65.72, t35b = 67.59, t28 = 69.24, t15b = 71.11, t12 = 72.03, tS3 = 73.73, tSum = 75.75, tSum2 = 76.46, tSum3 = 77.27, tSum4 = 77.86, tCien = 78.04;
const tBod = 79.25, t28b = 81.84, tMax = 84.64, tCol = 86.12, tCar2 = 87.48, tSuma = 89.58, tPerf = 90.42, tDon = 91.71, tAhu = 92.97, tSen = 95.35, tPreg = 96.76, tBus = 98.31, tNo = 99.79, tAbr = 101.68, tJcam = 103.87, tAho = 105.37;
const tResp = 108.26, tRa = 109.07, tDb = 109.72, tDc = 112.15, tDd = 117.09, tOut = 122.39, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [88.9, 91.0], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .6 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 80% 28% at 50% 0%,rgba(255,255,255,.75),transparent 72%),radial-gradient(ellipse 60% 26% at 85% 75%,rgba(255,190,120,.35),transparent 72%),linear-gradient(180deg,#bcd2c8 0%,#d8e4d4 34%,#f2eedc 68%,#fbe6cc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: nubes bajas de la sabana que pasan despacio y hojas que caen */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 6; i++) { const w = 120 + 80 * hash(i * 5), x = ((hash(i * 3) * 800 + t * (4 + 3 * hash(i))) % 800) - 160, y = 18 + 70 * hash(i * 7); g.fillStyle = 'rgba(255,255,255,.42)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * w / 5, y + 6 * Math.sin(k * 1.7 + i), w / 4.2, 14 + 6 * hash(i + k), 0, 0, 7); g.fill(); } }
  for (let i = 0; i < 9; i++) { const y = ((t * (14 + 8 * hash(i)) + hash(i * 11) * 560) % 560) - 40, x = 30 + 480 * hash(i * 17) + 22 * Math.sin(t * 1.3 + i * 2), a = t * 1.6 + i; g.save(); g.translate(x, y); g.rotate(a); g.scale(1, .55 + .45 * Math.cos(t * 2 + i)); g.fillStyle = ['rgba(63,138,58,.55)', 'rgba(232,116,26,.5)', 'rgba(180,150,60,.5)'][i % 3]; g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(7, 0, 0, 9); g.quadraticCurveTo(-7, 0, 0, -9); g.fill(); g.restore(); } });
const INK = '#24301e', ROJ = '#c8102e', NAR = '#e8741a', NAo = '#a84a08', TUR = '#0b7c86', MOR = '#6a3ab8', AMB = '#f6b829', VER = '#3f8a3a', CRE = '#fffaf2', AZU = '#2f6fb0', CAF = '#8a5a2a';
const COL = [NAR, VER, AZU, CAF], NOM = ['comedores', 'hogares', 'albergues', 'compostaje'];
const cD = [[0, '#a9bccb'], [.5, '#cdd8de'], [.75, '#eceeec'], [1, '#b8b8a8']];
const CFG = { ext: ['E'], montes: .7, valle: ['#cfd2c4', .3], umbral: .93, bloom: .2, far: 900, luces: {
  dia: { cielo: cD, sol: ['#f4f2ec', 1.9, [-8, 14, 8]], hemi: ['#e4ecee', '#5a5a4a', 1.6], niebla: ['#cdd4d2', .012], relleno: .9, env: .7 },
  bod: { cielo: cD, sol: ['#f0f4f8', 1.1, [6, 14, 10]], hemi: ['#eef2f4', '#6a6458', 1.55], niebla: ['#d8dcd8', .008], relleno: .8, env: .6 },
  tur: { cielo: cD, sol: ['#fff4e4', 1.4, [4, 12, 8]], hemi: ['#fff4ea', '#6a6458', 1.5], niebla: ['#e0e0d8', .004], relleno: .85, env: .65 } } };
