/* =====================================================================
   Video 01 · Reto 10 · Pregunta 01 · La comida del acuario (Valencia, 8:30–9:00 a. m.) · respuesta C
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'mediodia', cielo: [[0, '#3f86d6'], [.45, '#86bdee'], [.75, '#d4ecf8'], [1, '#c8d8d0']], sol: ['#fff6e2', 3.1, [10, 28, 14]], disco: ['#fffbe8', 2.4, [70, 120, 60], false], relleno: ['#b8d8f0', .85], hemi: ['#f2f8ff', '#6a7a6a', 1.25], niebla: ['#d8eaf4', .004], expo: 1.0, polvo: .15, nubes: ['#ffffff', '#c8d6e4', 5], montes: ['#8aa6b8', '#a6bccb', '#c4d4dc'], valle: '#d0e0e4', faroles: 0, grado: { sh: [.94, .97, 1.03], hi: [1.04, 1.02, .96], sat: 1.12, vig: .9, hatch: .05, mix: .3 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#16324a', '--inkrgb': '22,50,74', '--data': '#0b7c86' });
const VIDEO = { dur: 125.4, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(7, 'La A tiene barras de 6, 1, 8 y 2.'); fx(17, 'Pingüinos: 12 por 1, 12.');
const EN = ['More animals, more food?', 'The typical mistake is believing that the largest group is the one that eats the most.', 'It is half past eight at an aquarium in Valencia, Spain.', 'At nine the gates open, and Nuria, the keeper, has to post in the kitchen the chart with the kilos of food for each species.', 'Her table says:', '3 otters, which eat 6 kilos each; 12 penguins, 1 kilo each; 2 sea lions, 8 kilos each; and 5 rays, 2 kilos each.',
  'Which chart shows the kilos prepared per day for each species?', 'A has bars of 6, 1, 8 and 2.', 'B, of 3, 12, 2 and 5.', 'C, of 18, 12, 16 and 10.', 'And D, of 9, 13, 10 and 7.', 'Pause and try it.',
  'Step 1: the table says how much each animal eats.', 'When the word each appears, you almost always have to multiply:', 'animals times kilos for each one.', 'Step 2: row by row.', 'Otters: 3 times 6, 18.', 'Penguins: 12 times 1, 12.', 'Sea lions: 2 times 8, 16.', 'Rays: 5 times 2, 10.', 'Step 3: we look for the chart with those heights.',
  'In the kitchen:', 'Nuria weighs 18 kilos for the otters, 12 for the penguins, 16 for the sea lions and 10 for the rays.', '56 kilos of fish before nine.', '3 otters eat more than 12 penguins.',
  'But Pau, the intern, sees that there are 12 penguins and thinks:', 'the biggest group, the biggest bucket.', 'He copies the animals column, and gives the sea lions 2 kilos, when they need 16.', 'One of them gets out of the water, very dignified, and takes the whole bucket.',
  'The answer is C: 18, 12, 16 and 10.', 'A charts what a single animal eats:', '6 kilos are not enough for 3 otters.', 'B charts how many animals there are, and animals are not kilos.', 'And D adds animals and kilos, 3 + 6 = 9, when you had to multiply.',
  'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length + ' :: ' + SENTS.map(q => q.es.slice(0, 12)).join('|'));
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 1): total por especie = animales × kg por animal */
const ESP = [['Nutrias', 3, 6], ['Pingüinos', 12, 1], ['Leones marinos', 2, 8], ['Rayas', 5, 2]], TOT = ESP.map(([, n, k]) => n * k), SUMA = TOT.reduce((a, b) => a + b, 0);
const OPS = { A: [6, 1, 8, 2], B: [3, 12, 2, 5], C: [18, 12, 16, 10], D: [9, 13, 10, 7] };
if (TOT.join() !== '18,12,16,10' || SUMA !== 56 || OPS.C.join() !== TOT.join() || OPS.A.join() !== ESP.map(q => q[2]).join() || OPS.B.join() !== ESP.map(q => q[1]).join() || OPS.D.join() !== ESP.map(q => q[1] + q[2]).join() || 16 - 2 !== 14) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tLug = 6.33, tNue = 9.5, tCom = 10.23, tNur = 11.69, tPeg = 12.24, tCoc = 12.84, tGra = 13.34, tKil = 14.13, tEsp = 15.33, tTab = 16.06;
const tNut = 17.2, t6 = 18.4, tPin = 19.81, t1k = 20.86, tLeo = 22.12, t8 = 23.41, tRay = 24.93, t2k = 25.84, tPre = 27.31, tO = [31.08, 33.84, 36.76, 39.99], tP0 = 43.28, tP1 = 44.62;
const tS1 = 44.67, tCad = 48.7, tMul = 49.98, tAxk = 50.75, tS2 = 52.68, tF = [54.47, 56.64, 59.06, 61.75], tFr = [55.74, 58.52, 60.73, 63.2], tS3 = 64.22, tAlt = 66.24;
const tCoc2 = 67.19, tW = [68.39, 70.0, 71.48, 73.35], t56 = 74.72, tAnt = 76.25, tTres = 77.47, tMas = 78.41;
const tPau = 80.19, tVe = 81.55, tPie = 82.67, tGru = 83.31, tBal = 84.43, tCop = 85.6, tSir = 87.81, t2kb = 88.05, tNec = 89.23, t16 = 89.93;
const tUno = 91.13, tSal = 91.78, tDig = 92.81, tLle = 93.63, tCmp = 94.21, tResp = 95.13, tCe = 95.93, tDa = 99.18, tSeis = 101.45, tDb = 104.02, tNoK = 106.79, tDd = 108.17, tSum = 110.16, tMlt = 112.31, tOut = 113.49, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [87.75, 89.95], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 55% 22% at 82% 6%,rgba(255,252,220,.85),transparent 70%),radial-gradient(ellipse 70% 30% at 12% 88%,rgba(42,166,192,.22),transparent 72%),linear-gradient(180deg,#a6d8ee 0%,#cdeef6 34%,#eef8f2 68%,#fdf0d8 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: burbujas que suben despacio y un cardumen tenue que cruza por los bordes */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 16; i++) { const x = (i % 2 ? 505 : 35) + 26 * Math.sin(t * .9 + i * 1.7) + (i % 2 ? -1 : 1) * 14 * (i % 4), y = 488 - ((t * (14 + 9 * hash(i)) + hash(i * 7) * 520) % 520), r = 2.5 + 4 * hash(i * 3); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.4; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(x - r * .35, y - r * .35, r * .3, 0, 7); g.fill(); }
  for (let i = 0; i < 7; i++) { const u = ((t * (.028 + .01 * hash(i)) + hash(i * 5)) % 1), x = -40 + u * 620, y = 60 + 380 * hash(i * 11) + 8 * Math.sin(t * 2 + i), d = i % 2 ? 1 : -1; g.save(); g.translate(d > 0 ? x : 540 - x, y); g.scale(d, 1); g.fillStyle = 'rgba(11,124,134,.16)'; g.beginPath(); g.ellipse(0, 0, 9, 4.2, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-8, 0); g.lineTo(-15, -4.5 + Math.sin(t * 9 + i)); g.lineTo(-15, 4.5 + Math.sin(t * 9 + i)); g.fill(); g.restore(); } });
