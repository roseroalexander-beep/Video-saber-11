/* =====================================================================
   Video 04 · Reto 12 · Pregunta 04 · La cata de Bitaco (Bitaco, Valle del Cauca, mañana fresca) · respuesta D
   Película 3D (estilo de los Retos 9–11, colores alegres) · arriba la matemática, abajo la historia · Guion de rodaje: rodaje.md
   ===================================================================== */
const cMan = [[0, '#4a92dc'], [.42, '#9ccaee'], [.72, '#eef4ea'], [1, '#8ab87a']];
const ATM = { base: 'mediodia', cielo: cMan, sol: ['#fff2d6', 2.5, [-9, 15, 10]], disco: ['#fff8e0', 1.6, [-80, 60, 70], false], relleno: ['#c8d8ec', .95], hemi: ['#f4f4ea', '#4a7a3a', 1.3], niebla: ['#e2ece6', .006], expo: 1.08, polvo: .12, nubes: ['#ffffff', '#c4d0dc', 14], montes: ['#2f7a3e', '#4f9a4e', '#8ab88a'], valle: '#cfe0cc', faroles: 0, grado: { sh: [.95, .98, 1.02], hi: [1.05, 1.03, .95], sat: 1.25, sel: 0, vig: .9, hatch: .03, mix: .2, clar: .62 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1f3326', '--inkrgb': '31,51,38', '--data': '#c8501e' });
const VIDEO = { dur: 146.4, css: ZA.css };
const EN = ['Half of what?', 'The typical mistake is thinking the tea cools to half every ten minutes.', 'Bitaco, Valle del Cauca.', 'Doña Esmeralda, the taster, pours the sample cup:',
  'tomorrow a batch leaves for export, and her tasting decides whether it travels.', 'The room is at 20 degrees.', "The tea's temperature is modeled like this:",
  '20 + 64 times one half raised to time over 10, with time in minutes.', 'Hamilton, her assistant, states:', '"Every 10 minutes, the tea\'s temperature drops by half."', 'Is he right?',
  'A:', 'yes, because the factor one half appears every 10 minutes.', 'B:', 'yes, because first it drops 32 degrees and then 16.', 'C:', 'no, because it drops 32 degrees every 10 minutes.',
  'D:', 'no, because what halves is the difference with the 20 degrees of the room.', 'Pause and try it.', 'Step 1:', 'at minute 0, one half to the 0 is one:', '20 + 64, 84 degrees.',
  'Step 2:', 'at 10 minutes, 20 + 32, 52 degrees.', 'Half would be 42.', "It isn't.", 'Step 3:', 'what does halve?', 'The difference with the room:', '64, 32, 16.', 'The 20 stays fixed.',
  'In the tasting room:', '84, 52, 36.', 'The tea approaches the 20 of the room, but never goes below it.', 'But Hamilton trusts his half.', 'At 10 minutes he expects 42 and takes a sip.',
  'The tea is at 52:', 'he burns his tongue.', 'Doña Esmeralda hands him a glass of water… at room temperature, of course.', 'The answer is D.', 'A fails:', 'the factor one half only multiplies the 64.',
  'B fails:', 'the drops are true, but the temperature does not halve.', 'And C fails:', 'from 10 to 20 minutes it drops 16, not 32.', 'What topic do you want solved?', 'Write it in the comments.',
  'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 4): T(t) = 20 + 64·(1/2)^(t/10) */
const TE = m => 20 + 64 * Math.pow(.5, m / 10), DIFS = [0, 10, 20].map(m => TE(m) - 20);
if (TE(0) !== 84 || TE(10) !== 52 || TE(20) !== 36 || TE(0) / 2 !== 42 || DIFS.join() !== '64,32,16' || TE(10) - TE(20) !== 16 || TE(0) - TE(10) !== 32) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tErr = F(1).t0, tBit = F(2).t0, tEsm = F(3).t0, tExp = F(4).t0, tSal = F(5).t0, tMod = F(6).t0, tFor = F(7).t0, tHam = F(8).t0, tMit = F(9).t0, tTie = F(10).t0;
const tO = [F(11).t0, F(13).t0, F(15).t0, F(17).t0], tP0 = F(19).t0, tP1 = F(19).t1 + .3;
const tS1 = F(20).t0, tCer = F(21).t0, t84 = F(22).t0, tS2 = F(23).t0, t52 = F(24).t0, t42 = F(25).t0, tNo = F(26).t0, tS3 = F(27).t0, tQue = F(28).t0, tDif = F(29).t0, tSer = secuencia(['sesenta', 'treinta', 'dieciseis'], F(30).t0), tFij = F(31).t0;
const tCat = F(32).t0, tSer2 = secuencia(['ochenta', 'cincuenta', 'treinta'], F(33).t0), tAce = F(34).t0, tPer = F(35).t0, tSor = F(36).t0, tSorb = palabra('sorbo', F(36).t0), tEst = F(37).t0, tQuem = F(38).t0, tVas = F(39).t0, tClaro = palabra('claro', F(39).t0);
const tResp = F(40).t0, tDa = F(41).t0, tDb = F(43).t0, tDc = F(45).t0, tOut = F(47).t0, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [tSorb - .2, tEst + .4], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 84% 8%,rgba(255,244,200,.85),transparent 70%),radial-gradient(ellipse 80% 32% at 50% 100%,rgba(120,190,110,.32),transparent 72%),linear-gradient(180deg,#a8d0ee 0%,#d6ecf0 36%,#eef6e4 70%,#f6f2dc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: hojitas de té que caen y volutas de vapor */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 8; i++) { const y = ((t * (10 + 6 * hash(i)) + hash(i * 11) * 540) % 540) - 30, x = (i % 2 ? 470 : 70) + 26 * Math.sin(t * 1.1 + i * 2), a = t * 1.1 + i; g.save(); g.translate(x, y); g.rotate(a); g.scale(1, .5 + .45 * Math.cos(t * 1.7 + i)); g.fillStyle = ['rgba(47,138,74,.55)', 'rgba(120,180,60,.5)', 'rgba(30,110,60,.45)'][i % 3]; g.beginPath(); g.moveTo(0, -11); g.quadraticCurveTo(8, 0, 0, 11); g.quadraticCurveTo(-8, 0, 0, -11); g.fill(); g.restore(); }
  for (let i = 0; i < 4; i++) { const u = (t * .12 + i * .25) % 1, x = 130 + i * 95 + 18 * Math.sin(t + i), y = 480 - u * 300; g.strokeStyle = `rgba(255,255,255,${.35 * Math.sin(u * Math.PI)})`; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 18, y - 30, x - 18, y - 60, x, y - 90); g.stroke(); } });
const PI = Math.PI;
const INK = '#1f3326', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', TE1 = '#c8501e', CRE = '#fffaf0', MOR = '#7a3ab0', NAR = '#f07818';
const CFG = { ext: ['S'], montes: 1.0, valle: ['#cfe0cc', .5], umbral: .92, bloom: .2, far: 600, luces: {
  man: { cielo: cMan, sol: ['#fff2d6', 2.5, [-9, 15, 10]], hemi: ['#f4f4ea', '#4a7a3a', 1.3], niebla: ['#e2ece6', .006], relleno: .95, env: .7 },
  sal: { cielo: cMan, sol: ['#fff2d6', 2.2, [-9, 15, 10]], hemi: ['#f6f2e8', '#6a5a40', 1.55], niebla: ['#e8ece4', .004], relleno: 1.05, env: .7 },
  tar: { cielo: [[0, '#5a82c8'], [.42, '#e8b48a'], [.72, '#f8d8a8'], [1, '#7a9a6a']], sol: ['#ffc88a', 2.1, [-14, 6, 8]], hemi: ['#f8e4cc', '#4a5a3a', 1.2], niebla: ['#f0d8c0', .007], relleno: .9, env: .6 } } };
