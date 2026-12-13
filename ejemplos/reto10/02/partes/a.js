/* =====================================================================
   Video 02 · Reto 10 · Pregunta 02 · La rana dorada (selva de Timbiquí, Cauca, tarde de lluvia) · respuesta A
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'nublado', cielo: [[0, '#8ea69a'], [.45, '#b4c4b8'], [.75, '#d4ddd4'], [1, '#9aa890']], sol: ['#eef2ea', 1.7, [-6, 16, 6]], disco: null, relleno: ['#c8d6cc', 1.0], hemi: ['#e0ebe2', '#3e5038', 1.55], niebla: ['#c8d6c8', .012], expo: 1.08, polvo: .1, nubes: ['#eef2ee', '#a8b4ac', 14], montes: ['#4e6e4e', '#6a8a66', '#8ea88a'], valle: '#b8c6b8', faroles: 0, grado: { sh: [.95, 1, 1.0], hi: [1.03, 1.02, .96], sat: 1.12, sel: 0, vig: .9, hatch: .06, mix: .3, clar: .6 } };
const ZA = P3D.zona('nublado'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1e3324', '--inkrgb': '30,51,36', '--data': '#2f7a46' });
const VIDEO = { dur: 134.5, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(4, 'Ya midió 400 ranas doradas adultas, y mañana debe pedir por radio las cajas para trasladar a las más grandes:'); fx(7, 'Según la curva, aproximadamente, ¿cuántas de las 400 ranas miden más de 50 milímetros?'); fx(8, 'La A dice 20; la B, 40; la C, 180; y la D, 360.'); fx(14, 'Paso 3: aplicamos el 5 % a las 400 ranas:'); fx(15, '0,05 por 400, 20.'); fx(17, 'Otras 20 son las más pequeñas, por debajo de 42 milímetros, y 360 viven en el centro de la curva.'); fx(25, 'Y la D, 360, cuenta todo el centro.');
const EN = ['Where is the missing 10 % hiding?', 'The typical mistake is believing that everything outside the curve is at a single end.', 'It is raining over the jungle of Timbiquí, in Cauca.', 'Amaury, the biologist, holds frog number 238 on a ruler.', 'He has already measured 400 adult golden frogs, and tomorrow he must order by radio the boxes to move the biggest ones:', 'those longer than 50 millimeters.', 'His measurements form a curve that is symmetric around 46 millimeters, and 90 % of the frogs measure between 42 and 50 millimeters.',
  'According to the curve, approximately, how many of the 400 frogs are longer than 50 millimeters?', 'A says 20; B, 40; C, 180; and D, 360.', 'Pause and try it.', 'Step 1: if 90 % is in the center, 10 % is left outside:', '100 − 90.', 'Step 2: the curve is symmetric, so that 10 % is split into 2 equal tails:', '5 % below 42 millimeters, and 5 % above 50.', 'Step 3: we apply the 5 % to the 400 frogs:', '0.05 times 400, 20.',
  'In the jungle: Amaury orders 20 boxes for the giant frogs.', 'Another 20 are the smallest ones, below 42 millimeters, and 360 live in the center of the curve.', 'But Daira, the thesis student, takes the whole 10 % at once:', '40 frogs.', 'If she orders 40 boxes, half of them would travel with small frogs that had no reason to leave their pond.', 'While they argue, frog 238 jumps and sits on Amaury’s cap, as if it wanted to vote.',
  'The answer is A: 20 frogs.', 'B, 40, also counts the frogs shorter than 42 millimeters.', 'C, 180, takes half of the 90 %: those are the ones between 46 and 50.', 'And D, 360, counts the whole center.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length + ' :: ' + SENTS.map(q => q.es.slice(0, 12)).join('|'));
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 2): curva simétrica en 46 mm, 90 % entre 42 y 50 mm, 400 ranas */
const NR = 400, MED = 46, CEN = 90, AFU = 100 - CEN, COLA = AFU / 2, GRAN = Math.round(NR * COLA / 100), SIG = 4 / 1.6449;
const OPS = { A: 20, B: 40, C: 180, D: 360 };
if (AFU !== 10 || COLA !== 5 || GRAN !== 20 || OPS.A !== GRAN || OPS.B !== NR * AFU / 100 || OPS.C !== NR * CEN / 200 || OPS.D !== NR * CEN / 100 || GRAN + GRAN + OPS.D !== NR) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tLlu = 7.78, tTim = 8.95, tAma = 11.05, tSos = 11.91, tRan = 12.48, tReg = 14.77, tMid = 15.61, t400 = 16.03, tRad = 18.68, tCaj = 19.61, tMas = 21.89, t50 = 22.73;
const tCur = 24.49, tSim = 25.82, t46 = 26.88, t90 = 28.8, t42 = 30.76, t50b = 31.53, tPre = 33.48, tO = [39.9, 41.55, 43.12, 45.0], tP0 = 47.12, tP1 = 49.3;
const tS1 = 49.34, tAfu = 52.37, t10 = 53.03, tCien = 54.13, tS2 = 56.04, tCol = 60.46, t5a = 61.88, t5b = 64.63, tS3 = 67.54, tCero = 71.61, t5c = 72.35, t400b = 72.85, t20 = 74.19;
const tSel = 75.74, tPid = 76.96, t20c = 77.22, tOtr = 79.66, t20d = 79.9, tPeq = 80.65, t360 = 83.37, tCen = 84.81, tDai = 86.51, tTod = 88.25, t10b = 88.73, t40 = 90.14, tSi = 91.55, tMit = 93.17, tChar = 96.03;
const tMie = 97.19, tSal = 99.6, tGor = 100.58, tVot = 102.28, tResp = 103.9, tRa = 104.73, tDb = 106.43, tDc = 110.99, tDd = 117.39, tOut = 122.08, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [89.55, 91.5], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 26% at 50% 4%,rgba(255,255,255,.65),transparent 72%),radial-gradient(ellipse 60% 30% at 88% 86%,rgba(242,194,48,.22),transparent 72%),linear-gradient(180deg,#c4d4c8 0%,#dce6de 36%,#eef2ea 68%,#f6efdc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'nublado'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: llovizna fina en diagonal y hojas que caen despacio */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  g.strokeStyle = 'rgba(80,110,90,.16)'; g.lineWidth = 1; for (let i = 0; i < 46; i++) { const x = (hash(i) * 600 + t * 40) % 600 - 30, y = (hash(i * 3) * 520 + t * (180 + 60 * hash(i * 7))) % 520 - 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 14); g.stroke(); }
  for (let i = 0; i < 6; i++) { const y = ((t * (12 + 6 * hash(i)) + hash(i * 11) * 540) % 540) - 30, x = (i % 2 ? 470 : 70) + 26 * Math.sin(t * 1.1 + i * 2), a = t * 1.2 + i; g.save(); g.translate(x, y); g.rotate(a); g.scale(1, .5 + .45 * Math.cos(t * 1.8 + i)); g.fillStyle = ['rgba(47,122,70,.45)', 'rgba(200,16,46,.35)', 'rgba(232,168,24,.42)'][i % 3]; g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(8, 0, 0, 10); g.quadraticCurveTo(-8, 0, 0, -10); g.fill(); g.restore(); } });
