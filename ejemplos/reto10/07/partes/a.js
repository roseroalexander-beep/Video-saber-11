/* =====================================================================
   Video 07 · Reto 10 · Pregunta 07 · El rastro en el maíz (laboratorio de Palmira, Valle del Cauca, mediodía) · respuesta B
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'mediodia', cielo: [[0, '#3f86d6'], [.45, '#86bdee'], [.75, '#d4ecf8'], [1, '#d8e8d0']], sol: ['#fff6e2', 3.1, [10, 28, 14]], disco: ['#fffbe8', 2.4, [70, 120, 60], false], relleno: ['#b8d8f0', .85], hemi: ['#f2f8ff', '#6a8a5a', 1.25], niebla: ['#dcecf0', .004], expo: 1.0, polvo: .1, nubes: ['#ffffff', '#c8d6e4', 6], montes: ['#5f8a5a', '#7aa070', '#9cc090'], valle: '#d0e4c4', faroles: 0, grado: { sh: [.94, .98, 1.02], hi: [1.04, 1.02, .97], sat: 1.15, sel: 0, vig: .9, hatch: .05, mix: .3 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#173a2c', '--inkrgb': '23,58,44', '--data': '#2f8a4a' });
const VIDEO = { dur: 113.0, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(0, '¿Dos mitades acaban con todo?'); fx(23, '«Cero: planta lista para el campo».');
const EN = ['Do two halves finish everything?', 'The typical mistake is believing that if something is halved twice, nothing is left.', 'Noon in a laboratory in Palmira, Valle del Cauca.', 'Researcher Nelcy added a traceable substance to the water of a corn plant, to follow its path through the root and the leaves.', 'The amount halves every 14 days, and at the start there were 80 units.', 'The plant can only go out to the field when the substance is gone.', 'Andrés, her assistant, claims: after 28 days there will be none of the substance left.',
  "Is Andrés's claim correct?", 'A says: yes, because the same amount is lost every 14 days.', 'B: no, because in the second 14 days half of what remains is lost.', 'C: yes, because losing two halves completes the whole amount.', 'And D: no, because after the first 14 days the amount no longer changes.', 'Pause and try it.',
  'Step 1: on day 0 there are 80 units.', 'Step 2: after 14 days, half of 80 remains, 40.', '40 were lost.', 'Step 3:', 'in the next 14 days half of what remains is lost, not half of what there was at the start:', 'half of 40 is 20.', 'On day 28, 20 units remain.',
  'In the lab: the day-28 sensor reads 20 units.', 'Day 42 will read 10, and day 56, 5: less and less, but never zero all at once.', 'But Andrés had already printed the sign:', '"Zero: plant ready for the field."', 'Had he taken it out, he would have carried 20 units of the substance.', 'Nelcy asks him to put the sign away:', 'he will have to wait.',
  'The answer is B.', 'A fails because the same amount is not lost:', 'first 40 and then 20.', 'C adds two halves of 80, but the second half is of 40.', 'And D fails because the amount keeps changing:', 'from 40 it goes to 20.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 7): 80 unidades, se reducen a la mitad cada 14 días → día 14: 40; día 28: 20; día 42: 10; día 56: 5 */
