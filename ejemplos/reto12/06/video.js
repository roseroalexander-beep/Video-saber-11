/* =====================================================================
   Reto 12 · Video 06 · «El último papel» (Cartagena, 8 de la mañana)
   Abajo: formato Pop art (motor/formatos/pop-art/pop.js) — cada plano es un cartel impreso con puntos Ben-Day
   Arriba: formato Concurso al ritmo (motor/formatos/game-show/show.js)
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 160.6, css: { '--ink': '#1b1420', '--inkrgb': '27,20,32', '--shadow': '27,20,32', '--cream': '#fff4dc', '--data': '#FFD23F', '--hi': '#FFD23F' } };
const EN = ['Is the last one less lucky?', 'The typical mistake is believing that drawing last in a raffle takes away your chance.', 'Cartagena, 8 in the morning.',
  'At the dock, a research ship sails in 2 weeks to Antarctica, and the school research club has only one spot.', 'Profe Dilia puts 5 folded, identical papers into a bag:', 'only one says "travels".',
  'In turns, each student draws a paper without putting it back, and they are all opened at the end.', 'Camilo draws last, and complains:', '"I\'m at a disadvantage."', 'Is he right?',
  'A:', 'yes, because the first one chooses among 5 papers and he gets the one left.', 'B:', 'yes, because one of the 4 before him may draw the marked one.', 'C:', 'no, because the marked one can come out in any turn with probability one fifth.',
  'D:', 'no, because with only one paper left his spot is guaranteed.', 'Pause and try it.', 'Step 1:', 'imagine the 5 papers already handed out, unopened.', 'The marked one can be in any of the 5 hands:', 'one in 5.',
  'Step 2:', "we check it with Camilo's turn.", 'For the marked one to reach him, the 4 before must draw blank papers:', 'four fifths, times three quarters, times two thirds, times one half.', 'It gives one fifth.',
  'Step 3:', 'we compare.', 'The first one has one fifth, and so does Camilo.', 'At the dock:', 'since nobody opens their paper early, the order gives no one an advantage.', 'Each one has a 20% chance of traveling.',
  "But Camilo isn't convinced.", 'He offers Valery his empanada to swap for the first turn.', 'The teacher says no.', 'The papers are opened… and Camilo\'s, the last one, says "travels".', 'Pure luck:', 'one in 5.',
  'Now Valery is the one who wants the empanada.', 'The answer is C.', 'A fails:', 'the first one chooses blindly, because the papers are identical and folded.', 'B fails:',
  'the marked one may come out earlier, but it can also reach the last turn intact.', 'And D says "no" with a false reason:', 'the last paper is the marked one in only one of every 5 draws.',
  'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const mtime = congelar(tP0, tP1);
// verificado en Python: (4/5)(3/4)(2/3)(1/2) = 1/5 = 20 %; el primero también 1/5

/* =================== reparto (bustos de cartel, el mismo pelo y piel siempre) =================== */
const TT = PO.T;
const CAMILO = { piel: { r: .55, y: .5, b: .32 }, pelo: 'rizos', camisa: TT.papel, corbata: TT.azul };
const DILIA = { piel: { r: .42, y: .32, b: .1 }, pelo: 'mono', cinta: TT.amarillo, camisa: { b: .85 }, gafas: true, labios: { r: 1 } };
const VALERY = { piel: { r: .36, y: .26, b: .04 }, pelo: 'trenzas', camisa: TT.papel, corbata: TT.rojo, labios: { r: .8 } };
/* busto de frente: cabeza de radio 100 (unidades locales) centrada en (0,0) */
function busto(cx, cy, s, c, ges = 'neutra', o = {}) {
  PO.save(); PO.translate(cx, cy); PO.scale(s);
  // hombros y torso
  PO.forma([[-150, 330], [-140, 190], [-70, 140], [70, 140], [140, 190], [150, 330]], c.camisa, 5);
  if (c.corbata) { PO.forma([[-14, 140], [14, 140], [22, 250], [0, 300], [-22, 250]], c.corbata, 4); PO.forma([[-40, 140], [0, 176], [40, 140], [24, 132], [-24, 132]], TT.papel, 4); }
  PO.forma([[-34, 80], [34, 80], [38, 150], [-38, 150]], c.piel, 4);
  if (c.pelo === 'trenzas') { for (const sx of [-1, 1]) { const p = [[sx * 70, -20], [sx * 98, 60], [sx * 104, 140], [sx * 92, 220]]; PO.fill(PO.circ(sx * 92, 232, 18), TT.rojo); PO.line(p, 36, { taper: .05 }); } }
  if (c.pelo === 'mono') PO.black(PO.circ(0, -112, 52, 40));
  // cabeza
  PO.forma(PO.circ(0, 0, 80, 100), c.piel, 6); PO.forma(PO.circ(-82, 6, 14, 24), c.piel, 4); PO.forma(PO.circ(82, 6, 14, 24), c.piel, 4);
  // pelo
  if (c.pelo === 'rizos') { const R = [[-60, -78], [-30, -96], [0, -102], [30, -96], [60, -78], [-76, -50], [76, -50], [-46, -60], [46, -60], [-14, -76], [16, -76]]; R.forEach(([x, y]) => PO.black(PO.circ(x, y, 30, 26))); }
  else if (c.pelo === 'mono') { PO.black([[-82, -8], [-78, -70], [-40, -100], [0, -106], [40, -100], [78, -70], [82, -8], [60, -50], [20, -70], [-20, -70], [-60, -50]]); if (c.cinta) { PO.fill([[-80, -66], [-40, -92], [0, -98], [40, -92], [80, -66], [76, -54], [40, -78], [0, -84], [-40, -78], [-76, -54]], c.cinta); PO.line([[-80, -66], [-40, -92], [0, -98], [40, -92], [80, -66]], 4); } }
  else if (c.pelo === 'trenzas') { PO.black([[-82, -4], [-78, -66], [-40, -100], [0, -106], [40, -100], [78, -66], [82, -4], [66, -40], [30, -64], [0, -70], [-30, -64], [-66, -40]]); PO.line([[0, -104], [0, -70]], 3); }
  // mejillas en puntos más densos
  PO.over(PO.circ(-46, 34, 18, 12), { r: .62 }); PO.over(PO.circ(46, 34, 18, 12), { r: .62 });
  // ojos y cejas según el gesto
  const ojo = (sx) => { const x = sx * 32;
    if (ges === 'feliz') { PO.line([[x - 18, -6], [x, -18], [x + 18, -6]], 6); return; }
    if (ges === 'cierra') { PO.line([[x - 18, -10], [x, -2], [x + 18, -10]], 6); return; }
    const big = ges === 'sorpresa' || ges === 'antojo' ? 1.3 : 1; PO.forma(PO.circ(x, -8, 20 * big, 13 * big), TT.papel, 4);
    PO.black(PO.circ(x + (ges === 'antojo' ? sx * -6 : 2), -6, 8 * big, 9 * big)); PO.fill(PO.circ(x + 5, -10, 2.6), TT.papel);
    if (ges === 'antojo') PO.fill(PO.circ(x, -6, 4), TT.rojo); };
  ojo(-1); ojo(1);
  const cej = ges === 'enojo' ? [[[-58, -40], [-16, -28]], [[16, -28], [58, -40]]] : ges === 'duda' ? [[[-58, -36], [-16, -34]], [[16, -50], [58, -38]]] : ges === 'preocupa' ? [[[-58, -30], [-16, -44]], [[16, -44], [58, -30]]] : ges === 'sorpresa' || ges === 'antojo' ? [[[-58, -48], [-16, -52]], [[16, -52], [58, -48]]] : [[[-58, -38], [-16, -40]], [[16, -40], [58, -38]]];
  cej.forEach(p => PO.line(p, 10, { taper: .3 }));
  if (c.gafas) { PO.line(PO.circ(-32, -8, 26).concat([PO.circ(-32, -8, 26)[0]]), 5, { closed: true }); PO.line(PO.circ(32, -8, 26).concat([PO.circ(32, -8, 26)[0]]), 5, { closed: true }); PO.line([[-6, -10], [6, -10]], 5); }
  // nariz y boca
  PO.line([[4, 4], [10, 30], [0, 36]], 4, { taper: .4 });
  const lab = c.labios || { r: .7, y: .2 };
  if (ges === 'grita' || ges === 'sorpresa') { PO.forma(PO.circ(0, 62, 26, ges === 'grita' ? 22 : 16), { r: 1, b: .8 }, 5); PO.fill(PO.circ(0, 72, 14, 7), TT.rojo); }
  else if (ges === 'feliz') { PO.forma([[-36, 52], [36, 52], [24, 76], [0, 84], [-24, 76]], { r: 1, b: .8 }, 5); PO.fill([[-28, 54], [28, 54], [24, 62], [-24, 62]], TT.papel); }
  else if (ges === 'antojo') { PO.forma([[-24, 56], [24, 56], [16, 70], [-16, 70]], lab, 4); PO.fill(PO.circ(18, 84 + Math.sin((o.t || 0) * 6) * 3, 5, 9), { b: .3 }); PO.line(PO.circ(18, 84 + Math.sin((o.t || 0) * 6) * 3, 5, 9).concat([[23, 84]]), 2, { closed: true }); }
  else if (ges === 'preocupa' || ges === 'enojo') { PO.forma([[-26, 66], [-10, 58], [10, 58], [26, 66], [10, 62], [-10, 62]], lab, 4); }
  else { PO.forma([[-26, 60], [0, 54], [26, 60], [0, 68]], lab, 4); }
  if (o.mano) o.mano();
  PO.restore();
}
function mano(x, y, s = 1, rot = 0) { PO.save(); PO.translate(x, y); PO.rotate(rot); PO.scale(s); PO.forma([[-30, 40], [-34, -10], [-26, -40], [-10, -46], [6, -44], [22, -38], [34, -14], [30, 40]], { r: .42, y: .32, b: .1 }, 5); PO.line([[-10, -46], [-10, -10]], 3); PO.line([[8, -44], [8, -10]], 3); PO.restore(); }
function papel(x, y, s = 1, o = {}) { PO.save(); PO.translate(x, y); PO.rotate(o.rot || 0); PO.scale(s); if (o.abierto) { PO.forma(PO.rect(-90, -60, 180, 120), TT.papel, 5); if (o.txt) PO.texto(o.txt, 0, 4, { size: 64, fill: TT.rojo, outline: 4 }); }
  else { PO.forma([[-60, -36], [60, -36], [60, 36], [-60, 36]], TT.papel, 5); PO.line([[-60, 0], [60, 0]], 3); PO.over(PO.rect(-60, 0, 120, 36), { b: .18 }); } PO.restore(); }