const PI = Math.PI;
const INK = '#1e3324', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f7a46', ORO = '#e8a818', ORc = '#f6d36a', AZU = '#3f6fa8', CRE = '#fffaf0', AMB = '#f2b233', NAR = '#e8741a';
const cN = [[0, '#8ea69a'], [.45, '#b4c4b8'], [.75, '#d4ddd4'], [1, '#9aa890']];
const CFG = { ext: ['S'], montes: .8, valle: ['#b8c6b8', .45], umbral: .93, bloom: .18, far: 600, luces: {
  sel: { cielo: cN, sol: ['#eef2ea', 1.7, [-6, 16, 6]], hemi: ['#e0ebe2', '#3e5038', 1.55], niebla: ['#c8d6c8', .012], relleno: .9, env: .6 },
  lon: { cielo: cN, sol: ['#eef2ea', 1.3, [-6, 16, 6]], hemi: ['#e6efe6', '#4a5a42', 1.7], niebla: ['#c8d6c8', .008], relleno: 1.0, env: .65 },
  mac: { cielo: cN, sol: ['#f4f6ee', 1.5, [-4, 12, 8]], hemi: ['#eef4ec', '#4a5a42', 1.6], niebla: ['#c8d6c8', .004], relleno: 1.0, env: .7 },
  tur: { cielo: cN, sol: ['#f6f6ee', 1.8, [-4, 14, 8]], hemi: ['#f2f6f0', '#4a5a42', 1.7], niebla: ['#c8d6c8', .006], relleno: 1.0, env: .7 } } };
