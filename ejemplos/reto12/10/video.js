/* =====================================================================
   Reto 12 · Video 10 · «¿Cuándo vuelven a encontrarse?» (Illinois, primavera, bosque de cigarras)
   Abajo: formato RPG de 16 bits (motor/formatos/pixel-rpg/pixel.js) — búfer de 180 × 128 a colores indexados, ventanas del juego
   Arriba: formato Notas visuales (motor/formatos/sketchnote/notas.js) — estilógrafo, marcador gris y un solo amarillo
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 129.7, css: { '--ink': '#1E1E22', '--inkrgb': '30,30,34', '--shadow': '30,30,34', '--cream': '#FBFAF6', '--data': '#F5AA00', '--hi': '#F7D052' } };
const EN = ['When will they meet again?', 'The typical mistake is believing that 2 cycles meet when you add their years.', 'Illinois, spring of 2024.', 'The forest buzzes:', 'the cicadas come out of the ground.', 'Hannah, an entomologist, counts them with Luisa, an exchange student from Cali.',
  'There are 2 groups:', 'one comes out every 13 years and the other, every 17.', 'This year they came out together, and each group keeps its cycle.', 'Luisa wants to come back to see another double emergence.', 'In what year will they come out together again for the first time after 2024?',
  'A:', '2041.', 'B:', '2054.', 'C:', '2232.', 'D:', '2245.', 'Pause and try it.', 'Step 1:', 'the 13-year group comes out in 2037, 2050, 2063:', 'always 2024 plus a multiple of 13.', 'The 17-year group, plus a multiple of 17.', 'Step 2:',
  'to come out together, the years that pass must be a multiple of 13 and of 17.', 'We look for the least common multiple.', '13 and 17 are prime, so it is 13 times 17:', '221.', 'Step 3:', '2024 + 221:', '2245.', 'In the forest:', '17 cycles of the 13-year group and 13 cycles of the 17-year group.',
  'More than 2 centuries of waiting.', 'But Luisa already did her math:', '13 + 17, 30.', 'She writes in her planner:', '"2054:', 'come back to Illinois."', 'Hannah checks:', '30 is not a multiple of 13 or of 17.', 'In 2054 no group comes out.', 'Luisa would have travelled from Cali to find a silent forest.',
  'The answer is D.', 'A fails:', 'in 2041 the 17-year group comes out, but the 13-year one doesn\'t.', 'B fails:', 'it adds the cycles, and that year neither comes out.', 'And C counts one cycle too few:', '16 times 13, instead of 17.', 'The trick:',
  'subtract 2024 from your answer; it must divide exactly by 13 and by 17.', 'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(19).t0, tP1 = F(19).t1 + .3;
const mtime = congelar(tP0, tP1);
// verificado en Python: mcm(13, 17) = 221; 2024 + 221 = 2245; 2041 − 2024 = 17 (no es múltiplo de 13); 30 no es múltiplo de 13 ni de 17; 16 × 13 = 208 → 2232
const tTurno = F(33).t0 - .2, tTurno1 = F(34).t1 + .3;

/* =================== reparto (índices de la paleta; mismo pelo y piel siempre) =================== */
const HANNAH = { piel: 31, pielS: 14, peloC: 12, sombrero: 13, cinta: 11, ropa: 23, ropaS: 22, chaleco: 13, manga: 23, pantalon: 3, zapatos: 11 };
const LUISA = { piel: 29, pielS: 30, peloC: 1, pelo: 'rizos', ropa: 19, ropaS: 18, manga: 19, pantalon: 22, zapatos: 16, mochila: 26 };
const X = PX, f8 = t => Math.floor(t * 8), f12 = t => Math.floor(t * 12);

/* =================== el bosque de Illinois en primavera =================== */
const EST = { primavera: [9, 10, 8], verano: [8, 9, 7], otoño: [18, 17, 12], invierno: [6, 5, 4] };
function cielo() { X.trama(0, 30, 23, 24); X.trama(30, 70, 24, 25); X.trama(70, 86, 25, 20); for (const [x, y, w] of [[20, 10, 14], [110, 18, 18], [150, 6, 10]]) { X.rect(x, y, w, 3, 6, true); X.rect(x + 3, y - 2, w - 6, 2, 6, true); } }
function capaLejos(cx) { for (let x = 0; x < 180; x++) { const wx = x + Math.round(cx * .3), h = 64 + Math.round(Math.sin(wx * .05) * 4 + Math.sin(wx * .13) * 2); for (let y = h; y < 84; y++) X.PS(x, y, (x + y) % 2 && y < h + 2 ? 9 : 8); } }
function arbol(x, y, s, cols, sx = 1) { X.rect(x - 2, y - 26 * s, 4, 26 * s, 11); X.rect(x, y - 26 * s, 2, 26 * s, 12); for (const [dx, dy, r] of [[0, -32, 10], [-8, -26, 8], [8, -26, 8], [0, -22, 9]]) X.elip(x + dx * s, y + dy * s, Math.round(r * s), Math.round(r * s * .8), cols[2]);
  for (const [dx, dy, r] of [[-2, -34, 6], [-9, -28, 4], [6, -29, 5]]) X.elip(x + dx * s, y + dy * s, Math.round(r * s), Math.round(r * s * .8), cols[0]); X.P(x - 4, y - 36 * s, cols[1]); X.P(x - 3, y - 37 * s, cols[1]); }
