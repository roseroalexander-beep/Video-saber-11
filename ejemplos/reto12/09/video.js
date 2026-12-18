/* =====================================================================
   Reto 12 · Video 09 · «La rueda no toca el suelo» (Viena, el Prater, tarde de otoño)
   Abajo: formato Miniatura dorada (motor/formatos/gilded-illumination/oro.js) — pigmentos planos, tinta, blanco de plomo y hoja de oro
   Arriba: formato Pizarra explicativa (motor/formatos/whiteboard/pizarra.js) — marcador azul noche, verde azulado y morado
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 118.2, css: { '--ink': '#1f2a44', '--inkrgb': '31,42,68', '--shadow': '31,42,68', '--cream': '#efe2c4', '--data': '#7a4fb3', '--hi': '#c99a3e' } };
const EN = ['The wheel doesn\'t touch the ground.', 'The typical mistake is believing that the radius is half the maximum height.', 'Vienna, an autumn afternoon.', 'The giant wheel is more than 100 years old, and today it is being tested before opening.',
  'Franziska, the technician, watches the sensor of one cabin:', 'while the wheel turns at constant speed, it records its height above the ground for 2 turns.', 'The graph rises to 64 meters and falls to 4, every 4 minutes.', 'She must write down 2 values for the safety report.',
  'At what height is the center of the circle, and how long is its radius?', 'A:', 'center at 32 meters and radius of 32.', 'B:', 'center at 34 and radius of 30.', 'C:', 'center at 34 and radius of 60.', 'D:', 'center at 30 and radius of 30.', 'Pause and try it.',
  'Step 1:', 'we read the extremes:', '64 meters at the top and 4 at the bottom.', 'Step 2:', 'the diameter is the distance between them:', '64 − 4, 60.', 'The radius is half:', '30 meters.', 'Step 3:', 'the center is halfway:', '64 + 4, 68, divided by 2, 34 meters.',
  'On the wheel:', 'the axle is 34 meters above the ground, and each cabin turns 30 meters from it.', 'At the lowest point, the cabin is 4 meters up, at the height of the boarding platform.', 'But don Edilson, a visitor from Pasto, does his own math:',
  '64 divided by 2, radius and center of 32.', 'According to him, the cabin comes down to the ground.', 'He crouches to wait for it… and the cabin passes 4 meters above his hat.', 'Franziska invites him to go up the stairs.', 'The answer is B.', 'A fails:',
  'it uses only the maximum height, and the cabin never goes below 4 meters.', 'C fails:', '60 is the diameter, not the radius.', 'And D fails:', 'the center is measured from the ground:', '4 + 30, 34.', 'What topic do you want solved?', 'Write it in the comments.',
  'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(17).t0, tP1 = F(17).t1 + .3;
const mtime = congelar(tP0, tP1);
// verificado en Python: (64 − 4)/2 = 30; (64 + 4)/2 = 34; A: 32 − 32 = 0; D: 30 − 30 = 0 y 30 + 30 = 60
const tTurno = F(30).t0, tTurno1 = F(30).t1 + .4;

/* =================== reparto (mismo pelo y piel en todos los planos) =================== */
const G = GI, PG = GI.P;
const FRANZ = { piel: '#efc4a2', pelo: PG.ocre, trenza: true, ropa: PG.verde, manga: PG.verde, botones: true, pantalon: '#3a3550', zapatos: '#2a1a10' };
const EDILSON = { piel: '#c98f6a', pelo: '#ece7dd', sombrero: '#e8dcc0', cinta: '#2a1a10', bigote: '#ece7dd', ruana: PG.berm, franja: PG.blanco, pantalon: '#4a3b2e', zapatos: '#2a1a10' };