const Q0 = 80, Q = d => Q0 * Math.pow(.5, d / 14);
if (Q(14) !== 40 || Q(28) !== 20 || Q(42) !== 10 || Q(56) !== 5 || Q0 - Q(14) !== 40 || Q(14) - Q(28) !== 20 || Q0 / 2 + Q0 / 2 !== 80) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tMed = 7.43, tNel = 10.6, tAgr = 12.0, tSig = 15.04, tCan = 17.6, t14 = 19.16, t80 = 20.88, tPla = 22.16, tAnd = 25.49, t28 = 27.86, tNada = 29.3, tPre = 31.34;
const tO = [33.4, 36.72, 41.45, 45.26], tP0 = 49.81, tP1 = 51.45;
const tS1 = 51.53, t0d = 52.7, t80b = 53.08, tS2 = 54.38, t14b = 55.7, tMit = 56.57, t80c = 56.92, t40 = 57.67, tPer = 58.36, t40b = 58.8, tS3 = 59.96, tQue = 62.94, tNo = 63.48, tMit2 = 65.03, t40c = 65.3, t20 = 65.66, tD28 = 66.49, t20b = 67.28;
const tLab = 68.99, tSen = 70.16, t20c = 71.5, tD42 = 72.96, t10 = 73.74, tD56 = 74.18, t5 = 74.86, tCada = 75.5, tNunca = 76.42;
const tPero = 78.14, tLet = 79.1, tCero = 79.8, tSac = 82.13, t20d = 83.31, tGua = 84.38, tEsp = 86.5;
const tResp = 88.15, tDb = 88.94, tDa = 89.52, t40d = 92.09, t20e = 92.69, tDc = 93.53, tDd = 97.18, tOut = 101.06, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [82.2, 84.3], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 26% at 50% 3%,rgba(255,255,240,.85),transparent 72%),radial-gradient(ellipse 60% 30% at 88% 86%,rgba(63,240,192,.16),transparent 72%),radial-gradient(ellipse 55% 28% at 10% 70%,rgba(242,194,48,.18),transparent 72%),linear-gradient(180deg,#d6ecf6 0%,#eaf5ee 36%,#f4f8ea 68%,#fbf3dc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: partículas del rastreador que suben despacio y se apagan, y hojas de maíz por los bordes */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 22; i++) { const x = 20 + 500 * hash(i * 3) + 10 * Math.sin(t * .8 + i), y = 488 - ((t * (10 + 8 * hash(i)) + hash(i * 7) * 520) % 520), r = 1.6 + 2.6 * hash(i * 5), a = .12 + .2 * hash(i * 11); g.fillStyle = `rgba(47,190,140,${a})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(79,154,58,.22)'; g.lineWidth = 6; g.lineCap = 'round'; for (const [x0, s] of [[-8, 1], [548, -1]]) for (let k = 0; k < 3; k++) { const y0 = 488 - k * 120, w = 2 * Math.sin(t * .9 + k); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + s * (40 + w), y0 - 70, x0 + s * (70 + 3 * w), y0 - 60 + k * 4); g.stroke(); } });
const PI = Math.PI;
const INK = '#173a2c', ROJ = '#c8102e', VER = '#2f8a4a', MAI = '#4f9a3a', ORO = '#e8a818', CRE = '#fffaf0', AZU = '#2f6fb8', TUR = '#0b8a96', FLU = '#1fbf8f';
const cD = [[0, '#3f86d6'], [.45, '#86bdee'], [.75, '#d4ecf8'], [1, '#d8e8d0']];
const CFG = { ext: ['X'], montes: .55, valle: ['#d0e4c4', .35], umbral: .9, bloom: .2, far: 700, luces: {
  ext: { cielo: cD, sol: ['#fff6e2', 3.1, [10, 28, 14]], hemi: ['#f2f8ff', '#6a8a5a', 1.25], niebla: ['#dcecf0', .004], relleno: .85, env: .7 },
  int: { cielo: cD, sol: ['#fff8ea', 2.6, [-6, 14, -16]], hemi: ['#f8fcff', '#6a7a74', 1.5], niebla: ['#eef4f2', .001], relleno: .95, env: .75 },
  cu: { cielo: cD, sol: ['#fff8ea', 2.4, [-6, 14, -16]], hemi: ['#fbfdff', '#6a7a74', 1.6], niebla: ['#eef4f2', .0005], relleno: 1.0, env: .8 },
  tur: { cielo: cD, sol: ['#fff8ea', 2.4, [-4, 12, 6]], hemi: ['#fbfdff', '#6a7a74', 1.65], niebla: ['#eef4f2', .0005], relleno: 1.0, env: .8 } } };