function suelo(cx, cols = EST.primavera, hoyos = true) { for (let x = 0; x < 180; x++) { const wx = x + cx; X.PS(x, 100, cols[0]); X.PS(x, 101, cols[2]); for (let y = 102; y < 128; y++) X.PS(x, y, ((wx * 7 + y * 3) % 11 === 0) ? 11 : y < 106 ? (y + wx) % 2 ? 12 : cols[2] : 12); if (wx % 37 === 0) { X.PS(x, 99, 27); X.PS(x, 98, 19); } }
  if (hoyos) for (let k = -10; k < 30; k++) { const hx = k * 23 + 7; X.elip(hx, 104, 2, 1, 0); } }
function bosque(t, cx, o = {}) { const cols = EST[o.estacion || 'primavera']; X.cuadro([cx, 0], o.tabla); cielo(); capaLejos(cx); X.rect(0, 84, 180, 16, cols[2], true); for (let x = 0; x < 180; x++) for (let y = 84; y < 88; y++) if ((x + y) % 2) X.PS(x, y, cols[0]); for (let k = -4; k < 14; k++) { const x = k * 46 + 20; arbol(x + Math.round(cx * .4) - Math.round(cx * .4), 100, .9 + (k % 3) * .15, cols); } suelo(cx, cols, o.hoyos !== false); }
/* cigarra de 5 × 4: cuerpo negro, ojos rojos, alas (naranja: grupo A; rosa: grupo B); vuela batiendo las alas a 12 cps */
function cigarra(x, y, grupo, f, vuela, pant, k = 1) { const ala = grupo === 'A' ? 18 : 27, ala2 = grupo === 'A' ? 20 : 28, R = (a, b, w, h, i) => X.rect(x + a * k, y + b * k, w * k, h * k, i, pant);
  R(0, 1, 6, 3, 0); R(1, 1, 4, 1, 2); R(6, 1, 1, 1, 16); R(6, 3, 1, 1, 16); R(6, 2, 1, 1, 0); if (vuela && f % 2) { R(0, -2, 5, 2, ala); R(1, -3, 3, 1, ala2); } else { R(-2, 0, 6, 1, ala); R(-1, -1, 5, 1, ala2); R(-2, 1, 2, 1, ala); } }
function enjambre(t, n, cx, o = {}) { for (let k = 0; k < n; k++) { const g = k % 2 ? 'B' : 'A'; if (o.solo && o.solo !== g) continue; const u = (t * (.08 + (k % 5) * .015) + k * .137) % 1, x = Math.round((k * 53.7 + Math.sin(t * 1.3 + k) * 20) % 300) - 60 + cx * 0, y = Math.round(20 + (k * 17 % 70) + Math.sin(t * 2.1 + k * 1.7) * 6 - (o.sube ? u * 40 : 0));
  cigarra(x - (cx % 300), y, g, f12(t) + k, true, true); } }
/* criatura «calendario salvaje»: una hoja de calendario con ojos y dientes; las páginas aletean */
function calendario(x, y, t) { const a = f12(t) % 4; X.rect(x, y, 40, 44, 6, true); X.rect(x, y, 40, 9, 16, true); for (const sx of [8, 28]) { X.rect(x + sx, y - 3, 3, 6, 4, true); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) if (!(j === 1 && (i === 1 || i === 3))) X.rect(x + 3 + i * 7, y + 13 + j * 7, 5, 5, 5, true);
  X.rect(x + 9, y + 20, 6, 6, 0, true); X.rect(x + 25, y + 20, 6, 6, 0, true); X.PS(x + 10, y + 21, 6); X.PS(x + 26, y + 21, 6); for (let i = 0; i < 6; i++) X.rect(x + 10 + i * 4, y + 36 + (i % 2), 3, 3, i % 2 ? 6 : 16, true);
  X.rect(x + 40, y + 2 + a, 6, 38 - a, 5, true); X.linea(x - 1, y - 1, x - 1, y + 44, 0, true); X.linea(x + 46, y + a, x + 46, y + 40, 0, true); X.linea(x - 1, y + 45, x + 46, y + 45, 0, true); X.linea(x - 1, y - 1, x + 40, y - 1, 0, true); }