function empanada(x, y, s = 1) { PO.save(); PO.translate(x, y); PO.scale(s); const P = []; for (let k = 0; k <= 24; k++) { const a = Math.PI + k / 24 * Math.PI; P.push([Math.cos(a) * 120, Math.sin(a) * 90 + 30]); } PO.forma(P, { r: .45, y: 1 }, 6);
  for (let k = 0; k < 12; k++) { const a = Math.PI + (k + .5) / 12 * Math.PI; PO.line([[Math.cos(a) * 104, Math.sin(a) * 76 + 30], [Math.cos(a) * 122, Math.sin(a) * 92 + 30]], 4); } PO.over(PO.circ(-30, -10, 34, 20), { r: .75, y: 1 }); PO.restore(); }
function barco(x, y, s = 1, t = 0) { PO.save(); PO.translate(x, y + Math.sin(t * 1.5) * 4); PO.scale(s);
  PO.forma([[-360, 0], [330, 0], [400, -90], [-400, -90]], TT.rojo, 6); PO.fill(PO.rect(-380, -90, 760, 18), TT.papel); PO.line([[-380, -72], [380, -72]], 3);
  PO.forma(PO.rect(-200, -220, 300, 130), TT.papel, 5); PO.forma(PO.rect(-150, -300, 200, 80), TT.papel, 5); for (let k = 0; k < 5; k++) PO.forma(PO.rect(-180 + k * 54, -190, 34, 26), { b: .5 }, 3);
  PO.forma(PO.rect(-60, -380, 20, 80), TT.amarillo, 4); PO.forma([[140, -90], [160, -260], [180, -90]], TT.amarillo, 4); PO.line([[160, -260], [300, -90]], 3);
  PO.forma(PO.rect(-40, -470, 120, 70), TT.papel, 4); PO.line([[-40, -470], [-40, -300]], 5); PO.texto('ANTÁRTIDA', 20, -435, { size: 40, fill: TT.azul });
  PO.restore(); }
