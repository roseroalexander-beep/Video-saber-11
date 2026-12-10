/* =====================================================================
   Video 08 · Reto 9 · Pregunta 08 · Las letras que se tocan (imprenta braille de Guayaquil, 2 p. m., lluvia) · respuesta C
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'nublado', cielo: [[0, '#7c8ea8'], [.5, '#a8b8c8'], [.75, '#cfd6dc'], [1, '#8a8c88']], sol: ['#e8eef4', 1.6, [-6, 14, 8]], disco: null, relleno: ['#b8c8d8', 1.0], hemi: ['#d4dee8', '#4a4a48', 1.5], niebla: ['#b8c2ca', .018], expo: 1.08, polvo: 0, nubes: ['#e6eaee', '#8a949c', 16], montes: ['#6a7a84', '#86949c', '#a8b2b8'], valle: '#c0c6c8', faroles: 0, grado: { sh: [.94, .98, 1.06], hi: [1.04, 1.0, .96], sat: 1.04, vig: .88, hatch: .08, mix: .3 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf2', '--ink': '#1e2a40', '--inkrgb': '30,42,64', '--data': '#e8705a' });
const VIDEO = { dur: 147.4, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(2, '2:00 de la tarde en Guayaquil.', 8.24, 10.1); fx(3, 'Llueve.', 10.2, 10.95); fx(15, null, 53.69, 54.89); fx(16, null, 55.22, 57.3);
SENTS.splice(14, 1, { t0: 46.97, t1: 47.9, es: 'A, 12;' }, { t0: 47.93, t1: 48.85, es: 'B, 36;' }, { t0: 48.88, t1: 50.05, es: 'C, 63;' }, { t0: 50.1, t1: 52.17, es: 'y D, 64.' });
const EN = ['64 pieces, and one is left over:', 'the typical mistake is forgetting the condition hidden at the end of the problem.', '2:00 in the afternoon in Guayaquil.', 'It is raining.', 'In a braille print shop, Evelio runs his fingers over a freshly printed page, and smiles.', 'Evelio is blind, and no sheet leaves that place without him reading it.', 'At 4:00 Micaela is coming, a 9-year-old girl, for her first story.', 'And the machine is missing the pieces that mark each character.',
  'In braille, each character takes up a cell with 6 positions.', 'In each position there can be a raised dot, or not.', 'The cell with no dots is the space, and it does not count as a character.', 'The question:', 'how many different characters can be formed with one cell?', 'The options are:', 'A, 12;', 'B, 36;', 'C, 63;', 'and D, 64.', 'Pause and try it.',
  'Step 1: we look at a single position.', 'It has 2 possibilities: with a dot, or without a dot.', 'Step 2: the 6 positions combine, so we multiply.', '2.', '4.', '8.', '16.', '32.', '64.', 'Each new position doubles the cells.', 'Step 3: we go back to the problem.', 'The empty cell does not count.', '64 minus one: 63.',
  'In the print shop:', 'with only 6 dots there is enough for the letters, the accented vowels and the punctuation marks.', 'But Priscila, the operator, already ordered 64 pieces.', 'The box arrives, and she checks them one by one.', 'The last one stops her.', 'She holds it up to the light.', 'She takes out a magnifying glass.', 'She looks for the dot.', 'She is already calling to complain, when Evelio reaches out his hand, touches the piece for a second, and bursts out laughing:', 'it is not damaged, it is the space.', 'Priscila hangs up, very slowly.', 'The machine starts.', 'At 4:00 sharp, Micaela puts her fingers on the first page, and reads her own name.',
  'The answer is C.', 'A adds the 2 possibilities of each position, and they must be multiplied.', 'B swaps the base and the exponent:', 'it calculates 6 squared, and it is 2 to the 6th.', 'And D counts the empty cell, which is the space, and not a character.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length + ' :: ' + SENTS.map(q => q.es.slice(0, 12)).join('|'));
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 9, pregunta 8): 6 posiciones, 2 estados cada una, sin la celda vacía */
const POS = 6, TOT = 2 ** POS, CAR = TOT - 1;
if (TOT !== 64 || CAR !== 63 || 2 * POS !== 12 || POS ** 2 !== 36 || [2, 4, 8, 16, 32, 64].some((v, i) => v !== 2 ** (i + 1))) throw new Error('datos');
/* braille (posiciones 1-2-3 a la izquierda, 4-5-6 a la derecha) */
const BR = { a: [1], b: [1, 2], c: [1, 4], e: [1, 5], i: [2, 4], l: [1, 2, 3], m: [1, 3, 4], o: [1, 3, 5], h: [1, 2, 5], r: [1, 2, 3, 5] };

