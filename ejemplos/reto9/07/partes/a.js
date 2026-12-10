/* =====================================================================
   Video 07 · Reto 9 · Pregunta 07 · La fotografía del archivo (Oaxaca, 6 p. m., atardecer) · respuesta A
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'atardecer', cielo: [[0, '#7a8cc0'], [.32, '#b8aed0'], [.55, '#f2c0a8'], [.68, '#ffcc98'], [.78, '#f8a878'], [1, '#8a6a58']], sol: ['#ffb878', 2.6, [-26, 7, -14]], disco: ['#fff0c8', 2.8, [-120, 9, -60], true], relleno: ['#a8b0d8', .8], hemi: ['#ffd8b8', '#5a4a3a', 1.05], niebla: ['#f0c8a8', .006], expo: 1.02, polvo: .3, nubes: ['#ffd8b8', '#a88a98', 7], montes: ['#6a6a8a', '#8a849c', '#a8a0b4'], valle: '#f0ccb0', faroles: 0, grado: { sh: [.92, .92, 1.04], hi: [1.07, 1.0, .9], sat: 1.1, vig: .9, hatch: .08, mix: .35 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#2e2218', '--inkrgb': '46,34,24', '--data': '#6f8a4a' });
const VIDEO = { dur: 136.8, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(2, '6:00 de la tarde en un archivo fotográfico de Oaxaca, México.');
SENTS.splice(13, 1, { t0: 43.47, t1: 44.15, es: 'Las opciones son:' }, { t0: 44.23, t1: 45.55, es: 'A, 18 centímetros;' }, { t0: 45.65, t1: 46.4, es: 'B, 21;' }, { t0: 46.45, t1: 47.95, es: 'C, 22;' }, { t0: 48.03, t1: 49.94, es: 'y D, 24.' });
const EN = ['Undo it backwards, or you fail:', 'the typical mistake is undoing the steps in the same order in which they were done.', '6:00 in the evening at a photo archive in Oaxaca, Mexico.', 'The exhibition opens in half an hour.', 'The enlargement already hangs on the wall.', 'The jewel of the night is missing: the original photograph.', 'Nicanor is bringing it, the boy who appears in it.', 'Today he is 78 years old, and he is on his way.', 'Citlali, the archivist, must have the frame ready without having measured the photo.',
  'A white margin of 3 centimeters was added to each side of the photograph.', 'Then the image with the margin was enlarged until all its measurements were tripled.', 'The enlargement ended up 72 centimeters wide.', 'The question: what is the width of the original photograph, without the margin?', 'The options are:', 'A, 18 centimeters;', 'B, 21;', 'C, 22;', 'and D, 24.', 'Pause and try it.',
  'Step 1: we undo the last thing that was done, the enlargement.', '72 divided by 3: 24 centimeters.', 'Step 2: we undo the first thing, the margin.', '3 on the left, and 3 on the right, make 6.', '24 − 6: 18.', 'Step 3: we check going forward.', '18 + 6 = 24.', 'Times 3, 72.', 'In the archive: it is like socks and shoes.', 'The last thing you put on is the first thing you take off.',
  'But Saúl, the framer, already cut a frame.', 'He first took off the 6 centimeters, and then divided by 3:', '22.', 'The door opens.', 'Nicanor comes in, in a suit and hat, with the photograph in an envelope.', 'Saúl puts it in his frame, and the photo wobbles:', '4 centimeters are left over.', 'Nobody breathes.', 'Citlali takes out hers, of 18, and the photo fits perfectly.', 'Everyone asks Nicanor for a smile next to his portrait.', 'He stands up straight, and makes exactly the same serious face as 70 years ago.',
  'The answer is A.', 'B removes only one margin, and there are 2.', 'C undoes things out of order:', 'it subtracts 6 centimeters when the image was already enlarged, and there each margin measured 9.', 'And D stops halfway: 24 is the width with the margin.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length + ' :: ' + SENTS.map(q => q.es.slice(0, 12)).join('|'));
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 9, pregunta 7): margen de 3 cm por lado, ampliación ×3, 72 cm de ancho */
const MG = 3, K = 3, AMP = 72, CONM = AMP / K, ORI = CONM - 2 * MG, OPB = CONM - MG, OPC = (AMP - 2 * MG) / K;
if (CONM !== 24 || ORI !== 18 || OPB !== 21 || OPC !== 22 || (ORI + 2 * MG) * K !== AMP || OPC - ORI !== 4 || MG * K !== 9) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tLug = 6.87, tMed = 10.13, tAmp = 12.49, tJoy = 14.59, tOri = 15.84, tNic = 17.87, t78 = 20.47, tCam = 21.76, tCit = 22.2, tMar = 24.88, tSin = 25.16;
const tMg = 27.46, t3 = 29.45, tDes = 31.34, tTri = 34.95, t72 = 36.06, t72n = 36.92, tPre = 39.12, tOpc = 43.47, tO = [44.23, 45.65, 46.45, 48.03], tP0 = 50.84, tP1 = 52.9;
const tS1 = 52.9, tUlt = 54.18, t72b = 56.5, t24 = 57.66, tS2 = 59.44, tPri = 60.71, tIzq = 62.67, tDer = 63.55, t6 = 64.6, tRes = 65.24, t18 = 66.27, tS3 = 67.43, tF18 = 69.82, tF6 = 70.23, tF24 = 70.64, tPor = 71.33, tF72 = 71.97;
const tArc = 73.58, tMedi = 75.01, tZap = 75.48, tUlt2 = 76.16, tPri2 = 77.25, tSau = 78.94, tCor = 80.64, tQui = 81.6, t6b = 82.25, tDiv = 83.63, t22 = 84.85;
const tPue = 86.32, tEnt = 87.38, tSom = 88.45, tSob = 89.83, tPon = 90.75, tBai = 92.42, tSobr = 93.12, tNad = 94.9, tCit2 = 95.42, t18b = 97.57, tEnc = 98.73, tTod = 100.39, tSon = 101.48, tDer2 = 102.89, tCara = 104.15, tSer = 105.65;
const tResp = 107.57, tRa = 108.3, tDb = 108.9, tDc = 109.99, tDc2 = 113.15, t9 = 118.4, tDd = 119.48, tOut = 124.66, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [91.9, 94.2], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .6 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 82% 72%,rgba(255,180,110,.55),transparent 72%),radial-gradient(ellipse 80% 30% at 20% 6%,rgba(190,170,220,.4),transparent 75%),linear-gradient(180deg,#dcc8d4 0%,#efd8c4 34%,#f8e2c4 68%,#fcdcb4 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: tiras de papel picado que ondean y polvo dorado de la luz de la tarde */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  const PC = ['#c8102e', '#e8a020', '#6f8a4a', '#8a3ab8', '#e86a9a', '#2a8ab0'];
  for (let f = 0; f < 2; f++) { const y0 = 6 + f * 10; g.strokeStyle = 'rgba(80,60,40,.35)'; g.lineWidth = 1; g.beginPath(); for (let x = 0; x <= 540; x += 10) { const y = y0 + 6 * Math.sin(x / 540 * PI); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); for (let i = 0; i < 14; i++) { const x = 18 + i * 38 + f * 19, y = y0 + 6 * Math.sin(x / 540 * PI), a = .12 * Math.sin(t * 2.2 + i + f); g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = PC[(i + f * 3) % 6]; g.globalAlpha = .55; g.fillRect(-11, 0, 22, 20); g.beginPath(); g.moveTo(-11, 20); for (let k = 0; k <= 4; k++) g.lineTo(-11 + k * 5.5, 20 + (k % 2 ? 5 : 0)); g.lineTo(11, 20); g.fill(); g.globalAlpha = 1; g.restore(); } }
  for (let i = 0; i < 26; i++) { const x = (hash(i * 3) * 600 + t * (5 + 4 * hash(i))) % 600 - 30, y = 60 + 420 * hash(i * 7) + 10 * Math.sin(t * .6 + i); g.fillStyle = `rgba(255,214,150,${.25 + .3 * hash(i * 11)})`; g.beginPath(); g.arc(x, y, 1.2 + 1.6 * hash(i), 0, 7); g.fill(); } });
