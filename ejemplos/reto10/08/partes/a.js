/* =====================================================================
   Video 08 · Reto 10 · Pregunta 08 · La final de baloncesto (coliseo de Cúcuta, atardecer) · respuesta D
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'atardecer', cielo: [[0, '#6f8fb0'], [.3, '#b9b0a4'], [.55, '#f2bc78'], [.7, '#ffd890'], [.77, '#f7a656'], [1, '#8a5a3a']], sol: ['#ffbe6a', 3.2, [-16, 5, -5]], relleno: ['#a8c4d8', .8], hemi: ['#f6d2a4', '#5a4838', 1.15], niebla: ['#efc08a', .006], expo: 1.06, polvo: .4, montes: ['#7d6e62', '#97826f', '#b39a82'], valle: '#f3c48a', faroles: 1, grado: { sh: [.93, .96, 1.03], hi: [1.06, 1.0, .92], mix: .35, sat: 1.15, sel: 0, hatch: .06, clar: .55, vig: .85 } };
const ZA = P3D.zona('atardecer'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1f2a3a', '--inkrgb': '31,42,58', '--data': '#0b8a96' });
const VIDEO = { dur: 140.0, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(6, 'En el segundo, Laura encestó 3 de 10 y Sofía, 1 de 5.'); fx(16, 'Laura: 4 de 5, 80 %, y 3 de 10, 30 %.'); fx(17, 'Sofía: 7 de 10, 70 %, y 1 de 5, 20 %.'); fx(22, 'Sofía: 7 + 1 = 8 de 15.'); fx(25, 'En la planilla: Sofía, cerca del 53 %; Laura, cerca del 47 %.');
const EN = ['Better in everything, worse in total.', 'The typical mistake is believing that whoever wins each part must win the total.', 'Inter-school basketball final in Cúcuta, and the arena roars.', 'Scorekeeper Xiomara writes:', 'Laura and Sofía, the top scorers, took 15 shots each.', 'In the first half, Laura made 4 of 5 and Sofía, 7 of 10.', 'In the second, Laura made 3 of 10 and Sofía, 1 of 5.', 'The best-shooting award is at stake, and the announcer, Don Hermes, shouts:', 'Laura had a better percentage than Sofía in both halves; so she also had a better percentage in the whole game.',
  "Is the announcer's conclusion correct?", 'A: yes, because 80 % beats 70, and 30 beats 20.', 'B: yes, because the average of 80 and 30 beats that of 70 and 20.', 'C: no, because in the first half Sofía made 7 and Laura, 4.', 'And D: no, because in the whole game Sofía made 8 and Laura, 7.', 'Pause and try it.',
  'Step 1, by halves.', 'Laura: 4 of 5, 80 %, and 3 of 10, 30 %.', 'Sofía: 7 of 10, 70 %, and 1 of 5, 20 %.', 'Laura wins both halves.', 'Step 2:', 'the total is not the average of the percentages; we must go back to the amounts.', 'Laura: 4 + 3 = 7 hits out of 15.', 'Sofía: 7 + 1 = 8 out of 15.', 'Step 3: with 15 shots each, whoever scored more wins:', 'Sofía, 8 against 7.',
  'On the scoresheet: Sofía, about 53 %; Laura, about 47 %.', 'Why?', 'Laura shot 10 times in her worst half, and Sofía, in her best.', "It is Simpson's paradox.", 'But Don Hermes already said it on air.', 'Xiomara hands him the scoresheet, he spills his coffee on it from the shock, and corrects himself live:', 'the best shooting was Sofía’s.',
  'The answer is D.', 'A compares half by half, and that does not decide the total.', 'B averages percentages of different numbers of shots.', 'And C says no, but winning one half does not decide the game.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 8): Laura 4/5 y 3/10; Sofía 7/10 y 1/5; totales 7/15 y 8/15 */
