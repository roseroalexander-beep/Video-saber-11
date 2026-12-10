/* =====================================================================
   Video 05 · Reto 9 · Pregunta 05 · Dos sillas en el cine (cine de Sincelejo, 9 p. m.) · respuesta D
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'noche', cielo: [[0, '#14101c'], [1, '#2a1a24']], sol: ['#ffd8a8', .4, [0, 20, 10]], relleno: ['#6a4a6a', .4], hemi: ['#5a3a4a', '#1a1014', .5], niebla: ['#1a1018', .01], expo: 1.0, polvo: .6, faroles: 0, grado: { sh: [.9, .88, 1.02], hi: [1.06, 1.0, .92], sat: 1.12, vig: .82, hatch: .06, mix: .3 } };
const ZA = P3D.zona('noche'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf4', '--ink': '#2a1624', '--inkrgb': '42,22,36', '--data': '#0b7c86' });
const VIDEO = { dur: 141.0, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(1, 'no es 50-50.'); fx(3, '9:00 de la noche en un cine de Sincelejo.'); fx(19, 'Entre 2, porque 1 y 2 es la misma pareja que 2 y 1:'); fx(23, '1 y 2.');
SENTS.splice(14, 1, { t0: 38.951, t1: 43.3, es: 'A, no, porque solo hay 2 resultados, y son igual de probables;' }, { t0: 43.4, t1: 48.1, es: 'B, no, porque hay 8 formas de quedar juntos, y en total hay 10 parejas de sillas;' }, { t0: 48.25, t1: 53.6, es: 'C, sí, porque de las 10 parejas posibles, solo 2 son vecinas;' }, { t0: 53.71, t1: 57.89, es: 'y D, sí, porque de las 10 parejas posibles, solo 4 son vecinas.' });
const EN = ['Together or apart:', 'it is not 50-50.', 'The typical mistake is to believe that 2 possible outcomes always have the same probability.', '9:00 at night in a movie theater in Sincelejo.', 'The movie starts in 5 minutes, and the theater is almost full.', 'Renata and Fabricio, 2 friends, buy the tickets online.', 'They can only afford one bucket of popcorn.', 'If they end up apart, someone goes without eating.', 'There are only 5 free seats, in a row and in the same line, and the system assigns them 2 at random.', 'Renata claims:', 'we are more likely to end up in separate seats than in neighboring seats.', 'The question:', 'is the claim true?', 'The options are:',
  'A, no, because there are only 2 outcomes, and they are equally likely;', 'B, no, because there are 8 ways to end up together, and in total there are 10 pairs of seats;', 'C, yes, because of the 10 possible pairs, only 2 are neighbors;', 'and D, yes, because of the 10 possible pairs, only 4 are neighbors.', 'Pause and try it.',
  'Step 1:', 'we count all the pairs.', '5 times 4, 20.', 'Divided by 2, because 1 and 2 is the same pair as 2 and 1:', '10 pairs.', 'Step 2:', 'we count the neighbors.', '1 and 2.', '2 and 3.', '3 and 4.', '4 and 5.', 'That is 4.', 'Step 3:', 'we compare.', 'Neighbors, 4 out of 10.', 'Apart, 6 out of 10.', 'In the theater:', 'the most likely thing is to watch the movie with someone in between.',
  'But Fabricio thought of a coin:', 'together or apart, half and half.', 'And he bought the giant bucket.', 'Perla, the usher, lights up the row:', 'seat 1 for Renata, seat 5 for Fabricio.', 'In between, 3 strangers.', 'The lights go out, and Fabricio sends the bucket toward Renata.', 'The first one takes a handful.', 'The second, another.', 'The third, 2.', 'When the bucket arrives, Renata looks inside:', 'one piece of popcorn is left.', 'She splits it in 2, and sends half back.',
  'The answer is D.', 'A treats the row like a coin, but one outcome gathers 4 pairs, and the other, 6.', 'B mixes 2 counts:', 'the 8 ways count who goes in each seat, and the 10 pairs do not.', 'And C gets the yes right, but forgets 2 neighboring pairs.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 9, pregunta 5): 5 sillas, 2 al azar */
