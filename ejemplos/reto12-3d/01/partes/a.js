/* =====================================================================
   Video 01 · Reto 12 · Pregunta 01 · El pueblo de la lluvia (Lloró, Chocó, 6 p. m., lluvia) · respuesta B
   Película 3D (estilo de los Retos 9–11, colores alegres) · arriba la matemática, abajo la historia · Guion de rodaje: rodaje.md
   ===================================================================== */
const cTar = [[0, '#6a8cb8'], [.42, '#a8c0d4'], [.72, '#f4caa0'], [1, '#7aa07a']];
const ATM = { base: 'nublado', cielo: cTar, sol: ['#ffdcb0', 1.5, [-10, 9, 7]], disco: null, relleno: ['#d0dce4', 1.0], hemi: ['#e4eef2', '#3e6a40', 1.6], niebla: ['#c4d2d4', .009], expo: 1.14, polvo: .08, nubes: ['#f2f2f4', '#a4b0bc', 14], montes: ['#2f6a44', '#4a8a5a', '#7aa888'], valle: '#b4c8bc', faroles: 0, grado: { sh: [.96, 1, 1.03], hi: [1.05, 1.02, .95], sat: 1.24, sel: 0, vig: .9, hatch: .035, mix: .22, clar: .62 } };
const ZA = P3D.zona('nublado'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#17303a', '--inkrgb': '23,48,58', '--data': '#0b7c86' });
const VIDEO = { dur: 155.4, css: ZA.css };
const EN = ['Flat line means steady rain?', 'The typical mistake is thinking that, on a cumulative graph, the high flat part is where it rained the most.',
  'Lloró, Chocó, 6 p.m.', 'Dayana, an observer at the weather station, must report before 7 what time it rained hardest:', 'that data decides whether they inspect the creek.',
  "Her rain gauge wasn't emptied all day; each reading is the rain accumulated since 6 a.m.", 'At 6, 0 millimeters.', 'At 8, 10.', 'At 11, 40.', 'At 12, 60.', 'At 3, 60.', 'And at 6 p.m., 96.',
  'What conclusion comes from the graph?', 'A:', 'from 12 to 3 it rained nonstop and evenly.', 'B:', 'the stretch with the most rain per hour was 11 to 12.', 'C:', 'a total of 266 millimeters fell.', 'D:', 'from 3 to 6, 96 fell.',
  'Pause and try it.', 'Step 1:', 'the height of the graph is all the rain since 6.', 'For one stretch, we subtract:', 'final reading minus initial.', 'Step 2:', 'what fell in each stretch.', '10, 30, 20, 0 and 36 millimeters.',
  'Step 3:', 'we divide by the hours of each stretch.', '5, 10, 20, 0 and 12 millimeters per hour.', 'At the station:', 'from 11 to 12 a downpour of 20 millimeters fell in a single hour.', "It's the steepest stretch, even though it's the shortest.",
  'But Yeiner, her 11-year-old nephew, already wrote on his poster:', '"From 12 to 3 it rained evenly."', 'He sees the flat line up high.', '60 − 60 is 0:', 'not a single drop fell.', "Grandma's laundry dried right in those 3 hours.",
  'The answer is B:', '20 millimeters per hour.', 'A fails:', "the flat line means it didn't rain.", 'C fails:', 'adding the readings counts the same water several times; the total is the last one, 96.', 'And D fails:', '96 is the whole day; from 3 to 6, 36 fell.',
  'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 1): lecturas acumuladas desde las 6 a. m. */
const HORAS = [6, 8, 11, 12, 15, 18], MM = [0, 10, 40, 60, 60, 96], SUB = MM.slice(1).map((m, i) => m - MM[i]), DH = HORAS.slice(1).map((x, i) => x - HORAS[i]), RIT = SUB.map((m, i) => m / DH[i]);
if (SUB.join() !== '10,30,20,0,36' || DH.join() !== '2,3,1,3,3' || RIT.join() !== '5,10,20,0,12' || MM.reduce((a, b) => a + b, 0) !== 266 || MM[5] - MM[4] !== 36 || Math.max(...RIT) !== RIT[2]) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tErr = F(1).t0, tLlo = F(2).t0, tDay = F(3).t0, tRel = 17.4, tQue = F(4).t0, tPlu = F(5).t0, tAcu = palabra('acumulada', 26);
const tLect = [palabra('cero', 29.9), palabra('diez', 32), palabra('cuarenta', 33.8), palabra('sesenta', 35.6), palabra('sesenta', 37.6), palabra('noventa', 39.5)];
const tH = [F(6).t0, F(7).t0, F(8).t0, F(9).t0, F(10).t0, F(11).t0];
const tCon = F(12).t0, tO = [F(13).t0, F(15).t0, F(17).t0, F(19).t0], tP0 = F(21).t0, tP1 = F(21).t1 + .3;
const tS1 = F(22).t0, tAlt = F(23).t0, tRes = F(24).t0, tFin = F(25).t0, tS2 = F(26).t0, tCay = F(27).t0, tSub = secuencia(['diez', 'treinta', 'veinte', 'cero', 'treinta'], F(28).t0);
const tS3 = F(29).t0, tDiv = F(30).t0, tRit = secuencia(['cinco', 'diez', 'veinte', 'cero', 'doce'], F(31).t0);
const tEst = F(32).t0, tAgu = palabra('aguacero', F(32).t0), t20 = palabra('veinte', F(33).t0), tEmp = F(34).t0, tCor = palabra('corto', F(34).t0);
const tYei = F(35).t0, tCar = F(36).t0, tVe = F(37).t0, t60 = F(38).t0, tGot = F(39).t0, tRopa = F(40).t0, tSec = palabra('seco', F(40).t0);
const tResp = F(41).t0, tRb = F(42).t0, tDa = F(43).t0, tDa2 = F(44).t0, tDc = F(45).t0, tDc2 = F(46).t0, tTot = palabra('total', F(46).t0), tDd = F(47).t0, tDd2 = F(48).t0, t36 = palabra('treinta', F(48).t0 + 2);
const tOut = F(49).t0, fin = tOut - .25;
/* humor: la camisa cae en la cara de Yeiner (tCam); silencio hasta tRis; Dayana se ríe */
const tAbu = tRopa + .15, tCam = tSec + .25, tRis = tCam + 1.8;
const frz = congelar(tP0, tP1), SLO = [tCar - .05, tVe - .08], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 26% at 50% 4%,rgba(255,255,255,.7),transparent 72%),radial-gradient(ellipse 60% 30% at 88% 88%,rgba(242,194,48,.28),transparent 72%),linear-gradient(180deg,#bcd0dc 0%,#d8e6e8 36%,#eef4ea 68%,#f8f0dc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'nublado'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
/* la zona de arriba sigue la hora de la historia: sol de mediodía en la toma del día y en el recuerdo de la ropa; azul de noche al final */
const SOLZ = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px;pointer-events:none;opacity:0;background:radial-gradient(ellipse 60% 34% at 80% 8%,rgba(255,236,170,.95),transparent 70%),linear-gradient(180deg,#9fd0f2 0%,#cfe8f4 45%,#fbf4dc 100%)' }, BG);
const NOCZ = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px;pointer-events:none;opacity:0;background:linear-gradient(180deg,#5a7aa8 0%,#9ab4cc 50%,#e8dcc4 100%)' }, BG);
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
const rec = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 80% 72% at 50% 50%,transparent 55%,rgba(255,248,226,.85) 100%)' }, MW);
/* cuánta lluvia hay en cada momento de la historia (0 = nada, 1 = aguacero) */
const ENSOL = t => (t >= 35.5 && t < 39.4) || (t >= t60 - .1 && t < tRopa - .05);
const lluvia = t => { if (t >= tEst - .05 && t < tEmp - .05) return 1; if (ENSOL(t)) return 0; if (t >= tH[0] - .05 && t < tH[1]) return .3; if (t >= tH[1] && t < tH[2] - .3) return .55; if (t >= tH[2] - .3 && t < 35.5) return 1; if (t >= 39.4 && t < 42.4) return .7; if (t >= tDd - .1) return lp(.6, .3, sm(tDd, tOut + 4, t)); return .62; };
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3);
  rec.style.opacity = (enE2(t, tEst - .05, tEmp - .05) ? .9 : enE2(t, t60 - .1, tRopa - .05) ? .75 : 0).toFixed(2);
  SOLZ.style.opacity = (Math.max(sm(35.4, 36.0, t) * (1 - sm(38.9, 39.6, t)), sm(t60 - .3, t60 + .2, t) * (1 - sm(tRopa - .4, tRopa, t)))).toFixed(3);
  NOCZ.style.opacity = (.55 * sm(tDd, tOut + 3, t)).toFixed(3);
  const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488); const k = lluvia(t);
  g.strokeStyle = 'rgba(60,100,120,.2)'; g.lineWidth = 1; for (let i = 0; i < 70 * k; i++) { const x = (hash(i) * 600 + t * 40) % 600 - 30, y = (hash(i * 3) * 520 + t * (200 + 70 * hash(i * 7))) % 520 - 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 15); g.stroke(); }
  for (let i = 0; i < 5; i++) { const y = ((t * (12 + 6 * hash(i)) + hash(i * 11) * 540) % 540) - 30, x = (i % 2 ? 480 : 60) + 24 * Math.sin(t * 1.1 + i * 2), a = t * 1.2 + i; g.save(); g.translate(x, y); g.rotate(a); g.scale(1, .5 + .45 * Math.cos(t * 1.8 + i)); g.fillStyle = ['rgba(47,138,74,.45)', 'rgba(242,194,48,.5)', 'rgba(11,124,134,.4)'][i % 3]; g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(8, 0, 0, 10); g.quadraticCurveTo(-8, 0, 0, -10); g.fill(); g.restore(); } });
