/* =====================================================================
   Video 03 · Reto 10 · Pregunta 03 · La vacuna promedio (clínica veterinaria de Sogamoso, cae la tarde) · respuesta D
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'atardecer', cielo: [[0, '#6f8fb0'], [.3, '#b9b0a4'], [.55, '#f2bc78'], [.7, '#ffd890'], [.77, '#f7a656'], [1, '#8a5a3a']], sol: ['#ffbe6a', 3.2, [-16, 5, -5]], relleno: ['#a8c4d8', .8], hemi: ['#f6d2a4', '#5a4838', 1.15], niebla: ['#efc08a', .008], expo: 1.08, polvo: .6, montes: ['#7d6e62', '#97826f', '#b39a82'], valle: '#f3c48a', faroles: 2, grado: { sh: [.92, .95, 1.03], hi: [1.07, 1.0, .9], mix: .4, sat: 1.12, sel: 0, hatch: .07, clar: .55, vig: .8 } };
const ZA = P3D.zona('atardecer'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1f3340', '--inkrgb': '31,51,64', '--data': '#138a86' });
const VIDEO = { dur: 127.3, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(4, 'Cada vacuna tiene un código: 1, rabia; 2, moquillo; 3, parvovirus.'); fx(5, 'Hoy vinieron 6 perros: Luna, Max y Toby recibieron la 1; Rocco, Kira y Nala, la 3.'); fx(14, 'Paso 1: revisamos la cuenta.'); fx(29, 'Mañana, el primer perro de la fila necesitaría la de rabia, y la nevera estaría llena de moquillo.'); fx(35, 'ordenados quedan 1, 1, 1, 3, 3, 3, y el del medio vuelve a dar 2.'); fx(21, null, null, 72.95); fx(22, null, 73.38, 74.4);
const EN = ['Can every number be averaged?', 'The typical mistake is believing that, if the calculation is right, the conclusion is also valid.', 'Evening falls on a veterinary clinic in Sogamoso.', 'Doctor Marelvis must send the day’s summary before six to order vaccines.', 'Each vaccine has a code: 1, rabies; 2, distemper; 3, parvovirus.', 'Six dogs came today: Luna, Max and Toby got number 1; Rocco, Kira and Nala, number 3.', 'Julián, the assistant, adds the six codes, divides by 6, gets 2 and writes:', '“today’s average vaccine was number 2, distemper.”',
  'Is Julián’s conclusion valid?', 'A says: yes, because he added the codes and divided by the number of dogs.', 'B: yes, because 2 is between the smallest and the largest code.', 'C: no, because he first had to sort the codes.', 'And D: no, because the codes name vaccines and do not measure a quantity.', 'Pause and try it.',
  'Step 1: we check the calculation.', 'The six codes add up to 12, and 12 divided by 6 is 2.', 'The calculation is right.', 'Step 2: we ask what each number means.', 'The 3 is not three times rabies:', 'it is a label, like the number on a player’s shirt.', 'Step 3:', 'with labels you don’t compute an average; you count how many times each one appears.', 'Rabies, 3 dogs.', 'Parvovirus, 3 dogs.', 'Distemper, none.',
  'At the clinic:', 'not a single distemper vaccine was used today; 3 rabies and 3 parvovirus doses must be restocked.', 'But Julián had already filled in the order:', 'only distemper vaccines and no rabies.', 'Tomorrow, the first dog in line would need the rabies shot, and the fridge would be full of distemper.', 'When Marelvis finds out, Rocco sneezes and the record goes flying.',
  'The answer is D: the codes name vaccines and do not measure a quantity.', 'A and B check the operation, not what it means:', 'the calculation is right, but it makes no sense.', 'And C doesn’t work either:', 'sorted, they are 1, 1, 1, 3, 3, 3, and the middle one gives 2 again.', 'Distemper again.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 3): códigos 1 rabia, 2 moquillo, 3 parvovirus; registro 1,3,3,1,3,1 */