const PAR = []; for (let i = 1; i <= 5; i++) for (let j = i + 1; j <= 5; j++) PAR.push([i, j]); const VEC = PAR.filter(([i, j]) => j - i === 1), SEP = PAR.filter(([i, j]) => j - i > 1);
if (PAR.length !== 10 || 5 * 4 / 2 !== 10 || VEC.length !== 4 || SEP.length !== 6 || 2 * VEC.length !== 8) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tLug = 9.16, tPel = 11.69, tAmi = 14.07, tBal = 18.68, tSep = 21.05, tSil = 23.91, tAza = 27.6, tRen = 29.85, tPre = 34.89, tOpc = 37.52, tO = [38.95, 43.4, 48.25, 53.71], tP0 = 58.71, tP1 = 60.37;
const tS1 = 60.37, t20 = 62.01, tEnt = 64.41, t10 = 67.66, tS2 = 68.82, tV = [70.93, 71.97, 72.93, 73.83], tSon = 74.53, tS3 = 75.75, tVec = 77.49, tSepb = 79.29, tSala = 81.3, tMed = 82.1;
const tFab = 85.18, tMon = 86.31, tMit = 87.09, tGig = 89.15, tPer = 91.11, tFil = 92.32, tS1b = 93.47, tS5 = 94.72, tMedio = 96.55, tLuc = 98.31, tMan = 99.76, tPri = 101.67, tSeg = 103.29, tTer = 104.42, tLle = 105.52, tUna = 107.98, tPar = 109.31, tResp = 112.26, tRv = 112.89, tDa = 113.73, tDb = 119.38, tDb2 = 121.48, tDc = 126.09, tOut = 130.07, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [86.2, 89.0], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .6 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 34% at 50% 0%,rgba(150,190,255,.38),transparent 72%),radial-gradient(ellipse 55% 30% at 50% 100%,rgba(200,40,70,.35),transparent 75%),linear-gradient(180deg,#2a2044 0%,#3a2440 45%,#4a2034 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'noche'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: el haz del proyector con polvo que flota y crispetas que caen despacio */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488); const gr = g.createLinearGradient(270, 0, 270, 488); gr.addColorStop(0, 'rgba(190,210,255,.16)'); gr.addColorStop(1, 'rgba(190,210,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(240, 0); g.lineTo(300, 0); g.lineTo(540, 488); g.lineTo(0, 488); g.closePath(); g.fill();
  for (let i = 0; i < 40; i++) { const x = 270 + (hash(i * 3) - .5) * 400 * ((hash(i * 7) * 488 + t * 8) % 488) / 488, y = (hash(i * 7) * 488 + t * 8 * (.5 + hash(i))) % 488; g.fillStyle = `rgba(255,240,220,${.25 + .3 * hash(i * 11)})`; g.beginPath(); g.arc(x, y, 1.2 + hash(i) * 1.4, 0, 7); g.fill(); }
  for (let i = 0; i < 6; i++) { const x = 40 + 460 * hash(i * 17), y = ((t * (12 + 6 * hash(i)) + hash(i * 5) * 600) % 560) - 40, r = 7; g.save(); g.translate(x, y); g.rotate(t + i); g.fillStyle = 'rgba(255,246,220,.55)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(Math.cos(k * 1.6) * r * .5, Math.sin(k * 1.6) * r * .5, r * .55, 0, 7); g.fill(); } g.restore(); } });
const INK = '#2a1624', ROJ = '#c8102e', NAR = '#f07818', NAo = '#b04a00', TUR = '#0b7c86', MOR = '#6a3ab8', AMB = '#f6b829', VER = '#2e8a4e', CRE = '#fffaf4', AZU = '#2456c0', BOR = '#7a1a2a';
const cS = [[0, '#14101c'], [1, '#2a1a24']];
const CFG = { ext: [], montes: 0, valle: ['#1a1018', 0], umbral: .9, bloom: .45, far: 120, luces: {
  sala: { cielo: cS, sol: ['#ffd8b0', .9, [3, 10, 6]], hemi: ['#a88090', '#2a1a20', .75], niebla: ['#1a1018', .012], relleno: .5, env: .35 },
  oscura: { cielo: cS, sol: ['#a8c0ff', .35, [0, 6, -10]], hemi: ['#5a5a8a', '#120a10', .35], niebla: ['#120c14', .014], relleno: .3, env: .2 },
  hall: { cielo: cS, sol: ['#ffe0b0', 1.4, [4, 10, 8]], hemi: ['#ffd0b0', '#4a2a2a', 1.0], niebla: ['#2a1a20', .01], relleno: .6, env: .5 },
  tur: { cielo: cS, sol: ['#ffd8b0', .8, [3, 10, 6]], hemi: ['#a88090', '#2a1a20', .7], niebla: ['#1a1018', .008], relleno: .5, env: .35 } } };