const PI = Math.PI;
const INK = '#16324a', ROJ = '#c8102e', TUR = '#0b7c86', AQU = '#2aa6c0', ARE = '#e8c88a', CRE = '#fffaf0', VER = '#2f8a4a', AMB = '#f2b233', NAR = '#e8741a';
const COLE = ['#9a6a40', '#2e4656', '#d98a3a', '#6b6fa8'], NOME = ['Nutrias', 'Pingüinos', 'Leones', 'Rayas'];
const cD = [[0, '#3f86d6'], [.45, '#86bdee'], [.75, '#d4ecf8'], [1, '#c8d8d0']], cS = [[0, '#0e4f72'], [.45, '#1f7fa6'], [.75, '#5fb8d2'], [1, '#bfe8f2']];
const CFG = { ext: ['T'], montes: .25, valle: ['#d0e0e4', .25], umbral: .93, bloom: .2, far: 900, luces: {
  dia: { cielo: cD, sol: ['#fff6e2', 3.1, [10, 28, 14]], hemi: ['#f2f8ff', '#6a7a6a', 1.25], niebla: ['#d8eaf4', .004], relleno: .85, env: .7 },
  sub: { cielo: cS, sol: ['#dff6ff', 2.2, [4, 30, 6]], hemi: ['#a8e6f4', '#16485a', 1.45], niebla: ['#3496b6', .07], relleno: .8, env: .55 },
  coc: { cielo: cD, sol: ['#fff8ee', 1.2, [6, 16, 10]], hemi: ['#f4f8fa', '#7a7268', 1.55], niebla: ['#e8eef0', .006], relleno: .85, env: .6 },
  tur: { cielo: cD, sol: ['#fff4e4', 1.5, [4, 14, 9]], hemi: ['#fff6ec', '#7a7268', 1.55], niebla: ['#eef0ee', .003], relleno: .9, env: .65 } } };