/* =================== el Prater pintado =================== */
const RC = [560, 250], RR = 230, SUELO = RC[1] + 34 * RR / 30, PLAT = SUELO - 4 * RR / 30;   // 7,67 u por metro: eje a 34 m, cabina más baja a 4 m
function cielo(t) { G.cielo(-900, -900, 2900, 1500); for (const [x, y, r] of [[80, 60, 12], [260, -10, 9], [900, 40, 13], [1010, 150, 8], [720, -60, 10], [-120, 160, 9], [1250, 20, 11], [380, 120, 7]]) G.estrella(x, y, r); G.nube(220 + Math.sin(t * .1) * 10, 170, 220, PG.rosa); G.nube(930, 90, 180); }
function sol(t) { G.oro(G.circ(110, 430, 70), { esc: .7 }); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2 + t * .05; G.oro(G.poli([[110 + Math.cos(a - .06) * 78, 430 + Math.sin(a - .06) * 78], [110 + Math.cos(a) * 112, 430 + Math.sin(a) * 112], [110 + Math.cos(a + .06) * 78, 430 + Math.sin(a + .06) * 78]]), { lw: 1.4 }); } }
function colinas() { G.pig(G.poli([[-900, 520], [-400, 420], [-150, 470], [60, 400], [250, 470], [480, 430], [760, 480], [1000, 410], [1300, 470], [1900, 430], [1900, 900], [-900, 900]]), PG.verdeO); }
function arbol(x, y, s = 1, col = PG.berm) { G.pig(G.rect(x - 9 * s, y - 70 * s, 18 * s, 70 * s), PG.pardo); for (const [dx, dy, r] of [[0, -120, 48], [-38, -92, 36], [38, -92, 36], [0, -78, 40]]) G.pig(G.circ(x + dx * s, y + dy * s, r * s), col, { rimW: 6 }); G.triada(x - 14 * s, y - 128 * s, 2.6); G.triada(x + 24 * s, y - 98 * s, 2.6); G.triada(x - 30 * s, y - 84 * s, 2.6); }
function suelo() { G.pig(G.rect(-900, SUELO, 2900, 700), PG.verde, { rimW: 0 }); G.pig(G.poli([[300, SUELO], [820, SUELO], [1100, 900], [100, 900]]), '#e6c8a8'); }
function cabina(x, y, k, t, sensor) { const P = G.poli([[x - 24, y + 6], [x + 24, y + 6], [x + 26, y + 40], [x - 26, y + 40]]); G.pig(P, PG.berm, { rimW: 5 }); G.pig(G.rect(x - 18, y + 12, 36, 14), PG.blanco, { rim: false, lw: 2 });
  G.oro(G.poli([[x - 26, y + 6], [x, y - 8], [x + 26, y + 6]]), { lw: 1.6 }); if (sensor) { const on = Math.floor(t * 3) % 2; G.pig(G.circ(x + 18, y + 34, 5), on ? '#fff3c4' : PG.rosa, { rim: false, plomo: false, lw: 1.5 }); } }
function rueda(t, ang, o = {}) { const [cx, cy] = RC;
  for (const sx of [-1, 1]) G.pig(G.poli([[cx - 6, cy], [cx + 6, cy], [cx + sx * 150 + 14, SUELO], [cx + sx * 150 - 14, SUELO]]), PG.lilaO);
  for (let k = 0; k < 16; k++) { const a = ang + k / 16 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); G.pig(G.poli([[cx + c * 20 - s * 3, cy + s * 20 + c * 3], [cx + c * RR - s * 3, cy + s * RR + c * 3], [cx + c * RR + s * 3, cy + s * RR - c * 3], [cx + c * 20 + s * 3, cy + s * 20 - c * 3]]), PG.lila, { rim: false, plomo: false, lw: 1.6 }); }
  G.pig(G.anillo(cx, cy, RR * .55 - 5, RR * .55 + 5), PG.lila, { regla: 'evenodd', rimW: 4 }); G.pig(G.anillo(cx, cy, RR - 8, RR + 6), PG.lila, { regla: 'evenodd', rimW: 5 });
  const riv = []; for (let k = 0; k < 32; k++) { const a = ang + k / 32 * Math.PI * 2; riv.push([cx + Math.cos(a) * (RR - 1), cy + Math.sin(a) * (RR - 1)]); } G.perlas(riv, 2.4);
  G.oro(G.circ(cx, cy, 26), { esc: .5 }); G.pig(G.circ(cx, cy, 8), PG.berm, { lw: 2 });
  const C = []; for (let k = 0; k < 12; k++) { const a = ang + k / 12 * Math.PI * 2; C.push([cx + Math.cos(a) * RR, cy + Math.sin(a) * RR, k]); } C.sort((p, q) => p[1] - q[1]).forEach(([x, y, k]) => cabina(x, y, k, t, k === 0));
  if (o.plataforma !== false) { G.pig(G.rect(cx - 80, PLAT + 40, 160, SUELO - PLAT - 40), PG.lilaO); G.pig(G.rect(cx - 90, PLAT + 36, 180, 12), PG.blanco); const E = [[cx + 90, PLAT + 48]]; for (let k = 0; k < 4; k++) { E.push([cx + 90 + k * 22 + 22, PLAT + 48 + k * 8]); E.push([cx + 90 + k * 22 + 22, PLAT + 48 + (k + 1) * 8]); } E.push([cx + 90, SUELO]); G.pig(G.poli(E.concat([[cx + 90, SUELO]])), PG.lila); } }
