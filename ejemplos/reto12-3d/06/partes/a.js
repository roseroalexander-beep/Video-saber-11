/* =====================================================================
   Video 06 · Reto 12 · Pregunta 06 · El último papel (Cartagena, muelle a las 8 a. m.) · respuesta C
   Película 3D (estilo de los Retos 9–11, colores alegres) · arriba la matemática, abajo la historia · Guion de rodaje: rodaje.md
   ===================================================================== */
const cMan = [[0, '#2f86e0'], [.42, '#86c8f2'], [.72, '#f4f0dc'], [1, '#a8c890']];
const ATM = { base: 'mediodia', cielo: cMan, sol: ['#fff0d0', 2.7, [-10, 13, 9]], disco: ['#fff6dc', 1.8, [-80, 45, 60], false], relleno: ['#c4d8ec', .9], hemi: ['#f6f2e4', '#6a8a7a', 1.25], niebla: ['#e6eef0', .0035], expo: 1.08, polvo: .12, nubes: ['#ffffff', '#c8d4e0', 12], montes: ['#6a9a6a', '#8ab07a', '#b8c8a0'], valle: '#d8d8b8', faroles: 0, grado: { sh: [.95, .98, 1.03], hi: [1.06, 1.03, .95], sat: 1.26, sel: 0, vig: .9, hatch: .03, mix: .2, clar: .62 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1a2c44', '--inkrgb': '26,44,68', '--data': '#e05a2a' });
const VIDEO = { dur: 160.6, css: ZA.css };
const EN = ['Is the last one less lucky?', 'The typical mistake is believing that drawing last in a raffle takes away your chance.', 'Cartagena, 8 in the morning.',
  'At the dock, a research ship sails in 2 weeks to Antarctica, and the school research club has only one spot.', 'Profe Dilia puts 5 folded, identical papers into a bag:', 'only one says "travels".',
  'In turns, each student draws a paper without putting it back, and they are all opened at the end.', 'Camilo draws last, and complains:', '"I\'m at a disadvantage."', 'Is he right?',
  'A:', 'yes, because the first one chooses among 5 papers and he gets the one left.', 'B:', 'yes, because one of the 4 before him may draw the marked one.', 'C:', 'no, because the marked one can come out in any turn with probability one fifth.',
  'D:', 'no, because with only one paper left his spot is guaranteed.', 'Pause and try it.', 'Step 1:', 'imagine the 5 papers already handed out, unopened.', 'The marked one can be in any of the 5 hands:', 'one in 5.',
  'Step 2:', "we check it with Camilo's turn.", 'For the marked one to reach him, the 4 before must draw blank papers:', 'four fifths, times three quarters, times two thirds, times one half.', 'It gives one fifth.',
  'Step 3:', 'we compare.', 'The first one has one fifth, and so does Camilo.', 'At the dock:', 'since nobody opens their paper early, the order gives no one an advantage.', 'Each one has a 20% chance of traveling.',
  "But Camilo isn't convinced.", 'He offers Valery his empanada to swap for the first turn.', 'The teacher says no.', 'The papers are opened… and Camilo\'s, the last one, says "travels".', 'Pure luck:', 'one in 5.',
  'Now Valery is the one who wants the empanada.', 'The answer is C.', 'A fails:', 'the first one chooses blindly, because the papers are identical and folded.', 'B fails:',
  'the marked one may come out earlier, but it can also reach the last turn intact.', 'And D says "no" with a false reason:', 'the last paper is the marked one in only one of every 5 draws.',
  'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 6): 5 papeles, 1 marcado, sin reposición; el último tiene 4/5 · 3/4 · 2/3 · 1/2 = 1/5 */
const PRO = [4 / 5, 3 / 4, 2 / 3, 1 / 2].reduce((a, b) => a * b, 1), TURNO = k => { let p = 1; for (let i = 0; i < k; i++) p *= (4 - i) / (5 - i); return p / (5 - k); };
if (Math.abs(PRO - .2) > 1e-12 || [0, 1, 2, 3, 4].some(k => Math.abs(TURNO(k) - .2) > 1e-12) || Math.round(PRO * 100) !== 20) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tCar = F(2).t0, tMue = F(3).t0, tCup = palabra('cupo', F(3).t0), tDil = F(4).t0, tVia = F(5).t0, tTur = F(6).t0, tCam = F(7).t0, tDes = F(8).t0, tTie = F(9).t0;
const tO = [F(10).t0, F(12).t0, F(14).t0, F(16).t0], tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const tS1 = F(19).t0, tIma = F(20).t0, tMar = F(21).t0, t15 = F(22).t0, tS2 = F(23).t0, tCom = F(24).t0, tPar = F(25).t0, tFr = secuencia(['cuatro', 'tres', 'dos', 'un'], F(26).t0), tDa5 = F(27).t0;
const tS3 = F(28).t0, tCmp = F(29).t0, tPri = F(30).t0, tTam = palabra('tambien', F(30).t0), tMu2 = F(31).t0, tNad = F(32).t0, t20 = F(33).t0;
const tPer = F(34).t0, tEmp = F(35).t0, tEmpW = palabra('empanada', F(35).t0), tNo = F(36).t0, tAbr = F(37).t0, tViaja = palabra('viaja', F(37).t0), tPura = F(38).t0, t1de5 = F(39).t0, tVal = F(40).t0;
const tResp = F(41).t0, tDa = F(42).t0, tDb = F(44).t0, tDd = F(46).t0, tOut = F(48).t0, fin = tOut - .25;
const tTk = [25.7, 26.9, 28.1, 29.3, 31.6];   /* el turno de cada uno: Valery, Juan Pablo, Sofía, Mateo y Camilo */
const frz = congelar(tP0, tP1), SLO = [tViaja - .35, tViaja + .9], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 18% 6%,rgba(255,240,200,.9),transparent 70%),radial-gradient(ellipse 80% 30% at 80% 96%,rgba(60,190,210,.3),transparent 72%),linear-gradient(180deg,#8cc8f4 0%,#c8e6f4 38%,#f4f4e8 72%,#fdf0d8 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(242,194,48,.5) 100%)' }, MW);
/* arriba: papelitos doblados que caen girando */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 9; i++) { const y = ((t * (12 + 6 * hash(i)) + hash(i * 11) * 540) % 540) - 30, x = (i % 2 ? 480 : 60) + 26 * Math.sin(t * 1.1 + i * 2), a = t * 1.3 + i; g.save(); g.translate(x, y); g.rotate(a); g.scale(1, .45 + .5 * Math.cos(t * 1.7 + i)); g.fillStyle = 'rgba(255,253,246,.9)'; g.strokeStyle = 'rgba(26,44,68,.35)'; g.lineWidth = 1.2; g.fillRect(-9, -6, 18, 12); g.strokeRect(-9, -6, 18, 12); g.beginPath(); g.moveTo(0, -6); g.lineTo(0, 6); g.stroke(); g.restore(); } });
const PI = Math.PI;
const INK = '#1a2c44', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', CRE = '#fffaf0', MOR = '#7a3ab0', NAR = '#f07818', GRI = '#7a8a94', ROS = '#e05a8a';
const CFG = { ext: ['S'], montes: .8, valle: ['#d8d8b8', .4], umbral: .9, bloom: .22, far: 800, luces: {
  man: { cielo: cMan, sol: ['#fff0d0', 2.7, [-10, 13, 9]], hemi: ['#f6f2e4', '#6a8a9a', 1.3], niebla: ['#e6eef0', .0035], relleno: .9, env: .75 },
  zar: { cielo: [[0, '#2f6fd0'], [.42, '#f2a070'], [.72, '#ffd090'], [1, '#c89a6a']], sol: ['#ffc070', 2.6, [-16, 7, 8]], hemi: ['#fae0bc', '#5a6a7a', 1.2], niebla: ['#f8d0a8', .0025], relleno: .85, env: .65 } } };
