/* =====================================================================
   Video 09 · Reto 10 · Pregunta 09 · El grabado al revés (taller de xilograbado en Bezerros, Brasil, mediodía) · respuesta B
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'mediodia', cielo: [[0, '#3f86d6'], [.45, '#8cc0ea'], [.75, '#dcecf4'], [1, '#f0dcb0']], sol: ['#fff2d8', 3.3, [10, 28, 14]], disco: ['#fffbe8', 2.4, [70, 120, 60], false], relleno: ['#c8d8e8', .8], hemi: ['#fff4e6', '#8a6a4a', 1.25], niebla: ['#f0e2c8', .004], expo: 1.0, polvo: .2, nubes: ['#ffffff', '#d8dce4', 4], montes: ['#b89a6a', '#c8aa7a', '#d8bc8e'], valle: '#e8d4a8', faroles: 0, grado: { sh: [.95, .97, 1.0], hi: [1.06, 1.02, .94], sat: 1.15, sel: 0, vig: .9, hatch: .05, mix: .3 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#3a2414', '--inkrgb': '58,36,20', '--data': '#0b8a96' });
const VIDEO = { dur: 116.5, css: ZA.css };
const fx = (i, es, t0, t1) => { if (es) SENTS[i].es = es; if (t0 !== undefined && t0 !== null) SENTS[i].t0 = t0; if (t1 !== undefined) SENTS[i].t1 = t1; };
fx(28, 'La A sale en espejo, como la de Raíssa.');
const EN = ['To print, carve it backwards.', 'The typical mistake is believing that the block must be identical to the print you want to get.', 'Noon in Bezerros, Brazil.', 'The fair starts tomorrow, and master Josué must deliver the prints of his most requested woodcut:', 'a cactus on the left, a bird looking to the right and a sun at the top right.', 'First he covers the wooden block with ink.', 'Then he flips it, like turning the page of a book, and presses it onto the paper:', 'the top edge of the block lies on the top edge of the paper.',
  'Which block should he carve?', 'A is identical to the print.', 'B has the cactus on the right, the bird looking to the left and the sun at the top left.', 'C is upside down, with the sun at the bottom right.', 'And D, upside down, with the sun at the bottom left.', 'Pause and try it.',
  'Step 1: follow a single detail, the sun.', 'In the print it is at the top right.', 'Step 2:', 'when the block is flipped like a page, what is on top stays on top, but left and right swap:', 'it is a mirror reflection across a vertical axis.', 'Step 3:', 'so, on the block, the sun goes at the top left, the cactus on the right and the bird looks to the left.',
  'In the workshop:', 'Josué carves the sun at the top left, presses, lifts the block… and on the paper the sun appears at the top right, as in the order.', 'But Raíssa, the apprentice, carves a block identical to the print, because that is how it looks right.', 'When printing, everything comes out mirrored:', 'the cactus on the right and the bird flying backwards, back home.', 'And she had already printed several sheets for the fair.',
  'The answer is B.', "A comes out mirrored, like Raíssa's.", 'C and D are upside down:', 'when flipped like a page, the sun ends up at the bottom of the paper.', 'Trick: before answering, flip the block in your head and follow the sun.', 'What topic do you want to see solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados (Reto 10, pregunta 9): voltear como una página = reflejo sobre un eje vertical: (x, y) → (−x, y). Lámina: sol (+, +) → plancha: sol (−, +) */
const REF = ([x, y]) => [-x, y], ROT = ([x, y]) => [-x, -y];
{ const sol = [1, 1], pl = REF(sol), c = ROT(sol); if (pl[0] !== -1 || pl[1] !== 1 || REF(pl)[0] !== 1 || REF(pl)[1] !== 1 || REF(c)[1] !== -1 || REF(ROT(pl))[1] !== -1) throw new Error('datos'); }