const pct = (a, b) => 100 * a / b;
if (pct(4, 5) !== 80 || pct(3, 10) !== 30 || pct(7, 10) !== 70 || pct(1, 5) !== 20 || 4 + 3 !== 7 || 7 + 1 !== 8 || Math.round(pct(8, 15)) !== 53 || Math.round(pct(7, 15)) !== 47 || (80 + 30) / 2 !== 55 || (70 + 20) / 2 !== 45 || pct(7, 15) >= pct(8, 15)) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tFin = 7.11, tXio = 10.58, tLyS = 12.64, t15 = 14.9, tT1 = 16.71, tL4 = 18.55, tS7 = 19.2, tT2 = 21.25, tL3 = 22.12, tS1 = 23.48, tPre = 25.26, tHer = 28.37, tGri = 29.7, tEnt = 32.41, tPreg = 35.95;
const tO = [38.42, 43.16, 47.99, 52.85], tP0 = 57.54, tP1 = 59.3;
const tPa1 = 59.42, tLa = 61.41, t80 = 63.06, t30 = 64.8, tSo = 65.84, t70 = 67.4, t20 = 68.86, tGana = 69.84, tPa2 = 71.92, tNoP = 73.26, tCant = 75.77, tLa2 = 77.58, t7 = 79.34, tSo2 = 81.42, t8 = 83.21, tPa3 = 84.69, tGq = 87.0, t8c7 = 89.43;
const tPlan = 91.34, t53 = 93.15, t47 = 95.43, tPq = 97.03, tLan = 98.21, tSim = 102.21, tAire = 104.26, tPasa = 106.31, tDerr = 107.83, tCorr = 109.5, tMej = 110.84;
const tResp = 113.92, tDd = 114.75, tDa = 115.78, tDb = 119.43, tDc = 122.66, tOut = 128.45, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [107.6, 109.4], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 84% 5%,rgba(255,214,140,.75),transparent 72%),radial-gradient(ellipse 70% 30% at 10% 88%,rgba(11,138,150,.2),transparent 72%),radial-gradient(ellipse 55% 28% at 90% 60%,rgba(200,16,46,.14),transparent 72%),linear-gradient(180deg,#f7d7b4 0%,#fae6cf 36%,#f1f4ea 70%,#e2f3f0 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'atardecer'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: confeti del coliseo que cae despacio, rojo y turquesa */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 26; i++) { const x = (hash(i * 3) * 560 + 18 * Math.sin(t * .9 + i)) % 540, y = (t * (14 + 10 * hash(i)) + hash(i * 7) * 520) % 520 - 20, r = t * (1 + hash(i)) + i; g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = ['rgba(200,16,46,.28)', 'rgba(11,138,150,.28)', 'rgba(242,178,51,.3)'][i % 3]; g.fillRect(-5, -2, 10, 4); g.restore(); } });
const PI = Math.PI;
const INK = '#1f2a3a', ROJ = '#c8102e', TUR = '#0b8a96', VER = '#2f8a4a', ORO = '#e8a818', CRE = '#fffaf0', AZU = '#2f6fb8', NAR = '#e8741a';
const cA = [[0, '#6f8fb0'], [.3, '#b9b0a4'], [.55, '#f2bc78'], [.7, '#ffd890'], [.77, '#f7a656'], [1, '#8a5a3a']];
const CFG = { ext: ['E'], montes: .55, valle: ['#f3c48a', .3], umbral: .9, bloom: .22, far: 700, luces: {
  ext: { cielo: cA, sol: ['#ffbe6a', 3.2, [-16, 5, -5]], hemi: ['#f6d2a4', '#5a4838', 1.15], niebla: ['#efc08a', .006], relleno: .8, env: .7 },
  int: { cielo: cA, sol: ['#ffc07a', 2.8, [-14, 7, 3]], hemi: ['#fff0dc', '#6a5a4c', 1.55], niebla: ['#f4e6d4', .003], relleno: .95, env: .75 },
  cu: { cielo: cA, sol: ['#ffc07a', 2.6, [-14, 7, 3]], hemi: ['#fff2e2', '#6a5a4c', 1.7], niebla: ['#f4e6d4', .001], relleno: 1.0, env: .8 },
  tur: { cielo: cA, sol: ['#ffc890', 2.4, [-10, 9, 3]], hemi: ['#fff6ea', '#6a5a4c', 1.8], niebla: ['#f4e6d4', .001], relleno: 1.05, env: .8 } } };