function cristal(x, y, r, col, colC, t, k = 0) { const fr = f8(t + k) % 8, w = Math.round(r * Math.abs(Math.cos(fr / 8 * Math.PI))) + 1; for (let yy = -r; yy <= r; yy++) { const ww = Math.round(w * (1 - Math.abs(yy) / (r + 1))); for (let xx = -ww; xx <= ww; xx++) X.PS(x + xx, y + yy, xx < 0 ? colC : col); } X.PS(x, y - r - 1, 6); }
function brilla(x, y, t, col = 20) { const k = f12(t) % 4; if (k < 2) { X.PS(x, y - 2, col); X.PS(x, y + 2, col); X.PS(x - 2, y, col); X.PS(x + 2, y, col); } X.PS(x, y, 6); }
function cursor(x, y, t, quieto) { const b = quieto ? 0 : f12(t / 3) % 2; X.rect(x + b, y + 1, 5, 2, 6, true); X.rect(x + 5 + b, y, 2, 4, 6, true); X.PS(x + 4 + b, y + 3, 0); }
const ama = r => r < 3 ? 20 : r < 5 ? 19 : 18;   // titular: degradado por filas

/* =================== PLANOS =================== */
const PL = [], plano = (a, fn) => PL.push({ a, fn }), tw = (t, a, d = .5) => clamp((t - a) / d);
// 1 · dos cigarras de grupos distintos se miran en una rama: «¿?»
plano(5, t => { bosque(t, 0); X.rect(30, 74, 120, 4, 12, true); X.rect(30, 74, 120, 1, 13, true); cigarra(64, 68, 'A', f12(t), false, true, 2); cigarra(124, 68, 'B', f12(t), false, true, 2);
  X.ventana(82, 40, 26, 18); X.texto('¿?', 95, 45, 6, { align: 'center', tam: 8 }); });
// 2 · ILLINOIS · 2024: el título en el cielo del bosque
plano(F(2).t0, t => { bosque(t, Math.round((t - F(2).t0) * 6)); const p = tw(t, F(2).t0 + .2, .6); if (p > 0) { X.texto('ILLINOIS', 90, 16, r => ama(r / 2), { align: 'center', tam: 16, peso: 700, sombra: 0 }); X.texto('PRIMAVERA · 2024', 90, 40, 6, { align: 'center', tam: 8 }); } });
// 3 · el bosque zumba: las cigarras salen de los hoyos y trepan
plano(F(3).t0, t => { bosque(t, 40, {}); const u = tw(t, F(4).t0 - .3, 1.6); for (let k = 0; k < 8; k++) { const hx = k * 23 + 7 - 40, y = 104 - Math.round(u * (6 + (k % 3) * 8)); if (u > 0) cigarra(hx - 2, y, k % 2 ? 'B' : 'A', f12(t) + k, false, true); }
  X.ventana(30, 3, 120, 15); X.teclea('¡EL BOSQUE ZUMBA!', 90, 6, tw(t, F(3).t0, .6), 19, { align: 'center' }); if (f12(t) % 6 < 3) for (let k = 0; k < 5; k++) X.PS(20 + k * 33 + (f12(t) % 3), 30 + (k * 7) % 20, 0); });
// 4 · llegan Hannah y Luisa caminando; ventanas de estado con nombre y nivel (la edad)
plano(F(5).t0, t => { const cx = Math.round((t - F(5).t0) * 8); bosque(t, cx); const x = 40 + cx + Math.min(30, (t - F(5).t0) * 18); X.persona(x, 100, HANNAH, 'camina', f8(t)); X.persona(x + 22, 100, LUISA, 'camina', f8(t) + 2);
  const st = (yy, nom, sub, lv, p) => { if (p <= 0) return; X.ventana(84, yy, 94, 24); X.texto(nom, 89, yy + 4, 6, { tam: 8 }); X.texto(sub, 89, yy + 13, 24, { tam: 8 }); X.texto('LV ' + lv, 174, yy + 4, 19, { tam: 8, align: 'right' }); };
  st(4, 'HANNAH', 'ENTOMÓLOGA', 41, tw(t, palabra('hannah', F(5).t0) - .1, .3)); st(30, 'LUISA', 'DE CALI', 22, tw(t, palabra('luisa', F(5).t0) - .1, .3)); });