/* ------------------------------ tiempos de la voz ------------------------------ */
const tMed = 5.48, tMan = 8.76, tCac = 13.44, tPaj = 14.87, tSol = 16.68, tTin = 18.73, tVol = 20.89, tPag = 22.27, tPre = 23.94, tBor = 25.5, tCual = 29.49;
const tO = [31.15, 33.22, 38.07, 40.88], tP0 = 43.82, tP1 = 45.4;
const tS1 = 45.49, tSol1 = 47.73, tLam = 48.47, tS2 = 50.93, tArr = 53.74, tInt = 55.05, tEsp = 57.2, tS3 = 60.47, tPl = 62.78, tSol3 = 63.23, tCac3 = 64.72, tPaj3 = 66.18;
const tTal = 68.27, TUR0 = 69.4, TUR1 = 75.4, tPero = 77.29, tImp = 81.78, tCac4 = 84.14, tPaj4 = 85.5, tVar = 88.12;
const tResp = 90.91, tDb = 91.78, tDa = 92.51, tDc = 94.99, tTruco = 100.34, tOut = 104.71, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [85.2, 87.4], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 70% 26% at 50% 3%,rgba(255,255,240,.85),transparent 72%),radial-gradient(ellipse 60% 30% at 88% 86%,rgba(11,138,150,.16),transparent 72%),radial-gradient(ellipse 55% 28% at 10% 70%,rgba(214,140,60,.2),transparent 72%),linear-gradient(180deg,#d8ecf6 0%,#f4ecda 40%,#f8e8cc 70%,#fbf1dc 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: banderitas de feria que se mecen y vetas de madera muy suaves */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  g.strokeStyle = 'rgba(58,36,20,.25)'; g.lineWidth = 1; g.beginPath(); for (let x = 0; x <= 540; x += 10) g.lineTo(x, 14 + 10 * Math.sin(x * .012) + 2 * Math.sin(t + x * .05)); g.stroke();
  for (let i = 0; i < 18; i++) { const x = 15 + i * 30, y = 14 + 10 * Math.sin(x * .012) + 2 * Math.sin(t + x * .05), a = .15 * Math.sin(t * 2 + i); g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = ['rgba(200,16,46,.45)', 'rgba(11,138,150,.45)', 'rgba(242,178,51,.5)', 'rgba(47,138,74,.45)'][i % 4]; g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.lineTo(0, 16); g.fill(); g.restore(); } });
const PI = Math.PI;
const INK = '#3a2414', ROJ = '#c8102e', TUR = '#0b8a96', VER = '#2f8a4a', ORO = '#e8a818', CRE = '#fffaf0', AZU = '#2f6fb8', OCR = '#c8803a';
const cD = [[0, '#3f86d6'], [.45, '#8cc0ea'], [.75, '#dcecf4'], [1, '#f0dcb0']];
const CFG = { ext: ['F'], montes: .5, valle: ['#e8d4a8', .35], umbral: .9, bloom: .2, far: 700, luces: {
  ext: { cielo: cD, sol: ['#fff2d8', 3.3, [10, 28, 14]], hemi: ['#fff4e6', '#8a6a4a', 1.25], niebla: ['#f0e2c8', .004], relleno: .85, env: .7 },
  int: { cielo: cD, sol: ['#fff2d8', 2.6, [-8, 12, 10]], hemi: ['#fff4e6', '#7a5a40', 1.6], niebla: ['#f4e8d4', .002], relleno: .95, env: .75 },
  cu: { cielo: cD, sol: ['#fff2d8', 2.4, [-8, 12, 10]], hemi: ['#fff6ea', '#7a5a40', 1.7], niebla: ['#f4e8d4', .001], relleno: 1.0, env: .8 },
  tur: { cielo: cD, sol: ['#fff2d8', 2.4, [-2, 14, 4]], hemi: ['#fff8ee', '#7a5a40', 1.8], niebla: ['#f4e8d4', .001], relleno: 1.05, env: .8 } } };
