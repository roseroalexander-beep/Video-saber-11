/* =====================================================================
   Video 07 · Reto 12 · Pregunta 07 · El espejo de la milonga (Rosario, Argentina, tarde dorada → noche de milonga) · respuesta A
   Película 3D (estilo de los Retos 9–11, colores alegres) · arriba la matemática, abajo la historia · Guion de rodaje: rodaje.md
   ===================================================================== */
const cTar = [[0, '#3f7ad8'], [.42, '#9cc4ec'], [.72, '#fbe0b4'], [1, '#c8a878']];
const ATM = { base: 'mediodia', cielo: cTar, sol: ['#ffd8a0', 2.5, [-12, 9, 10]], disco: ['#fff0d0', 1.8, [-80, 35, 60], false], relleno: ['#c4d0e4', .9], hemi: ['#f8ecd8', '#6a5a4a', 1.25], niebla: ['#f0e4d4', .004], expo: 1.08, polvo: .2, nubes: ['#ffffff', '#e0c8b8', 10], montes: ['#8a9a7a', '#a8b08a', '#c8c0a0'], valle: '#d8d0b8', faroles: 0, grado: { sh: [.96, .97, 1.02], hi: [1.07, 1.02, .94], sat: 1.24, sel: 0, vig: .9, hatch: .03, mix: .2, clar: .62 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#2a1e2c', '--inkrgb': '42,30,44', '--data': '#c8102e' });
const VIDEO = { dur: 153.0, css: ZA.css };
const EN = ['A mirror taller than the door.', 'The typical mistake is believing that if the object is taller than the door, it won\'t fit.', 'Rosario, Argentina.',
  'Tonight there is a milonga, and the tango hall wants to debut its round mirror:', '2.5 meters in diameter, so thin that its thickness doesn\'t matter.', 'Néstor and Romina, the movers, unload it from the truck.',
  'It must go through a door 1 meter wide and 2.40 meters high.', 'The mirror is rigid:', 'it can be tilted, but not bent.', 'Which procedure decides whether it fits?',
  'A:', 'compare the diameter with the diagonal of the door.', 'B:', 'compare the diameter with the height of the door.', 'C:', 'compare the area of the mirror with that of the door.',
  'D:', 'compare the outline of the mirror with that of the door.', 'Pause and try it.', 'Step 1:', 'the mirror goes in edgewise, so its longest line matters:', 'the diameter, 2.5 meters.',
  'Step 2:', 'we look for the longest line of the door, the diagonal.', 'Pythagoras:', 'one squared plus 2.4 squared, 6.76.', 'Its square root:', '2.6 meters.',
  'Step 3:', 'we compare.', '2.5 is less than 2.6.', 'In the hall:', 'Romina turns the mirror edgewise and tilts it from the bottom corner to the top corner of the frame.', 'It goes in with 10 centimeters to spare.',
  'But before that, Néstor measures the height, 2.40, and declares:', '"It doesn\'t fit:', 'it\'s 10 centimeters short."', 'He\'s already coming from the truck with the saw to cut the frame, a 100-year-old door.',
  'Romina takes the saw away just in time and shows him the diagonal.', 'The frame is saved, and Néstor is left dancing a tango… with the saw.', 'The answer is A.', 'B fails:',
  'it only thinks of carrying it straight, and the mirror can be tilted.', 'C fails:', 'area is for covering, and the mirror doesn\'t go through face-on, it goes edgewise.', 'And D fails:',
  'the outline measures the edge, not the space it takes up while passing.', 'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 7): espejo de 2,5 m; puerta de 1 m × 2,40 m; diagonal √(1 + 5,76) = √6,76 = 2,6 m */
const DIA = 2.5, PA = 1, PH = 2.4, D2 = PA * PA + PH * PH, DG = Math.sqrt(D2);
if (Math.abs(D2 - 6.76) > 1e-9 || Math.abs(DG - 2.6) > 1e-9 || !(DIA < DG) || Math.abs((DG - DIA) - .1) > 1e-9 || Math.abs((DIA - PH) - .1) > 1e-9) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tRos = F(2).t0, tMil = F(3).t0, tEsp = palabra('espejo', F(3).t0), tDia = F(4).t0, tNes = F(5).t0, tCami = palabra('camion', F(5).t0), tPue = F(6).t0, tAnc = palabra('ancho', F(6).t0), tAlt = palabra('alto', F(6).t0 + 2), tRig = F(7).t0, tInc = F(8).t0, tPro = F(9).t0;
const tO = [F(10).t0, F(12).t0, F(14).t0, F(16).t0], tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const tS1 = F(19).t0, tCan = palabra('canto', F(20).t0), tLar = palabra('larga', F(20).t0), t25 = F(21).t0, tS2 = F(22).t0, tDgn = palabra('diagonal', F(23).t0), tPit = F(24).t0, tCua = F(25).t0, t676 = palabra('seis', F(25).t0 + 2.5), tRai = F(26).t0, t26 = F(27).t0, tS3 = F(28).t0, tMen = F(30).t0;
const tSal = F(31).t0, tPone = F(32).t0, tAba = palabra('abajo', F(32).t0), tArr = palabra('arriba', F(32).t0), tSob = F(33).t0;
const tAnt = F(34).t0, tMide = palabra('mide', F(34).t0), tNo = F(35).t0, tFal = F(36).t0, tSer = F(37).t0, tSerW = palabra('serrucho', F(37).t0), tCien = palabra('cien', F(37).t0), tQui = F(38).t0, tMue = palabra('muestra', F(38).t0), tSal2 = F(39).t0, tBai = palabra('bailando', F(39).t0);
const tResp = F(40).t0, tDb = F(41).t0, tDc = F(43).t0, tDd = F(45).t0, tOut = F(47).t0, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [tSer + 1.2, tSer + 3.0], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 20% 6%,rgba(255,226,170,.9),transparent 70%),radial-gradient(ellipse 80% 30% at 84% 96%,rgba(200,16,46,.18),transparent 72%),linear-gradient(180deg,#a0c4ec 0%,#dce4ee 38%,#fbeedc 72%,#fde4cc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
/* la zona de arriba sigue la hora: noche de milonga al final */
const NOCZ = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px;pointer-events:none;opacity:0;background:linear-gradient(180deg,#3a3a7a 0%,#7a5a9a 50%,#f0c8b0 100%)' }, BG);
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: notas musicales que flotan (el bandoneón de la milonga) */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); NOCZ.style.opacity = (.5 * sm(tResp, tResp + 3, t)).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 8; i++) { const y = 500 - ((t * (14 + 6 * hash(i)) + hash(i * 5) * 520) % 520), x = (i % 2 ? 480 : 55) + 18 * Math.sin(t * 1.2 + i * 2); g.fillStyle = `rgba(200,16,46,${.3 * cl(y / 150)})`; g.font = '700 22px Poppins'; g.fillText(i % 2 ? '♪' : '♫', x, y); } });
const PI = Math.PI;
const INK = '#2a1e2c', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', CRE = '#fffaf0', MOR = '#7a3ab0', NAR = '#f07818', GRI = '#7a8a94';
const CFG = { ext: ['S'], montes: .6, valle: ['#d8d0b8', .4], umbral: .9, bloom: .24, far: 600, luces: {
  tar: { cielo: cTar, sol: ['#ffd8a0', 2.5, [-12, 9, 10]], hemi: ['#f8ecd8', '#6a5a4a', 1.25], niebla: ['#f0e4d4', .004], relleno: .9, env: .7 },
  sal: { cielo: cTar, sol: ['#ffd8a0', 2.0, [-12, 9, 10]], hemi: ['#f8e4cc', '#6a4a3a', 1.5], niebla: ['#f0dcc8', .004], relleno: 1.0, env: .6 },
  noc: { cielo: [[0, '#1e2a5a'], [.42, '#4a4a8a'], [.72, '#c88a8a'], [1, '#5a4a5a']], sol: ['#c8c8f0', .9, [-10, 9, 7]], hemi: ['#d8c8e0', '#4a3a4a', 1.4], niebla: ['#6a5a7a', .006], relleno: .9, env: .5 } } };
