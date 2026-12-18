/* =====================================================================
   Video 05 · Reto 12 · Pregunta 05 · El diez que se fue a la caneca (Roma, final de clavados al mediodía) · respuesta A
   Película 3D (estilo de los Retos 9–11, colores alegres) · arriba la matemática, abajo la historia · Guion de rodaje: rodaje.md
   ===================================================================== */
const cMed = [[0, '#2f7ee0'], [.42, '#7cc0f0'], [.72, '#eaf4f4'], [1, '#c8b890']];
const ATM = { base: 'mediodia', cielo: cMed, sol: ['#fff4dc', 2.8, [-6, 18, 8]], disco: ['#fff8e8', 1.8, [-60, 90, 50], false], relleno: ['#c4d8ec', .9], hemi: ['#f6f4ea', '#8a7a5a', 1.25], niebla: ['#e8eef0', .0035], expo: 1.08, polvo: .1, nubes: ['#ffffff', '#c8d4e0', 10], montes: ['#7a9a6a', '#98b07a', '#c8c8a0'], valle: '#d8d0b0', faroles: 0, grado: { sh: [.95, .98, 1.03], hi: [1.06, 1.03, .95], sat: 1.25, sel: 0, vig: .9, hatch: .03, mix: .2, clar: .62 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1a2c44', '--inkrgb': '26,44,68', '--data': '#e05a2a' });
const VIDEO = { dur: 155.4, css: ZA.css };
const EN = ['How much can a 10 change?', "The typical mistake is believing that a 10 from the last judge shoots the score up.", 'Rome, diving final.', 'Isaac, a 21-year-old Colombian diver, has just entered the water on his last dive, of difficulty 3.',
  'The Italian in first place has 61 points.', 'Seven judges score from 0 to 10.', 'The two highest and the two lowest scores are dropped; the three left are added and multiplied by the difficulty.',
  'On the scoreboard:', '6.5, 7, 6, 7.5, 6.5, 7… and the seventh judge\'s score is missing.', 'What is the highest score that dive can get?', 'A:', '61.5.', 'B:', '73.5.', 'C:', '103.5.', 'D:', '151.5.',
  'Pause and try it.', 'Step 1:', 'we sort the six scores:', '6, 6.5, 6.5, 7, 7, 7.5.', 'Step 2:', 'for the highest score, the seventh judge gives a 10.', 'We cross out two from each side:',
  'at the bottom, the 6 and one 6.5; at the top, the 7.5 and the 10.', '6.5, 7 and 7 remain.', 'Step 3:', 'we add, 20.5, and multiply by 3:', '61.5.', 'On the scoreboard:',
  "it makes no difference if the seventh judge gives a 7 or a 10; the score lands at the top and gets crossed out.", 'In the best case, 61.5:', 'half a point over the Italian.',
  'But Isaac sees a 10 on the screen and is already putting on the flag.', 'He counts the three highest scores:', '7, 7.5 and 10, times 3, 73.5.', 'Massimo, his coach, pulls the flag down:',
  '"That 10 went in the trash."', 'He still wins, but by half a point.', 'The answer is A.', 'B fails:', 'it drops four scores, but all from the bottom, and keeps the 10.', 'C fails:',
  'it crosses out only one from each side and leaves five scores.', 'And D fails:', "it doesn't cross out any; it adds all seven and multiplies.", 'What topic do you want solved?', 'Write it in the comments.',
  'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 5): seis notas, el séptimo juez pone 10 (mejor caso), dificultad 3; el italiano tiene 61 */
const NOT = [6.5, 7, 6, 7.5, 6.5, 7], ORD = [...NOT].sort((a, b) => a - b), CON10 = [...ORD, 10], QUE = CON10.slice(2, 5), SQ = QUE.reduce((a, b) => a + b, 0), PUN = SQ * 3;
const B3 = [7, 7.5, 10], SB = B3.reduce((a, b) => a + b, 0) * 3, SC = CON10.slice(1, 6).reduce((a, b) => a + b, 0) * 3, SD = CON10.reduce((a, b) => a + b, 0) * 3;
const CON7 = [...ORD, 7].sort((a, b) => a - b).slice(2, 5).reduce((a, b) => a + b, 0) * 3;
if (ORD.join() !== '6,6.5,6.5,7,7,7.5' || QUE.join() !== '6.5,7,7' || SQ !== 20.5 || PUN !== 61.5 || SB !== 73.5 || SC !== 103.5 || SD !== 151.5 || CON7 !== 61.5 || PUN - 61 !== .5) throw new Error('datos');
const nf = x => String(x).replace('.', ',');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tErr = F(1).t0, tRom = F(2).t0, tIsa = F(3).t0, tDif = palabra('dificultad', F(3).t0), tIta = F(4).t0, tJue = F(5).t0, tReg = F(6).t0, tTab = F(7).t0;
const tNot = secuencia(['seis', 'siete', 'seis', 'siete', 'seis', 'siete'], F(8).t0), tFal = palabra('falta', F(8).t0), tPre = F(9).t0;
const tO = [F(10).t0, F(12).t0, F(14).t0, F(16).t0], tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const tS1 = F(19).t0, tOrd = secuencia(['seis', 'seis', 'seis', 'siete', 'siete', 'siete'], F(21).t0), tS2 = F(22).t0, t10 = palabra('diez', F(23).t0), tTac = F(24).t0, tAba = palabra('abajo', F(25).t0), tArr = palabra('arriba', F(25).t0), tQue = F(26).t0;
const tS3 = F(27).t0, tSum = palabra('veinte', F(28).t0), tMul = palabra('multiplicamos', F(28).t0), t615 = F(29).t0;
const tTab2 = F(30).t0, t7o10 = palabra('siete', F(31).t0), tD10 = palabra('diez', F(31).t0), tCae = palabra('cae', F(31).t0), tTch = palabra('tacha', F(31).t0);
const tMej = F(32).t0, tMed = F(33).t0, tVe = F(34).t0, tBan = palabra('bandera', F(34).t0), tCue = F(35).t0, t735 = palabra('setenta', F(36).t0), tMas = F(37).t0, tCan = F(38).t0, tCan2 = palabra('caneca', F(38).t0), tGan = F(39).t0;
const tResp = F(40).t0, tDb = F(41).t0, tDc = F(43).t0, tDd = F(45).t0, tOut = F(47).t0, fin = tOut - .25;
const tJ = tIsa + .45, V0 = 2.5, tE = tJ + (V0 + Math.sqrt(V0 * V0 + 2 * 9.8 * 10.33)) / 9.8;   /* el salto: despega y entra al agua */
const frz = congelar(tP0, tP1), SLO = [F(36).t0 - .1, t735 + .4], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 80% 6%,rgba(255,246,210,.9),transparent 70%),radial-gradient(ellipse 80% 30% at 20% 96%,rgba(90,200,230,.3),transparent 72%),linear-gradient(180deg,#8cc6f4 0%,#c8e6f6 38%,#f2f6ee 72%,#fbf0dc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: burbujas y destellos de agua que suben despacio */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 14; i++) { const y = 500 - ((t * (14 + 8 * hash(i)) + hash(i * 5) * 520) % 520), x = (i % 2 ? 470 : 60) + 30 * hash(i * 13) + 10 * Math.sin(t * 1.4 + i), r = 3 + 5 * hash(i * 7); g.strokeStyle = `rgba(40,150,210,${(.25 + .3 * hash(i * 3)) * cl(y / 160)})`; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } });
const PI = Math.PI;
const INK = '#1a2c44', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', LIM = '#6ab82e', CRE = '#fffaf0', MOR = '#7a3ab0', NAR = '#f07818', GRI = '#7a8a94';
const CFG = { ext: ['S'], montes: .8, valle: ['#d8d0b0', .4], umbral: .9, bloom: .22, far: 700, luces: {
  med: { cielo: cMed, sol: ['#fff4dc', 2.8, [-6, 18, 8]], hemi: ['#f6f4ea', '#6a8aa0', 1.3], niebla: ['#e8eef0', .0035], relleno: .9, env: .75 } } };