function mar(y0, t) { PO.fill(PO.rect(-200, y0, 1500, 600), { b: .9 }); for (let k = 0; k < 6; k++) { const yy = y0 + 30 + k * 40; const P = []; for (let x = -200; x <= 1300; x += 30) P.push([x, yy + Math.sin(x * .03 + t * 2 + k) * 6]); PO.line(P, 4, { taper: .02 }); } }
function cartagena(t) { PO.fill(PO.rect(-200, -200, 1500, 1200), { y: .55 });
  PO.forma(PO.circ(820, 180, 90), { r: .55, y: 1 }, 6);
  // murallas y casas de balcones
  PO.forma([[-100, 420], [1180, 420], [1180, 560], [-100, 560]], { r: .25, y: .7 }, 6); for (let x = -80; x < 1180; x += 80) PO.forma(PO.rect(x, 395, 46, 25), { r: .25, y: .7 }, 4);
  [[60, 'rojo'], [270, 'azul'], [480, 'amarillo'], [690, 'rojo']].forEach(([x, k], i) => { PO.forma(PO.rect(x, 220, 190, 200), TT[k], 6); for (let j = 0; j < 2; j++) { PO.forma(PO.rect(x + 24 + j * 82, 250, 58, 70), TT.papel, 4); PO.forma(PO.rect(x + 14 + j * 82, 320, 78, 16), { r: .6, y: .9, b: .4 }, 4); } });
  PO.forma(PO.rect(900, 160, 120, 260), { y: 1, r: .3 }, 6); PO.forma(PO.circ(960, 220, 34), TT.papel, 5); PO.line([[960, 220], [960, 196]], 4); PO.line([[960, 220], [978, 226]], 4); PO.forma([[890, 160], [960, 100], [1030, 160]], TT.rojo, 5);
  mar(560, t); }