// 5 · dos grupos: menú de grupo con las dos cigarras (cambio de paleta: alas naranja y rosa) y su ciclo girando
plano(F(6).t0, t => { bosque(t, 60); X.ventana(14, 14, 72, 60); X.ventana(94, 14, 72, 60); for (const [x0, g, lbl, ta] of [[14, 'A', 'GRUPO A', palabra('trece', F(7).t0) - .3], [94, 'B', 'GRUPO B', palabra('diecisiete', F(7).t0) - .3]]) { const p = tw(t, ta, .3);
    X.texto(lbl, x0 + 36, 18, 6, { align: 'center', tam: 8 }); if (p <= 0) continue; cigarra(x0 + 28, 42, g, f12(t), true, true, 2); const a = (t - ta) * 2.5; for (let k = 0; k < 10; k++) { const q = a + k / 10 * Math.PI * 2; X.PS(x0 + 36 + Math.round(Math.cos(q) * 18), 46 + Math.round(Math.sin(q) * 14), k === 0 ? 19 : 5); } } });
// 6 · ¡SALIDA DOBLE!: los dos grupos llenan el cielo; Luisa salta; quiere volver
plano(F(8).t0, t => { bosque(t, 90); enjambre(t, 40, 90); X.persona(80 + 90, 100, HANNAH, 'brazos', f8(t)); X.persona(110 + 90, 100, LUISA, 'salta', f8(t));
  if (t < F(9).t0) { X.ventana(40, 4, 100, 16); X.texto('¡SALIDA DOBLE!', 90, 8, r => ama(r), { align: 'center', tam: 8, peso: 700 }); } else { X.retrato(14, 10, LUISA, 'feliz', f12(t)); X.ventana(52, 14, 116, 24); X.corazon(58, 22); X.teclea('¡QUIERO VOLVER!', 68, 21, tw(t, F(9).t0 + .3, .8), 28, { tam: 8 }); } });
// 7 · encuentro: remolino y mosaico; ¡un calendario salvaje aparece!
plano(F(10).t0, t => { const sw = tw(t, F(10).t0, .7); X.cuadro([0, 0]); if (sw < 1) { bosque(t, 90); X.mosaico(1 + Math.round(sw * 8)); X.presenta(); return; }
  bosque(t, 200); calendario(26, 52, t); X.persona(132 + 200, 100, HANNAH, 'quieto', f8(t), { voltea: true }); X.persona(154 + 200, 100, LUISA, 'quieto', f8(t), { voltea: true });
  X.ventana(6, 2, 168, 16); X.teclea('¡APARECE UN CALENDARIO!', 90, 6, tw(t, F(10).t0 + .9, 1.4), 6, { align: 'center', tam: 8 }); });
// 8 · menú de combate: CONTAR · SUMAR · ESPERAR · HUIR; el cursor duda
plano(F(13).t0, t => { bosque(t, 200); calendario(26, 52, t); X.persona(132 + 200, 100, HANNAH, 'quieto', f8(t), { voltea: true }); X.persona(154 + 200, 100, LUISA, 'quieto', f8(t), { voltea: true });
  X.ventana(100, 2, 78, 52); const ops = ['CONTAR', 'SUMAR', 'ESPERAR', 'HUIR']; ops.forEach((o2, i) => X.texto(o2, 120, 7 + i * 11, 6, { tam: 8 })); const sel = [0, 1, 2, 1, 0, 1][Math.floor((t - F(13).t0) / 1.2) % 6], duda = (t - F(13).t0) % 1.2 > .7; cursor(108, 9 + sel * 11, t, duda);
  X.retrato(6, 4, HANNAH, 'piensa', f12(t)); });
// 9 · PASO 1: Luisa camina y pasan las estaciones; cada tanto sale una cigarra de un grupo
plano(F(20).t0, t => { const u = t - F(20).t0, cx = Math.round(u * 10), est = ['primavera', 'verano', 'otoño', 'invierno'][Math.floor(u / 1.5) % 4]; bosque(t, cx, { estacion: est }); X.persona(60 + cx, 100, LUISA, 'camina', f8(t));
  for (let k = 0; k < 12; k++) { const tk = k * 1.0 + .4; if (u > tk && u < tk + 1.2) { const g = (k % 3 === 2) ? 'B' : 'A', x = 80 + k * 13; cigarra(x, 96 - Math.round((u - tk) * 20), g, f12(t), true, true); brilla(x + 2, 104, t, g === 'A' ? 19 : 28); } } });
// 10 · PASO 2: en la carpa, dos cristales (naranja y rosa) giran y se funden en uno: ¡nuevo objeto!
plano(F(24).t0, t => { X.cuadro([0, 0]); X.trama(0, 70, 13, 14); X.rect(0, 70, 180, 58, 12, true); X.trama(70, 78, 11, 12); X.persona(30, 108, HANNAH, F(26).t0 < t ? 'señala' : 'escribe', f8(t));
  const fus = tw(t, F(28).t0 - .6, .6); if (fus < 1) { const d = Math.round(30 * (1 - fus)); cristal(110 - d, 50, 9, 18, 17, t); cristal(110 + d, 50, 9, 27, 26, t, .5); } else { cristal(110, 48, 14, 19, 18, t); brilla(96, 34, t); brilla(124, 40, t + .3); }
  if (t > F(28).t0) { X.ventana(56, 76, 120, 26); X.texto('¡NUEVO OBJETO!', 116, 80, 19, { align: 'center', tam: 8, peso: 700 }); X.texto('CRISTAL COMÚN', 116, 90, 6, { align: 'center', tam: 8 }); } });