const giro = t => -t * .045 - .6;   // la rueda gira despacio (en la película el tiempo va más rápido)
const cab0 = (t) => { const a = giro(t); return [RC[0] + Math.cos(a) * RR, RC[1] + Math.sin(a) * RR]; };
function prater(t, o = {}) { cielo(t); sol(t); colinas(); for (const [x, c] of [[-120, PG.berm], [40, PG.rosa], [960, PG.berm], [1140, '#b9612e']]) arbol(x, SUELO, 1.1, c); rueda(t, giro(t), o); suelo(); for (const [x, c] of [[180, '#b9612e'], [880, PG.rosa]]) arbol(x, SUELO + 40, .9, c); }
function luzSol(t, k = 1) { G.luz(110 + Math.sin(t * .3) * 260 + 300, 300 + Math.cos(t * .25) * 120, 520, k); }
function hojas(t) { for (let k = 0; k < 7; k++) { const u = ((t * .12 + k / 7) % 1), x = 100 + k * 150 + Math.sin(u * 8 + k) * 40, y = -50 + u * 850; G.pig(G.elip(x, y, 10, 5, u * 9 + k), k % 2 ? PG.berm : '#b9612e', { rim: false, plomo: false, lw: 1.6 }); } }

/* =================== PLANOS =================== */
const PL = [], plano = (a, fn) => PL.push({ a, fn }), tw = (t, a, d = .5) => clamp((t - a) / d);
const LOG = (t, K) => { const v = i => keys(K.map(k => [k[0], i === 2 ? Math.log(k[3]) : k[i + 1]]), t); return { x: v(0), y: v(1), s: Math.exp(v(2)) }; };
let g0 = null; const usar = (t, K) => G.usar(g0, LOG(t, K), t);
// 1 · VIENA: tirón exponencial desde la hoja de oro del eje hasta el Prater entero
plano(5, t => { usar(t, [[5, RC[0], RC[1], 5], [F(3).t0, 540, 330, .82]]); prater(t); G.letras('VIENA', 540, -80, 96, '#c99a3e', { borde: 3 }); luzSol(t); });
// 2 · más de cien años: la placa de la rueda; la rueda gira en prueba
plano(F(3).t0, t => { usar(t, [[F(3).t0, 560, 330, 1.05], [F(4).t0, 600, 360, 1.15]]); prater(t); G.rollo('1897 · en prueba', 760, 470, 34, tw(t, F(3).t0 + .6, 1)); luzSol(t); });
// 3 · Franziska en un medallón cuadrilobulado de oro
plano(F(4).t0, t => { usar(t, [[F(4).t0, 540, 380, 1.3], [F(5).t0, 540, 380, 1.0]]); G.pig(G.rect(-900, -900, 2900, 2600), 'azulG', { rim: false, plomo: false, tinta: false }); const P = new Path2D(); for (const [dx, dy] of [[0, -150], [150, 0], [0, 150], [-150, 0]]) P.addPath(G.circ(540 + dx, 380 + dy, 175)); G.oro(G.rect(200, 40, 680, 680), { lw: 3 });
  G.pig(P, PG.rosa, { rimW: 10 }); G.g.save(); G.g.clip(P); G.pig(G.rect(200, 470, 680, 300), PG.verde, { rim: false }); const m = G.persona(540, 700, 1, FRANZ, { t, ges: 'neutra', bR: [1.3, 2.4], bL: [.9, 2.2], mira: [0, -.5] }); G.pig(G.rect(m.R[0] - 26, m.R[1] - 40, 46, 34), '#3a3550', { lw: 2 }); G.g.restore(); luzSol(t, .9); });
// 4 · seguimos a la cabina del sensor por el aro (la luz roja parpadea)
plano(F(5).t0, t => { const [x, y] = cab0(t); usar(t, [[F(5).t0, 0, 0, 2.2]].map(k => k)); G.cam.x = x; G.cam.y = y + 20; G.pon(); G.g.setTransform(1, 0, 0, 1, 0, 0); G.g.clearRect(0, 0, 1080, 770); G.pon(); prater(t); luzSol(t); });
// 5 · Franziska mira hacia arriba; caen las hojas de otoño
plano(F(6).t0, t => { usar(t, [[F(6).t0, 760, 330, 1.2], [F(7).t0, 740, 320, 1.3]]); prater(t); G.persona(820, SUELO + 60, .9, FRANZ, { t, ges: 'neutra', mira: [-1, -1], bR: [1.3, 2.4] }); hojas(t); luzSol(t); });
// 6 · el informe de seguridad en un rollo de pergamino
plano(F(7).t0, t => { usar(t, [[F(7).t0, 540, 380, 1.2], [F(8).t0, 540, 370, 1.3]]); G.pig(G.rect(-900, -900, 2900, 2600), 'azulG', { rim: false, plomo: false, tinta: false }); G.estrella(300, 220, 16); G.estrella(800, 200, 14);
  G.rollo('Informe de seguridad', 540, 300, 44, tw(t, F(7).t0 + .2, 1.2), { fuente: 'UncialAntiqua' }); const m = G.persona(540, 760, .9, FRANZ, { t, ges: 'neutra', bR: [1.5, 2.6], bL: [1.5, 2.6], mira: [0, -1] }); luzSol(t); });
