/* =====================================================================
   Video 01 · Reto 8 · Pregunta 1 · La esclusa del canal (Canal de Panamá, mediodía) · respuesta A
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'mediodia', expo: 1.0, polvo: 0, nubes: ['#ffffff', '#b8ccd4', 10], montes: ['#2f6a4a', '#4f8a64', '#8ab8a0'], valle: '#e2f2ea', grado: { sh: [.95, 1.01, 1.03], hi: [1.04, 1.01, .95], sat: 1.14, vig: .9, hatch: .05, mix: .3 } };
const ZA = P3D.zona('mediodia'), VIDEO = { dur: 137.41, css: ZA.css };
SENTS.splice(16, 1, { t0: 41.24, t1: 44.95, es: 'A: la que sube cada vez menos, y termina horizontal;' }, { t0: 45.04, t1: 48.05, es: 'B: una recta desde 0 hasta 9;' }, { t0: 48.17, t1: 51.5, es: 'C: la que sube a 4, y después baja hasta 0;' }, { t0: 51.66, t1: 54.51, es: 'y D: la que sube cada vez más, y termina vertical.' });
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: nivel (m) a los 0, 2, 4, 6 y 8 minutos */
const NIV = [[0, 0], [2, 4], [4, 7], [6, 9], [8, 9]]; if (NIV.map(p => p[1]).join() !== '0,4,7,9,9' || 9 * 4 / 8 !== 4.5) throw new Error('datos');
/* nivel continuo sin rebote (interpolación monótona) */
const nivel = m => { m = cl(m, 0, 8); const i = Math.min(3, Math.floor(m / 2)), u = (m - 2 * i) / 2, d = [4, 3, 2, 0], a = NIV[i][1], b = NIV[i + 1][1], s0 = i ? Math.min(d[i - 1], d[i]) : d[0] * 1.2, s1 = i < 3 ? Math.min(d[i], d[i + 1]) : 0; return a + (b - a) * (3 * u * u - 2 * u * u * u) + (s0 * (u - 2 * u * u + u * u * u) + s1 * (u * u * u - u * u)) ; };
/* ------------------------------ tiempos de la voz ------------------------------ */
const tMed = 7.78, tCar = 9.79, tCam = 12.21, tMig = 15.13, tSin = 20.12, tReg = 22.5, tAlc = 26.72, t2m = 28.1, t4m = 30.21, t6m = 31.8, t8m = 33.3, tPre = 35.52, tCua = 36.63, tOpc = 40.03, tA = 41.24, tB = 45.04, tC = 48.17, tD = 51.66, tP0 = 55.29, tP1 = 56.9, tS1 = 56.95, tPun = 58.01, tPri = 59.61, tS2 = 68.41, tMir = 69.29, tSub = 71.25, tS3 = 76.05, tFor = 78.44, tEnE = 82.38, tRap = 83.55, tAbd = 88.85, tDib = 92.44, tLoq = 94.88, tCap = 96.48, tSeg = 97.66, tBoc = 100.85, tCha = 102.55, tAso = 103.97, tArr = 104.8, tEnv = 107.34, tQui = 109.03, tCom = 110.75, tResp = 113.0, tDb = 114.86, tDb2 = 117.36, tDc = 120.98, tDd = 123.83, tOut = 127.39;
let preCam = null; const SLO = [92.45, 94.88], frz = congelar(tP0, tP1), mtime = t0 => { const q = frz(t0), t = (q >= SLO[0] && q < SLO[1]) ? SLO[0] + (q - SLO[0]) * .5 : q; if (preCam) preCam(t); return t; };
/* la subida del agua: 8 minutos de la historia en 4,2 s de la película */
const SUB = [83.45, 87.65], yW = t => -9.5 + nivel(8 * cl((t - SUB[0]) / (SUB[1] - SUB[0])));
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZA.fondo); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.6) 100%)' }, MW);
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1] + .05) / .05))).toFixed(3); });
const INK = '#1f2a44', CRE = '#fffef6';
const cD = [[0, '#2a7cc8'], [.45, '#6cb8e6'], [.72, '#c6e6f2'], [.8, '#eef6ee'], [1, '#3a6a52']], cI = [[0, '#e8eef0'], [1, '#b8c4c8']];
const CFG = { ext: ['E'], montes: .45, valle: ['#eef8f4', .2], umbral: .95, bloom: .15, far: 1400, luces: {
  dia: { cielo: cD, sol: ['#fff4dc', 3.4, [-6, 14, 7]], hemi: ['#dceef6', '#5a7a5a', 1.15], niebla: ['#b8d8e2', .0032], relleno: .55, env: .65, disco: ['#fffbe6', [-30, 70, -60]] },
  sala: { cielo: cI, sol: ['#fff2dc', 2.2, [-3, 8, -6]], hemi: ['#f2f6f8', '#8a8070', 1.25], niebla: ['#dfe6e8', 0], relleno: .6, env: .55, disco: ['#ffffff', [0, -300, -80]] },
  puente: { cielo: cI, sol: ['#fff4e0', 2.4, [3, 9, 6]], hemi: ['#eef4f8', '#7a7468', 1.25], niebla: ['#dfe6e8', 0], relleno: .6, env: .55, disco: ['#ffffff', [0, -300, -80]] } } };
