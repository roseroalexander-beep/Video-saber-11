/* =====================================================================
   Video 10 · Reto 8 · Pregunta 10 · La sirena del mediodía (páramo de Murillo, mediodía) · respuesta C: P, S y T
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información
   ===================================================================== */
const ATM = { base: 'mediodia', expo: 1.02, polvo: .15, nubes: ['#ffffff', '#c0ccd8', 8], montes: ['#4a6a5a', '#6a8a7a', '#9ab0b0'], valle: '#e2ecf0', niebla: ['#d6e2ea', .0022], sol: ['#fff2dc', 3.4, [-8, 10, 5]], grado: { sh: [.92, 1, 1.05], hi: [1.05, 1, .95], mix: .33, sat: 1.1, sel: 0, hatch: .06, clar: .55, vig: .92 } };
const ZAT = ZN.cielo('paramo'), VIDEO = { dur: 139.7, css: ZAT.css };
SENTS.splice(13, 1, { t0: 40.79, t1: 42.4, es: 'A: solo en T;' }, { t0: 42.51, t1: 44.6, es: 'B: solo en S y en T;' }, { t0: 44.69, t1: 47.1, es: 'C: solo en P, en S y en T;' }, { t0: 47.2, t1: 48.3, es: 'y D: en las 4.' });
{ const q = SENTS.find(x => x.es.startsWith('Pausa')); q.t1 = 50.95; const C = { 'los puntos pe, erre, ese y te.': 'los puntos P, R, S y T.', '3 al cuadrado, más 4 al cuadrado, 25.': '3² + 4² = 25.', '5 al cuadrado, más uno al cuadrado, 26.': '5² + 1² = 26.', 'Ese, con 4 y 2': 'S, con 4 y 2', 'Te, con uno y 3': 'T, con 1 y 3', 'con 5 al cuadrado, 25.': 'con 5², 25.', 'Pe está justo': 'P está justo', 'Ese y te quedan': 'S y T quedan', 'Erre se pasa': 'R se pasa', 'erre está a unos': 'R está a unos', 'Erre le pareció': 'R le pareció', 'mensajero a pe.': 'mensajero a P.', 'En erre,': 'En R,', 'por fuera a pe,': 'por fuera a P,', 'cuadros de erre': 'cuadros de R', 'La a suma': 'La A suma', 'La be deja': 'La B deja', 'la de cuenta': 'la D cuenta', 'la ce.': 'la C.' }; SENTS.forEach(x => { for (const k in C) x.es = x.es.replace(k, C[k]); if (x.es === 'Pe:') x.es = 'P:'; if (x.es === 'Erre:') x.es = 'R:'; if (/\b(pe|erre)\b/i.test(x.es)) throw new Error('subtítulo: ' + x.es); }); }
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: P(3,4)→25, R(5,1)→26, S(−4,2)→20, T(1,3)→10; límite 5² = 25 incluido; R ≈ 2.550 m */
{ const D = { P: [3, 4], R: [5, 1], S: [-4, 2], T: [1, 3] }, d2 = k => D[k][0] ** 2 + D[k][1] ** 2; if (d2('P') !== 25 || d2('R') !== 26 || d2('S') !== 20 || d2('T') !== 10 || Math.round(Math.sqrt(26) * 500 / 50) * 50 !== 2550) throw new Error('datos'); }
/* ------------------------------ tiempos de la voz ------------------------------ */
const tFal = 8.0, tOlla = 11.72, tSir = 14.54, tCua = 17.19, tMen = 19.11, tAlc = 23.9, tMapa = 29.34, tPun = 32.5, tPreg = 36.15, tOpc = 39.75, tA = 40.79, tB = 42.38, tC = 44.52, tD = 47.2, tP0 = 49.3, tP1 = 51.05, tS1 = 51.17, tS2 = 56.72, tPit = 60.39, tRe = 65.27, tTe = 70.86, tS3 = 73.4, tLim = 77.3, tRpas = 82.33, tMon = 83.81, t2550 = 84.86, t50 = 87.72, tEid = 90.33, tLej = 92.11, tRcer = 93.53, tMand = 95.02, tSue = 97.17, tLleg = 98.43, tEnR = 101.47, tGal = 104.71, tSol = 106.53, tMira = 107.99, tCorre = 109.2, tArr = 110.14, tMaiz = 111.92, tHon = 113.36, tResp = 115.23, tRa = 116.87, tRb = 120.42, tRd = 123.43, tOut = 127.51;
let preCam = null; const frz = congelar(tP0, tP1), mtime = t0 => { const t = frz(t0); if (preCam) preCam(t); return t; };
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZAT.fondo); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const INK = '#1f3a3a', CRE = '#fffef6';
const cM = [[0, '#3a7ac8'], [.45, '#8ab8e4'], [.7, '#d8e8f4'], [1, '#6a7a6a']];
const CFG = { ext: ['K', 'R'], montes: .6, valle: ['#e2ecf0', .25], umbral: .95, bloom: .14, far: 1800, luces: {
  dia: { cielo: cM, sol: ['#fff2dc', 3.4, [-8, 10, 5]], hemi: ['#dce8f4', '#5a6a4a', 1.25], niebla: ['#d6e2ea', .0022], relleno: .6, env: .65, disco: ['#fffbe8', [-160, 150, 120]] },
  mapa: { cielo: cM, sol: ['#fff2dc', 3.6, [-8, 10, 5]], hemi: ['#dce8f4', '#5a6a4a', 1.3], niebla: ['#d6e2ea', .0004], relleno: .6, env: .65, disco: ['#fffbe8', [-160, 150, 120]] } } };
