/* =====================================================================
   Video 04 · Reto 10 · Pregunta 04 · El teatro de sombras (Java, Indonesia, de noche) · respuesta B
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'noche', cielo: [[0, '#0b1224'], [.45, '#17264a'], [.72, '#2c3d66'], [1, '#1d1a20']], sol: ['#a8bcff', .8, [8, 14, -6]], relleno: ['#4a6a9a', .55], hemi: ['#4e5a8a', '#2a2018', .85], niebla: ['#1e2438', .012], expo: .95, faroles: 6, polvo: .5, montes: ['#1a222c', '#222c36', '#2c3844'], valle: '#2a3446', grado: { sh: [.85, .95, 1.12], hi: [1.12, 1.0, .82], mix: .45, sat: 1.1, sel: 0, hatch: .08, clar: .5, vig: .62 } };
const ZA = P3D.zona('noche'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0' });
const VIDEO = { dur: 123.3, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(11, null, null, 39.72); fx(12, null, 39.95, 41.6);
const EN = ['Giant shadow: closer or farther?', 'The typical mistake is believing that, to enlarge the shadow, you must move the puppet toward the screen.', 'It is night in a shadow theater in Java, Indonesia, and the giant goes on in 10 minutes.', 'The puppeteer Pak Slamet has a puppet 30 centimeters tall.', 'The puppet is 60 centimeters from the lamp, the screen is at 180, and in that position the shadow measures 90 centimeters.', 'But the giant needs a shadow of 120.', 'The lamp and the screen cannot be moved:', 'only the puppet.',
  'How far and in which direction must the puppet be moved?', 'A says: 15 centimeters toward the screen.', 'B: 15 toward the lamp.', 'C: 20 toward the screen.', 'And D: 45 toward the lamp.', 'Pause and try it.',
  'Step 1:', 'the light forms 2 similar triangles, one with the puppet and one with the shadow.', 'That is why shadow over puppet equals distance to the screen over distance to the puppet.', 'We check: 90 over 30 is 3, and 180 over 60 is also 3.', 'Step 2: the new shadow measures 120, and 120 over 30 is 4.', 'Step 3: the puppet must be at 180 divided by 4 from the lamp:', '45 centimeters.', 'It was at 60, so it moves 15 centimeters toward the lamp.',
  'On stage: the closer to the flame, the bigger the shadow.', 'But Dewi, the apprentice, thinks the other way around:', 'she moves the puppet 15 centimeters toward the screen.', 'Now it is 75 from the lamp, and the shadow drops to 72 centimeters.', 'The giant enters the scene… tiny, and the audience laughs in the most serious scene.',
  'The answer is B: 15 centimeters toward the lamp.', 'A is Dewi’s mistake: 72 centimeters.', 'C uses direct proportionality:', 'if the shadow grows by a third, it moves the puppet away by a third, to 80, but the shadow drops to 67.5.', 'And D sticks it to the flame: the shadow would measure 360.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 4): títere 30 cm, lámpara–pantalla 180 cm, títere a 60 cm → sombra 90 cm; sombra 120 → títere a 45 cm */