const PI = Math.PI;
const INK = '#2e2218', ROJ = '#c8102e', NAR = '#e07818', NAo = '#a84a08', TUR = '#0b7c86', MOR = '#6a3ab8', AMB = '#f6b829', VER = '#4e7a3a', CRE = '#fffaf0', AZU = '#2f6fb0', SEP = '#7a4a24', OCR = '#c8862a', CAN = '#6f8a5a';
const cT = [[0, '#7a8cc0'], [.32, '#b8aed0'], [.55, '#f2c0a8'], [.68, '#ffcc98'], [.78, '#f8a878'], [1, '#8a6a58']];
const CFG = { ext: ['E'], montes: .6, valle: ['#f0ccb0', .3], umbral: .93, bloom: .25, far: 900, luces: {
  calle: { cielo: cT, sol: ['#ffb878', 2.6, [-26, 7, -14]], hemi: ['#ffd8b8', '#5a4a3a', 1.05], niebla: ['#f0c8a8', .006], relleno: .75, env: .6 },
  sala: { cielo: cT, sol: ['#ffc890', 1.5, [-10, 6, 8]], hemi: ['#ffe4c8', '#5a4636', 1.15], niebla: ['#e8d0b8', .006], relleno: .7, env: .55 },
  tur: { cielo: cT, sol: ['#ffd8a8', 1.6, [-8, 8, 8]], hemi: ['#fff0dc', '#5a4636', 1.25], niebla: ['#e8d8c4', .003], relleno: .8, env: .6 } } };