/* ------------------------------ tiempos de la voz ------------------------------ */
const tLug = 8.24, tLlu = 10.2, tImp = 11.14, tDed = 13.04, tSon = 15.16, tCie = 16.46, tLea = 17.44, tMic = 20.26, tCue = 23.54, tFal = 25.02, tPie = 26.27;
const tBra = 28.82, tCel = 30.58, t6 = 31.09, tCad = 32.48, tPun = 33.77, tNo = 34.76, tSin = 36.24, tEsp = 37.39, tNoc = 38.15, tPre = 40.33, tCua = 41.74, tOpc = 45.19, tO = [46.97, 47.93, 48.88, 50.1], tP0 = 53.69, tP1 = 55.22;
const tS1 = 55.22, tSol = 56.8, tDos = 58.02, tCon = 59.55, tSinp = 60.26, tS2 = 61.57, tMul = 64.63, tD = [65.8, 66.63, 67.44, 68.14, 69.16, 70.04], tDup = 71.23, tS3 = 73.64, tVac = 76.15, t64m = 77.78, t63 = 79.18;
const tImp2 = 81.03, tLet = 83.71, tVoc = 84.5, tSig = 85.89, tPri = 87.74, tPid = 89.47, tCaj = 91.73, tRev = 92.82, tUlt = 94.43, tLuz = 96.11, tLup = 97.6, tBus = 98.15, tRec = 100.48, tEst = 102.28, tToc = 103.69, tRis = 105.32, tEsp2 = 106.79, tCue2 = 109.68, tMaq = 112.62, tMic2 = 113.91, tDed2 = 115.58, tNom = 117.24;
const tResp = 119.16, tRc = 120.46, tDa = 121.52, tDb = 125.85, tDb2 = 128.34, tDd = 131.09, tOut = 136.09, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [97.5, 100.3], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .6 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 80% 28% at 50% 0%,rgba(255,255,255,.6),transparent 72%),radial-gradient(ellipse 60% 26% at 85% 75%,rgba(232,112,90,.25),transparent 72%),linear-gradient(180deg,#c4d0e0 0%,#d8e0ea 34%,#f2ece2 68%,#f8e4d8 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: lluvia en el vidrio (gotas que bajan dejando rastro) */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 70; i++) { const x = 540 * hash(i * 7), r = 1.2 + 2.4 * hash(i * 3); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(x, 488 * hash(i * 11), r, 0, 7); g.fill(); }
  for (let i = 0; i < 14; i++) { const sp = 30 + 50 * hash(i), y = ((t * sp + hash(i * 5) * 700) % 640) - 60, x = 20 + 500 * hash(i * 13) + 4 * Math.sin(y * .05 + i), r = 2.4 + 2 * hash(i * 17); const gr = g.createLinearGradient(x, y - 60, x, y); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,.4)'); g.strokeStyle = gr; g.lineWidth = r * .8; g.beginPath(); g.moveTo(x, y - 60); g.lineTo(x, y); g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
const PI = Math.PI;
const INK = '#1e2a40', ROJ = '#c8102e', NAR = '#f07818', CORAL = '#e8705a', TUR = '#0b7c86', MOR = '#6a3ab8', AMB = '#f6b829', VER = '#2e8a4e', CRE = '#fffaf2', AZU = '#2456a0', TIN = '#1e3a6a';
const cL = [[0, '#7c8ea8'], [.5, '#a8b8c8'], [.75, '#cfd6dc'], [1, '#8a8c88']];
const CFG = { ext: ['E'], montes: .5, valle: ['#c0c6c8', .3], umbral: .93, bloom: .22, far: 700, luces: {
  calle: { cielo: cL, sol: ['#e8eef4', 1.6, [-6, 14, 8]], hemi: ['#d4dee8', '#4a4a48', 1.5], niebla: ['#b8c2ca', .02], relleno: .85, env: .6 },
  taller: { cielo: cL, sol: ['#fff0dc', .95, [-8, 8, 4]], hemi: ['#fff2e0', '#6a5440', 1.25], niebla: ['#e8dccc', .005], relleno: .8, env: .6 },
  tur: { cielo: cL, sol: ['#fff4e4', 1.5, [-4, 8, 6]], hemi: ['#fff4ea', '#6a5440', 1.5], niebla: ['#e8dccc', .002], relleno: .85, env: .65 } } };