// 7 · llega don Edilson, de Pasto, con su sombrero y su ruana
plano(F(8).t0, t => { usar(t, [[F(8).t0, 540, 360, .95], [F(11).t0, 520, 360, 1.0]]); prater(t); const x = lerp(1150, 760, tw(t, F(8).t0, 5)); G.persona(x, SUELO + 70, .85, EDILSON, { t, dir: -1, paso: x > 761 ? (t * 1.3) % 1 : null, ges: 'feliz' }); G.rollo('de Pasto a Viena', Math.min(x, 840), SUELO - 330, 30, tw(t, F(8).t0 + 3, 1)); luzSol(t); });
// 8 · don Edilson se hace sombra con la mano y mira la rueda
plano(F(11).t0, t => { usar(t, [[F(11).t0, 700, 330, 1.4], [tP0, 700, 320, 1.5]]); prater(t); G.persona(760, SUELO + 70, .9, EDILSON, { t, dir: -1, ges: 'sorpresa', bR: [2.4, 2.9], mira: [-1, -1] }); luzSol(t); });
// 9 · PASO 1: la cámara baja por la rueda: la cabina más alta y la más baja
plano(F(18).t0, t => { usar(t, [[F(18).t0, RC[0], RC[1] - RR, 2.0], [F(20).t0 + .5, RC[0], RC[1] + RR - 20, 2.0], [F(21).t0, RC[0], RC[1] + RR - 10, 1.8]]); prater(t); luzSol(t); G.chispa(RC[0], RC[1] - RR - 6, 1, Math.sin(clamp((t - F(18).t0) / 1.4) * Math.PI)); });
// 10 · PASO 2: el aro y los radios de cerca; una banda de luz recorre el oro
plano(F(21).t0, t => { usar(t, [[F(21).t0, RC[0] + 120, RC[1] + 80, 2.4], [F(26).t0, RC[0] + 60, RC[1] + 140, 2.6]]); prater(t); G.luz(RC[0] - 200 + (t - F(21).t0) * 70, RC[1] + 80, 260, 1); });
// 11 · PASO 3: empujamos hacia el eje de oro, el centro
plano(F(26).t0, t => { usar(t, [[F(26).t0, RC[0], RC[1], 1.6], [F(29).t0, RC[0], RC[1], 4.5]]); prater(t); G.luz(RC[0], RC[1], 220, tw(t, F(28).t0, 1)); G.chispa(RC[0] - 8, RC[1] - 10, .8, tw(t, F(28).t1 - .6, .4)); });
// 12 · TURNO (arriba despejado): la rueda con sus medidas en oro: 34 m del suelo al eje y 30 m del eje a la cabina
plano(F(29).t0, t => { usar(t, [[F(29).t0, 560, 340, 1.1], [tTurno, 560, 380, 1.3], [tTurno1, 570, 380, 1.35]]); prater(t); const p1 = tw(t, palabra('treinta', tTurno) - .3, .7), p2 = tw(t, palabra('treinta', tTurno + 1) - .3, .7);
  if (t > tTurno) { if (p1 > 0) { G.oro(G.rect(RC[0] - 7, lerp(SUELO, RC[1], p1), 14, (SUELO - RC[1]) * p1), { lw: 2 }); if (p1 >= 1) G.rollo('34 m', RC[0] - 110, (SUELO + RC[1]) / 2 + 20, 42, 1); }
    if (p2 > 0) { const a = -.7, ex = RC[0] + Math.cos(a) * RR * p2, ey = RC[1] + Math.sin(a) * RR * p2; G.oro(G.poli([[RC[0], RC[1] - 7], [ex, ey - 7], [ex, ey + 7], [RC[0], RC[1] + 7]]), { lw: 2 }); if (p2 >= 1) G.rollo('30 m', RC[0] + 150, RC[1] - 20, 42, 1); } }
  luzSol(t); });