// 11 · PASO 3: el punto de guardado: «¿GUARDAR PARTIDA?»
plano(F(29).t0, t => { bosque(t, 200); const a = f12(t) % 4; X.elip(120 + 200, 84, 5 + (a > 1 ? 1 : 0), 9, 22); X.elip(120 + 200, 84, 3, 6, 24); X.persona(96 + 200, 100, LUISA, 'señala', f8(t));
  X.ventana(20, 6, 140, 30); X.texto('¿GUARDAR PARTIDA?', 90, 10, 6, { align: 'center', tam: 8 }); X.texto('SÍ', 70, 22, 6, { tam: 8 }); X.texto('NO', 104, 22, 6, { tam: 8 }); cursor(58, 24, t, false); if (t > F(31).t0) X.estrella(86, 23); });
// 12 · TURNO (arriba despejado): dos barras de experiencia, 17 tramos y 13 tramos, que llegan juntas a 221 años
plano(tTurno, t => { bosque(t, 140); const pa = tw(t, tTurno + .3, 3.0), pb = tw(t, tTurno + .3, 3.0);
  const barra = (y, n, col, colC, g, p, lbl) => { X.ventana(8, y, 164, 30); cigarra(14, y + 9, g, f12(t), false, true); X.texto(lbl, 24, y + 5, 6, { tam: 8 }); const L = 140, s = L / n; for (let k = 0; k < n; k++) { const x0 = 24 + Math.round(k * s), x1 = 24 + Math.round((k + 1) * s) - 1, on = k < Math.floor(p * n + 1e-6); X.rect(x0, y + 17, x1 - x0, 7, on ? col : 2, true); if (on) X.rect(x0, y + 17, x1 - x0, 2, colC, true); } };
  barra(8, 17, 18, 20, 'A', pa, '17 ciclos de 13 años'); barra(42, 13, 27, 28, 'B', pb, '13 ciclos de 17 años');
  if (pa >= 1) { X.ventana(15, 80, 150, 26); X.texto('= 221 AÑOS', 90, 85, r => ama(r / 2), { align: 'center', tam: 16, peso: 700 }); if (t > F(34).t0) X.texto('¡MÁS DE 2 SIGLOS!', 90, 110, 6, { align: 'center', tam: 8 }); } });
// 13 · Luisa usa SUMAR: pose de conjuro con chispas
plano(F(35).t0, t => { bosque(t, 260); X.persona(80 + 260, 100, LUISA, 'brazos', f8(t)); for (let k = 0; k < 6; k++) brilla(70 + k * 6 + Math.round(Math.sin(t * 5 + k) * 4), 60 + (k * 7) % 20, t + k * .1);
  X.ventana(6, 2, 168, 16); X.teclea('LUISA USA: SUMAR', 90, 5, tw(t, F(35).t0 + .2, .8), 6, { align: 'center', tam: 8 }); X.retrato(140, 60, LUISA, 'segura', f12(t)); });
// 14 · la agenda de Luisa (ventana de objeto)
plano(F(38).t0 - .2, t => { bosque(t, 260); X.persona(80 + 260, 100, LUISA, 'escribe', f8(t)); X.ventana(5, 6, 170, 40); X.texto('AGENDA', 90, 11, 19, { align: 'center', tam: 8, peso: 700 }); X.corazon(116, 11); X.teclea('«2054: VOLVER A ILLINOIS»', 12, 26, tw(t, F(38).t0, 1.6), 6, { tam: 8 }); });
// 15 · Hannah revisa: ✗ rojo sobre la agenda
plano(F(40).t0, t => { bosque(t, 260); X.persona(60 + 260, 100, HANNAH, 'señala', f8(t)); X.persona(100 + 260, 100, LUISA, 'quieto', f8(t), { voltea: true }); X.retrato(6, 4, HANNAH, 'piensa', f12(t));
  X.ventana(46, 6, 128, 16); X.teclea('HANNAH REVISA…', 110, 10, tw(t, F(40).t0 + .2, 1), 6, { align: 'center', tam: 8 }); if (t > F(41).t1 - .4) { for (let k = -6; k <= 6; k++) { X.rect(110 + k, 40 + k, 3, 3, 16, true); X.rect(110 - k, 40 + k, 3, 3, 16, true); } } });