const enE2 = (t, a, b) => t >= a && t < b;
const PI = Math.PI;
const INK = '#17303a', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', AMA = '#f2c230', NAR = '#f07818', CRE = '#fffaf0', MOR = '#7a3ab0';
const cLlu = [[0, '#7f9cb0'], [.42, '#b4c8d0'], [.72, '#dce6e0'], [1, '#86a084']], cAgu = [[0, '#5e7284'], [.42, '#8ea2ae'], [.72, '#bccac8'], [1, '#6e8670']], cSol = [[0, '#3f8ce0'], [.42, '#8cc4ec'], [.72, '#eef4ea'], [1, '#9cc488']];
const CFG = { ext: ['S'], montes: .9, valle: ['#b4c8bc', .4], umbral: .93, bloom: .2, far: 700, luces: {
  tar: { cielo: cTar, sol: ['#ffdcb0', 1.5, [-10, 9, 7]], hemi: ['#e4eef2', '#3e6a40', 1.6], niebla: ['#c4d2d4', .009], relleno: 1.0, env: .65 },
  llu: { cielo: cLlu, sol: ['#eef4f0', 1.6, [-6, 16, 6]], hemi: ['#e8f0ec', '#3e6a40', 1.7], niebla: ['#c8d6d2', .011], relleno: 1.0, env: .65 },
  agu: { cielo: cAgu, sol: ['#e4ecf2', 1.2, [-6, 16, 6]], hemi: ['#dfe8ec', '#3a5a3a', 1.6], niebla: ['#b8c6c6', .02], relleno: .95, env: .6 },
  sol: { cielo: cSol, sol: ['#fff2d0', 2.9, [-5, 17, 7]], hemi: ['#f6f2e2', '#4a7a3a', 1.25], niebla: ['#dce8e4', .004], relleno: .85, env: .72 },
  noc: { cielo: [[0, '#2e4a7a'], [.42, '#5a7aa4'], [.72, '#c8a890'], [1, '#4a6a5a']], sol: ['#c8d8f0', .9, [-10, 9, 7]], hemi: ['#b8c8dc', '#2a4a3a', 1.3], niebla: ['#8a9cb0', .012], relleno: .9, env: .5 } } };