const COD = [1, 1, 1, 3, 3, 3], SUM = COD.reduce((a, b) => a + b, 0), PROM = SUM / COD.length, ORD = [...COD].sort((a, b) => a - b), MEDN = (ORD[2] + ORD[3]) / 2, FR = [1, 2, 3].map(k => COD.filter(c => c === k).length);
if (SUM !== 12 || PROM !== 2 || MEDN !== 2 || FR.join() !== '3,0,3') throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tCae = 6.74, tDoc = 10.06, tMar = 10.54, tSeis = 12.01, tRes = 12.36, tPed = 13.27, tCad = 14.42, tUno = 16.04, tDos = 17.04, tTres = 18.40, tHoy = 19.95, tLun = 21.47, tMax = 21.84, tTob = 22.12, tLa1 = 23.0, tRoc = 23.53, tKir = 23.95, tNal = 24.27, tLa3 = 24.76;
const tJul = 25.6, tSum = 27.2, tDiv = 28.09, tObt = 29.16, tDos2 = 29.63, tProm = 31.37, tDos3 = 32.33, tMoq = 33.10, tPre = 34.45, tO = [36.4, 40.63, 44.76, 47.81], tP0 = 52.13, tP1 = 53.62;
const tS1 = 53.68, tSuman = 56.72, t12 = 56.96, t12b = 57.72, tEntre = 57.98, tDa = 58.54, tDos4 = 58.70, tBien = 59.4, tS2 = 60.72, tSig = 62.13, tTr = 63.75, tTriple = 64.2, tEti = 65.37, tCam = 66.81;
const tS3 = 68.46, tCon = 69.25, tCuen = 71.4, tRab = 73.38, tPar = 74.74, tMoq2 = 76.29, tNing = 76.81, tCli = 78.07, tNoM = 79.22, tRep = 81.35, tRep3 = 81.7, tRep3b = 82.4;
const tPero = 83.95, tLleno = 84.64, tSolo = 85.6, tNinR = 86.98, tMan = 88.47, tFila = 89.95, tNev = 91.62, tCuando = 93.71, tDesc = 94.56, tEst = 95.36, tVol = 96.44, tResp = 97.8, tDd = 98.48, tAB = 101.93, tOp = 102.84, tSent = 105.86, tDc = 106.93, tOrd = 108.92, tMed = 112.69, tDos5 = 113.63, tMoq3 = 114.54, tOut = 116.64, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [84.6, 86.6], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 84% 5%,rgba(255,214,140,.75),transparent 72%),radial-gradient(ellipse 70% 30% at 10% 88%,rgba(19,138,134,.18),transparent 72%),linear-gradient(180deg,#f7d7b4 0%,#fae6cf 36%,#f1f4ea 70%,#e6f3ee 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'atardecer'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: rayos de sol del atardecer que entran en diagonal y huellas de perro que pasan por los bordes */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 4; i++) { const a = .1 + .05 * Math.sin(t * .4 + i), x = 380 + i * 50 + 18 * Math.sin(t * .3 + i * 2); g.fillStyle = `rgba(255,220,150,${a.toFixed(3)})`; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 40, 0); g.lineTo(x - 220, 488); g.lineTo(x - 300, 488); g.fill(); }
  for (let i = 0; i < 8; i++) { const u = ((t * .05 + i / 8) % 1), x = i % 2 ? 505 : 30, y = 488 - u * 520, k = i % 2 ? 1 : -1; g.save(); g.translate(x + k * 8 * (i % 4 > 1 ? 1 : -1), y); g.fillStyle = 'rgba(19,138,134,.16)'; g.beginPath(); g.ellipse(0, 0, 7, 8, 0, 0, 7); g.fill(); [-7, -2.5, 2.5, 7].forEach((dx, j) => { g.beginPath(); g.ellipse(dx, -9 - (j % 3 ? 2 : 0), 2.6, 3.2, 0, 0, 7); g.fill(); }); g.restore(); } });
const PI = Math.PI;
const INK = '#1f3340', ROJ = '#c8102e', TUR = '#138a86', VER = '#2f8a4a', ORO = '#e8a818', AMB = '#f2b233', CRE = '#fffaf0', NAR = '#e8741a';
const CR = '#2f6fb8', CM = '#e0a526', CP = '#2f9a5a', NOMV = ['Rabia', 'Moquillo', 'Parvovirus'], COLV = [CR, CM, CP];
const cA = [[0, '#6f8fb0'], [.3, '#b9b0a4'], [.55, '#f2bc78'], [.7, '#ffd890'], [.77, '#f7a656'], [1, '#8a5a3a']];
const CFG = { ext: ['E'], montes: .55, valle: ['#f3c48a', .3], umbral: .9, bloom: .2, far: 700, luces: {
  ext: { cielo: cA, sol: ['#ffbe6a', 3.2, [-16, 5, -5]], hemi: ['#f6d2a4', '#5a4838', 1.15], niebla: ['#efc08a', .008], relleno: .8, env: .7 },
  int: { cielo: cA, sol: ['#ffc07a', 3.4, [-14, 4.6, 2.5]], hemi: ['#fff0dc', '#7a6a5c', 1.75], niebla: ['#f4e6d4', .002], relleno: 1.0, env: .75 },
  cu: { cielo: cA, sol: ['#ffc07a', 3.0, [-14, 4.6, 2.5]], hemi: ['#fff2e2', '#7a6a5c', 1.9], niebla: ['#f4e6d4', .001], relleno: 1.05, env: .8 },
  tur: { cielo: cA, sol: ['#ffc890', 2.6, [-10, 9, 3]], hemi: ['#fff6ea', '#7a6a5c', 2.0], niebla: ['#f4e6d4', .001], relleno: 1.1, env: .8 } } };
