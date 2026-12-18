/* =====================================================================
   Video 08 · Reto 12 · Pregunta 08 · El puente del Támesis (Londres, mañana nublada y luminosa) · respuesta D
   Película 3D (estilo de los Retos 9–11, colores alegres) · arriba la matemática, abajo la historia · Guion de rodaje: rodaje.md
   ===================================================================== */
const cNub = [[0, '#7aa4d0'], [.42, '#b8d0e4'], [.72, '#eef2f0'], [1, '#a8b8a8']];
const ATM = { base: 'mediodia', cielo: cNub, sol: ['#fff4e4', 2.2, [-8, 14, 10]], disco: ['#ffffff', .6, [-70, 60, 60], false], relleno: ['#d0dcec', 1.0], hemi: ['#f4f4f0', '#6a7a7a', 1.45], niebla: ['#e4eaee', .004], expo: 1.1, polvo: .08, nubes: ['#ffffff', '#c8d0dc', 16], montes: ['#8a9aa0', '#a8b4b4', '#c8d0cc'], valle: '#d8dcd8', faroles: 0, grado: { sh: [.96, .98, 1.03], hi: [1.05, 1.03, .97], sat: 1.28, sel: 0, vig: .9, hatch: .03, mix: .2, clar: .64 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1a2c44', '--inkrgb': '26,44,68', '--data': '#c8102e' });
const VIDEO = { dur: 155.9, css: ZA.css };
const EN = ['Cosine, sine… or what\'s missing?', 'The typical mistake is believing that the cosine already gives the gap.', 'London, a grey morning over the Thames.', 'A tall-masted sailboat asks to pass.',
  'Abigail, the operator, runs the bascule bridge:', '2 equal leaves of 30 meters.', 'Closed, the leaves lie horizontal and their tips touch in the middle of the river.', 'To open, each leaf turns on its fixed end and rises by an angle θ.',
  'Kwame, the apprentice, must write on the board the gap between the 2 tips.', 'Which expression gives that gap, in meters?', 'A:', '60 times cosine of θ.', 'B:', '60 times sine of θ.', 'C:', '60 minus 60 times sine of θ.', 'D:', '60 minus 60 times cosine of θ.',
  'Pause and try it.', 'Step 1:', 'each raised leaf forms a right triangle.', 'The leaf, 30 meters long, is the hypotenuse.', 'What it still covers over the river is the leg next to the angle:', '30 times cosine of θ.',
  'Step 2:', 'the 2 leaves cover 60 times cosine of θ.', 'Step 3:', 'between the fixed ends there are 60 meters.', 'The gap is what is not covered:', '60 minus 60 times cosine of θ.', 'On the bridge:',
  'for example, with θ of 60 degrees, each leaf covers 15 meters and there is a 30-meter passage.', 'Closed, with θ zero, the expression gives zero:', 'the tips touch.', 'But Kwame writes 60 times cosine of θ.',
  'The leaves are only at 20 degrees, and his formula shows a 56-meter passage.', 'He signals the sailboat to move ahead.', 'In reality there are less than 4.', 'The captain brakes hard and honks 3 times.', 'Abigail takes the microphone:',
  '"That formula gives what the leaves cover, not the gap."', 'The answer is D.', 'A fails:', 'it is what is covered, not what is open; with the bridge closed it would give a 60-meter gap.', 'B fails:',
  'the sine measures how much the tip rises, not how far it moves from the other.', 'And C swaps the cosine for the sine:', 'closed, it would also give 60.', 'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 8): dos hojas de 30 m; separación = 60 − 60·cos θ */
const L = 30, GAP = th => 60 - 60 * Math.cos(th * Math.PI / 180), CUB = th => 60 * Math.cos(th * Math.PI / 180);
if (Math.abs(30 * Math.cos(Math.PI / 3) - 15) > 1e-9 || Math.abs(GAP(60) - 30) > 1e-9 || GAP(0) !== 0 || Math.round(CUB(20)) !== 56 || !(GAP(20) < 4) || 60 - 60 * Math.sin(0) !== 60 || CUB(0) !== 60) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tLon = F(2).t0, tVel = F(3).t0, tAbi = F(4).t0, tHoj = F(5).t0, tCer = F(6).t0, tAbr = F(7).t0, tTh = palabra('angulo', F(7).t0), tKwa = F(8).t0, tSep = palabra('separacion', F(8).t0), tExp = F(9).t0;
const tO = [F(10).t0, F(12).t0, F(14).t0, F(16).t0], tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const tS1 = F(19).t0, tTri = F(20).t0, tHip = F(21).t0, tCat = F(22).t0, t30c = F(23).t0, tS2 = F(24).t0, t60c = F(25).t0, tS3 = F(26).t0, t60 = F(27).t0, tNoC = F(28).t0, tFor = F(29).t0;
const tPue = F(30).t0, tEj = F(31).t0, t15 = palabra('quince', F(31).t0), tPa30 = palabra('treinta', F(31).t0 + 3), tCerr = F(32).t0, tToc = F(33).t0;
const tPer = F(34).t0, t20 = F(35).t0, t56 = palabra('cincuenta', F(35).t0), tSen = F(36).t0, tMen4 = F(37).t0, tFre = F(38).t0, tPit = palabra('pita', F(38).t0), tMic = F(39).t0, tFra = F(40).t0;
const tResp = F(41).t0, tDa = F(42).t0, tDb = F(44).t0, tDc = F(46).t0, tOut = F(48).t0, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [tFre - .1, tFre + 1.6], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };
/* el ángulo de las hojas en cada momento de la historia (grados) */
const TH = t => { if (t < tAbr + .4) return 0; if (t < tS1 - .05) return 32 * U(tAbr + .4, tKwa + 2, t); if (t < tPue - .05) return 34; if (t < tCerr) return 60 * U(tEj + .2, tEj + 2.4, t); if (t < tPer - .05) return 60 * (1 - U(tCerr + .2, tToc + .3, t)); if (t < tResp - .05) return 20 * U(tPer, t20 + 1, t); return 20 + 62 * U(tResp + .3, tDa + 3, t); };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 26% at 50% 4%,rgba(255,255,255,.85),transparent 72%),radial-gradient(ellipse 60% 30% at 88% 90%,rgba(200,16,46,.16),transparent 72%),linear-gradient(180deg,#b4cce4 0%,#dce6f0 38%,#f4f4f0 72%,#fbefe0 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: gaviotas lejanas que planean */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 5; i++) { const x = ((t * (14 + 5 * hash(i)) + hash(i * 7) * 600) % 600) - 30, y = 40 + 380 * hash(i * 3) + 10 * Math.sin(t + i), a = 6 + 4 * Math.sin(t * 5 + i); if (x > 90 && x < 450 && y > 60 && y < 430) continue; g.strokeStyle = 'rgba(26,44,68,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 10, y - a); g.quadraticCurveTo(x - 5, y - 2, x, y); g.quadraticCurveTo(x + 5, y - 2, x + 10, y - a); g.stroke(); } });
const PI = Math.PI;
const INK = '#1a2c44', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', CRE = '#fffaf0', MOR = '#7a3ab0', NAR = '#f07818', GRI = '#7a8a94';
const CFG = { ext: ['S'], montes: .7, valle: ['#d8dcd8', .4], umbral: .9, bloom: .2, far: 900, luces: {
  nub: { cielo: cNub, sol: ['#fff4e4', 2.2, [-8, 14, 10]], hemi: ['#f4f4f0', '#6a7a7a', 1.45], niebla: ['#e4eaee', .004], relleno: 1.0, env: .75 },
  cab: { cielo: cNub, sol: ['#fff4e4', 1.8, [-8, 14, 10]], hemi: ['#f4eee4', '#6a5a4a', 1.6], niebla: ['#e8e4dc', .004], relleno: 1.0, env: .65 },
  sol: { cielo: [[0, '#3f8ae0'], [.42, '#8cc6f0'], [.72, '#f2f4ea'], [1, '#98b8a0']], sol: ['#fff2d6', 2.8, [-8, 15, 10]], hemi: ['#f6f4ea', '#5a7a7a', 1.3], niebla: ['#e2ecf0', .0035], relleno: .9, env: .75 } } };