// 13 · la cabina llega a la plataforma de abordaje; Franziska sube
plano(tTurno1, t => { usar(t, [[tTurno1, RC[0] + 40, PLAT - 40, 1.7], [F(32).t0, RC[0] + 60, PLAT - 30, 1.8]]); prater(t); G.persona(RC[0] + 150, PLAT + 36, .55, FRANZ, { t, dir: -1, paso: (t * 1.2) % 1, ges: 'feliz' }); luzSol(t); });
// 14 · don Edilson saca su cuenta con los dedos, muy seguro
plano(F(32).t0, t => { usar(t, [[F(32).t0, 600, 300, 1.6], [F(34).t0, 600, 290, 1.7]]); prater(t); const k = Math.floor((t - F(32).t0) * 2) % 3; G.persona(620, SUELO + 140, 1, EDILSON, { t, dir: -1, ges: 'feliz', bR: [1.6 + k * .2, 2.6], bL: [1.4, 2.4], mira: [0, -.6] }); luzSol(t); });
// 15 · se agacha en el suelo a esperar la cabina… que pasa por encima de su sombrero (cámara lenta y viñeta roja)
plano(F(34).t0, t => { const tl = t < F(35).t0 ? t : F(35).t0 + (t - F(35).t0) * .5; usar(tl, [[F(34).t0, RC[0], SUELO - 120, 1.7], [F(35).t0 + 1.2, RC[0], SUELO - 110, 1.9]]); prater(tl, { plataforma: false });
  const ag = tw(t, F(34).t0 + .6, .5); G.persona(RC[0], SUELO + 4, .6, EDILSON, { t: tl, ges: ag > .5 ? 'sorpresa' : 'feliz', agacha: ag, mira: [0, -1] });
  if (t > F(35).t0) { G.g.save(); G.g.setTransform(1, 0, 0, 1, 0, 0); const gr = G.g.createRadialGradient(540, 385, 240, 540, 385, 700); gr.addColorStop(0, 'rgba(200,50,31,0)'); gr.addColorStop(1, `rgba(200,50,31,${.5 * tw(t, F(35).t0, .4)})`); G.g.fillStyle = gr; G.g.fillRect(0, 0, 1080, 770); G.g.restore(); G.pon(); } luzSol(tl); });
// 16 · Franziska lo invita a subir por la escalera
plano(F(36).t0, t => { usar(t, [[F(36).t0, RC[0] + 120, PLAT - 20, 1.25], [F(37).t0, RC[0] + 110, PLAT - 30, 1.35]]); prater(t); G.persona(RC[0] + 40, PLAT + 36, .55, FRANZ, { t, dir: 1, ges: 'feliz', bR: [1.5, 1.7] });
  const u = tw(t, F(36).t0 + 1, 2.5); G.persona(RC[0] + 220 - u * 100, SUELO + 30 - u * 70, .6, EDILSON, { t, dir: -1, paso: u < 1 ? (t * 1.4) % 1 : null, ges: 'feliz' }); luzSol(t); });
// 17 · la respuesta: los dos suben en la cabina; Viena al atardecer y una banda de luz recorre el oro
function ciudad() { G.pig(G.rect(-900, 520, 2900, 600), PG.verdeO, { rim: false }); for (let k = 0; k < 9; k++) { const x = -60 + k * 140, h = 90 + (k * 37 % 5) * 30; G.pig(G.rect(x, 520 - h, 110, h), k % 2 ? PG.blanco : PG.rosa, { rimW: 5 }); G.pig(G.poli([[x - 6, 520 - h], [x + 55, 520 - h - 50], [x + 116, 520 - h]]), PG.berm, { rimW: 5 }); }
  G.pig(G.poli([[640, 520], [660, 200], [690, 60], [720, 200], [740, 520]]), PG.lila); G.oro(G.circ(690, 52, 12)); }
plano(F(37).t0, t => { usar(t, [[F(37).t0, 540, 360, .95], [F(42).t0, 560, 340, 1.05]]); cielo(t); sol(t); ciudad(); const bx = 360, by = 330 - tw(t, F(37).t0, 6) * 60;
  G.pig(G.poli([[bx - 150, by - 40], [bx + 150, by - 40], [bx + 160, by + 190], [bx - 160, by + 190]]), PG.berm); G.pig(G.rect(bx - 120, by - 10, 240, 120), '#cfe1f0', { rim: false }); G.persona(bx - 50, by + 190, .55, FRANZ, { t, ges: 'feliz', bR: [1.9, 2.4] }); G.persona(bx + 60, by + 190, .55, EDILSON, { t, dir: -1, ges: 'sorpresa', mira: [-1, 0] });
  G.oro(G.poli([[bx - 160, by - 40], [bx, by - 90], [bx + 160, by - 40]])); G.luz(-200 + (t - F(37).t0) * 160, 300, 380, 1); });