// 16 · el bosque en silencio: la paleta cae a grises azulados; Luisa sola y triste
plano(F(42).t0, t => { bosque(t, 320 + Math.round((t - F(42).t0) * 3), { tabla: tw(t, F(42).t0, .3) < 1 ? 'negro2' : 'silencio' }); X.persona(90 + 320, 100, LUISA, 'triste', f8(t));
  X.ventana(10, 6, 160, 16); X.teclea('EL BOSQUE, EN SILENCIO…', 90, 10, tw(t, F(43).t0 + 1, 1.6), 6, { align: 'center', tam: 8 }); });
// 17 · la respuesta: la paleta vuelve a todo color, salida doble y fanfarria
plano(F(44).t0, t => { const fl = tw(t, F(44).t0, .5); bosque(t, 90, { tabla: fl < .5 ? 'negro1' : 'normal' }); enjambre(t, 40, 90); X.persona(80 + 90, 100, HANNAH, 'brazos', f8(t)); X.persona(108 + 90, 100, LUISA, f8(t) % 4 < 2 ? 'salta' : 'brazos', f8(t));
  X.ventana(40, 4, 100, 16); X.texto('¡SALIDA DOBLE!', 90, 8, r => ama(r), { align: 'center', tam: 8, peso: 700 }); });
// 18 · Luisa escribe una carta para su tataranieta
plano(F(47).t0, t => { bosque(t, 140); X.persona(60 + 140, 100, LUISA, 'escribe', f8(t)); X.persona(96 + 140, 100, HANNAH, 'quieto', f8(t), { voltea: true }); X.ventana(8, 4, 164, 44, { fondo: 6 }); X.texto('QUERIDA TATARANIETA:', 16, 9, 11, { tam: 8, sombra: -1 });
  X.teclea('VE A ILLINOIS.', 16, 21, tw(t, F(47).t0 + 1, 1.2), 12, { tam: 8, sombra: -1 }); X.teclea('LAS CIGARRAS TE ESPERAN.', 16, 32, tw(t, F(48).t0 + .5, 1.6), 12, { tam: 8, sombra: -1 }); });
// 19 · el truco: objeto aprendido; las dos se van por el sendero (de espaldas, hacia lo que viene)
plano(F(51).t0, t => { const cx = 140 + Math.round((t - F(51).t0) * 6); bosque(t, cx); X.persona(70 + cx + (t - F(51).t0) * 4, 100, HANNAH, 'camina', f8(t)); X.persona(92 + cx + (t - F(51).t0) * 4, 100, LUISA, 'camina', f8(t) + 2);
  X.ventana(5, 4, 170, 28); X.estrella(30, 9); X.estrella(143, 9); X.texto('TRUCO APRENDIDO', 90, 9, r => ama(r), { align: 'center', tam: 8, peso: 700 }); X.texto('COMPRUEBA ANTES DE VIAJAR', 90, 20, 6, { align: 'center', tam: 8 }); });
// 20 · cierre: partida guardada; las cigarras vuelan sobre el bosque
plano(F(53).t0, t => { bosque(t, 60); enjambre(t, 24, 60); X.ventana(10, 30, 160, 32); X.texto('PARTIDA GUARDADA', 90, 36, r => ama(r), { align: 'center', tam: 8, peso: 700 }); X.texto('HASTA LA PRÓXIMA SALIDA', 90, 49, 6, { align: 'center', tam: 8 }); });

/* =================== ARMADO =================== */
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#FBFAF6 0%,#FBFAF6 60%,#9ad6f2 70%,#d6f0f8 100%)');
const gs = SN.lienzo(Z, { w: 2400, h: 1800 });
X.pelicula();
CUSTOM.push(t0 => {
  const t = mtime(t0); let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i;
  const tt = t < 5 ? F(8).t0 + 1 : t, kk = t < 5 ? PL.findIndex((p, i) => i === PL.length - 1 || PL[i + 1].a > tt) : k; PL[kk].fn(tt);
  const dt = t - PL[k].a; if (t >= 5 && k > 0 && dt < .25 && k !== 6) X.mosaico(1 + Math.round((1 - dt / .25) * 6));
  const sac = (k === 6 && dt > .7 && dt < 1.0) ? [3, -2, 1, 0][Math.floor((dt - .7) / .08) % 4] : 0; X.presenta(sac);
});

