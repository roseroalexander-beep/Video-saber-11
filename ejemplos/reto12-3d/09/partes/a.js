/* =====================================================================
   Video 09 · Reto 12 · Pregunta 09 · La rueda de Viena (Prater, tarde de otoño) · respuesta B
   Película 3D (estilo de los Retos 9–11, colores alegres) · arriba la matemática, abajo la historia · Guion de rodaje: rodaje.md
   ===================================================================== */
const cOto = [[0, '#3f7ad8'], [.42, '#94c0ec'], [.72, '#fbe2b8'], [1, '#c8a070']];
const ATM = { base: 'mediodia', cielo: cOto, sol: ['#ffd49a', 2.6, [-14, 8, 10]], disco: ['#fff0c8', 1.9, [-90, 30, 60], false], relleno: ['#c4d0e4', .9], hemi: ['#f8ead4', '#7a5a3a', 1.25], niebla: ['#f2e2cc', .0035], expo: 1.08, polvo: .2, nubes: ['#ffffff', '#e8c8b0', 10], montes: ['#a88a5a', '#c8a070', '#e0c8a0'], valle: '#e0d0b0', faroles: 0, grado: { sh: [.96, .97, 1.02], hi: [1.07, 1.02, .94], sat: 1.26, sel: 0, vig: .9, hatch: .03, mix: .2, clar: .62 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#2a1e1a', '--inkrgb': '42,30,26', '--data': '#c8102e' });
const VIDEO = { dur: 118.2, css: ZA.css };
const EN = ['The wheel doesn\'t touch the ground.', 'The typical mistake is believing that the radius is half the maximum height.', 'Vienna, an autumn afternoon.', 'The giant wheel is more than 100 years old, and today it is being tested before opening.',
  'Franziska, the technician, watches the sensor of one cabin:', 'while the wheel turns at constant speed, it records its height above the ground for 2 turns.', 'The graph rises to 64 meters and falls to 4, every 4 minutes.', 'She must write down 2 values for the safety report.',
  'At what height is the center of the circle, and how long is its radius?', 'A:', 'center at 32 meters and radius of 32.', 'B:', 'center at 34 and radius of 30.', 'C:', 'center at 34 and radius of 60.', 'D:', 'center at 30 and radius of 30.', 'Pause and try it.',
  'Step 1:', 'we read the extremes:', '64 meters at the top and 4 at the bottom.', 'Step 2:', 'the diameter is the distance between them:', '64 − 4, 60.', 'The radius is half:', '30 meters.', 'Step 3:', 'the center is halfway:', '64 + 4, 68, divided by 2, 34 meters.',
  'On the wheel:', 'the axle is 34 meters above the ground, and each cabin turns 30 meters from it.', 'At the lowest point, the cabin is 4 meters up, at the height of the boarding platform.', 'But don Edilson, a visitor from Pasto, does his own math:',
  '64 divided by 2, radius and center of 32.', 'According to him, the cabin comes down to the ground.', 'He crouches to wait for it… and the cabin passes 4 meters above his hat.', 'Franziska invites him to go up the stairs.', 'The answer is B.', 'A fails:',
  'it uses only the maximum height, and the cabin never goes below 4 meters.', 'C fails:', '60 is the diameter, not the radius.', 'And D fails:', 'the center is measured from the ground:', '4 + 30, 34.', 'What topic do you want solved?', 'Write it in the comments.',
  'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 9): altura máx. 64 m, mín. 4 m, período 4 min → radio 30 m, centro 34 m */
const HMX = 64, HMN = 4, DIAM = HMX - HMN, RAD = DIAM / 2, CEN = (HMX + HMN) / 2;
if (DIAM !== 60 || RAD !== 30 || CEN !== 34 || HMX / 2 !== 32 || HMN + RAD !== 34 || CEN - RAD !== 4) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tVie = F(2).t0, tRue = F(3).t0, tFra = F(4).t0, tGir = F(5).t0, tGra = F(6).t0, t64 = palabra('sesenta', F(6).t0), t4 = palabra('cuatro', F(6).t0 + 1.2), t4m = palabra('minutos', F(6).t0), tAno = F(7).t0, tPre = F(8).t0;
const tO = [F(9).t0, F(11).t0, F(13).t0, F(15).t0], tP0 = F(17).t0, tP1 = F(17).t1 + .3;
const tS1 = F(18).t0, tExt = F(20).t0, tS2 = F(21).t0, tDia = F(22).t0, t60 = F(23).t0, tRad = F(24).t0, t30 = F(25).t0, tS3 = F(26).t0, tMit = F(27).t0, t68 = F(28).t0, t34 = palabra('treinta', F(28).t0 + 2);
const tRue2 = F(29).t0, tEje = F(30).t0, tCab = palabra('cabina', F(30).t0), tBaj = F(31).t0, tPla = palabra('plataforma', F(31).t0);
const tEdi = F(32).t0, t32 = F(33).t0, tSeg = F(34).t0, tAga = F(35).t0, tPasa = palabra('pasa', F(35).t0), tInv = F(36).t0;
const tResp = F(37).t0, tDa = F(38).t0, tDc = F(40).t0, tDd = F(42).t0, tOut = F(45).t0, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [tPasa - .6, tPasa + 1.2], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 16% 6%,rgba(255,224,170,.9),transparent 70%),radial-gradient(ellipse 80% 30% at 84% 96%,rgba(232,120,40,.22),transparent 72%),linear-gradient(180deg,#9cc4ec 0%,#d8e6f0 38%,#fbecd4 72%,#fde0c0 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: hojas de otoño que caen girando */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 9; i++) { const y = ((t * (12 + 6 * hash(i)) + hash(i * 11) * 540) % 540) - 30, x = (i % 2 ? 478 : 62) + 26 * Math.sin(t * 1.1 + i * 2), a = t * 1.2 + i; g.save(); g.translate(x, y); g.rotate(a); g.scale(1, .5 + .45 * Math.cos(t * 1.7 + i)); g.fillStyle = ['rgba(232,120,40,.6)', 'rgba(242,194,48,.6)', 'rgba(200,60,40,.5)'][i % 3]; g.beginPath(); g.moveTo(0, -11); g.quadraticCurveTo(9, -2, 0, 11); g.quadraticCurveTo(-9, -2, 0, -11); g.fill(); g.restore(); } });
const PI = Math.PI;
const INK = '#2a1e1a', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', CRE = '#fffaf0', MOR = '#7a3ab0', NAR = '#f07818', GRI = '#7a8a94';
const CFG = { ext: ['S'], montes: .9, valle: ['#e0d0b0', .4], umbral: .9, bloom: .24, far: 700, luces: {
  oto: { cielo: cOto, sol: ['#ffd49a', 2.6, [-14, 8, 10]], hemi: ['#f8ead4', '#7a5a3a', 1.25], niebla: ['#f2e2cc', .0035], relleno: .9, env: .7 },
  ate: { cielo: [[0, '#4a6ac8'], [.42, '#e8a080'], [.72, '#fcd0a0'], [1, '#b88a60']], sol: ['#ffb070', 2.4, [-16, 5, 8]], hemi: ['#f8dcc0', '#5a4a4a', 1.2], niebla: ['#f4ccb0', .004], relleno: .85, env: .6 } } };
