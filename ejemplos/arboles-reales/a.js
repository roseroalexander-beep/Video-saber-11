/* =====================================================================
   Video 10 · Reto 12 · Pregunta 10 · Las cigarras de Illinois (bosque en primavera, mañana) · respuesta D
   Película 3D (estilo de los Retos 9–11, colores alegres) · arriba la matemática, abajo la historia · Guion de rodaje: rodaje.md
   ===================================================================== */
const cPri = [[0, '#3f8ae0'], [.42, '#9cd0f4'], [.72, '#eef6e0'], [1, '#a8c890']];
const ATM = { base: 'mediodia', cielo: cPri, sol: ['#fff2d0', 2.6, [-10, 14, 8]], disco: ['#fff8e0', 1.6, [-90, 50, 60], false], relleno: ['#c8dcec', .95], hemi: ['#f2f8e8', '#4a6a3a', 1.3], niebla: ['#e6f0dc', .006], expo: 1.08, polvo: .3, nubes: ['#ffffff', '#e8f0f4', 8], montes: ['#7aa06a', '#9cc080', '#c4dcb0'], valle: '#c8dcb0', faroles: 0, grado: { sh: [.96, .99, .98], hi: [1.04, 1.04, .96], sat: 1.26, sel: 0, vig: .9, hatch: .03, mix: .2, clar: .62 } };
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#ffd84a', '--cream': '#fffaf0', '--ink': '#1e2a1a', '--inkrgb': '30,42,26', '--data': '#c8102e' });
const VIDEO = { dur: 129.7, css: ZA.css };
const EN = ['When will they meet again?', 'The typical mistake is believing that 2 cycles meet when you add their years.', 'Illinois, spring of 2024.', 'The forest buzzes:', 'the cicadas come out of the ground.', 'Hannah, an entomologist, counts them with Luisa, an exchange student from Cali.',
  'There are 2 groups:', 'one comes out every 13 years and the other, every 17.', 'This year they came out together, and each group keeps its cycle.', 'Luisa wants to come back to see another double emergence.', 'In what year will they come out together again for the first time after 2024?',
  'A:', '2041.', 'B:', '2054.', 'C:', '2232.', 'D:', '2245.', 'Pause and try it.', 'Step 1:', 'the 13-year group comes out in 2037, 2050, 2063:', 'always 2024 plus a multiple of 13.', 'The 17-year group, plus a multiple of 17.', 'Step 2:',
  'to come out together, the years that pass must be a multiple of 13 and of 17.', 'We look for the least common multiple.', '13 and 17 are prime, so it is 13 times 17:', '221.', 'Step 3:', '2024 + 221:', '2245.', 'In the forest:', '17 cycles of the 13-year group and 13 cycles of the 17-year group.',
  'More than 2 centuries of waiting.', 'But Luisa already did her math:', '13 + 17, 30.', 'She writes in her planner:', '"2054:', 'come back to Illinois."', 'Hannah checks:', '30 is not a multiple of 13 or of 17.', 'In 2054 no group comes out.', 'Luisa would have travelled from Cali to find a silent forest.',
  'The answer is D.', 'A fails:', 'in 2041 the 17-year group comes out, but the 13-year one doesn\'t.', 'B fails:', 'it adds the cycles, and that year neither comes out.', 'And C counts one cycle too few:', '16 times 13, instead of 17.', 'The trick:',
  'subtract 2024 from your answer; it must divide exactly by 13 and by 17.', 'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const F = i => SENTS[i];
/* datos verificados (Reto 12, pregunta 10): ciclos de 13 y 17 años, salida doble en 2024 → mcm(13, 17) = 221 → 2245 */
const gcd = (a, b) => b ? gcd(b, a % b) : a, C13 = 13, C17 = 17, MCM = C13 * C17 / gcd(C13, C17), A0 = 2024, AN = A0 + MCM;
if (MCM !== 221 || AN !== 2245 || A0 + C17 !== 2041 || A0 + C13 + C17 !== 2054 || A0 + 16 * C13 !== 2232 || (2054 - A0) % 13 === 0 || (2054 - A0) % 17 === 0 || (2041 - A0) % 13 === 0 || (2232 - A0) % 17 === 0) throw new Error('datos');

/* ------------------------------ tiempos de la voz ------------------------------ */
const tIll = F(2).t0, tZum = F(3).t0, tSal = F(4).t0, tHan = F(5).t0, tGru = F(6).t0, t13 = palabra('trece', F(7).t0), t17 = palabra('diecisiete', F(7).t0 + .8), tJun = F(8).t0, tLui = F(9).t0, tPre = F(10).t0;
const tO = [F(11).t0, F(13).t0, F(15).t0, F(17).t0], tP0 = F(19).t0, tP1 = F(19).t1 + .3;
const tS1 = F(20).t0, tA37 = F(21).t0 + .9, tMul13 = F(22).t0, tMul17 = F(23).t0, tS2 = F(24).t0, tAmb = F(25).t0, tMcm = F(26).t0, tPri = F(27).t0, t221 = F(28).t0, tS3 = F(29).t0, tSum = F(30).t0, t2245 = F(31).t0;
const tBos = F(32).t0, tCic = F(33).t0, tSig = F(34).t0, tLu = F(35).t0, t30 = F(36).t0, tAge = F(37).t0, t2054 = F(38).t0, tRev = F(40).t0, tNo = F(41).t0, tNin = F(42).t0, tSil = F(43).t0;
const tResp = F(44).t0, tDa = F(45).t0, tDb = F(47).t0, tDc = F(49).t0, tTru = F(51).t0, tOut = F(53).t0, fin = tOut - .25;
const frz = congelar(tP0, tP1), SLO = [tSil + .2, tSil + 2.4], mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .45 : t; };

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 60% 26% at 20% 6%,rgba(255,246,200,.9),transparent 70%),radial-gradient(ellipse 80% 30% at 84% 96%,rgba(120,190,90,.22),transparent 72%),linear-gradient(180deg,#a4d0f0 0%,#dcecf4 38%,#f4f8e6 72%,#eaf4d8 100%)';
const { BG, Z, MV } = buildStage(FONDO); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW'), NUB = h('canvas', { class: 'abs', style: 'left:0;top:0;width:1080px;height:975px' }, BG); NUB.width = 540; NUB.height = 488;
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.55) 100%)' }, MW);
/* arriba: cigarras lejanas que cruzan los márgenes, con alas naranja y rosa */
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .2))).toFixed(3); const g = NUB.getContext('2d'); g.clearRect(0, 0, 540, 488);
  for (let i = 0; i < 6; i++) { const x = ((t * (16 + 6 * hash(i)) + hash(i * 7) * 600) % 600) - 30, y = 30 + 420 * hash(i * 3) + 8 * Math.sin(t * 2 + i); if (x > 70 && x < 470) continue; const w = 4 + 3 * Math.abs(Math.sin(t * 30 + i));
    g.fillStyle = 'rgba(30,26,20,.55)'; g.beginPath(); g.ellipse(x, y, 5, 2.4, 0, 0, 7); g.fill(); g.fillStyle = i % 2 ? 'rgba(240,120,24,.45)' : 'rgba(224,80,138,.45)'; g.beginPath(); g.ellipse(x - 1, y - w / 2, 6, w / 2, -.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(x - 1, y + w / 2, 6, w / 2, .3, 0, 7); g.fill(); } });