// 18 · en lo más alto: don Edilson feliz; Franziska señala Viena
plano(F(42).t0, t => { usar(t, [[F(42).t0, 540, 330, 1.3], [F(45).t0, 540, 320, 1.4]]); cielo(t); ciudad(); G.persona(420, 740, .9, FRANZ, { t, ges: 'feliz', bR: [1.9, 1.7] }); G.persona(680, 740, .9, EDILSON, { t, dir: -1, ges: 'feliz', ab: .4 }); luzSol(t); for (const [x, y] of [[80, 60], [900, 40]]) G.chispa(x, y, .8, .6 + .4 * Math.sin(t * 3 + x)); });
// 19 · cierre: el cuadro entero con su borde iluminado
plano(F(45).t0, t => { usar(t, [[F(45).t0, 540, 330, 1.0], [F(45).t0 + 3, 540, 260, .6], [VIDEO.dur, 540, 260, .58]]); prater(t); G.marco(-420, -620, 1920, 1510, 70); G.letras('PRATER · VIENA', 540, -560, 70, '#c99a3e', { borde: 3 }); luzSol(t); });

/* =================== ARMADO =================== */
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#c9c3b8 0%,#c9c3b8 60%,#22379a 70%,#22379a 100%)');
const gp = PZ.lienzo(Z, { w: 3000, h: 2000 });
g0 = G.pelicula();
CUSTOM.push(t0 => {
  const t = mtime(t0); let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i;
  if (t < 5) PL[0].fn(F(3).t0 - .5); else PL[k].fn(t);
});

