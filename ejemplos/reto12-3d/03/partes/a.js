/* =====================================================================
   Video 03 · Reto 12 · Pregunta 03 · La final borrosa (Montevideo, noche de final) · respuesta B
   Película 3D (estilo de los Retos 9–11, colores alegres; de noche porque la historia lo pide) · Guion de rodaje: rodaje.md
   ===================================================================== */
const cNoc = [[0, '#0e1d48'], [.42, '#1f3a7a'], [.72, '#5a6aa8'], [1, '#2a3a5a']];
const ATM = { base: 'noche', cielo: cNoc, sol: ['#f2f4ff', 2.7, [-6, 18, 8]], disco: null, relleno: ['#8aa0d8', 1.0], hemi: ['#c8d4f4', '#2a4a2a', 1.25], niebla: ['#2a3a6a', .0025], expo: 1.18, polvo: .12, nubes: ['#5a6aa0', '#1a2a5a', 6], montes: ['#1a2a4a', '#24345a', '#2e3e6a'], valle: '#2a3a5a', faroles: 1, grado: { sh: [.95, .98, 1.06], hi: [1.06, 1.03, .96], sat: 1.26, sel: 0, vig: .9, hatch: .02, mix: .18, clar: .6 } };
const ZA = P3D.zona('noche'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#18336B', '--inkrgb': '24,51,107', '--data': '#3fa7e0' });
const VIDEO = { dur: 167.5, css: ZA.css };
const EN = ['How far is it really?', 'The typical mistake is measuring the distance on the grass and forgetting the height.', 'Montevideo, night of the final.', 'The stands are packed.',
  'Agustina operates the camera that hangs from 4 cables and flies over the pitch.', 'Its position is given in meters with 3 coordinates:', 'x, y and z, which is the height.',
  'In the play, the camera moves in a straight line at constant speed from (30, 20, 15) to (60, 50, 6) in 6 seconds.', 'The ball is still at (37, 26, 0).',
  'At 2 seconds, the director wants the ball on the giant screen, and Agustina must set the focus now.', 'How far from the ball is the camera 2 seconds after leaving?',
  'A:', '19 meters.', 'B:', '13.', 'C:', '12.', 'D:', '5.', 'Pause and try it.', 'Step 1:', '2 seconds are one third of the trip.', 'The whole trip changes by 30, 30 and −9; one third is 10, 10 and −3.',
  'The camera is at (40, 30, 12).', 'Step 2:', "we subtract the ball's coordinates:", '3, 4 and 12 meters.', 'Step 3:', 'Pythagoras in space.', 'Square root of 9 + 16 + 144:', 'square root of 169.', '13 meters.',
  'On the pitch:', "the camera's shadow falls 5 meters from the ball, but the lens is 12 meters up.", 'The straight line between them is 13.', 'But don Washington, the producer, shouts over the radio:',
  '"3, 4, 5!', 'Focus at 5 meters!"', 'And he turns the knob himself.', 'At 2 seconds, the giant screen shows a white, blurry blob.', 'The stands whistle:', '"Focus, focus!"',
  'Agustina corrects it to 13, and the ball appears sharp, with all its seams.', 'The answer is B:', '13 meters.', 'A fails:', 'it adds 3 + 4 + 12, the path along the edges of a box, not the straight line.',
  'C fails:', "12 is only the height, and the ball isn't right below.", 'And D fails:', '5 is the distance on the grass; the height is missing.',
  'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 3): recta de (30, 20, 15) a (60, 50, 6) en 6 s; balón en (37, 26, 0) */
const PA = [30, 20, 15], PB = [60, 50, 6], DV = PB.map((v, i) => v - PA[i]), TER = DV.map(v => v / 3), PC = PA.map((v, i) => v + TER[i]), BALP = [37, 26, 0], DIF = PC.map((v, i) => v - BALP[i]), D2 = DIF.reduce((a, v) => a + v * v, 0);
if (DV.join() !== '30,30,-9' || TER.join() !== '10,10,-3' || PC.join() !== '40,30,12' || DIF.join() !== '3,4,12' || D2 !== 169 || Math.sqrt(D2) !== 13 || Math.hypot(3, 4) !== 5 || 3 + 4 + 12 !== 19) throw new Error('datos');
/* metros de la historia → mundo: x → X − 52,5; y → 34 − Z; z (altura) → Y */
const MUN = (x, y, z) => [x - 52.5, z, 34 - y];

/* ------------------------------ tiempos de la voz ------------------------------ */
const tMon = F(2).t0, tTri = F(3).t0, tAgu = F(4).t0, tCab = palabra('cables', F(4).t0), tPos = F(5).t0, tXyz = F(6).t0, tZet = palabra('zeta', F(6).t0), tJug = F(7).t0, tLin = palabra('linea', F(7).t0), tDes = palabra('desde', F(7).t0), tHas = palabra('hasta', F(7).t0), tSei = palabra('segundos', F(7).t0);
const tBal = F(8).t0, tDos = F(9).t0, tPan = palabra('pantalla', F(9).t0), tFij = palabra('fijar', F(9).t0), tPre = F(10).t0;
const tO = [F(11).t0, F(13).t0, F(15).t0, F(17).t0], tP0 = F(19).t0, tP1 = F(19).t1 + .3;
const tS1 = F(20).t0, tTer = F(21).t0, tVia = F(22).t0, tUno = palabra('tercio', F(22).t0 + 2), tC40 = F(23).t0, tS2 = F(24).t0, tRes = F(25).t0, t345 = F(26).t0, tS3 = F(27).t0, tPit = F(28).t0, tRai = F(29).t0, t169 = F(30).t0, t13 = F(31).t0;
const tCan = F(32).t0, tSom = palabra('sombra', F(33).t0), tLen = palabra('lente', F(33).t0), tRec = F(34).t0, tWas = F(35).t0, tGri = F(36).t0, tEnf = F(37).t0, tGir = F(38).t0, tMan = F(39).t0, tMch = palabra('mancha', F(39).t0), tSil = F(40).t0, tEnq = F(41).t0, tCor = F(42).t0, tNit = palabra('nitido', F(42).t0);
const tResp = F(43).t0, tRb = F(44).t0, tDa = F(45).t0, tDc = F(47).t0, tDd = F(49).t0, tOut = F(51).t0, fin = tOut - .25;
const tGol = tNit + .9, tSilA = tMch + 1.1, tSilB = tSil - .1;
const frz = congelar(tP0, tP1), SLO = [tGir - .05, tGir + 1.65], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 80% 30% at 50% 102%,rgba(255,230,160,.35),transparent 70%),radial-gradient(ellipse 50% 22% at 15% 6%,rgba(120,170,255,.35),transparent 70%),linear-gradient(180deg,#14275a 0%,#22407e 45%,#3a5a9a 80%,#5a6aa8 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'noche'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: papelitos celestes y rojos que caen despacio, y los haces de las torres de luz */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 18; i++) { const y = ((t * (14 + 10 * hash(i)) + hash(i * 5) * 520) % 520) - 20, x = 20 + 500 * hash(i * 13) + 14 * Math.sin(t * 1.2 + i), a = t * 2 + i; g.save(); g.translate(x, y); g.rotate(a); g.scale(1, .4 + .5 * Math.abs(Math.cos(t * 2.4 + i))); g.fillStyle = ['rgba(110,190,240,.55)', 'rgba(255,255,255,.55)', 'rgba(220,60,60,.45)', 'rgba(255,210,80,.5)'][i % 4]; g.fillRect(-5, -3, 10, 6); g.restore(); } });
const PI = Math.PI;
const INK = '#18336B', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', CEL = '#3fa7e0', CRE = '#fffaf0', NAR = '#f07818', MOR = '#7a3ab0';
const CFG = { ext: ['S'], montes: .5, valle: ['#2a3a5a', .3], umbral: .86, bloom: .32, far: 900, luces: {
  noc: { cielo: cNoc, sol: ['#f2f4ff', 2.7, [-6, 18, 8]], hemi: ['#c8d4f4', '#2a4a2a', 1.25], niebla: ['#2a3a6a', .0025], relleno: 1.0, env: .6 },
  cab: { cielo: cNoc, sol: ['#f2f4ff', 1.6, [-6, 18, 8]], hemi: ['#d8e0f4', '#3a3a4a', 1.6], niebla: ['#2a3a6a', .002], relleno: 1.1, env: .6 } } };