/* =================== PLANOS =================== */
const PL = [], plano = (a, fn) => PL.push({ a, fn }), tw = (t, a, d = .5) => clamp((t - a) / d);
const C = (t, K) => ({ x: keys(K.map(k => [k[0], k[1]]), t), y: keys(K.map(k => [k[0], k[2]]), t), zoom: keys(K.map(k => [k[0], k[3]]), t) });
const sello = (t, t0) => 1 + .1 * (1 - clamp((t - t0) / .25));     // un cartel «estampado»: escala 1,1 → 1 en el golpe
// 1 · el muelle: tirón desde los puntos del mar hasta el cartel del barco
plano(5, (c, t) => { PO.begin(C(t, [[5, 300, 640, 9], [7.9, 540, 400, 1]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), { b: .3 }); PO.forma(PO.circ(860, 160, 80), TT.amarillo, 6); mar(520, t); barco(520, 540, .9, t); });
// 2 · Cartagena, 8 de la mañana
plano(F(2).t0, (c, t) => { PO.begin(C(t, [[F(2).t0, 520, 360, 1.08], [F(3).t0, 560, 380, 1]], t)); cartagena(t); PO.papelito(200, 130, 340, 90, 'CARTAGENA', { bloque: TT.azul }); });
// 3 · el buque zarpa hacia la Antártida · un solo cupo
plano(F(3).t0, (c, t) => { PO.begin(C(t, [[F(3).t0, 540, 360, 1.05], [F(3).t0 + 4, 560, 260, 1.5]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), { y: .4, b: .25 }); PO.forma(PO.circ(860, 140, 70), TT.amarillo, 6); mar(520, t); barco(540, 540, .9, t);
  if (t > palabra('cupo', F(3).t0) - .3) PO.papelito(540, 160, 380, 110, '1 CUPO', { bloque: TT.rojo, size: 76 }); });
// 4 · la profe Dilia mete cinco papeles iguales en la bolsa; solo uno dice «viaja»
plano(F(4).t0, (c, t) => { PO.begin(C(t, [[F(4).t0, 540, 400, 1], [F(6).t0, 540, 410, 1.08]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.amarillo);
  busto(330, 330, 1.25, DILIA, 'neutra'); PO.forma([[640, 420], [940, 420], [980, 760], [600, 760]], TT.azul, 6); PO.line([[620, 440], [960, 440]], 5);
  for (let k = 0; k < 5; k++) { const tk = F(4).t0 + 1.2 + k * .5, u = tw(t, tk, .45); if (u > 0) papel(790 + (k - 2) * 40, lerp(160, 420, UK_ss(u)), .9, { rot: (k - 2) * .2 }); }
  if (t > F(5).t0) papel(860, 300, 1.4, { abierto: true, txt: 'VIAJA', rot: .06 }); });
// 5 · por turnos, cada uno saca un papel sin devolverlo: cinco copias del mismo cartel en distintos colores
plano(F(6).t0, (c, t) => { PO.begin(C(t, [[F(6).t0, 540, 400, 1.15], [F(7).t0, 540, 400, .92]], t)); PO.fill(PO.rect(-400, -200, 1900, 1200), TT.papel); const fondos = [TT.rojo, TT.azul, TT.amarillo, TT.verde, TT.naranja];
  for (let k = 0; k < 5; k++) { const tk = F(6).t0 + .3 + k * .45; if (t < tk) continue; PO.save(); const x = -180 + k * 360; PO.translate(x, 400); PO.scale(sello(t, tk)); PO.forma(PO.rect(-170, -300, 340, 600), fondos[k], 6); busto(0, -40, .9, k === 4 ? CAMILO : k === 0 ? VALERY : Object.assign({}, k % 2 ? CAMILO : VALERY, { piel: { r: .4 + k * .05, y: .3, b: .1 * k } }), k === 4 ? 'preocupa' : 'neutra'); papel(60, 200, .8, { rot: -.2 }); PO.restore(); } });
// 6 · Camilo saca de último y protesta
plano(F(7).t0, (c, t) => { PO.begin(C(t, [[F(7).t0, 540, 390, 1], [F(9).t0, 540, 380, 1.12]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.rojo); PO.over(PO.rect(-200, -200, 1500, 1200), { y: .25 }); busto(540, 410, 1.22, CAMILO, t > F(8).t0 ? 'grita' : 'enojo'); papel(820, 560, 1.1, { rot: .2 }); });
// 7 · ¿tiene razón? la profe levanta una ceja
plano(F(9).t0, (c, t) => { PO.begin(C(t, [[F(9).t0, 540, 390, 1.1], [F(10).t0, 540, 380, 1.2]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.azul); PO.over(PO.rect(-200, -200, 1500, 1200), { y: .3 }); busto(540, 410, 1.22, DILIA, 'duda'); });
// 8 · opciones: la bolsa, Valery con su papel, Camilo se come las uñas, los cinco papeles iguales
plano(F(10).t0, (c, t) => { PO.begin(C(t, [[F(10).t0, 540, 420, 1], [F(12).t0, 560, 420, 1.3]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.amarillo); PO.forma([[340, 260], [740, 260], [800, 760], [280, 760]], TT.azul, 6); PO.line([[310, 290], [770, 290]], 6); papel(540, 240, 1.2, { rot: -.15 }); mano(600, 190, 1.2, .3); });
plano(F(12).t0, (c, t) => { PO.begin(C(t, [[F(12).t0, 540, 390, 1.1], [F(14).t0, 540, 380, 1.2]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), { b: .6, y: .3 }); busto(540, 410, 1.22, VALERY, 'feliz'); papel(800, 560, 1.1, { rot: -.2 }); });
plano(F(14).t0, (c, t) => { PO.begin(C(t, [[F(14).t0, 540, 400, 1.15], [F(16).t0, 540, 400, 1.3]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.naranja); busto(540, 410, 1.22, CAMILO, 'preocupa', { mano: () => mano(40, 100 + Math.sin(t * 9) * 5, 1, -.2) }); });
plano(F(16).t0, (c, t) => { PO.begin(C(t, [[F(16).t0, 540, 400, 1], [tP0, 540, 400, 1.15]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.verde); for (let k = 0; k < 5; k++) papel(140 + k * 200, 400, 1.3, { rot: (k % 2 ? .08 : -.08) }); });
// 9 · PASO 1: los cinco papeles ya repartidos, sin abrir, en cinco manos
plano(F(19).t0, (c, t) => { PO.begin(C(t, [[F(19).t0, 540, 400, 1.2], [F(23).t0, 540, 400, 1]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.papel); const fondos = [TT.rojo, TT.azul, TT.amarillo, TT.verde, TT.naranja];
  for (let k = 0; k < 5; k++) { const x = 140 + k * 200; PO.forma(PO.rect(x - 90, 140, 180, 500), fondos[k], 5); mano(x, 470, 1.2, 0); papel(x, 380, .9, { rot: 0 }); } });
// 10 · PASO 2: el turno de Camilo: la bolsa se va vaciando (cuatro manos sacan papeles en blanco)
plano(F(23).t0, (c, t) => { PO.begin(C(t, [[F(23).t0, 540, 420, 1], [F(27).t0, 560, 430, 1.15]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.rojo); PO.forma([[360, 300], [720, 300], [770, 760], [310, 760]], TT.azul, 6); PO.line([[330, 330], [750, 330]], 6);
  const ts = [0, 1, 2, 3].map(k => palabra(['cuatro', 'tres', 'dos', 'un'][k], F(26).t0 - .2)); ts.forEach((tk, k) => { const u = tw(t, tk, .6); if (u > 0) papel(lerp(540, 120 + k * 110 + (k > 1 ? 560 : 0), u), lerp(330, 120 + (k % 2) * 60, u), .8, { rot: u * 2 }); });
  if (t > F(27).t0 - .4) busto(870, 330, .7, CAMILO, 'sorpresa'); });
// 11 · PASO 3: el primero y Camilo, frente a frente, iguales
plano(F(28).t0, (c, t) => { PO.begin(C(t, [[F(28).t0, 540, 400, 1], [F(31).t0, 540, 400, 1.06]], t)); PO.fill(PO.rect(-200, -200, 780, 1200), TT.amarillo); PO.fill(PO.rect(540, -200, 900, 1200), TT.azul); PO.line([[540, -200], [540, 1000]], 8);
  busto(280, 360, 1, VALERY, 'neutra'); busto(800, 360, 1, CAMILO, t > F(30).t0 + 2 ? 'duda' : 'neutra'); });
// 12 · el muelle a la espera (antes del turno)
plano(F(31).t0, (c, t) => { PO.begin(C(t, [[F(31).t0, 540, 400, 1.2], [F(32).t0, 540, 400, 1.1]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), { b: .3 }); mar(520, t); barco(540, 540, .9, t); });
// 13 · TURNO (arriba despejado): cinco carteles iguales de papeles, cada uno estampado «20 %»
const tTurno = palabra('nadie', F(32).t0) - .2, tTurno1 = F(33).t1 + .2;
plano(tTurno, (c, t) => { PO.begin(C(t, [[tTurno, 540, 400, 1.15], [tTurno1, 540, 400, .95]], t)); PO.fill(PO.rect(-300, -200, 1700, 1200), TT.papel); const fondos = [TT.rojo, TT.azul, TT.amarillo, TT.verde, TT.naranja];
  for (let k = 0; k < 5; k++) { const x = 120 + k * 210, tk = tTurno + .2 + k * .3; PO.save(); PO.translate(x, 400); PO.scale(t > tk ? sello(t, tk) : 1); PO.forma(PO.rect(-95, -260, 190, 520), fondos[k], 5); papel(0, -60, 1, {}); if (t > palabra('veinte', F(33).t0) + k * .15) PO.texto('20 %', 0, 120, { size: 62, fill: TT.papel, outline: 6, shadow: [6, 6], shadowInk: TT.azul }); PO.restore(); } });
// 14 · Camilo no se convence: le ofrece su empanada a Valery
plano(tTurno1, (c, t) => { PO.begin(C(t, [[tTurno1, 540, 400, 1], [F(36).t0, 540, 400, 1.1]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.naranja); busto(330, 360, 1, CAMILO, 'feliz'); busto(800, 360, 1, VALERY, t > F(35).t0 + 1.5 ? 'antojo' : 'duda', { t }); if (t > F(35).t0) empanada(560, 560, .9); });
// 15 · la profe dice que no
plano(F(36).t0, (c, t) => { PO.begin(C(t, [[F(36).t0, 540, 380, 1.2], [F(37).t0, 540, 370, 1.3]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.azul); busto(540, 410, 1.22, DILIA, 'enojo', { mano: () => mano(150 + Math.sin(t * 12) * 20, 120, 1, Math.sin(t * 12) * .3) }); });
// 16 · se abren los papeles… y el de Camilo, el último, dice VIAJA
plano(F(37).t0, (c, t) => { PO.begin(C(t, [[F(37).t0, 540, 400, 1], [F(37).t0 + 3.2, 540, 400, 1], [F(38).t0, 900, 400, 1.7]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.papel); const fondos = [TT.rojo, TT.azul, TT.amarillo, TT.verde, TT.naranja];
  for (let k = 0; k < 5; k++) { const x = 140 + k * 200, tk = F(37).t0 + .6 + k * .7, fl = clamp((t - tk) / .3); PO.forma(PO.rect(x - 92, 120, 184, 540), fondos[k], 5); PO.save(); PO.translate(x, 380); PO.scale(Math.abs(Math.cos(fl * Math.PI)) || .02, 1); papel(0, 0, .95, fl > .5 ? { abierto: true, txt: k === 4 ? 'VIAJA' : '' } : {}); PO.restore(); } });
// 17 · pura suerte: Camilo grita de alegría
plano(F(38).t0, (c, t) => { PO.begin(C(t, [[F(38).t0, 540, 390, 1.1], [F(40).t0, 540, 380, 1.22]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.amarillo); PO.over(PO.rect(-200, -200, 1500, 1200), { r: .3 }); busto(540, 410, 1.22, CAMILO, 'feliz', { mano: () => { papel(170, -60, 1.1, { abierto: true, txt: 'VIAJA', rot: .15 }); } }); });
// 18 · ahora es Valery la que quiere la empanada
plano(F(40).t0, (c, t) => { PO.begin(C(t, [[F(40).t0, 540, 390, 1.15], [F(41).t0, 540, 380, 1.3]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), TT.rojo); busto(540, 410, 1.22, VALERY, 'antojo', { t }); empanada(860, 600, .8); });
// 19 · la respuesta: el barco zarpa con Camilo; Camilo en la Antártida; la pared de copias
plano(F(41).t0, (c, t) => { PO.begin(C(t, [[F(41).t0, 540, 400, 1], [F(44).t0, 620, 380, 1.1]], t)); PO.fill(PO.rect(-200, -200, 1500, 1200), { b: .3 }); PO.forma(PO.circ(860, 140, 70), TT.amarillo, 6); mar(520, t); barco(540 + (t - F(41).t0) * 18, 540, .9, t); busto(380 + (t - F(41).t0) * 18, 330, .32, CAMILO, 'feliz'); });
function antartida(t) { PO.fill(PO.rect(-200, -200, 1500, 1200), { b: .45 }); PO.forma([[-200, 520], [200, 300], [420, 420], [700, 260], [1300, 520], [1300, 1000], [-200, 1000]], TT.papel, 6); PO.over([[700, 260], [900, 380], [760, 360]], { b: .3 });
  for (const [x, s] of [[820, 1], [930, .8]]) { PO.save(); PO.translate(x, 540); PO.scale(s); PO.forma(PO.circ(0, 0, 50, 80), { r: .2, y: .2, b: .9 }, 5); PO.forma(PO.circ(0, 14, 34, 60), TT.papel, 4); PO.forma(PO.circ(0, -86, 34), { r: .2, y: .2, b: .9 }, 5); PO.fill(PO.circ(-12, -90, 6), TT.papel); PO.black(PO.circ(-12, -90, 3)); PO.forma([[20, -86], [50, -80], [20, -74]], TT.amarillo, 3); PO.restore(); } }
plano(F(44).t0, (c, t) => { PO.begin(C(t, [[F(44).t0, 540, 400, 1], [F(46).t0, 560, 390, 1.1]], t)); antartida(t); busto(360, 380, .9, Object.assign({}, CAMILO, { camisa: TT.rojo, corbata: null }), 'feliz'); });
plano(F(46).t0, (c, t) => { PO.begin(C(t, [[F(46).t0, 540, 400, 1.3], [F(48).t0, 540, 400, .45]], t)); const fondos = [TT.rojo, TT.azul, TT.amarillo, TT.verde, TT.naranja];
  PO.fill(PO.rect(-1600, -1200, 4300, 3200), TT.papel); for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) { PO.save(); PO.translate(540 + i * 380, 400 + j * 300); PO.forma(PO.rect(-180, -140, 360, 280), fondos[(i + j + 10) % 5], 5); busto(0, -20, .45, CAMILO, 'feliz'); PO.restore(); } });
// 20 · cierre: el muelle de Cartagena
plano(F(48).t0, (c, t) => { PO.begin(C(t, [[F(48).t0, 540, 380, 1], [160.6, 560, 400, 1.08]], t)); cartagena(t); });

/* =================== ARMADO =================== */
function UK_ss(u) { u = clamp(u); return u * u * (3 - 2 * u); }
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#FFD23F 0%,#FFD23F 55%,#f8f2e2 70%,#f8f2e2 100%)');
const gs = GS.lienzo(Z);
PO.pelicula();
CUSTOM.push(t0 => {
  const t = mtime(t0); let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i;
  if (t < 5) PL[0].fn(null, 7.9); else PL[k].fn(null, t);
  const R = i => (hash(k * 5.1 + i) - .5) * 2.4;
  PO.imprime({ seed: k + 1, off: [[R(1), R(2)], [R(3) + 1, R(4) - .6], [R(5) - .8, R(6) + .8]] });
});

/* =================== ARRIBA: el concurso al ritmo =================== */
const G = GS, CONC = [['#F2545B', 'Valery'], ['#6EC8F5', 'Juan'], ['#7BD389', 'Sara'], ['#B39CF5', 'Luis'], ['#FFB870', 'Camilo']];
const tw2 = (t, a, d = .35) => clamp((t - a) / d);
function concursantes(g, t, o = {}) { CONC.forEach(([col, nom], k) => { const td = (o.cae ?? 5.6) + k * G.PULSO; if (t < td) return; const caida = clamp((t - td) / .3), y = lerp(-200, o.y ?? 800, caida * caida);
  G.frijol(g, 140 + k * 200, y, o.s ?? 1.4, col, { t, fase: k % 2 ? .5 : 0, nombre: o.nombres === false ? null : nom, quieto: caida < 1, pelo: '#1b1420', boca: o.boca && o.boca(k) ? 'abierta' : null, brazos: o.brazos && o.brazos(k) ? 'arriba' : null, lleva: o.lleva ? o.lleva(k) : null }); }); }
const papelito = (marcado) => g => { g.save(); g.translate(48, -64); g.rotate(-.2); g.fillStyle = '#fff'; g.strokeStyle = G.TINTA; g.lineWidth = 4; g.fillRect(-20, -14, 40, 28); g.strokeRect(-20, -14, 40, 28); if (marcado) { g.fillStyle = '#F2545B'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 4 : 9; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); } g.restore(); };
const OPC = [['A', 'Sí: el primero escoge\nentre 5 papeles'], ['B', 'Sí: alguno de los 4\npuede sacar el marcado'], ['C', 'No: el marcado sale en\ncualquier turno con 1/5'], ['D', 'No: con un solo papel\ntiene asegurado el cupo']];
CUSTOM.push(t0 => {
  const t = mtime(t0), g = gs; g.clearRect(0, 0, 1080, 960); if (t < 5) return;
  const turno = t > tTurno - .1 && t < tTurno1 - .1;
  // set de cada ronda (un tono por ronda; rondas vecinas no repiten tono)
  const ronda = t < F(9).t0 ? ['amarillo', 'rayas'] : t < F(19).t0 ? ['cielo', 'lunares'] : t < F(23).t0 ? ['verde', 'rayas'] : t < F(28).t0 ? ['rosa', 'rayos'] : t < F(31).t0 ? ['naranja', 'lunares'] : t < F(41).t0 ? ['lila', 'rayas'] : ['amarillo', 'rayos'];
  G.set(g, ronda[0], ronda[1], t);
  if (turno || t > F(48).t0 - .3) return;
  // 1 · el sorteo: cinco concursantes caen al escenario uno por pulso; cinco papeles, uno marcado
  if (t < F(9).t0) { G.telop(g, 'EL SORTEO', 540, 200, 86, '#FFD23F', tw2(t, 5.3)); G.telop(g, '1 cupo para la Antártida', 540, 290, 46, '#fff', tw2(t, palabra('cupo', F(3).t0) - .2));
    concursantes(g, t, { cae: 5.8, lleva: k => t > F(6).t0 + .3 + k * .45 ? papelito(false) : null, boca: k => k === 4 && t > F(7).t0 + .8, brazos: k => k === 4 && t > F(8).t0 });
    if (t > F(4).t0 && t < F(6).t0) { for (let k = 0; k < 5; k++) G.tarjeta(g, 260 + k * 140, 470, 100, 76, tw2(t, F(4).t0 + 1.2 + k * G.PULSO, .3), gg => { if (k === 2 && t > F(5).t0) { gg.fillStyle = '#F2545B'; gg.font = '700 30px Fredoka'; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.fillText('VIAJA', 0, 2); } }, { r: 10, d: 7 }); }
    if (t > F(6).t0) G.telop(g, 'sin devolver · se abren al final', 540, 400, 42, '#fff', tw2(t, F(6).t0 + .2));
    if (t > F(8).t0) G.telop(g, '¡DESVENTAJA!', 840, 470, 60, '#F2545B', tw2(t, F(8).t0), { rot: -.08 }); }
  // 2 · la pregunta y los botones A–D
  if (t > F(9).t0 - .1 && t < tP1) { G.telop(g, '¿Tiene razón Camilo?', 540, 200, 62, '#FFD23F', tw2(t, F(9).t0));
    OPC.forEach(([l, txt], i) => G.boton(g, 70, 330 + i * 140, 940, l, txt, tw2(t, F(10 + 2 * i).t0, .3), { size: 34, colL: ['#F2545B', '#3E6FD8', '#7BD389', '#FFB870'][i] })); }
  // 3 · PASO 1: cada mano tiene 1/5
  if (t > F(19).t0 - .1 && t < F(23).t0) { G.telop(g, 'RONDA 1 · papeles sin abrir', 540, 190, 56, '#fff', tw2(t, F(19).t0));
    concursantes(g, t, { cae: F(19).t0 - 9, y: 800, lleva: k => papelito(false) });
    for (let k = 0; k < 5; k++) G.fraccion(g, 140 + k * 200, 470, 1, 5, 70, tw2(t, palabra('uno', F(22).t0) - .1 + k * .12, .3), { col: '#FFD23F' });
    if (t > F(21).t0) G.telop(g, 'en cualquiera de las 5 manos', 540, 300, 40, '#fff', tw2(t, F(21).t0 + .2)); }
  // 4 · PASO 2: la cadena para el último turno: 4/5 · 3/4 · 2/3 · 1/2 = 1/5 (las cuentas se cancelan en diagonal)
  if (t > F(23).t0 - .1 && t < F(28).t0) { G.telop(g, 'RONDA 2 · el turno de Camilo', 540, 190, 56, '#fff', tw2(t, F(23).t0));
    if (t > F(25).t0) G.telop(g, 'los 4 anteriores sacan blanco', 540, 290, 42, '#fff', tw2(t, F(25).t0 + .3));
    const fr = [[4, 5], [3, 4], [2, 3], [1, 2]], tF = ['cuatro', 'tres', 'dos', 'un'].map((w, k) => palabra(w, F(26).t0 - .1 + k * .3)), tc = F(27).t0 - .2;
    fr.forEach(([n, d], k) => { const x = 150 + k * 210; G.fraccion(g, x, 520, n, d, 86, tw2(t, tF[k], .3), { tachaN: k > 0 ? tw2(t, tc + k * .12, .3) : 0, tachaD: k < 3 ? tw2(t, tc + (k + 1) * .12, .3) : 0 }); if (k < 3 && t > tF[k + 1] - .1) G.telop(g, '×', x + 105, 520, 70, '#fff', 1, { pop: false }); });
    if (t > F(27).t0) { G.telop(g, '=', 600, 690, 80, '#fff', 1, { pop: false }); G.fraccion(g, 720, 690, 1, 5, 86, tw2(t, F(27).t0 + .3), { col: '#FFD23F' }); G.rafaga(g, 720, 690, 110, '#FFD23F', clamp((t - F(27).t0 - .3) / .5)); } }
  // 5 · PASO 3: el primero contra el último → empate
  if (t > F(28).t0 - .1 && t < F(31).t0 + .1) { G.telop(g, 'RONDA 3 · comparamos', 540, 190, 56, '#fff', tw2(t, F(28).t0));
    G.frijol(g, 300, 800, 1.5, CONC[0][0], { t, nombre: '1.º turno', pelo: '#1b1420' }); G.frijol(g, 780, 800, 1.5, CONC[4][0], { t, fase: .5, nombre: 'Camilo · 5.º', pelo: '#1b1420' });
    G.fraccion(g, 300, 400, 1, 5, 96, tw2(t, palabra('quinto', F(30).t0) - .1), { col: '#FFD23F' }); G.fraccion(g, 780, 400, 1, 5, 96, tw2(t, palabra('tambien', F(30).t0) - .2), { col: '#FFD23F' });
    if (t > F(30).t1 - .2) G.telop(g, '¡EMPATE!', 540, 560, 110, '#FF8FB8', tw2(t, F(30).t1 - .2), { rot: -.06 }); }
  // 6 · el giro: la empanada por el primer turno · «NO» · pura suerte: 1 entre 5
  if (t > tTurno1 - .1 && t < F(41).t0) {
    G.telop(g, 'RONDA EXTRA · ¿cambio de turno?', 540, 190, 50, '#fff', tw2(t, tTurno1 + .2));
    G.frijol(g, 300, 800, 1.4, CONC[4][0], { t, nombre: 'Camilo', pelo: '#1b1420', brazos: t > F(37).t0 + 3.4 ? 'arriba' : null, boca: t > F(37).t0 + 3.4 ? 'abierta' : null });
    G.frijol(g, 780, 800, 1.4, CONC[0][0], { t, fase: .5, nombre: 'Valery', pelo: '#1b1420', boca: t > F(40).t0 ? 'abierta' : null });
    if (t > F(35).t0 && t < F(37).t0) G.tarjeta(g, 540, 420, 330, 110, tw2(t, F(35).t0 + .3), gg => { gg.font = '700 40px Fredoka'; gg.fillStyle = G.TINTA; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.fillText('1 empanada', 0, 2); }, { col: '#FFD23F' });
    if (t > F(36).t0 && t < F(37).t0) G.telop(g, '¡NO!', 540, 560, 130, '#F2545B', tw2(t, F(36).t0 + .2), { rot: .05 });
    if (t > F(38).t0) { G.telop(g, 'pura suerte', 540, 380, 64, '#fff', tw2(t, F(38).t0)); G.fraccion(g, 540, 540, 1, 5, 90, tw2(t, palabra('uno', F(39).t0) - .1), { col: '#FFD23F' }); }
    if (t > F(40).t0) G.telop(g, '¡ahora Valery quiere la empanada!', 540, 290, 40, '#fff', tw2(t, F(40).t0 + .3)); }
  // 7 · la respuesta: el botón C gana; A, B y D fallan
  if (t > F(41).t0 - .1) { G.telop(g, 'RESPUESTA', 330, 190, 70, '#FFD23F', tw2(t, F(41).t0));
    const RZ = { A: ['A ciegas: los papeles son iguales y doblados', F(43).t0], B: ['El marcado también llega intacto al último', F(45).t0], D: ['El último es el marcado solo 1 de cada 5 veces', F(47).t0] };
    OPC.forEach(([l, txt], i) => { const ok = l === 'C', r = RZ[l], fallo = r && t > r[1]; G.boton(g, 70, 330 + i * 140, 940, l, fallo ? r[0] : txt.replace('\n', ' '), 1, { size: fallo ? 30 : 31, col: ok && t > F(41).t0 + .6 ? '#7BD389' : fallo ? '#FFD1D3' : G.CREMA, colL: ok ? '#2e9e4f' : fallo ? '#F2545B' : '#8a8a8a' }); });
    if (t > F(41).t0 + .6) { G.rafaga(g, 900, 200, 80, '#FFD23F', clamp((t - F(41).t0 - .6) / .5)); G.telop(g, '¡CORRECTO!', 900, 200, 46, '#FF8FB8', tw2(t, F(41).t0 + .6), { rot: -.08 }); } }
});
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load('40px Anton'), document.fonts.load('700 40px Fredoka'), document.fonts.load('600 40px Fredoka')]));

finish({
  EN, tOut: F(48).t0,
  tema: 'Probabilidad de eventos',
  portada: { bg0: '#fff3c4', bg1: '#e3f4fb', tema1: 'Probabilidad', tema2: 'de eventos', historieta: 'El último papel',
    gancho1: '¿El último tiene', gancho2: 'menos suerte?', pregunta: 'RETO 12 · PREGUNTA 06', viva: { dir: 'caja', sello: '¡VIAJA!' } },
});