/* =================== ARRIBA: la pizarra =================== */
const Z9 = PZ, tw2 = (t, a, d = .5) => clamp((t - a) / d);
// pizarra 3000 × 2000: G gráfica (origen 260, 1000; 1 min = 150; 1 m = 12,5) · W rueda con la misma escala · S pasos (abajo izquierda) · O opciones (abajo derecha)
const OX = 260, OY = 1000, UX = 150, UY = 12.5, X = tm => OX + tm * UX, Y = h => OY - h * UY, alt = tm => 34 - 30 * Math.cos(2 * Math.PI * tm / 4);
const WC = [2300, Y(34)], WR = 30 * UY;
const ZN = { S0: [640, 1340, 1.0], G: [800, 560, .72], Gq: [1100, 560, .72], O: [2300, 1450, .8], G1: [700, 560, .8], GS: [820, 870, .58], blanco: [2800, 330, 1.2], W: [2050, 580, .8], E: [760, 1650, .8], TODO: [1500, 1000, .36] };
const camT = [[5, 'S0'], [7.4, 'S0'], [8.4, 'G'], [F(7).t0, 'G'], [F(7).t0 + .6, 'Gq'], [F(8).t0, 'Gq'], [F(8).t0 + .9, 'O'], [F(18).t0, 'O'], [F(18).t0 + .7, 'G1'], [F(21).t0, 'G1'], [F(21).t0 + .7, 'GS'], [tTurno - .2, 'GS'], [tTurno + .5, 'blanco'], [tTurno1 - .2, 'blanco'], [tTurno1 + .5, 'W'], [F(32).t0, 'W'], [F(32).t0 + .8, 'E'], [F(37).t0, 'E'], [F(37).t0 + .8, 'O'], [F(45).t0 - 2.4, 'O'], [F(45).t0 - 1, 'TODO']];
const camP = t => { const L = i => keys(camT.map(([a, z]) => [a, i === 2 ? Math.log(ZN[z][2]) : ZN[z][i]]), t); return { x: L(0), y: L(1), s: Math.exp(L(2)) }; };
const curva = n => Array.from({ length: n + 1 }, (_, i) => { const tm = i / n * 8; return [X(tm), Y(alt(tm))]; });
const CURVA = curva(160);
const OPS = [['A', 'centro 32 · radio 32'], ['B', 'centro 34 · radio 30'], ['C', 'centro 34 · radio 60'], ['D', 'centro 30 · radio 30']], YO = [1300, 1420, 1540, 1660];
CUSTOM.push(t0 => {
  const t = mtime(t0); if (t < 5) { gp.setTransform(1, 0, 0, 1, 0, 0); gp.clearRect(0, 0, 1080, 960); return; }
  Z9.usar(gp, camP(t)); Z9.pizarra(); if (t > F(45).t0 - .3) { Z9.fin(t); return; }
  if (t > tTurno - .05 && t < tTurno1 - .1) { /* turno: la cámara descansa en una zona en blanco */ }
  // S0 · el error típico
  Z9.letra('radio = altura máx ÷ 2', 160, 1300, 78, 'noche', tw2(t, 5.05, .9)); Z9.letra('?', 900, 1300, 96, 'morado', tw2(t, 6.0, .2));
  // G · ejes, rótulos y marcas
  Z9.flecha([[OX, OY + 20], [OX, 110]], 'noche', 8, tw2(t, 8.2, .8)); Z9.flecha([[OX - 20, OY], [1540, OY]], 'noche', 8, tw2(t, 8.8, .9));
  Z9.letra('h (m)', OX + 20, 150, 56, 'noche', tw2(t, 9.6, .5)); Z9.letra('t (min)', 1380, OY + 70, 56, 'noche', tw2(t, 10.0, .5));
  for (const m of [2, 4, 6, 8]) { Z9.trazo([[X(m), OY - 12], [X(m), OY + 12]], 'noche', 6, tw2(t, 10.5 + m * .1, .2)); Z9.letra(String(m), X(m) - 8, OY + 62, 46, 'noche', tw2(t, 10.6 + m * .1, .2)); }
  Z9.trazo(CURVA, 'agua', 10, tw2(t, F(5).t0 + .3, F(5).t1 - F(5).t0));
  if (t > F(6).t0) { const t64 = palabra('sesenta', F(6).t0) - .2, t4 = palabra('cuatro', t64 + 1.2) - .2; Z9.trazo([[OX, Y(64)], [1500, Y(64)]], 'gris', 5, tw2(t, t64, .6), { raya: [18, 16] }); Z9.letra('64', OX - 110, Y(64) + 18, 60, 'noche', tw2(t, t64 + .2, .3));
    Z9.trazo([[OX, Y(4)], [1500, Y(4)]], 'gris', 5, tw2(t, t4, .6), { raya: [18, 16] }); Z9.letra('4', OX - 70, Y(4) + 18, 60, 'noche', tw2(t, t4 + .2, .3));
    const tp = palabra('minutos', F(6).t0) - .4; Z9.trazo([[X(2), Y(64) - 40], [X(2), Y(64) - 60], [X(6), Y(64) - 60], [X(6), Y(64) - 40]], 'agua', 6, tw2(t, tp, .5)); Z9.letra('4 min', X(4) - 60, Y(64) - 80, 54, 'agua', tw2(t, tp + .4, .4)); }
  if (t > F(7).t0) Z9.letra('¿centro?  ¿radio?', 690, 470, 54, 'morado', tw2(t, F(7).t0 + .6, 1));
  // O · la pregunta y las opciones
  if (t > F(8).t0) { Z9.letra('¿Altura del centro y radio?', 1800, 1200, 66, 'noche', tw2(t, F(8).t0 + .8, 1.2)); OPS.forEach(([l, txt], i) => Z9.letra(l + '   ' + txt, 1800, YO[i], 66, 'noche', tw2(t, F(9 + 2 * i).t0, .9))); }
  // paso 1 · los extremos
  if (t > F(18).t0) { Z9.circulo(X(2), Y(64), 46, 46, 'morado', tw2(t, palabra('sesenta', F(20).t0) - .2, .5)); Z9.circulo(X(6), Y(64), 46, 46, 'morado', tw2(t, palabra('sesenta', F(20).t0), .5));
    Z9.circulo(X(0) + 6, Y(4), 46, 46, 'morado', tw2(t, palabra('cuatro', F(20).t0 + 1.0) - .2, .5)); Z9.circulo(X(4), Y(4), 46, 46, 'morado', tw2(t, palabra('cuatro', F(20).t0 + 1.0), .5)); }
  // paso 2 · diámetro y radio
  if (t > F(21).t0) { Z9.flecha([[1350, Y(4) - 10], [1350, Y(64) + 10]], 'agua', 8, tw2(t, F(22).t0, .7)); Z9.flecha([[1350, Y(64) + 10], [1350, Y(4) - 10]], 'agua', 8, tw2(t, F(22).t0 + .1, .7)); Z9.letra('diámetro', 1380, Y(34), 54, 'agua', tw2(t, F(22).t0 + .5, .5));
    Z9.letra('diámetro = 64 − 4 = 60', 160, 1390, 66, 'noche', tw2(t, F(23).t0, 1.4)); Z9.letra('radio = 60 ÷ 2 = 30', 160, 1480, 66, 'morado', tw2(t, F(24).t0 + .2, 1.6)); }
  // paso 3 · el centro, a mitad de camino
  if (t > F(26).t0) { Z9.trazo([[OX, Y(34)], [1500, Y(34)]], 'morado', 6, tw2(t, F(27).t0, .8), { raya: [22, 14] }); Z9.letra('34', OX - 110, Y(34) + 18, 60, 'morado', tw2(t, palabra('treinta', F(28).t0) - .1, .3));
    Z9.letra('centro = (64 + 4) ÷ 2 = 34', 160, 1570, 66, 'morado', tw2(t, F(28).t0, 3.2)); }
  // W · la rueda con la misma escala: proyecciones desde la gráfica
  if (t > tTurno1) { const p = tw2(t, tTurno1 + .1, 1.4); Z9.circulo(WC[0], WC[1], WR, WR, 'noche', p, 9); Z9.trazo([[1500, Y(64)], [WC[0], Y(64)]], 'gris', 4, tw2(t, tTurno1 + .3, .6), { raya: [10, 12] }); Z9.trazo([[1500, Y(4)], [WC[0], Y(4)]], 'gris', 4, tw2(t, tTurno1 + .5, .6), { raya: [10, 12] });
    Z9.trazo([[1800, OY], [2800, OY]], 'noche', 8, tw2(t, tTurno1 + .6, .6)); Z9.letra('suelo', 2650, OY + 60, 46, 'noche', tw2(t, tTurno1 + 1.0, .3));
    Z9.trazo([[WC[0] - 4, WC[1] - 4], [WC[0] + 4, WC[1] + 4]], 'morado', 18, tw2(t, tTurno1 + 1.2, .2)); Z9.trazo([[WC[0], WC[1]], [WC[0] + WR * .8, WC[1] - WR * .6]], 'agua', 7, tw2(t, tTurno1 + 1.4, .5)); Z9.letra('30', WC[0] + 150, WC[1] - 160, 56, 'agua', tw2(t, tTurno1 + 1.8, .3));
    Z9.trazo([[WC[0] - 200, OY], [WC[0] - 200, WC[1]]], 'morado', 6, tw2(t, tTurno1 + 2, .5)); Z9.letra('34', WC[0] - 300, (OY + WC[1]) / 2, 56, 'morado', tw2(t, tTurno1 + 2.4, .3));
    Z9.trazo([[WC[0] + 40, OY], [WC[0] + 40, Y(4)]], 'agua', 6, tw2(t, F(31).t0 + 1.8, .4)); Z9.letra('4 m', WC[0] + 60, OY - 4, 50, 'agua', tw2(t, palabra('cuatro', F(31).t0 + 1) , .3)); Z9.trazo([[WC[0] - 70, Y(4) + 6], [WC[0] + 70, Y(4) + 6]], 'noche', 7, tw2(t, palabra('plataforma', F(31).t0) - .1, .3)); }
  // E · la cuenta de don Edilson
  if (t > F(32).t0) { const y0 = 1700; Z9.letra('don Edilson: 64 ÷ 2 = 32 → centro y radio 32', 160, y0, 60, 'noche', tw2(t, F(33).t0, 2.4));
    Z9.letra('punto más bajo: 32 − 32 = 0 → ¡el suelo!', 160, y0 + 100, 60, 'noche', tw2(t, F(34).t0, 1.6)); Z9.tacha(150, y0 + 60, 1110, y0 + 110, tw2(t, F(35).t0 + .4, .5));
    Z9.letra('real: 34 − 30 = 4 m', 160, y0 + 200, 62, 'morado', tw2(t, palabra('cuatro', F(35).t0 + 1) - .2, 1.2)); }
  // respuesta: B en un círculo; A, C y D tachadas con su razón
  if (t > F(37).t0) { Z9.circulo(2160, YO[1] - 20, 420, 64, 'morado', tw2(t, F(37).t0 + .4, .6));
    const R = [[0, F(38).t0, 'mín 0, no 4 m', F(39).t0], [2, F(40).t0, '60 = diámetro', F(41).t0], [3, F(42).t0, '4 + 30 = 34', F(43).t0]];
    for (const [i, a, txt, b] of R) { Z9.tacha(1790, YO[i] - 40, 2520, YO[i], tw2(t, a, .4)); Z9.letra(txt, 2550, YO[i], 46, 'morado', tw2(t, b, 1.0)); } }
  Z9.fin(t);
});
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load('40px UncialAntiqua'), document.fonts.load('40px Newsreader'), document.fonts.load('700 40px Caveat')]));

finish({
  EN, tOut: F(45).t0,
  tema: 'Funciones trigonométricas: periodo y amplitud',
  portada: { bg0: '#efe2c4', bg1: '#c9d3ec', tema1: 'Funciones trigonométricas', tema2: 'periodo y amplitud', historieta: 'La rueda de Viena',
    gancho1: 'La rueda no', gancho2: 'toca el suelo', pregunta: 'RETO 12 · PREGUNTA 09', viva: { dir: 'caja', sello: '¡4 m!' } },
});
