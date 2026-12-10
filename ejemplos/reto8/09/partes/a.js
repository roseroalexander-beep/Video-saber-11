/* =====================================================================
   Video 09 · Reto 8 · Pregunta 9 · Los tanques de las tortugas (Acandí, amanecer) · respuesta A: 5n + 1
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información
   ===================================================================== */
const ATM = { base: 'atardecer', expo: 1.06, polvo: .3, nubes: ['#ffe8d0', '#e8a8a0', 9], montes: ['#3f6a5a', '#5a8a7a', '#8ab0a4'], valle: '#ffe8d4', niebla: ['#f2d8c4', .004], sol: ['#ffd0a0', 3.2, [12, 5, -10]], disco: ['#fff2d0', 3.2, [120, 14, -90], true], hemi: ['#f2e8e0', '#5a6a4a', 1.2], grado: { sh: [.94, .99, 1.04], hi: [1.06, 1, .92], mix: .33, sat: 1.12, sel: 0, hatch: .05, clar: .5, vig: .9 } };
const ZAT = ZN.cielo('caribe'), VIDEO = { dur: 145.1, css: ZAT.css };
SENTS.splice(13, 1, { t0: 44.78, t1: 47.6, es: 'A: 5n + 1;' }, { t0: 47.76, t1: 49.5, es: 'B: 5n + 3;' }, { t0: 49.59, t1: 51.5, es: 'C: 3n + 5;' }, { t0: 51.67, t1: 53.5, es: 'y D: 5n − 2.' });
{ const q = SENTS.find(x => x.es.startsWith('Pausa')); q.t1 = 56.9; const C = { '¿Cuántos pasillos hay entre ene': '¿Cuántos pasillos hay entre n', 'fila ene tanques': 'fila n tanques', 'de uno coma 5 metros': 'de 1,5 metros', 'para ene tanques': 'para n tanques', 'son 3 ene.': 'son 3n.', 'Entre ene tanques hay ene menos uno': 'Entre n tanques hay n − 1', 'son 2 ene −2.': 'son 2n − 2.', 'Uno coma 5, más uno coma 5:': '1,5 más 1,5:', '3 ene, más 2 ene, −2, más 3.': '3n, más 2n − 2, más 3.', 'Queda 5 ene más uno.': 'Queda 5n + 1.', '15, más uno:': '15, más 1:' }; SENTS.forEach(x => { for (const k in C) x.es = x.es.replace(k, C[k]); if (/\bene\b|coma 5/.test(x.es)) throw new Error('subtítulo: ' + x.es); }); }
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: L(n) = 3n + 2(n − 1) + 3 = 5n + 1; L(3) = 16; con 3 pasillos: 9 + 6 + 3 = 18 */
{ const L = n => 3 * n + 2 * (n - 1) + 3; if (L(3) !== 16 || L(5) !== 26 || 9 + 2 * 3 + 3 !== 18) throw new Error('datos'); }
/* ------------------------------ tiempos de la voz ------------------------------ */
const tAma = 5.01, tLan = 8.72, tHora = 12.15, tKei = 16.71, tExp = 20.83, tFila = 24.09, tPas = 28.48, tExt = 32.05, tPreg = 37.12, tOpc = 43.45, tA = 44.78, tB = 47.76, tC = 49.59, tD = 51.67, tP0 = 55.3, tP1 = 57.0, tS1 = 57.22, tS2 = 62.87, tS3 = 71.44, tSum = 76.98, tQueda = 81.92, tPlaya = 84.4, tRadio = 85.39, tTres = 86.48, t15 = 88.42, t16 = 90.78, tCip = 93.12, tSob = 99.11, tDesp = 100.47, tMue = 102.9, tTarde = 106.86, tLleg = 107.97, tTor = 109.66, tEsp = 115.59, tSi = 120.16, tResp = 123.08, tRc = 127.32, tRd = 131.2, tOut = 134.18;
let preCam = null; const frz = congelar(tP0, tP1), mtime = t0 => { const t = frz(t0); if (preCam) preCam(t); return t; };
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZAT.fondo); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const INK = '#1f3a3a', CRE = '#fffef6';
const cA = [[0, '#6a9ac8'], [.4, '#b8c8e0'], [.58, '#ffd8c0'], [.7, '#ffcf9a'], [.78, '#ffb878'], [1, '#5a6a5a']];
const CFG = { ext: ['A'], montes: .5, valle: ['#ffe8d4', .3], umbral: .95, bloom: .2, far: 1500, luces: {
  alba: { cielo: cA, sol: ['#ffd0a0', 3.2, [12, 5, -10]], hemi: ['#f2e8e0', '#5a6a4a', 1.25], niebla: ['#f2d8c4', .004], relleno: .7, env: .6, disco: ['#fff2d0', [120, 14, -90]] } } };