const PI = Math.PI;
const INK = '#1e2a1a', ROJ = '#c8102e', TUR = '#0b7c86', VER = '#2f8a4a', ORO = '#e8a818', AZU = '#2f6fb0', CRE = '#fffaf0', MOR = '#b03a7a', NAR = '#f07818', GRI = '#7a8a94', ROS = '#e0508a';
const CFG = { ext: ['S'], montes: .6, valle: ['#c8dcb0', .4], umbral: .9, bloom: .22, far: 500, luces: {
  pri: { cielo: cPri, sol: ['#fff2d0', 2.6, [-10, 14, 8]], hemi: ['#f2f8e8', '#4a6a3a', 1.3], niebla: ['#e6f0dc', .006], relleno: .95, env: .7 },
  bos: { cielo: cPri, sol: ['#fff4d8', 2.2, [-6, 14, 6]], hemi: ['#eef6e4', '#3a5a2a', 1.45], niebla: ['#e0ecd4', .008], relleno: 1.0, env: .65 },
  sil: { cielo: [[0, '#5a7090'], [.42, '#9aaab8'], [.72, '#c8ccd0'], [1, '#8a9090']], sol: ['#dce4ec', 1.4, [-6, 14, 6]], hemi: ['#d0d8e0', '#4a5058', 1.3], niebla: ['#c4ccd4', .012], relleno: .9, env: .5 } } };