const TH = 30, DP = 180, D0 = 60, sombra = d => TH * DP / d, D1 = DP / (120 / TH);
if (sombra(D0) !== 90 || D1 !== 45 || D0 - D1 !== 15 || sombra(75) !== 72 || sombra(80) !== 67.5 || sombra(15) !== 360) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tNoc = 7.93, tGig = 11.35, tPak = 13.28, t30 = 15.58, tTit = 17.52, t60 = 18.17, tPan = 20.04, t180 = 20.67, tSom = 22.56, t90 = 23.11, tPero = 24.62, t120 = 26.25, tLam = 27.39, tSolo = 29.56, tPre = 31.0, tO = [34.2, 36.45, 38.33, 39.95], tP0 = 42.32, tP1 = 44.2;
const tS1 = 44.26, tLuz = 45.39, tTri = 46.02, tUno = 47.42, tOtro = 48.13, tPor = 49.33, tSob = 50.08, tIgu = 50.73, tDis = 51.06, tSob2 = 52.09, tComp = 53.83, t90b = 54.76, t3a = 55.86, t180b = 56.53, t3b = 58.3;
const tS2 = 59.43, t120b = 61.22, t120c = 62.34, t4 = 63.73, tS3 = 64.91, t180c = 66.85, tEnt = 67.48, t4b = 67.73, t45 = 68.97, tEst = 70.45, t60b = 71.04, t15 = 72.41, tLamp = 73.17;
const tEsc = 74.28, tCerca = 75.71, tGrande = 76.72, tDew = 78.13, tAcer = 80.92, tAhora = 83.5, t75 = 83.98, t72 = 86.22, tGigE = 88.11, tEna = 89.42, tRie = 90.93, tResp = 93.04, tB = 93.72, tDa = 96.48, tDc = 99.5, tTer = 102.35, t80 = 104.06, t675 = 105.69, tDd = 107.27, tPega = 108.36, t360 = 110.48, tOut = 112.14, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [81.3, 83.3], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 28% at 50% 102%,rgba(255,176,90,.42),transparent 72%),radial-gradient(ellipse 50% 22% at 85% 6%,rgba(220,226,255,.35),transparent 70%),linear-gradient(180deg,#3a3f6a 0%,#4f4d78 40%,#7a6276 76%,#a87a62 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'noche'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: estrellas que titilan y chispas de la lámpara que suben por los bordes */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 40; i++) { const a = .25 + .35 * Math.max(0, Math.sin(t * (1 + hash(i) * 2) + i * 3)); g.fillStyle = `rgba(255,250,230,${a.toFixed(3)})`; g.beginPath(); g.arc(hash(i * 3) * 540, hash(i * 7) * 200, .8 + 1.2 * hash(i * 11), 0, 7); g.fill(); }
  for (let i = 0; i < 14; i++) { const u = ((t * (.06 + .03 * hash(i)) + hash(i * 5)) % 1), x = (i % 2 ? 500 : 40) + 22 * Math.sin(t * 1.3 + i * 2), y = 488 - u * 480; g.fillStyle = `rgba(255,${170 + 60 * hash(i)},90,${(.6 * (1 - u)).toFixed(3)})`; g.beginPath(); g.arc(x, y, 1.5 + 1.5 * hash(i * 9), 0, 7); g.fill(); } });
const PI = Math.PI;
const INK = '#1f2433', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AMB = '#f2b233', CRE = '#fffaf0', NAR = '#e8741a', GRA = '#7a1f2e', AZU = '#3f6fa8';
const cN = [[0, '#0b1224'], [.45, '#17264a'], [.72, '#2c3d66'], [1, '#1d1a20']];
const CFG = { ext: ['T'], montes: .5, valle: ['#2a3446', .3], umbral: .9, bloom: .18, far: 600, luces: {
  noc: { cielo: cN, sol: ['#a8bcff', .45, [8, 14, -6]], hemi: ['#6a6a9a', '#3a2a1e', 1.0], niebla: ['#1e2438', .008], relleno: .55, env: .45 },
  pub: { cielo: cN, sol: ['#a8bcff', .6, [8, 14, -6]], hemi: ['#5a6090', '#2a2018', 1.0], niebla: ['#1e2438', .01], relleno: .5, env: .4 },
  ext: { cielo: cN, sol: ['#a8bcff', .9, [8, 14, -6]], hemi: ['#4e5a8a', '#2a2018', .9], niebla: ['#1e2438', .012], relleno: .55, env: .4 },
  tur: { cielo: cN, sol: ['#a8bcff', .5, [8, 14, -6]], hemi: ['#7070a0', '#3a2a1e', 1.15], niebla: ['#1e2438', .006], relleno: .6, env: .5 } } };