/* =================== ARRIBA: la página de notas =================== */
const N = SN, tw2 = (t, a, d = .5) => clamp((t - a) / d);
const ZN = { T: [1200, 330, .72], S1: [640, 560, .78], S2: [1780, 560, .78], TL: [560, 1000, .85], TL2: [1740, 1000, .85], S4: [640, 1500, .78], S5: [1780, 1500, .78], blanco: [1800, 1620, 1.0], TODO: [1200, 900, .43] };
const camT = [[5, 'T'], [8.4, 'T'], [9.4, 'S1'], [F(10).t0 - .6, 'S1'], [F(10).t0 + .4, 'S2'], [F(20).t0 - .6, 'S2'], [F(20).t0 + .4, 'TL'], [F(21).t0 + 1, 'TL'], [F(23).t1, 'TL2'], [F(24).t0 - .5, 'TL2'], [F(24).t0 + .5, 'S4'], [tTurno - .6, 'S4'], [tTurno + .3, 'blanco'], [F(35).t0 - .6, 'blanco'], [F(35).t0 + .2, 'S5'], [F(44).t0 - .4, 'S5'], [F(44).t0 + .5, 'S2'], [F(51).t0 - .4, 'S2'], [F(51).t0 + .5, 'S5'], [F(53).t0 - 1.2, 'S5'], [F(53).t0 + .4, 'TODO']];
const camN = t => { const L = i => keys(camT.map(([a, z]) => [a, i === 2 ? Math.log(ZN[z][2]) : ZN[z][i]]), t); return { x: L(0), y: L(1), s: Math.exp(L(2)) }; };
const XT = y => 150 + (y - 2024) * 9, YL = 1030;
const OPC = [['A', '2041'], ['B', '2054'], ['C', '2232'], ['D', '2245']], YO = [360, 470, 580, 690];
CUSTOM.push(t0 => {
  const t = mtime(t0); if (t < 5) { gs.setTransform(1, 0, 0, 1, 0, 0); gs.clearRect(0, 0, 1080, 960); return; }
  N.usar(gs, camN(t), t); if (t > F(53).t0 - .3) { N.fin(); return; }
  // título en pancarta y el error típico como nota
  N.pancarta(640, 70, 1120, 120, tw2(t, 5.05, 1.2)); N.letra('¿Cuándo vuelven a encontrarse?', 1200, 152, 70, tw2(t, 5.6, 1.6), { align: 'center' });
  N.letra('error típico: sumar los años de los ciclos', 1200, 260, 40, tw2(t, 7.0, 1.2), { nota: true, align: 'center' }); N.tacha(880, 250, 1520, 246, tw2(t, 8.0, .4));
  // S1 · las dos cigarras
  N.cigarra(330, 520, 2.4, tw2(t, 9.6, 1.2)); N.cigarra(880, 520, 2.4, tw2(t, 10.6, 1.2), { amarillo: false });
  N.letra('grupo de 13 años', 330, 660, 50, tw2(t, palabra('trece', F(7).t0) - .1, .8), { align: 'center' }); N.letra('grupo de 17 años', 880, 660, 50, tw2(t, palabra('diecisiete', F(7).t0) - .1, .8), { align: 'center' });
  N.letra('2024: ¡salida doble!', 605, 760, 56, tw2(t, F(8).t0 + .2, 1.2), { align: 'center', swash: true }); N.letra('cada grupo conserva su ciclo', 605, 820, 36, tw2(t, palabra('conserva', F(8).t0) - .2, 1), { nota: true, align: 'center' });
  // S2 · la pregunta y las opciones
  if (t > F(10).t0) { N.caja(1270, 230, 1020, 90, tw2(t, F(10).t0 + .2, .6)); N.letra('¿Primer año juntos después de 2024?', 1780, 290, 46, tw2(t, F(10).t0 + .6, 1.8), { align: 'center' });
    OPC.forEach(([l, a], i) => { N.letra(l, 1400, YO[i] + 40, 60, tw2(t, F(11 + 2 * i).t0, .3)); N.letra(a, 1480, YO[i] + 40, 60, tw2(t, F(12 + 2 * i).t0, .5), { nota: true, col: N.TINTA }); }); }
  // TL · la línea de tiempo: saltos de 13 arriba y de 17 abajo, hasta que coinciden
  if (t > F(20).t0) { N.pancarta(110, 850, 120, 60, tw2(t, F(20).t0, .5)); N.letra('1', 170, 897, 46, tw2(t, F(20).t0 + .2, .3), { align: 'center' }); N.linea([[XT(2024) - 30, YL], [XT(2245) + 60, YL]], tw2(t, F(20).t0 + .2, 1.2), { lw: 4 }); N.letra('2024', XT(2024) - 40, YL + 70, 44, tw2(t, F(20).t0 + .4, .4));
    for (let k = 1; k <= 17; k++) { const y = 2024 + 13 * k, p = tw2(t, palabra('trece', F(21).t0) + (k - 1) * .25, .2); if (p <= 0) continue; N.linea([[XT(y), YL], [XT(y), YL - 40]], p, { lw: 3.2 }); if (k <= 3) N.letra(String(y), XT(y), YL - 60, 36, p, { align: 'center', nota: true }); }
    for (let k = 1; k <= 13; k++) { const y = 2024 + 17 * k, p = tw2(t, F(23).t0 + (k - 1) * .2, .2); if (p <= 0) continue; N.linea([[XT(y), YL], [XT(y), YL + 40]], p, { lw: 3.2 }); if (k === 1) N.letra(String(y), XT(y), YL + 95, 36, p, { align: 'center', nota: true }); }
    N.letra('+13', XT(2030), YL - 110, 44, tw2(t, F(22).t0, .5), { align: 'center' }); N.letra('+17', XT(2032), YL + 160, 44, tw2(t, F(23).t0 + .3, .5), { align: 'center' });
    if (t > F(31).t0) { N.lazo(XT(2245), YL, 70, 90, tw2(t, F(31).t0, .6)); N.letra('2245', XT(2245), YL + 150, 50, tw2(t, F(31).t0 + .3, .5), { align: 'center', swash: true }); } }
  // S4 · pasos numerados
  if (t > F(24).t0) { N.pancarta(120, 1240, 150, 70, tw2(t, F(24).t0, .6)); N.letra('2', 195, 1295, 54, tw2(t, F(24).t0 + .3, .3), { align: 'center' });
    N.letra('múltiplo de 13 y de 17', 320, 1295, 52, tw2(t, palabra('multiplo', F(25).t0) - .3, 1.2)); N.letra('→ mínimo común múltiplo', 320, 1370, 48, tw2(t, F(26).t0, 1.2), { nota: true });
    N.letra('13 y 17 primos: 13 × 17 =', 320, 1450, 52, tw2(t, F(27).t0, 2.2)); if (t > F(28).t0) { N.caja(940, 1395, 170, 80, tw2(t, F(28).t0, .4), { relleno: N.AM }); N.letra('221', 1025, 1455, 56, tw2(t, F(28).t0 + .2, .4), { align: 'center' }); }
    if (t > F(29).t0) { N.pancarta(120, 1540, 150, 70, tw2(t, F(29).t0, .5)); N.letra('3', 195, 1595, 54, tw2(t, F(29).t0 + .2, .3), { align: 'center' }); N.letra('2024 + 221 = 2245', 320, 1600, 60, tw2(t, F(30).t0, 2.4), { swash: t > F(31).t0 }); } }
  // S5 · la cuenta de Luisa, y después el truco
  if (t > F(35).t0) { N.letra('Luisa: 13 + 17 = 30', 1300, 1290, 56, tw2(t, F(36).t0, 1.2)); N.flechaGorda([1300, 1340], [1300, 1430], tw2(t, F(40).t0, .4), { ancho: 22 });
    N.letra('30 ÷ 13  no exacto', 1350, 1410, 46, tw2(t, F(41).t0, 1.2), { nota: true }); N.letra('30 ÷ 17  no exacto', 1350, 1470, 46, tw2(t, F(41).t0 + 1.2, 1.2), { nota: true });
    if (t > F(42).t0) { N.letra('en 2054 no sale ningún grupo', 1300, 1550, 50, tw2(t, F(42).t0, 1.4)); N.tacha(1290, 1290, 1820, 1270, tw2(t, F(42).t1, .4)); } }
  if (t > F(51).t0) { N.caja(1270, 1590, 1040, 170, tw2(t, F(51).t0, .7)); N.letra('el truco:', 1310, 1650, 46, tw2(t, F(51).t0 + .3, .5), { swash: true }); N.letra('respuesta − 2024 → ÷ 13 y ÷ 17 exacto', 1310, 1725, 48, tw2(t, F(52).t0, 3.2)); }
  // respuesta: lazo en D; A, B y C tachadas con su razón
  if (t > F(44).t0) { N.lazo(1460, YO[3] + 22, 170, 52, tw2(t, F(44).t0 + .3, .6));
    const R = [[0, F(45).t0, 'solo sale el de 17', F(46).t0], [1, F(47).t0, 'suma los ciclos', F(48).t0], [2, F(49).t0, '16 × 13: un ciclo menos', F(50).t0]];
    for (const [i, a, txt, b] of R) { N.tacha(1390, YO[i] + 20, 1640, YO[i] + 10, tw2(t, a, .4)); N.letra(txt, 1680, YO[i] + 36, 40, tw2(t, b, 1.2), { nota: true }); } }
  N.fin();
});
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load('8px Silkscreen'), document.fonts.load('8px SilkscreenB'), document.fonts.load('700 40px Kalam'), document.fonts.load('40px PatrickHand')]));

finish({
  EN, tOut: F(53).t0,
  tema: 'Sucesiones y patrones numéricos',
  portada: { bg0: '#d6f0f8', bg1: '#fff2a8', tema1: 'Sucesiones y', tema2: 'patrones numéricos', historieta: 'Las cigarras de Illinois',
    gancho1: '¿Cuándo vuelven', gancho2: 'a encontrarse?', pregunta: 'RETO 12 · PREGUNTA 10', viva: { dir: 'caja', sello: '¡221 AÑOS!' } },
});
