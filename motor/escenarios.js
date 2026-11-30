/* =====================================================================
   escenarios.js · Escenografía AlexRMate 2.0 (se carga después de engine.js)

   Piezas de fondo con el mismo lenguaje del personaje 2.0: «papel recortado
   con volumen». Cada pieza tiene base, sombra y luz según UNA dirección de
   sol compartida (luzEscena), perspectiva atmosférica (lo lejano se aclara y
   se enfría), detalle que crece hacia el primer plano y movimiento propio
   (viento, nubes, aves, lluvia, burbujas) como función de t.

   Uso (todo vive dentro de «Escena» para no chocar con nombres de los videos):
         const E = Escena; E.luzEscena({ sol: [820, 110], hora: 'dia' });
         const u1 = E.cielo(g, {...}), u2 = E.cordillera(g, {...});
         CUSTOM.push(t => { u1(t); u2(t); });
   Todas devuelven una función upd(t) (algunas no hacen nada) y no usan
   Math.random: todo sale de semillas.
   ===================================================================== */

const Escena = (() => {
const rampaSuave = (t, a, b, c, d) => (t <= a || t >= d) ? 0 : t < b ? smooth((t - a) / (b - a)) : t <= c ? 1 : smooth((d - t) / (d - c));
/* ---------------- luz compartida y color ---------------- */
const ESC = { sol: [820, 110], hora: 'dia', luz: '#fff3d6', sombra: '#3b3150', aire: '#cfe3f2', viento: () => 0 };
const HORAS = {
  dia:      { cielo: ['#8fc3ea', '#bfe0f6', '#f3f5ee'], luz: '#fff3d6', sombra: '#3b3150', aire: '#d6e7f3', sol: '#fff1c2', tinte: '#ffffff', k: 0 },
  amanecer: { cielo: ['#9fb2dd', '#f2c6c0', '#fde3c6'], luz: '#ffe2c2', sombra: '#4a3858', aire: '#f0d9d6', sol: '#ffe0a8', tinte: '#f6c9b8', k: .35 },
  tarde:    { cielo: ['#7fa5d8', '#f4b48c', '#fbdcb8'], luz: '#ffd9a8', sombra: '#4a3350', aire: '#efcdb8', sol: '#ffd27a', tinte: '#f7c49a', k: .38 },
  nublado:  { cielo: ['#a9b8c8', '#c9d3dc', '#e6e9ea'], luz: '#f2f2ee', sombra: '#3f4555', aire: '#d5dbe0', sol: '#f7f3e6', tinte: '#b9c4d0', k: .5 },
  noche:    { cielo: ['#1f2a4f', '#33406e', '#55608c'], luz: '#c9d6ff', sombra: '#141a33', aire: '#46507a', sol: '#f3efd8', tinte: '#4a5794', k: .9 },
};
function luzEscena(o = {}) { Object.assign(ESC, o); const H = HORAS[ESC.hora] || HORAS.dia; ESC.luz = o.luz || H.luz; ESC.sombra = o.sombra || H.sombra; ESC.aire = o.aire || H.aire; ESC.pal = H; return ESC; }
luzEscena();
const tono = (c, k) => k >= 0 ? mixc(c, ESC.luz, k) : mixc(c, ESC.sombra, -k);   // k>0 aclara hacia la luz, k<0 oscurece hacia la sombra
const lejania = (c, k) => mixc(c, ESC.aire, k);                                   // perspectiva atmosférica
const ladoSol = x => Math.sign(ESC.sol[0] - x) || 1;                               // +1: el sol está a la derecha del objeto
const f1 = v => v.toFixed(1);
const polyD = pts => 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L') + ' Z';
function suaveD(pts, cerrar = true) {   // Catmull-Rom
  const n = pts.length; if (n < 3) return polyD(pts);
  const P = i => cerrar ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`; const m = cerrar ? n : n - 1;
  for (let i = 0; i < m; i++) { const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`; }
  return d + (cerrar ? ' Z' : '');
}
/* ruido suave 1D con semilla y fbm; 'cresta' da picos afilados de montaña */
function ruido1(x, sd = 0) { const i = Math.floor(x), f = x - i, a = hash(i * 1.37 + sd * 17.1), b = hash((i + 1) * 1.37 + sd * 17.1), u = f * f * (3 - 2 * f); return a + (b - a) * u; }
function fbm1(x, sd = 0, oct = 5, cresta = false) { let v = 0, amp = .5, fr = 1, tot = 0; for (let o = 0; o < oct; o++) { let n = ruido1(x * fr, sd + o * 7.7); if (cresta) n = 1 - Math.abs(n * 2 - 1); v += n * amp; tot += amp; amp *= .5; fr *= 2.03; } return v / tot; }
let ESC_ID = 0;
const uid = p => (p || 'e') + (ESC_ID++);
function defsDe(g) { let sv = g; while (sv && sv.tagName !== 'svg') sv = sv.parentNode; let d = sv.querySelector(':scope > defs'); if (!d) { d = s('defs', {}); sv.insertBefore(d, sv.firstChild); } return d; }
function degradado(g, stops, o = {}) { const id = uid('gr'), gr = s(o.radial ? 'radialGradient' : 'linearGradient', Object.assign({ id }, o.radial ? { cx: o.cx ?? .5, cy: o.cy ?? .5, r: o.r ?? .5, fx: o.fx ?? o.cx ?? .5, fy: o.fy ?? o.cy ?? .5 } : { x1: o.x1 ?? 0, y1: o.y1 ?? 0, x2: o.x2 ?? 0, y2: o.y2 ?? 1 }), defsDe(g));
  stops.forEach(([of, c, op]) => s('stop', { offset: of, 'stop-color': c, 'stop-opacity': op ?? 1 }, gr)); return `url(#${id})`; }
const nada = () => {};

/* ============================== CIELO ============================== */
/* cielo(g, {w, h, horizonte, nubes, cirros, rayos, estrellas, semilla, velocidad}) → upd(t)
   Degradado de la hora, sol con halo y rayos suaves, bruma en el horizonte y nubes con volumen
   (base en sombra, cúmulos iluminados del lado del sol, base plana) que se desplazan con el viento. */
function cielo(g, o = {}) {
  const W = o.w ?? 1010, H = o.h ?? 720, hz = o.horizonte ?? 420, P = ESC.pal, sd = o.semilla ?? 3, R = rng(sd);
  const G = s('g', {}, g);
  s('rect', { x: -400, y: -400, width: W + 800, height: hz + 700, fill: degradado(G, [[0, P.cielo[0]], [.62, P.cielo[1]], [1, P.cielo[2]]]) }, G);
  // estrellas (noche)
  const est = s('g', { opacity: ESC.hora === 'noche' ? 1 : 0 }, G), estE = [];
  if (ESC.hora === 'noche') for (let i = 0; i < 140; i++) estE.push(s('circle', { cx: R() * W, cy: R() * hz * .8, r: .5 + R() * 1.4, fill: '#fffbe8' }, est));
  // sol (o luna) con halo y rayos
  const [sx, sy] = ESC.sol, solG = s('g', {}, G);
  s('circle', { cx: sx, cy: sy, r: 260, fill: degradado(G, [[0, P.sol, .55], [.25, P.sol, .18], [1, P.sol, 0]], { radial: true }) }, solG);
  const rayos = s('g', { opacity: o.rayos ? .07 : 0 }, solG);
  for (let i = 0; i < 12; i++) { const a = i / 14 * Math.PI * 2 + R() * .2, l = 150 + R() * 160, w = .05 + R() * .05;
    s('path', { d: polyD([[sx, sy], [sx + Math.cos(a - w) * l, sy + Math.sin(a - w) * l], [sx + Math.cos(a + w) * l, sy + Math.sin(a + w) * l]]), fill: P.sol }, rayos); }
  s('circle', { cx: sx, cy: sy, r: ESC.hora === 'noche' ? 26 : 38, fill: degradado(G, [[0, '#ffffff'], [.6, P.sol], [1, mixc(P.sol, '#f2b45a', .35)]], { radial: true }) }, solG);
  if (ESC.hora === 'noche') s('circle', { cx: sx + 10, cy: sy - 6, r: 22, fill: P.cielo[0], opacity: .9 }, solG);
  // cirros (vetas altas, muy suaves)
  const cir = s('g', { opacity: o.cirros === false ? 0 : .42 }, G);
  for (let i = 0; i < (o.cirros ?? 5); i++) { const x = R() * W, y = 40 + R() * hz * .35, l = 120 + R() * 220; let d = `M${f1(x)} ${f1(y)}`; for (let k = 1; k <= 6; k++) d += ` L${f1(x + l * k / 6)} ${f1(y - Math.sin(k * .9 + i) * 4 - k * 1.5)}`;
    s('path', { d, fill: 'none', stroke: '#ffffff', 'stroke-width': 2 + R() * 3, 'stroke-linecap': 'round', opacity: .5 + R() * .5 }, cir); }
  // nubes: cúmulos con volumen (base en sombra, cuerpo con degradado hacia el sol, brillos), más pequeñas cerca del horizonte
  const nubes = [], NN = o.nubes ?? 5;
  for (let i = 0; i < NN; i++) {
    const lejos = Math.pow(R(), .8), esc = .32 + (1 - lejos) * .62, y = 70 + lejos * (hz * .62), x = R() * (W + 300) - 150, ng = s('g', {}, G);
    const ancho = (150 + R() * 170) * esc, n = 12 + Math.floor(R() * 7), lado = ladoSol(x), puffs = [];
    for (let k = 0; k < n; k++) { const u = R(), cx = (u - .5) * ancho, dome = Math.sin(u * Math.PI), r = (12 + dome * 30 + R() * 12) * esc; puffs.push([cx, -r * .45 - dome * 26 * esc * (.6 + R() * .6), r]); }
    puffs.sort((a, b) => a[1] - b[1]);
    const sombra = lejania(mixc(P.cielo[1], ESC.sombra, .22), lejos * .5), medio = lejania(mixc('#ffffff', P.cielo[1], .28), lejos * .4);
    const blanco = ESC.hora === 'noche' ? '#7d86b0' : '#ffffff', grad = degradado(G, [[0, blanco], [.55, mixc(blanco, '#fbfcff', ESC.hora === 'noche' ? 0 : 1)], [1, ESC.hora === 'noche' ? '#4c5788' : medio]], { radial: true, cx: .5 + lado * .18, cy: .3, r: .7 });
    const id = uid('cn'), cp = s('clipPath', { id }, defsDe(G)); s('rect', { x: -ancho, y: -400, width: ancho * 2, height: 400 + 3 * esc }, cp);
    const cuerpoG = s('g', { 'clip-path': `url(#${id})` }, ng);
    puffs.forEach(([cx, cy, r]) => s('circle', { cx: f1(cx - lado * r * .12), cy: f1(cy + r * .22), r: f1(r), fill: sombra }, cuerpoG));
    puffs.forEach(([cx, cy, r]) => s('circle', { cx: f1(cx + lado * r * .1), cy: f1(cy - r * .08), r: f1(r * .9), fill: grad }, cuerpoG));
    puffs.slice(0, Math.ceil(n * .35)).forEach(([cx, cy, r]) => s('circle', { cx: f1(cx + lado * r * .3), cy: f1(cy - r * .35), r: f1(r * .42), fill: blanco, opacity: .7 }, cuerpoG));
    s('ellipse', { cx: 0, cy: f1(2 * esc), rx: f1(ancho * .5), ry: f1(3 * esc), fill: sombra, opacity: .35 }, ng);
    ng.setAttribute('opacity', (.7 + (1 - lejos) * .3).toFixed(2));
    nubes.push({ ng, x, y, v: (5 + (1 - lejos) * 12) * (o.velocidad ?? 1), ancho });
  }
  // bruma del horizonte
  s('rect', { x: -400, y: hz - 160, width: W + 800, height: 200, fill: degradado(G, [[0, P.cielo[2], 0], [1, P.cielo[2], .85]]) }, G);
  return t => {
    for (const n of nubes) { let x = n.x + n.v * t; const span = W + n.ancho + 300; x = ((x + n.ancho + 150) % span + span) % span - n.ancho - 150; T(n.ng, `translate(${f1(x)} ${f1(n.y)})`); }
    rayos.setAttribute('transform', `rotate(${f1(t * 1.5)} ${sx} ${sy})`);
    if (estE.length) estE.forEach((e, i) => e.setAttribute('opacity', (.5 + .5 * Math.sin(t * 2 + i)).toFixed(2)));
  };
}

/* ============================== MONTAÑAS ============================== */
/* cordillera(g, {capas:[{base, alto, color, detalle, nieve, estratos, vegetacion}], semilla, w, parallax}) → upd(t, camX)
   Crestas con ruido de picos, caras al sol y caras en sombra divididas por estribaciones, cárcavas de erosión,
   estratos (desierto), nieve en las cumbres y perspectiva atmosférica de la capa lejana a la cercana. */
function cordillera(g, o = {}) {
  const W = o.w ?? 1010, sd = o.semilla ?? 5, capas = o.capas || [
    { base: 400, alto: 190, color: '#b9a3b6', lejania: .55 },
    { base: 430, alto: 150, color: '#b48a7e', lejania: .3, estratos: true },
    { base: 470, alto: 110, color: '#a9765f', lejania: .1, estratos: true, detalle: true }];
  const grupos = [];
  capas.forEach((c, ci) => {
    const G = s('g', {}, g), R = rng(sd + ci * 31), x0 = -260, x1 = W + 260, paso = 6;
    const esc = c.escala ?? (1 / (1.6 + ci * .9));
    const oct = c.octavas ?? (5 - ci), cima = x => c.base - c.alto * Math.pow(fbm1(x * esc * .012 + ci * 40, sd + ci, Math.max(2, oct), !c.suave), c.suave ? 1.2 : 1.6);
    const pts = []; for (let x = x0; x <= x1; x += paso) pts.push([x, cima(x)]);
    const col = lejania(c.color, c.lejania ?? 0), colS = lejania(tono(c.color, -.28), (c.lejania ?? 0) * .9), colL = lejania(tono(c.color, .22), (c.lejania ?? 0));
    const fondo = c.base + 220;
    const topY = Math.min(...pts.map(p => p[1]));
    s('path', { d: polyD([[x0, fondo], ...pts, [x1, fondo]]), fill: degradado(G, [[0, lejania(tono(c.color, .12), c.lejania ?? 0)], [.55, col], [1, lejania(tono(c.color, -.12), (c.lejania ?? 0) * .8)]], { y1: 0, y2: 1 }) }, G);
    // picos y valles para dividir caras
    const pk = []; for (let i = 2; i < pts.length - 2; i++) { const y = pts[i][1]; if (y < pts[i - 1][1] && y < pts[i + 1][1] && y < pts[i - 2][1] && y < pts[i + 2][1]) pk.push(i); }
    const vl = []; for (let i = 2; i < pts.length - 2; i++) { const y = pts[i][1]; if (y > pts[i - 1][1] && y > pts[i + 1][1]) vl.push(i); }
    const somb = s('g', {}, G), luz = s('g', {}, G);
    pk.forEach(i => {
      const [px, py] = pts[i], ls = ladoSol(px);
      // estribación: curva desde el pico hacia la base, inclinada lejos del sol
      const hb = c.base + 40 - py, dx = (R() - .3) * 30 * -ls, spur = []; for (let k = 0; k <= 8; k++) { const u = k / 8; spur.push([px + dx * u + Math.sin(u * 5 + i) * 4, py + hb * u]); }
      // cara de sombra: entre el pico y el valle del lado contrario al sol
      const vIdx = ls > 0 ? (vl.filter(v => v < i).pop() ?? Math.max(0, i - 12)) : (vl.find(v => v > i) ?? Math.min(pts.length - 1, i + 12));
      const arco = ls > 0 ? pts.slice(vIdx, i + 1) : pts.slice(i, vIdx + 1).reverse();
      const pie = [arco[0][0] + dx * .6, c.base + 40];
      s('path', { d: suaveD([...arco, ...spur.slice(1), pie], true), fill: colS, opacity: .62 }, somb);
      // luz rasante en el filo del lado del sol
      const lado2 = ls > 0 ? pts.slice(i, Math.min(pts.length, i + 5)) : pts.slice(Math.max(0, i - 4), i + 1);
      s('path', { d: 'M' + lado2.map(p => f1(p[0]) + ' ' + f1(p[1] + 1.2)).join(' L'), fill: 'none', stroke: colL, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .8 }, luz);
      // cárcavas de erosión: surcos que se afinan y se ramifican (solo en capas cercanas)
      const ncar = c.detalle ? 2 : (ci === 0 ? 0 : 1);
      for (let k = 0; k < ncar; k++) { let x2 = px + (R() - .5) * 50, y2 = cima(x2) + 5 + R() * 8; const l = Math.min(hb * .7, 40 + R() * 60), w0 = c.detalle ? 3 : 2;
        const L1 = [], R1 = []; let ang = (R() - .5) * .5;
        for (let q = 0; q <= 8; q++) { const u = q / 8, w = w0 * (1 - u * .85); ang += (R() - .5) * .25; const xx = x2 + Math.sin(ang) * l * u, yy = y2 + l * u; L1.push([xx - w, yy]); R1.push([xx + w * .4, yy]); }
        s('path', { d: polyD([...L1, ...R1.reverse()]), fill: colS, opacity: .5 }, somb); }
      // nieve en las cumbres altas
      if (c.nieve && py < c.base - c.alto * .7) { const nv = []; const lim = py + 14 + R() * 10; for (let q = -5; q <= 5; q++) { const xx = px + q * 6; const yy = cima(xx); if (yy < lim) nv.push([xx, yy - 1]); }
        if (nv.length > 2) { const fondoN = nv.slice().reverse().map(([xx, yy], q) => [xx, Math.min(lim, yy + 6 + (q % 2) * 7)]); s('path', { d: suaveD([...nv, ...fondoN], true), fill: lejania('#f7f9ff', (c.lejania ?? 0) * .5) }, luz); } }
    });
    // estratos de roca sedimentaria (desierto): bandas onduladas muy tenues
    if (c.estratos) { const est = s('g', { opacity: .22 }, G); for (let k = 0; k < 7; k++) { const yb = c.base - c.alto * (.15 + k * .1); let d = `M${x0} ${f1(yb)}`; for (let x = x0; x <= x1; x += 20) d += ` L${x} ${f1(yb + Math.sin(x * .013 + k) * 5 + fbm1(x * .02, k) * 6)}`;
      s('path', { d, fill: 'none', stroke: k % 2 ? colS : colL, 'stroke-width': 2 + (k % 3), opacity: .8 }, est); }
      const cp = uid('cm'), cl = s('clipPath', { id: cp }, defsDe(G)); s('path', { d: polyD([[x0, fondo], ...pts, [x1, fondo]]) }, cl); est.setAttribute('clip-path', `url(#${cp})`); }
    // parcelas (mosaico de potreros y cultivos de ladera andina) con setos
    if (c.parcelas) { const pg = s('g', {}, G), cp2 = uid('cp'), cl2 = s('clipPath', { id: cp2 }, defsDe(G)); s('path', { d: polyD([[x0, fondo], ...pts, [x1, fondo]]) }, cl2); pg.setAttribute('clip-path', `url(#${cp2})`);
      const tonos = c.tonosParcela || ['#8fb35a', '#a7bf62', '#6f9a4c', '#b9b06a', '#7fa860', '#c2a96a'];
      for (let k = 0; k < (c.parcelas === true ? 26 : c.parcelas); k++) { const px = x0 + R() * (x1 - x0), py = cima(px) + 10 + R() * (c.base + 40 - cima(px)), w = 50 + R() * 90, h = 14 + R() * 22, sk = (R() - .5) * 30;
        const quad = [[px, py], [px + w, py + sk * .2], [px + w + sk, py + h], [px + sk, py + h + sk * .2]];
        s('path', { d: polyD(quad), fill: lejania(tonos[k % tonos.length], (c.lejania ?? 0) + .05), opacity: .75 }, pg);
        s('path', { d: polyD(quad), fill: 'none', stroke: lejania(tono('#3f6b3c', -.2), c.lejania ?? 0), 'stroke-width': 1.6, opacity: .45 }, pg); } }
    // bosquecitos: racimos de árboles (copa en sombra y copa al sol) en las capas verdes
    if (c.arboles) { const ag = s('g', {}, G), cv = c.colorVeg || '#3f6b3c';
      for (let k = 0; k < (c.arboles === true ? 22 : c.arboles); k++) { const ax = x0 + R() * (x1 - x0), ay = cima(ax) + 14 + R() * (c.base + 20 - cima(ax)), n2 = 3 + Math.floor(R() * 6);
        for (let q = 0; q < n2; q++) { const tx = ax + (R() - .5) * 26, ty = ay + (R() - .5) * 8, r = 4 + R() * 5, ls2 = ladoSol(tx);
          s('ellipse', { cx: f1(tx), cy: f1(ty), rx: f1(r), ry: f1(r * 1.1), fill: lejania(tono(cv, -.2), c.lejania ?? 0) }, ag);
          s('ellipse', { cx: f1(tx + ls2 * r * .3), cy: f1(ty - r * .35), rx: f1(r * .6), ry: f1(r * .6), fill: lejania(tono(cv, .25), c.lejania ?? 0) }, ag); } } }
    // vegetación rala en la capa cercana (arbustos de puna, piedras)
    if (c.vegetacion) { const vg = s('g', {}, G); for (let k = 0; k < (c.vegetacion === true ? 40 : c.vegetacion); k++) { const x = x0 + R() * (x1 - x0), y = cima(x) + 8 + R() * (c.base + 30 - cima(x)); const r = 2 + R() * 4;
      s('ellipse', { cx: f1(x), cy: f1(y), rx: f1(r * 1.4), ry: f1(r), fill: lejania(tono(c.colorVeg || '#7d8a52', -.1), c.lejania ?? 0), opacity: .85 }, vg);
      s('ellipse', { cx: f1(x + ladoSol(x) * r * .4), cy: f1(y - r * .35), rx: f1(r * .8), ry: f1(r * .5), fill: lejania(tono(c.colorVeg || '#7d8a52', .3), c.lejania ?? 0), opacity: .8 }, vg); } }
    if (ci < capas.length - 1) s('rect', { x: x0, y: c.base - 70, width: x1 - x0, height: 140, fill: degradado(G, [[0, ESC.aire, 0], [.6, ESC.aire, .45], [1, ESC.aire, 0]]) }, G);
    grupos.push([G, o.parallax ? o.parallax[ci] : .1 + ci * .15]);
  });
  return (t, camX = 0) => grupos.forEach(([G, k]) => T(G, `translate(${f1(-camX * k)} 0)`));
}

/* ============================== TERRENO ============================== */
/* dunas(g, {suelo, capas, color, semilla, w, viento}) → upd(t)
   Dunas con cresta marcada, cara al sol clara y cara de sotavento en sombra, rizos de arena,
   guijarros con sombra y arena que vuela de las crestas cuando hay viento. */
function dunas(g, o = {}) {
  const W = o.w ?? 1010, sd = o.semilla ?? 8, R = rng(sd), col = o.color ?? '#e9c48f', capas = o.capas ?? [{ base: 470, alto: 50, lejania: .35 }, { base: 520, alto: 60, lejania: .15 }];
  const G = s('g', {}, g), arena = [];
  capas.forEach((c, ci) => {
    const x0 = -200, x1 = W + 200, cre = x => c.base - c.alto * Math.pow(fbm1(x * .006 + ci * 9, sd + ci, 3), 1.3);
    const pts = []; for (let x = x0; x <= x1; x += 8) pts.push([x, cre(x)]);
    const base = lejania(col, c.lejania), sm = lejania(tono(col, -.22), c.lejania * .8), lz = lejania(tono(col, .28), c.lejania);
    s('path', { d: polyD([[x0, 900], ...pts, [x1, 900]]), fill: base }, G);
    // sotavento: solo en crestas prominentes; cara amplia y suave del lado contrario al sol
    let ult = -1e9;
    for (let i = 6; i < pts.length - 6; i++) { const [px, py] = pts[i]; if (!(py < pts[i - 1][1] && py <= pts[i + 1][1])) continue;
      const prom = Math.min(pts[i - 5][1], pts[i + 5][1]) - py; if (prom < 2.5 || px - ult < 150) continue; ult = px; const ls = ladoSol(px), w = 110 + R() * 110, d0 = 26 + R() * 16;
      const cara = [[px, py]]; for (let q = 1; q <= 6; q++) { const u = q / 6; cara.push([px - ls * w * u, py + d0 * Math.pow(u, .6) + 4 * u]); }
      cara.push([px - ls * w * 1.15, py + d0 + 30], [px - ls * w * .4, py + d0 + 22], [px + ls * 4, py + 10]);
      s('path', { d: suaveD(cara, true), fill: degradado(G, [[0, sm, .75], [1, sm, .15]], { x1: ls > 0 ? 1 : 0, x2: ls > 0 ? 0 : 1, y1: 0, y2: 0 }) }, G);
      s('path', { d: `M${f1(px - ls * 3)} ${f1(py + 1)} Q${f1(px + ls * w * .3)} ${f1(py + 3)} ${f1(px + ls * w * .75)} ${f1(py + 14)}`, fill: 'none', stroke: lz, 'stroke-width': 2.5, opacity: .65, 'stroke-linecap': 'round' }, G);
      arena.push([px, py, ls]); }
    // rizos de arena (líneas finas que siguen la ladera)
    const riz = s('g', { opacity: .35 }, G);
    for (let k = 0; k < 26; k++) { const x = x0 + R() * (x1 - x0), y = cre(x) + 10 + R() * 70, l = 40 + R() * 70; let d = `M${f1(x)} ${f1(y)}`; for (let q = 1; q <= 6; q++) d += ` L${f1(x + l * q / 6)} ${f1(y + Math.sin(q * 1.3 + k) * 2.2 + q * .8)}`;
      s('path', { d, fill: 'none', stroke: R() > .5 ? sm : lz, 'stroke-width': 1.3, 'stroke-linecap': 'round' }, riz); }
  });
  const polvo = s('g', {}, G), granos = [];
  arena.slice(0, 10).forEach(([x, y, ls], i) => { for (let k = 0; k < 6; k++) granos.push([s('circle', { r: .8 + (k % 3) * .5, fill: tono(col, .2), opacity: 0 }, polvo), x, y, ls, i * 1.7 + k * .37]); });
  return t => { const v = Math.abs((o.viento || ESC.viento)(t)); granos.forEach(([e, x, y, ls, ph]) => { const u = ((t * 1.3 + ph) % 1.6) / 1.6; e.setAttribute('cx', f1(x - ls * u * 50)); e.setAttribute('cy', f1(y - Math.sin(u * Math.PI) * 10 + u * 8)); e.setAttribute('opacity', f1(clamp(v / 150) * (1 - u) * .8)); }); };
}

/* terreno(g, {suelo, tipo:'arena'|'tierra'|'pasto'|'grava', x0, x1, fondo, semilla, densidad}) → upd(t)
   Franja de suelo con textura que crece hacia el primer plano: terrones o guijarros con luz y sombra,
   matas de pasto que se mecen con el viento y borde oscuro bajo el horizonte. */
function terreno(g, o = {}) {
  const sd = o.semilla ?? 11, R = rng(sd), suelo = o.suelo || (() => 560), x0 = o.x0 ?? -150, x1 = o.x1 ?? 1160, fondo = o.fondo ?? 760, tipo = o.tipo ?? 'tierra';
  const colores = { arena: '#ecc993', tierra: '#9c6b47', pasto: '#7ea152', grava: '#b7ab98' }, col = o.color ?? colores[tipo];
  const G = s('g', {}, g), pts = []; for (let x = x0; x <= x1; x += 8) pts.push([x, suelo(x)]);
  s('path', { d: polyD([[x0, fondo], ...pts, [x1, fondo]]), fill: degradado(G, [[0, tono(col, .08)], [.5, col], [1, tono(col, -.18)]]) }, G);
  s('path', { d: 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1] + 1.5)).join(' L'), fill: 'none', stroke: tono(col, -.3), 'stroke-width': 2.5, opacity: .5 }, G);
  { const parches = s('g', {}, G); for (let k = 0; k < 14; k++) { const x = x0 + R() * (x1 - x0), y = suelo(x) + 20 + R() * (fondo - suelo(x) - 20), rx = 80 + R() * 160;
      s('ellipse', { cx: f1(x), cy: f1(y), rx: f1(rx), ry: f1(rx * .14), fill: tono(col, R() > .5 ? .14 : -.14), opacity: .35 }, parches); }
    if (tipo === 'arena') for (let k = 0; k < 30; k++) { const x = x0 + R() * (x1 - x0), y = suelo(x) + 12 + Math.pow(R(), .8) * (fondo - suelo(x) - 12), l = 50 + R() * 90, a = 1 + (y - suelo(x)) / 60; let d = `M${f1(x)} ${f1(y)}`;
      for (let q = 1; q <= 8; q++) d += ` L${f1(x + l * q / 8)} ${f1(y + Math.sin(q * .8 + k) * .8 * a)}`; s('path', { d, fill: 'none', stroke: tono(col, R() > .5 ? -.2 : .22), 'stroke-width': .7 + a * .4, opacity: .28, 'stroke-linecap': 'round' }, parches); } }
  const det = s('g', {}, G), matas = [], n = o.densidad ?? 160;
  for (let k = 0; k < n; k++) {
    const x = x0 + R() * (x1 - x0), prof = Math.pow(R(), .7), y = suelo(x) + 6 + prof * (fondo - suelo(x) - 10), esc = .5 + prof * 1.4, ls = ladoSol(x);
    if (tipo === 'pasto' || (tipo === 'tierra' && R() < .35)) {
      const mg = s('g', {}, det), hojas = 4 + Math.floor(R() * 5), verde = tipo === 'pasto' ? col : '#86a35a';
      for (let q = 0; q < hojas; q++) { const a = (q / (hojas - 1) - .5) * 1.1 + (R() - .5) * .3, l = (8 + R() * 9) * esc;
        s('path', { d: `M${f1(-1.5 * esc)} 0 Q${f1(Math.sin(a) * l * .4)} ${f1(-l * .6)} ${f1(Math.sin(a) * l)} ${f1(-l)} Q${f1(Math.sin(a) * l * .4 + 1)} ${f1(-l * .55)} ${f1(1.5 * esc)} 0 Z`, fill: q % 2 ? tono(verde, -.18) : tono(verde, .12) }, mg); }
      T(mg, `translate(${f1(x)} ${f1(y)})`); matas.push([mg, x, y, R() * 6]);
    } else {
      const r = (1.6 + R() * 3.2) * esc, c2 = tipo === 'grava' ? mixc(col, R() > .5 ? '#8f8778' : '#d8d0c2', .5) : tono(col, (R() - .5) * .3);
      s('ellipse', { cx: f1(x + 1), cy: f1(y + r * .45), rx: f1(r * 1.3), ry: f1(r * .45), fill: tono(col, -.35), opacity: .35 }, det);
      s('ellipse', { cx: f1(x), cy: f1(y), rx: f1(r * 1.15), ry: f1(r * .75), fill: c2 }, det);
      s('ellipse', { cx: f1(x + ls * r * .3), cy: f1(y - r * .25), rx: f1(r * .55), ry: f1(r * .32), fill: tono(c2, .3), opacity: .9 }, det);
    }
  }
  return t => { if (!matas.length) return; const vw = (o.viento || ESC.viento)(t); matas.forEach(([mg, x, y, ph]) => { const a = Math.sin(t * 2.2 + ph + x * .01) * 4 + vw * .03; T(mg, `translate(${f1(x)} ${f1(y)}) skewX(${f1(-a)})`); }); };
}

/* rocas(g, [{x, y, r, alto}], {color, semilla}) → nada · roca facetada: cima al sol, flanco en sombra, grietas y sombra de contacto */
function rocas(g, lista, o = {}) {
  const R = rng(o.semilla ?? 21), col = o.color ?? '#a28b74', G = s('g', {}, g);
  lista.forEach(({ x, y, r, alto }) => {
    const h = alto ?? r * .8, ls = ladoSol(x), n = 9, pts = [];
    for (let k = 0; k <= n; k++) { const a = Math.PI + k / n * Math.PI, rr = r * (.8 + R() * .35); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * h * (.75 + R() * .4)]); }
    s('ellipse', { cx: f1(x - ls * r * .25), cy: f1(y + 2), rx: f1(r * 1.25), ry: f1(r * .18), fill: tono(col, -.5), opacity: .35 }, G);
    s('path', { d: polyD(pts), fill: col }, G);
    const top = pts.reduce((a, b) => b[1] < a[1] ? b : a); const cara = ls > 0 ? pts.filter(p => p[0] <= top[0]) : pts.filter(p => p[0] >= top[0]);
    s('path', { d: polyD([...cara, [top[0] - ls * r * .1, y]]), fill: tono(col, -.3), opacity: .85 }, G);
    s('path', { d: polyD([top, [top[0] + ls * r * .55, top[1] + h * .25], [top[0] + ls * r * .2, top[1] + h * .45]]), fill: tono(col, .3), opacity: .9 }, G);
    s('path', { d: `M${f1(top[0] + ls * 3)} ${f1(top[1] + h * .3)} l${f1(-ls * r * .2)} ${f1(h * .25)} l${f1(ls * r * .08)} ${f1(h * .2)}`, fill: 'none', stroke: tono(col, -.45), 'stroke-width': 1.3, opacity: .7 }, G);
    s('path', { d: polyD(pts), fill: 'none', stroke: tono(col, -.5), 'stroke-width': 1.6, 'stroke-linejoin': 'round', opacity: .8 }, G);
  });
  return nada;
}

/* ============================== CLIMA Y VIDA ============================== */
/* lluvia(g, {intensidad 0–1, suelo, w, h, viento, semilla, desde, hasta}) → upd(t)
   Tres capas de gotas (lejos finas y claras, cerca gruesas), salpicaduras en el suelo y velo gris. */
function lluvia(g, o = {}) {
  const W = o.w ?? 1010, Hh = o.h ?? 720, R = rng(o.semilla ?? 13), I = o.intensidad ?? .7, suelo = o.suelo || (() => 600), G = s('g', {}, g);
  const velo = s('rect', { x: -300, y: -300, width: W + 600, height: Hh + 600, fill: '#5d6b80', opacity: 0 }, G);
  const gotas = [], N = Math.round(220 * I);
  for (let k = 0; k < N; k++) { const capa = k % 3, l = [10, 16, 26][capa], w = [.9, 1.3, 2][capa], op = [.35, .5, .7][capa];
    gotas.push([s('line', { stroke: capa === 2 ? '#e8f1ff' : '#d6e2f2', 'stroke-width': w, 'stroke-linecap': 'round', opacity: 0 }, G), R() * (W + 200) - 100, R(), [520, 720, 980][capa], l, op]); }
  const salp = []; for (let k = 0; k < Math.round(60 * I); k++) salp.push([s('path', { fill: 'none', stroke: '#e8f1ff', 'stroke-width': 1.2, opacity: 0 }, G), R() * W, R()]);
  const on = t => rampaSuave(t, o.desde ?? -1, (o.desde ?? -1) + 1.2, (o.hasta ?? 1e9) - 1.2, o.hasta ?? 1e9);
  return t => {
    const k = on(t), vx = (o.viento || ESC.viento)(t) * .4; velo.setAttribute('opacity', f1(k * .18 * I));
    gotas.forEach(([e, x, ph, v, l, op]) => { if (!k) { e.setAttribute('opacity', 0); return; } const y = ((t * v + ph * (Hh + 200)) % (Hh + 200)) - 100, xx = x + vx * (y / v) + (y / Hh) * 30 * Math.sign(vx || 1);
      e.setAttribute('x1', f1(xx)); e.setAttribute('y1', f1(y)); e.setAttribute('x2', f1(xx - (vx / v) * l - 2)); e.setAttribute('y2', f1(y + l)); e.setAttribute('opacity', f1(op * k)); });
    salp.forEach(([e, x, ph]) => { const u = (t * 2.2 + ph) % 1; if (!k || u > .35) { e.setAttribute('opacity', 0); return; } const y = suelo(x), r = 2 + u * 14;
      e.setAttribute('d', `M${f1(x - r)} ${f1(y)} Q${f1(x)} ${f1(y - r * .9)} ${f1(x + r)} ${f1(y)}`); e.setAttribute('opacity', f1((1 - u / .35) * .7 * k)); });
  };
}

/* aves(g, {n, zona:[x0,y0,x1,y1], tipo:'bandada'|'condor', semilla, color}) → upd(t)
   Aves con aleteo (alas en «M» que suben y bajan); el cóndor planea en círculos amplios con pocas batidas. */
function aves(g, o = {}) {
  const R = rng(o.semilla ?? 17), [x0, y0, x1, y1] = o.zona ?? [-100, 60, 1110, 300], G = s('g', {}, g), lista = [], cond = o.tipo === 'condor';
  const n = o.n ?? (cond ? 1 : 7), col = o.color ?? (cond ? '#2b2a30' : '#3a3a48');
  for (let k = 0; k < n; k++) { const e = s('path', { fill: col }, G); lista.push({ e, ph: R() * 10, y: y0 + R() * (y1 - y0), v: (cond ? 22 : 55) * (.8 + R() * .4), esc: cond ? 1.6 : (.5 + R() * .6), off: R() * (x1 - x0), fr: 5 + R() * 3 }); }
  return t => lista.forEach(b => {
    let x, y, ang = 0;
    if (cond) { const a = t * .12 + b.ph; x = (x0 + x1) / 2 + Math.cos(a) * (x1 - x0) * .35; y = b.y + Math.sin(a) * 30; ang = Math.cos(a) > 0 ? 1 : -1; }
    else { x = x0 + ((b.off + t * b.v) % (x1 - x0 + 200)) - 100; y = b.y + Math.sin(t * .8 + b.ph) * 12; ang = 1; }
    const aleteo = cond ? (Math.sin(t * 1.3 + b.ph) > .92 ? Math.sin(t * 9) : .15) : Math.sin(t * b.fr + b.ph), e = b.esc, h = aleteo * 6 * e;
    const span = (cond ? 22 : 11) * e;
    b.e.setAttribute('d', `M${f1(x - span)} ${f1(y - h)} Q${f1(x - span * .45)} ${f1(y - h * .3 - 2 * e)} ${f1(x)} ${f1(y + 1.5 * e)} Q${f1(x + span * .45)} ${f1(y - h * .3 - 2 * e)} ${f1(x + span)} ${f1(y - h)} Q${f1(x + span * .5)} ${f1(y - h * .1 + 1.8 * e)} ${f1(x)} ${f1(y + 3.2 * e)} Q${f1(x - span * .5)} ${f1(y - h * .1 + 1.8 * e)} ${f1(x - span)} ${f1(y - h)} Z`);
  });
}

/* ============================== VEGETACIÓN ============================== */
/* hoja(g, x, y, ang, largo, color, {foliolos, aserrada}) · hoja compuesta (como la de la mora): foliolos ovados aserrados,
   mitad en sombra según el sol, nervio central claro. Devuelve el grupo. */
function hojaCompuesta(g, x, y, ang, L, col, o = {}) {
  const G = s('g', {}, g), nf = o.foliolos ?? 3, ls = ladoSol(x);
  T(G, `translate(${f1(x)} ${f1(y)}) rotate(${f1(ang * 57.3)})`);
  s('path', { d: `M0 0 L${f1(L * .35)} 0`, stroke: tono(col, -.25), 'stroke-width': 1.2 }, G);
  const fol = (fx, fy, fa, fl) => { const pts = []; const n = 10;
    for (let k = 0; k <= n; k++) { const u = k / n, w = Math.sin(Math.PI * Math.pow(u, .8)) * fl * .32, ser = (k % 2 ? .82 : 1); pts.push([u * fl, -w * ser]); }
    for (let k = n - 1; k >= 1; k--) { const u = k / n, w = Math.sin(Math.PI * Math.pow(u, .8)) * fl * .32, ser = (k % 2 ? .82 : 1); pts.push([u * fl, w * ser]); }
    const fg = s('g', {}, G); T(fg, `translate(${f1(fx)} ${f1(fy)}) rotate(${f1(fa * 57.3)})`);
    s('path', { d: polyD(pts), fill: col }, fg);
    const mitad = pts.filter(p => p[1] * ls >= 0); s('path', { d: polyD([[0, 0], ...mitad, [fl, 0]]), fill: tono(col, -.22), opacity: .75 }, fg);
    s('path', { d: `M0 0 Q${f1(fl * .5)} ${f1(-fl * .03)} ${f1(fl * .95)} 0`, fill: 'none', stroke: tono(col, .35), 'stroke-width': .9, opacity: .9 }, fg);
    s('path', { d: polyD(pts), fill: 'none', stroke: tono(col, -.4), 'stroke-width': .7, opacity: .6 }, fg); };
  const b = L * .35;
  fol(b, 0, 0, L * .65);
  if (nf >= 3) { fol(b * .9, 0, -.75, L * .5); fol(b * .9, 0, .75, L * .5); }
  if (nf >= 5) { fol(b * .45, 0, -1.25, L * .38); fol(b * .45, 0, 1.25, L * .38); }
  return G;
}

/* arbol(g, {x, y, alto, tipo:'frondoso'|'palma'|'cactus', color, semilla}) → upd(t)
   Frondoso: tronco con corteza y ramas, copa en racimos (sombra, medio y luz hacia el sol). Palma de cera: tronco anillado
   y penacho de hojas. Cactus candelabro: brazos con costillas. Todos se mecen con el viento. */
function arbol(g, o = {}) {
  const R = rng(o.semilla ?? 23), x = o.x ?? 500, y = o.y ?? 560, H = o.alto ?? 220, tipo = o.tipo ?? 'frondoso', ls = ladoSol(x), G = s('g', {}, g), copa = s('g', {}, G);
  const corteza = o.tronco ?? '#6d4c3a';
  s('ellipse', { cx: f1(x - ls * H * .12), cy: f1(y + 2), rx: f1(H * (tipo === 'palma' ? .2 : .42)), ry: f1(H * .05), fill: tono('#6b5a4a', -.4), opacity: .3 }, G);
  if (tipo === 'frondoso') {
    const w0 = H * .09, tr = [[x - w0, y], [x - w0 * .6, y - H * .45], [x + w0 * .6, y - H * .45], [x + w0, y]];
    s('path', { d: suaveD([[x - w0 * 1.3, y + 2], [x - w0 * .8, y - H * .2], [x - w0 * .55, y - H * .48], [x + w0 * .55, y - H * .48], [x + w0 * .8, y - H * .2], [x + w0 * 1.3, y + 2]], true), fill: corteza }, G);
    s('path', { d: polyD([[x - ls * w0 * 1.2, y], [x - ls * w0 * .5, y - H * .47], [x, y - H * .47], [x - ls * w0 * .1, y]]), fill: tono(corteza, -.3), opacity: .8 }, G);
    for (let k = 0; k < 6; k++) { const yy = y - H * (.05 + R() * .4), xx = x + (R() - .5) * w0; s('path', { d: `M${f1(xx)} ${f1(yy)} q${f1((R() - .5) * 4)} ${f1(-H * .06)} ${f1((R() - .5) * 3)} ${f1(-H * .1)}`, fill: 'none', stroke: tono(corteza, -.4), 'stroke-width': 1.2, opacity: .6 }, G); }
    [[-1, .5], [1, .55], [-.6, .62], [.7, .64]].forEach(([d, h]) => s('path', { d: `M${f1(x)} ${f1(y - H * .42)} Q${f1(x + d * H * .08)} ${f1(y - H * h)} ${f1(x + d * H * .17)} ${f1(y - H * (h + .08))}`, fill: 'none', stroke: corteza, 'stroke-width': f1(w0 * .5), 'stroke-linecap': 'round' }, G));
    const verde = o.color ?? '#5f8a46', rac = [];
    for (let k = 0; k < 12; k++) { const a = R() * Math.PI * 2, rr = Math.sqrt(R()) * H * .27; rac.push([x + Math.cos(a) * rr * 1.25, y - H * .7 + Math.sin(a) * rr * .75, H * (.15 + R() * .08)]); }
    rac.sort((a, b) => a[1] - b[1]);
    const blob = (cx, cy, r, col, op = 1) => { const n = 7, pts = []; for (let q = 0; q < n; q++) { const a = q / n * Math.PI * 2, rr = r * (.8 + R() * .3); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .85]); } s('path', { d: suaveD(pts, true), fill: col, opacity: op }, copa); };
    rac.forEach(([cx, cy, r]) => blob(cx - ls * r * .12, cy + r * .12, r, tono(verde, -.32)));
    rac.forEach(([cx, cy, r]) => blob(cx + ls * r * .1, cy - r * .08, r * .82, verde));
    rac.forEach(([cx, cy, r]) => blob(cx + ls * r * .32, cy - r * .3, r * .45, tono(verde, .3), .9));
    for (let k = 0; k < 40; k++) { const [cx, cy, r] = rac[k % rac.length], a = R() * Math.PI * 2; s('ellipse', { cx: f1(cx + Math.cos(a) * r * .8), cy: f1(cy + Math.sin(a) * r * .7), rx: 2.6, ry: 1.6, fill: tono(verde, R() > .5 ? .4 : -.4), opacity: .7, transform: `rotate(${f1(R() * 180)} ${f1(cx + Math.cos(a) * r * .8)} ${f1(cy + Math.sin(a) * r * .7)})` }, copa); }
  } else if (tipo === 'palma') {
    const w0 = H * .03; let d = ''; const tronco = []; for (let k = 0; k <= 12; k++) { const u = k / 12; tronco.push([x + Math.sin(u * 2.2) * H * .03, y - H * u]); }
    s('path', { d: suaveD([...tronco.map(([a, b], k) => [a - w0 * (1.2 - k / 24), b]), ...tronco.slice().reverse().map(([a, b], k) => [a + w0 * (.7 + k / 24), b])], true), fill: o.tronco ?? '#cbbfae' }, G);
    for (let k = 1; k < 34; k++) { const [a, b] = tronco[0]; const yy = y - H * k / 34, xx = x + Math.sin(k / 34 * 2.2) * H * .03; s('path', { d: `M${f1(xx - w0)} ${f1(yy)} q${f1(w0)} 2 ${f1(w0 * 2)} 0`, fill: 'none', stroke: tono('#cbbfae', -.35), 'stroke-width': 1, opacity: .6 }, G); }
    const top = tronco[12], verde = o.color ?? '#5e8550';
    for (let k = 0; k < 11; k++) { const a = -Math.PI / 2 + (k / 10 - .5) * 3.2, l = H * (.2 + R() * .08), fg = s('g', {}, copa), pts = [];
      for (let q = 0; q <= 10; q++) { const u = q / 10; pts.push([top[0] + Math.cos(a) * l * u, top[1] + Math.sin(a) * l * u + u * u * l * .55]); }
      s('path', { d: 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L'), fill: 'none', stroke: tono(verde, -.2), 'stroke-width': 2, 'stroke-linecap': 'round' }, fg);
      for (let q = 1; q < 10; q++) { const [px, py] = pts[q], dx = pts[q + 1][0] - px, dy = pts[q + 1][1] - py, nl = Math.hypot(dx, dy) || 1, nx = -dy / nl, ny = dx / nl, fl = l * .16 * Math.sin(q / 10 * Math.PI) + 3;
        s('path', { d: `M${f1(px)} ${f1(py)} l${f1(nx * fl + dx * .5)} ${f1(ny * fl + 4)} M${f1(px)} ${f1(py)} l${f1(-nx * fl + dx * .5)} ${f1(-ny * fl + 4)}`, fill: 'none', stroke: q % 2 ? verde : tono(verde, .2), 'stroke-width': 1.8, 'stroke-linecap': 'round' }, fg); } }
  } else if (tipo === 'cactus') {
    const verde = o.color ?? '#6d8f5a', col = (cx, by, h, w) => { const pts = [[cx - w, by], [cx - w, by - h + w], [cx, by - h], [cx + w, by - h + w], [cx + w, by]];
      s('path', { d: suaveD([[cx - w, by], [cx - w * 1.02, by - h * .5], [cx - w * .9, by - h + w * .6], [cx, by - h], [cx + w * .9, by - h + w * .6], [cx + w * 1.02, by - h * .5], [cx + w, by]], true), fill: verde }, copa);
      s('path', { d: polyD([[cx - ls * w, by], [cx - ls * w, by - h + w * .7], [cx - ls * w * .3, by - h + w * .2], [cx - ls * w * .2, by]]), fill: tono(verde, -.3), opacity: .8 }, copa);
      for (let q = -2; q <= 2; q++) s('path', { d: `M${f1(cx + q * w * .38)} ${f1(by)} L${f1(cx + q * w * .34)} ${f1(by - h + w * .9)}`, stroke: tono(verde, q * ls > 0 ? .28 : -.35), 'stroke-width': 1.3, opacity: .8 }, copa);
      for (let q = 0; q < h / 6; q++) s('circle', { cx: f1(cx + (R() - .5) * w * 1.8), cy: f1(by - R() * h), r: .7, fill: '#f3ecd8', opacity: .9 }, copa); };
    const w = H * .07; col(x, y, H, w);
    [[-1, .35, .35], [1, .5, .3]].forEach(([d, h0, hh]) => { const bx = x + d * w * 2.6, by = y - H * h0; s('path', { d: `M${f1(x + d * w * .8)} ${f1(by + w * .6)} Q${f1(bx)} ${f1(by + w * .8)} ${f1(bx)} ${f1(by)}`, fill: 'none', stroke: verde, 'stroke-width': f1(w * 1.5), 'stroke-linecap': 'round' }, copa); col(bx, by, H * hh, w * .8); });
  }
  const ph = R() * 6;
  return t => { const v = (o.viento || ESC.viento)(t), a = Math.sin(t * 1.1 + ph) * (tipo === 'cactus' ? 0 : 1.2) + v * (tipo === 'palma' ? .012 : .006); T(copa, `rotate(${f1(a)} ${f1(x)} ${f1(y)})`); };
}

/* cultivoMora(g, {x0, x1, base, filas, separacion, semilla, madurez, viento}) → upd(t)
   Cultivo de mora de Castilla en espaldera: postes de madera, alambres con su catenaria, cañas arqueadas con espinas,
   hojas compuestas aserradas, racimos con frutos verdes, rojos y vino tinto con brillo, acolchado en el surco y manguera de riego.
   Las filas se alejan con perspectiva (más pequeñas, más claras y más altas). */
function cultivoMora(g, o = {}) {
  const R = rng(o.semilla ?? 29), x0 = o.x0 ?? -40, x1 = o.x1 ?? 1050, base = o.base ?? 600, nf = o.filas ?? 3, sep = o.separacion ?? 70, G = s('g', {}, g), plantas = [];
  const verde = o.color ?? '#4f7d3c', mad = o.madurez ?? .55;
  for (let f = nf - 1; f >= 0; f--) {
    const esc = 1 - f * .26, yb = base - f * sep, lej = f * .18, F = s('g', {}, G);
    // surco con acolchado
    s('path', { d: `M${x0 - 50} ${f1(yb + 6 * esc)} L${x1 + 50} ${f1(yb + 6 * esc)} L${x1 + 50} ${f1(yb + 22 * esc)} L${x0 - 50} ${f1(yb + 22 * esc)} Z`, fill: lejania('#6b4a32', lej) }, F);
    for (let k = 0; k < 60; k++) { const xx = x0 + R() * (x1 - x0); s('ellipse', { cx: f1(xx), cy: f1(yb + 8 * esc + R() * 12 * esc), rx: f1((3 + R() * 5) * esc), ry: f1(1.4 * esc), fill: lejania(R() > .5 ? '#8a6a3e' : '#5a3d28', lej), opacity: .85 }, F); }
    s('path', { d: `M${x0 - 50} ${f1(yb + 4 * esc)} L${x1 + 50} ${f1(yb + 4 * esc)}`, stroke: lejania('#20262b', lej), 'stroke-width': f1(3 * esc), opacity: .8 }, F);
    // postes y alambres
    const postes = []; for (let xx = x0; xx <= x1 + 1; xx += 170 * esc) postes.push(xx);
    const alto = 150 * esc, alambres = [.45, .8];
    alambres.forEach(h => { let d = ''; postes.forEach((px, k) => { if (!k) { d += `M${f1(px)} ${f1(yb - alto * h)}`; return; } const pm = (px + postes[k - 1]) / 2; d += ` Q${f1(pm)} ${f1(yb - alto * h + 7 * esc)} ${f1(px)} ${f1(yb - alto * h)}`; });
      s('path', { d, fill: 'none', stroke: lejania('#7d8288', lej), 'stroke-width': f1(1.2 * esc), opacity: .9 }, F); });
    // plantas
    for (let xx = x0 + 30 * esc; xx < x1; xx += (70 + R() * 20) * esc) {
      const P = s('g', {}, F), ls = ladoSol(xx);
      // masa de follaje de fondo: da la densidad del arbusto (hojas en sombra detrás de las cañas)
      for (let q = 0; q < 7; q++) { const bx = xx + (R() - .5) * 90 * esc, by = yb - (40 + R() * 90) * esc, br = (16 + R() * 14) * esc, pts = [];
        for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, rr = br * (.75 + R() * .4); pts.push([bx + Math.cos(a) * rr * 1.2, by + Math.sin(a) * rr * .8]); }
        s('path', { d: suaveD(pts, true), fill: lejania(tono(verde, -.38), lej), opacity: .95 }, P); }
      for (let c = 0; c < 6; c++) {   // cañas arqueadas
        const dir = c % 2 ? 1 : -1, h = (100 + R() * 60) * esc, w = (30 + R() * 55) * esc * dir, pts = [];
        for (let q = 0; q <= 12; q++) { const u = q / 12; pts.push([xx + w * u * u + (R() - .5) * 2, yb - h * Math.sin(u * Math.PI * .62) - u * 10 * esc]); }
        s('path', { d: suaveD(pts, false), fill: 'none', stroke: lejania('#6a4b3c', lej), 'stroke-width': f1(2.6 * esc), 'stroke-linecap': 'round' }, P);
        for (let q = 2; q < 12; q += 2) s('path', { d: `M${f1(pts[q][0])} ${f1(pts[q][1])} l${f1(2.5 * esc)} ${f1(-1.5 * esc)}`, stroke: lejania('#a37a62', lej), 'stroke-width': f1(.9 * esc) }, P);   // espinas
        for (let q = 1; q <= 12; q += 1) { if (R() < .25) continue; const [px, py] = pts[q], ang = (q % 2 ? -.5 : .5) + (dir > 0 ? -.2 : Math.PI + .2) + (R() - .5) * 1.1;
          hojaCompuesta(P, px, py, ang, (26 + R() * 10) * esc, lejania(R() > .35 ? verde : tono(verde, R() > .5 ? .18 : -.12), lej), { foliolos: R() > .5 ? 5 : 3 }); }
        // racimo al final de la caña
        const [rx, ry] = pts[12], nfru = 3 + Math.floor(R() * 4);
        for (let k = 0; k < nfru; k++) { const m = clamp(mad + (R() - .5) * .7), fc = m < .33 ? '#8fb05a' : m < .66 ? '#c23a3a' : '#3b1430', fx = rx + (R() - .5) * 14 * esc, fy = ry + 6 * esc + R() * 12 * esc, fr = 4.2 * esc;
          s('path', { d: `M${f1(rx)} ${f1(ry)} L${f1(fx)} ${f1(fy - fr)}`, stroke: lejania('#5f7a3a', lej), 'stroke-width': f1(.9 * esc) }, P);
          for (let q = 0; q < 7; q++) { const a = q / 7 * Math.PI * 2; s('circle', { cx: f1(fx + Math.cos(a) * fr * .5), cy: f1(fy + Math.sin(a) * fr * .6), r: f1(fr * .45), fill: lejania(q % 2 ? fc : tono(fc, -.15), lej) }, P); }
          s('circle', { cx: f1(fx), cy: f1(fy), r: f1(fr * .45), fill: lejania(fc, lej) }, P);
          s('circle', { cx: f1(fx + ls * fr * .3), cy: f1(fy - fr * .35), r: f1(fr * .22), fill: '#ffffff', opacity: m > .66 ? .55 : .35 }, P); }
      }
      plantas.push([P, xx, yb, R() * 6, esc]);
    }
    // postes encima de las plantas (con veta y sombra)
    postes.forEach(px => { s('rect', { x: f1(px - 4 * esc), y: f1(yb - alto - 8 * esc), width: f1(8 * esc), height: f1(alto + 14 * esc), fill: lejania('#8a6646', lej) }, F);
      s('rect', { x: f1(px - (ladoSol(px) > 0 ? 4 : -1) * esc), y: f1(yb - alto - 8 * esc), width: f1(3 * esc), height: f1(alto + 14 * esc), fill: lejania(tono('#8a6646', -.35), lej) }, F);
      s('path', { d: `M${f1(px - 4 * esc)} ${f1(yb - alto - 8 * esc)} l${f1(4 * esc)} ${f1(-4 * esc)} l${f1(4 * esc)} ${f1(4 * esc)} Z`, fill: lejania(tono('#8a6646', .2), lej) }, F); });
    if (lej > 0) s('rect', { x: x0 - 60, y: f1(yb - 200 * esc), width: x1 - x0 + 120, height: f1(230 * esc), fill: ESC.aire, opacity: f1(lej * .18) }, F);
  }
  return t => { const v = (o.viento || ESC.viento)(t); plantas.forEach(([P, x, y, ph, e]) => T(P, `rotate(${f1(Math.sin(t * 1.6 + ph) * 1.2 + v * .01)} ${f1(x)} ${f1(y)})`)); };
}

/* ============================== CONSTRUCCIONES ============================== */
/* casa(g, {x, y, ancho, alto, fondo, estilo:'campesina'|'colonial', pared, zocalo, carpinteria, semilla}) → upd(t)
   Casa andina de bahareque: muros encalados con manchas de cal, zócalo de color, techo de teja de barro en hileras,
   aleros con sombra y canecillos, corredor con pilares de madera, puerta y ventanas con marco y reja, materas con flores.
   Se ve de frente con el costado en perspectiva hacia el lado contrario al sol. */
function casa(g, o = {}) {
  const R = rng(o.semilla ?? 31), x = o.x ?? 300, y = o.y ?? 560, W = o.ancho ?? 300, H = o.alto ?? 110, D = o.fondo ?? 90, G = s('g', {}, g);
  const pared = o.pared ?? '#f2ede2', zoc = o.zocalo ?? '#3f7f6e', mad = o.carpinteria ?? '#6b3f2a', teja = o.teja ?? '#b85c3c', ls = ladoSol(x + W / 2);
  const lado = -ls, dx = lado * D * .55, dy = -D * .28;   // el costado se ve hacia el lado contrario al sol
  const xl = x, xr = x + W, cx = lado > 0 ? xr : xl;
  s('ellipse', { cx: f1(x + W / 2 + lado * 30), cy: f1(y + 4), rx: f1(W * .62), ry: 9, fill: '#3a2a20', opacity: .22 }, G);
  // costado (en sombra) y hastial
  s('path', { d: polyD([[cx, y], [cx + dx, y + dy], [cx + dx, y + dy - H], [cx, y - H]]), fill: tono(pared, -.24) }, G);
  s('path', { d: polyD([[cx, y], [cx + dx, y + dy], [cx + dx, y + dy - 18], [cx, y - 18]]), fill: tono(zoc, -.25) }, G);
  s('path', { d: polyD([[cx, y - H], [cx + dx, y + dy - H], [cx + dx * .5, y + dy * .5 - H - 52]]), fill: tono(pared, -.3) }, G);
  // fachada
  s('rect', { x: xl, y: y - H, width: W, height: H, fill: pared }, G);
  for (let k = 0; k < 14; k++) s('ellipse', { cx: f1(xl + R() * W), cy: f1(y - R() * H), rx: f1(8 + R() * 22), ry: f1(4 + R() * 10), fill: tono(pared, -.08), opacity: .35 }, G);   // manchas de cal
  s('rect', { x: xl, y: y - 18, width: W, height: 18, fill: zoc }, G);
  s('rect', { x: xl, y: y - 18, width: W, height: 2.5, fill: tono(zoc, .3) }, G);
  // puerta y ventanas
  const vano = (vx, vw, vh, vy, puerta) => { s('rect', { x: f1(vx - 4), y: f1(vy - 4), width: f1(vw + 8), height: f1(vh + 8), fill: tono(mad, .1) }, G); s('rect', { x: f1(vx), y: f1(vy), width: f1(vw), height: f1(vh), fill: puerta ? mad : '#2e2a30' }, G);
    if (puerta) { s('rect', { x: f1(vx + 4), y: f1(vy + 6), width: f1(vw / 2 - 6), height: f1(vh - 12), fill: 'none', stroke: tono(mad, -.3), 'stroke-width': 1.5 }, G); s('rect', { x: f1(vx + vw / 2 + 2), y: f1(vy + 6), width: f1(vw / 2 - 6), height: f1(vh - 12), fill: 'none', stroke: tono(mad, -.3), 'stroke-width': 1.5 }, G); s('circle', { cx: f1(vx + vw / 2 - 4), cy: f1(vy + vh * .55), r: 1.6, fill: '#d9b45a' }, G); }
    else { s('rect', { x: f1(vx), y: f1(vy), width: f1(vw), height: f1(vh * .35), fill: '#556070', opacity: .6 }, G); for (let q = 1; q < 5; q++) s('line', { x1: f1(vx + vw * q / 5), x2: f1(vx + vw * q / 5), y1: f1(vy), y2: f1(vy + vh), stroke: tono(mad, -.2), 'stroke-width': 1.6 }, G);
      s('rect', { x: f1(vx - 6), y: f1(vy + vh + 3), width: f1(vw + 12), height: 4, fill: tono(pared, -.15) }, G); }
    s('rect', { x: f1(vx + (ls > 0 ? 0 : vw - 3)), y: f1(vy), width: 3, height: f1(vh), fill: '#000', opacity: .18 }, G); };
  vano(xl + W * .44, W * .16, H * .7, y - H * .7 - 2, true);
  vano(xl + W * .12, W * .17, H * .34, y - H * .72, false); vano(xl + W * .72, W * .17, H * .34, y - H * .72, false);
  // materas con flores (geranios)
  [[xl + W * .2, '#d6455b'], [xl + W * .8, '#f0a63a']].forEach(([mx, fc]) => { s('path', { d: polyD([[mx - 9, y - 20], [mx + 9, y - 20], [mx + 7, y - 6], [mx - 7, y - 6]]), fill: '#b5643f' }, G);
    for (let q = 0; q < 9; q++) { const fx = mx + (R() - .5) * 20, fy = y - 24 - R() * 12; s('circle', { cx: f1(fx), cy: f1(fy), r: 3.5, fill: '#4f7d3c' }, G); if (q % 2) s('circle', { cx: f1(fx), cy: f1(fy - 2), r: 2.4, fill: fc }, G); } });
  // alero y techo de teja (plano frontal) con sombra proyectada en la fachada
  const ale = 18, tH = 50, tx0 = xl - ale, tx1 = xr + ale, ty = y - H;
  s('path', { d: polyD([[xl, ty], [xr, ty], [xr, ty + 16], [xl, ty + 16]]), fill: '#3a2a20', opacity: .25 }, G);
  for (let k = 0; k < Math.floor(W / 22); k++) s('rect', { x: f1(xl + 8 + k * 22), y: f1(ty - 3), width: 4, height: 8, fill: tono(mad, -.1) }, G);   // canecillos
  const techo = [[tx0, ty], [tx1, ty], [tx1 - 26 + (lado > 0 ? dx * .5 + 26 : 0), ty - tH], [tx0 + 26 + (lado < 0 ? dx * .5 - 26 : 0), ty - tH]];
  s('path', { d: polyD(techo), fill: teja }, G);
  const filas = 7; for (let f = 0; f < filas; f++) { const u = f / filas, yy = ty - tH * u, xa = lerp(techo[0][0], techo[3][0], u), xb = lerp(techo[1][0], techo[2][0], u); let d = `M${f1(xa)} ${f1(yy)}`;
    for (let xx = xa; xx < xb - 1; xx += 9) d += ` q4.5 ${f1(-5 + u * 2)} 9 0`; s('path', { d, fill: 'none', stroke: tono(teja, f % 2 ? -.28 : -.18), 'stroke-width': 2.2 }, G);
    s('path', { d: `M${f1(xa)} ${f1(yy - 2)} L${f1(xb)} ${f1(yy - 2)}`, stroke: tono(teja, .2), 'stroke-width': 1, opacity: .6 }, G); }
  s('path', { d: polyD(techo), fill: degradado(G, [[0, '#fff', .18], [1, '#000', .12]], { x1: ls > 0 ? 1 : 0, x2: ls > 0 ? 0 : 1 }) }, G);
  s('path', { d: `M${f1(techo[3][0])} ${f1(ty - tH)} L${f1(techo[2][0])} ${f1(ty - tH)}`, stroke: tono(teja, -.35), 'stroke-width': 5, 'stroke-linecap': 'round' }, G);
  s('path', { d: `M${f1(tx0)} ${f1(ty)} L${f1(tx1)} ${f1(ty)}`, stroke: tono(teja, -.4), 'stroke-width': 3 }, G);
  return nada;
}

/* observatorio(g, {x, y, r, color, semilla}) → upd(t, abierto 0–1) · cúpula metálica con paneles y ranura, base con puerta */
function observatorio(g, o = {}) {
  const x = o.x ?? 200, y = o.y ?? 520, r = o.r ?? 70, G = s('g', {}, g), ls = ladoSol(x), metal = o.color ?? '#eef0f2';
  s('ellipse', { cx: f1(x - ls * r * .3), cy: f1(y + 3), rx: f1(r * 1.3), ry: 7, fill: '#3a2a30', opacity: .22 }, G);
  s('rect', { x: f1(x - r), y: f1(y - r * .9), width: f1(r * 2), height: f1(r * .9), fill: '#f4efe6' }, G);
  s('rect', { x: f1(ls > 0 ? x - r : x + r * .3), y: f1(y - r * .9), width: f1(r * .7), height: f1(r * .9), fill: '#000', opacity: .12 }, G);
  s('rect', { x: f1(x - r * .14), y: f1(y - r * .5), width: f1(r * .28), height: f1(r * .5), fill: '#6e7884' }, G);
  s('rect', { x: f1(x - r - 4), y: f1(y - r * .92), width: f1(r * 2 + 8), height: 6, fill: '#c9c4bb' }, G);
  const top = y - r * .92, cup = s('path', { d: `M${f1(x - r - 4)} ${f1(top)} A${f1(r + 4)} ${f1(r + 4)} 0 0 1 ${f1(x + r + 4)} ${f1(top)} Z`, fill: degradado(G, [[0, '#ffffff'], [.5, metal], [1, tono(metal, -.3)]], { x1: ls > 0 ? 1 : 0, x2: ls > 0 ? 0 : 1, y1: 0, y2: 0 }) }, G);
  for (let k = 1; k < 8; k++) { const a = Math.PI * k / 8, xx = x + Math.cos(a) * (r + 4); s('path', { d: `M${f1(xx)} ${f1(top)} Q${f1(x + Math.cos(a) * (r + 4) * .55)} ${f1(top - (r + 4) * .95)} ${f1(x)} ${f1(top - r - 4)}`, fill: 'none', stroke: tono(metal, -.25), 'stroke-width': 1, opacity: .6 }, G); }
  const ran = s('path', { fill: '#2d3440' }, G);
  return (t, abierto = o.abierto ?? .6) => { const w = r * .14 * abierto + 2; ran.setAttribute('d', `M${f1(x - w)} ${f1(top)} L${f1(x - w * .6)} ${f1(top - r)} L${f1(x + w * .6)} ${f1(top - r)} L${f1(x + w)} ${f1(top)} Z`); };
}

/* ============================== ANIMALES ============================== */
/* Criterio: anatomía real (proporciones, articulaciones, masa), sombreado por volumen con la luz de la escena y
   movimientos de la especie (pastar, rumiar, espantar moscas; picotear, escarbar, sacudir la cabeza).
   Todos de perfil mirando a la derecha con los pies en y = 0; dir: -1 los voltea. */
function clipCon(G, d) { const id = uid('ca'), cp = s('clipPath', { id }, defsDe(G)); s('path', { d }, cp); return `url(#${id})`; }
function manchasEn(G, R, zona, n, col, op = .95) { const [x0, y0, x1, y1] = zona; for (let k = 0; k < n; k++) { const mx = x0 + R() * (x1 - x0), my = y0 + R() * (y1 - y0), mr = 6 + R() * 12, pts = [];
  for (let q = 0; q < 11; q++) { const a = q / 11 * Math.PI * 2, rr = mr * (.55 + R() * .7); pts.push([mx + Math.cos(a) * rr * 1.25, my + Math.sin(a) * rr]); } s('path', { d: suaveD(pts, true), fill: col, opacity: op }, G); } }

/* gallina(g, {x, y, esc, color:'roja'|'blanca'|'negra'|'pinta', dir, camina:[[t0,t1,dx]], semilla}) → upd(t)
   Cuerpo de gota con cola alta, esclavina de plumas en el cuello, ala con hileras de plumas, cresta y barbillas,
   tarsos escamosos con cuatro dedos. Picotea inclinando cuerpo y cuello, escarba con una pata y sacude la cabeza. */
const PLUMAJE = { roja: ['#a5532c', '#6d2f1a', '#2c2624', '#d7894a'], blanca: ['#f3efe6', '#cfc6b6', '#e6dfd2', '#ffffff'], negra: ['#2f2b2e', '#1b181b', '#16201c', '#4c4650'], pinta: ['#9c8f80', '#5b5049', '#3a3532', '#d6cdbf'] };
function gallina(g, o = {}) {
  const x = o.x ?? 400, y = o.y ?? 600, e = o.esc ?? 1, R = rng(o.semilla ?? 41), dir = o.dir ?? 1, [c0, c1, cCola, cBri] = PLUMAJE[o.color ?? 'roja'] || PLUMAJE.roja;
  const G = s('g', {}, g), sombra = s('ellipse', { cx: 0, cy: 0, rx: 15, ry: 2.6, fill: '#2a2018', opacity: .28 }, G);
  const patas = [s('g', {}, G), s('g', {}, G)], cuerpo = s('g', {}, G), cuello = s('g', {}, cuerpo);
  const pata = (P, osc) => { const c = osc ? '#b9821f' : '#dca236'; s('path', { d: 'M0 -13 L0.6 -3', stroke: c, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, P);
    for (let k = 0; k < 4; k++) s('line', { x1: -.6, x2: 1.4, y1: f1(-11 + k * 2.2), y2: f1(-11 + k * 2.2), stroke: tono(c, -.35), 'stroke-width': .5 }, P);
    s('path', { d: 'M0.6 -2 L7 0 M0.6 -2 L4 1 M0.6 -2 L-0.5 1 M0.6 -2 L-4 -0.5', stroke: c, 'stroke-width': 1.5, 'stroke-linecap': 'round', fill: 'none' }, P); };
  pata(patas[0], true); pata(patas[1], false);
  // cola (rectrices y hoces) detrás del cuerpo
  const cola = s('g', {}, cuerpo);
  [[-14, -40, -4], [-19, -44, 0], [-24, -42, 3], [-27, -37, 6]].forEach(([tx, ty, k], i) => s('path', { d: `M-12 -24 Q${tx - 6} ${ty + 2} ${tx} ${ty} Q${tx + 4} ${ty + 6} -6 -24 Z`, fill: i % 2 ? cCola : tono(cCola, .12), opacity: .96 }, cola));
  s('path', { d: 'M-14 -26 Q-30 -44 -22 -46 Q-20 -36 -10 -27', fill: 'none', stroke: tono(cCola, .45), 'stroke-width': .8, opacity: .7 }, cola);
  // cuerpo
  const dC = suaveD([[13, -30], [15, -21], [9, -12], [-1, -9], [-12, -11], [-19, -18], [-17, -27], [-6, -31], [4, -33]], true);
  s('path', { d: dC, fill: degradado(G, [[0, tono(c0, .12)], [.6, c0], [1, tono(c0, -.3)]]) }, cuerpo);
  const cc = s('g', { 'clip-path': clipCon(G, dC) }, cuerpo);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) s('path', { d: `M${f1(-15 + k * 4 + r * 1.5)} ${f1(-26 + r * 4)} q2 3 4 0`, fill: 'none', stroke: tono(c0, -.25), 'stroke-width': .6, opacity: .55 }, cc);
  s('path', { d: suaveD([[-16, -12], [10, -12], [6, -8], [-8, -7]], true), fill: '#000', opacity: .18 }, cc);
  // ala plegada con hileras de plumas (coberteras, secundarias, primarias)
  const ala = s('g', {}, cuerpo);
  s('path', { d: suaveD([[6, -27], [-4, -28], [-15, -24], [-17, -18], [-8, -16], [3, -19]], true), fill: tono(c0, -.12) }, ala);
  for (let k = 0; k < 5; k++) s('path', { d: `M${f1(-15 + k * 3.6)} -17 q-1.4 -5 1.8 -8.5`, fill: 'none', stroke: tono(c1, -.1), 'stroke-width': .9, opacity: .8 }, ala);
  s('path', { d: 'M5 -25 q-8 -2 -16 2 q4 -4 16 -4', fill: tono(c0, .2), opacity: .55 }, ala);
  s('path', { d: 'M-12 -19 q4 2 12 0', fill: 'none', stroke: tono(c1, -.2), 'stroke-width': 1 }, ala);
  // cuello con esclavina (plumas en capas) y cabeza
  T(cuello, 'translate(8 -29)');
  const nec = suaveD([[-6, 1], [-4, -9], [1, -16], [7, -17], [8, -10], [7, -2], [3, 3]], true);
  s('path', { d: nec, fill: degradado(G, [[0, cBri], [1, c0]]) }, cuello);
  for (let k = 0; k < 6; k++) s('path', { d: `M${f1(-4 + k * 1.6)} ${f1(-9 + k * 1.7)} q1 4 -1 7`, fill: 'none', stroke: tono(c0, -.2), 'stroke-width': .6, opacity: .7 }, cuello);
  const cab = s('g', {}, cuello); T(cab, 'translate(5 -17)');
  s('path', { d: suaveD([[-4, 1], [-3, -3], [1, -5], [5, -3], [6, 1], [2, 3]], true), fill: cBri }, cab);
  s('path', { d: 'M-3 -3.4 q.5 -4 2 -1.5 q.6 -4.5 2.2 -1.2 q1 -4 2.2 -.8 q1.8 -2.4 1.6 1.6 L-2 -2.6 Z', fill: '#cf2b26' }, cab);
  s('path', { d: 'M-3 -3.4 q.5 -4 2 -1.5', fill: 'none', stroke: '#ff6a5a', 'stroke-width': .6 }, cab);
  s('path', { d: 'M5.5 -1.8 L10 -.2 L5.6 1.3 Z', fill: '#e2b346', stroke: '#b07f22', 'stroke-width': .4 }, cab); s('line', { x1: 5.6, x2: 9.4, y1: -.2, y2: -.2, stroke: '#9d6f1e', 'stroke-width': .4 }, cab);
  s('path', { d: 'M3.6 1.6 q-.6 4.4 1.6 4.6 q1.8 -.2 1 -4.4 Z', fill: '#c82a24' }, cab); s('ellipse', { cx: -.8, cy: .4, rx: 1.6, ry: 1.3, fill: '#e8e2d6' }, cab);
  s('circle', { cx: 2.6, cy: -1.3, r: 1.15, fill: '#e59a2a' }, cab); s('circle', { cx: 2.75, cy: -1.3, r: .6, fill: '#111' }, cab); s('circle', { cx: 2.4, cy: -1.6, r: .3, fill: '#fff' }, cab);
  const ph = R() * 9, mov = o.camina || [];
  return t => {
    let dx = 0, andando = 0; for (const [a, b, d] of mov) { if (t >= b) dx += d; else if (t > a) { dx += d * (t - a) / (b - a); andando = 1; } }
    T(G, `translate(${f1(x + dx * dir)} ${y}) scale(${dir * e} ${e})`);
    const u = (t + ph) % 6.2;
    const pic = andando ? 0 : u < .9 ? Math.sin(Math.min(1, u / .35) * Math.PI / 2) * (u > .6 ? 1 - (u - .6) / .3 : 1) : u > 2 && u < 2.9 ? Math.sin((u - 2) / .9 * Math.PI) * .9 : 0;
    const esc = !andando && u > 3.6 && u < 4.8, sac = u > 5.3 && u < 5.6 ? Math.sin((u - 5.3) * 70) * 9 : 0;
    const vuelta = u > 1.2 && u < 1.8 ? Math.sin((u - 1.2) / .6 * Math.PI) : 0;
    T(cuerpo, `rotate(${f1(pic * 30)} -2 -12)`); T(cuello, `translate(8 -29) rotate(${f1(pic * 62 - vuelta * 8)})`); T(cab, `translate(5 -17) rotate(${f1(sac - pic * 10)})`);
    const fase = andando ? t * 7 : 0, ra = esc ? Math.max(0, Math.sin((u - 3.6) * 16)) : 0;
    T(patas[0], `translate(${f1(-3 + Math.sin(fase) * 3)} ${f1(-Math.max(0, Math.cos(fase)) * 2.5 * andando)})`);
    T(patas[1], `translate(${f1(3 - Math.sin(fase) * 3 - ra * 4)} ${f1(-Math.max(0, -Math.cos(fase)) * 2.5 * andando - ra * 3)})`);
  };
}

/* vaca(g, {x, y, esc, raza:'cebu'|'holstein'|'criolla', dir, cabeza:'pastar'|'alerta'|'auto', semilla}) → upd(t)
   Línea dorsal recta con cadera y tuberosidades, pecho profundo, flanco y vientre; patas delanteras rectas y
   traseras con corvejón; ubre, papada, cuernos, orejas, morro húmedo. Cebú: giba, papada grande y orejas caídas.
   Pasta (cuello bajo con mordiscos), levanta la cabeza y rumia, espanta moscas con cola y orejas, piel que tiembla. */
const RAZAS = { cebu: { piel: '#e7e1d6', sombra: '#a79f95', mancha: null, morro: '#3a3434', cuerno: '#cdbfa4' },
  holstein: { piel: '#f3efe8', sombra: '#b8b2a8', mancha: '#24201f', morro: '#e3a8a0', cuerno: '#e6dcc4' },
  criolla: { piel: '#9a5f36', sombra: '#5b341d', mancha: null, morro: '#3a2c28', cuerno: '#e6d8b8' } };
function vaca(g, o = {}) {
  const x = o.x ?? 500, y = o.y ?? 600, e = o.esc ?? 1, raza = RAZAS[o.raza] ? o.raza : 'holstein', Rz = RAZAS[raza], R = rng(o.semilla ?? 43), dir = o.dir ?? 1, cebu = raza === 'cebu';
  const G = s('g', {}, g); T(G, `translate(${x} ${y}) scale(${dir * e} ${e})`);
  const pielG = (k) => degradado(G, [[0, tono(Rz.piel, .14)], [.55, Rz.piel], [1, mixc(Rz.piel, Rz.sombra, k)]]);
  s('ellipse', { cx: -4, cy: 1, rx: 74, ry: 6, fill: '#2a2018', opacity: .26 }, G);
  // patas lejanas (más oscuras)
  const pataD = (px) => polyD([[px - 8, -52], [px + 8, -52], [px + 5, -30], [px + 4, -9], [px + 5, -1], [px - 4, -1], [px - 3, -9], [px - 4, -30]]);
  const traseraD = (px) => suaveD([[px - 14, -64], [px + 10, -60], [px + 6, -42], [px + 1, -30], [px + 3, -9], [px + 4, -1], [px - 5, -1], [px - 5, -9], [px - 9, -26], [px - 15, -40]], true);
  const lejos = s('g', { opacity: 1 }, G);
  s('path', { d: pataD(30), fill: mixc(Rz.piel, Rz.sombra, .8) }, lejos); s('path', { d: traseraD(-46), fill: mixc(Rz.piel, Rz.sombra, .8) }, lejos);
  [30, -46].forEach(px => s('path', { d: polyD([[px - 4, -5], [px + 5, -5], [px + 6, 0], [px - 5, 0]]), fill: '#2c2524' }, lejos));
  // cola
  const cola = s('g', {}, G), colaP = s('path', { fill: 'none', stroke: Rz.sombra, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, cola), borla = s('ellipse', { rx: 3.2, ry: 7, fill: raza === 'holstein' ? '#f3efe8' : '#2c2524' }, cola);
  // cuerpo
  const dB = suaveD([[-70, -100], [-40, -103], [0, -101], [26, cebu ? -112 : -105], [44, cebu ? -110 : -104], [62, -84], [63, -62], [54, -48], [24, -46], [0, -40], [-24, -44], [-46, -52], [-64, -58], [-76, -74], [-77, -90]], true);
  s('path', { d: dB, fill: pielG(.75) }, G);
  if (cebu) { s('path', { d: suaveD([[10, -100], [20, -122], [34, -124], [44, -108], [40, -98]], true), fill: degradado(G, [[0, tono(Rz.piel, .16)], [1, Rz.piel]]) }, G); s('path', { d: 'M36 -120 Q44 -110 42 -100', fill: 'none', stroke: '#000', 'stroke-width': 4, opacity: .08 }, G); }
  const cB = s('g', { 'clip-path': clipCon(G, dB) }, G);
  if (Rz.mancha) manchasEn(cB, R, [-76, -104, 62, -50], 7, Rz.mancha);
  s('path', { d: suaveD([[-78, -64], [-40, -52], [0, -46], [40, -50], [66, -60], [66, -36], [-80, -36]], true), fill: '#000', opacity: .16 }, cB);       // vientre en sombra
  s('path', { d: 'M38 -98 Q52 -80 46 -54', fill: 'none', stroke: '#000', 'stroke-width': 7, opacity: .07 }, cB);                                     // borde de la paleta
  s('path', { d: 'M-50 -98 Q-36 -78 -48 -56', fill: 'none', stroke: '#000', 'stroke-width': 9, opacity: .07 }, cB);                                  // anca y muslo
  s('ellipse', { cx: -58, cy: -96, rx: 6, ry: 3, fill: '#fff', opacity: .3 }, cB); s('path', { d: 'M-66 -100 Q-10 -106 40 -103', fill: 'none', stroke: '#fff', 'stroke-width': 4, opacity: .25 }, cB);
  const piel = s('path', { d: 'M8 -92 q6 -3 12 0', fill: 'none', stroke: '#000', 'stroke-width': 1, opacity: 0 }, G);                                  // temblor de piel
  // ubre (o prepucio) y patas cercanas
  if (raza !== 'criolla' || true) { s('path', { d: suaveD([[-44, -50], [-24, -48], [-22, -38], [-30, -33], [-42, -36]], true), fill: raza === 'holstein' ? '#efb3aa' : mixc(Rz.piel, '#e0a49b', .5) }, G);
    [-38, -31, -26].forEach(px => s('path', { d: `M${px} -36 l.6 5`, stroke: '#d48f87', 'stroke-width': 2, 'stroke-linecap': 'round' }, G)); }
  s('path', { d: pataD(42), fill: pielG(.55) }, G); s('path', { d: traseraD(-58), fill: pielG(.55) }, G);
  if (Rz.mancha) { const cp = s('g', { 'clip-path': clipCon(G, traseraD(-58)) }, G); manchasEn(cp, R, [-72, -62, -46, -40], 2, Rz.mancha); }
  [42, -58].forEach(px => { s('path', { d: polyD([[px - 4, -6], [px + 5, -6], [px + 6, 0], [px - 5, 0]]), fill: '#2c2524' }, G); s('path', { d: `M${px - 3} -12 q4 2 8 0`, fill: 'none', stroke: '#000', 'stroke-width': 1, opacity: .2 }, G); });
  s('path', { d: 'M-60 -30 q-2 -3 0 -6', fill: 'none', stroke: '#000', 'stroke-width': 1.2, opacity: .25 }, G);                                     // corvejón
  // cuello (pivote en la cruz) y cabeza (pivote en la nuca): al pastar el cuello baja y la cabeza queda casi vertical
  const cue = s('g', {}, G), cab = s('g', {}, cue), oreja = s('g', {}, cab);
  const dN = suaveD([[-26, -4], [0, -15], [26, -16], [58, -15], [63, -6], [56, 8], [30, cebu ? 28 : 20], [8, cebu ? 42 : 30], [-18, 24]], true);
  s('path', { d: dN, fill: degradado(G, [[0, tono(Rz.piel, .12)], [1, mixc(Rz.piel, Rz.sombra, .55)]]) }, cue);
  const cN = s('g', { 'clip-path': clipCon(G, dN) }, cue);
  if (Rz.mancha) manchasEn(cN, R, [-10, -18, 40, 20], 2, Rz.mancha);
  s('path', { d: 'M4 20 Q30 12 56 6', fill: 'none', stroke: '#000', 'stroke-width': 3, opacity: .08 }, cN);
  if (cebu) for (let k = 0; k < 3; k++) s('path', { d: `M${8 + k * 8} ${24 + k * 2} q2 8 -1 14`, fill: 'none', stroke: '#000', 'stroke-width': 1, opacity: .08 }, cN);
  T(cab, 'translate(60 -12)');
  const dH = suaveD([[-6, -4], [6, -3], [28, 8], [37, 14], [40, 22], [32, 28], [14, 24], [0, 20], [-8, 8]], true);
  s('path', { d: dH, fill: degradado(G, [[0, tono(Rz.piel, .14)], [1, mixc(Rz.piel, Rz.sombra, .45)]], { x1: 0, y1: 0, x2: .3, y2: 1 }) }, cab);
  const cH = s('g', { 'clip-path': clipCon(G, dH) }, cab);
  if (Rz.mancha) s('path', { d: suaveD([[-2, -4], [24, 6], [27, 19], [10, 23], [-4, 16]], true), fill: Rz.mancha }, cH);
  if (raza === 'criolla') s('path', { d: suaveD([[22, 8], [40, 18], [38, 28], [24, 24]], true), fill: '#6d4022' }, cH);
  s('path', { d: 'M6 18 Q18 22 30 20', fill: 'none', stroke: '#000', 'stroke-width': 2, opacity: .1 }, cH);
  s('path', { d: suaveD([[30, 13], [38, 16], [40, 23], [33, 28], [28, 21]], true), fill: Rz.morro }, cab);
  s('ellipse', { cx: 36.5, cy: 19.5, rx: 1.6, ry: 1, fill: '#1a1414', transform: 'rotate(30 36.5 19.5)' }, cab); s('path', { d: 'M31 27 q4 .5 7 -3', fill: 'none', stroke: '#1a1414', 'stroke-width': .8, opacity: .6 }, cab);
  s('path', { d: 'M33 14 q3 1.5 5 5', fill: 'none', stroke: '#fff', 'stroke-width': .8, opacity: .5 }, cab);
  s('ellipse', { cx: 12, cy: 8, rx: 3, ry: 2.4, fill: '#1c1616' }, cab); s('circle', { cx: 13, cy: 7.3, r: .8, fill: '#fff', opacity: .8 }, cab);
  s('path', { d: 'M8 5 q4 -2.5 8 0', fill: 'none', stroke: '#000', 'stroke-width': .9, opacity: .35 }, cab);
  s('path', { d: cebu ? 'M2 -2 q3 -6 7 -7' : 'M1 -2 q1 -9 9 -12', fill: 'none', stroke: Rz.cuerno, 'stroke-width': cebu ? 3 : 3.4, 'stroke-linecap': 'round' }, cab);
  s('path', { d: cebu ? 'M8 -8 l1.5 -1' : 'M9 -13 l1.5 -1', stroke: '#6b5a48', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, cab);
  if (cebu) s('path', { d: suaveD([[0, 0], [8, 6], [13, 17], [7, 21], [1, 10]], true), fill: mixc(Rz.piel, Rz.sombra, .4) }, oreja);
  else s('path', { d: suaveD([[0, 0], [-6, -5], [-15, -5], [-13, 1], [-4, 3]], true), fill: Rz.mancha ?? mixc(Rz.piel, Rz.sombra, .3) }, oreja);
  s('path', { d: cebu ? 'M3 3 q5 6 8 13' : 'M-3 -1 q-5 -2 -9 -1', fill: 'none', stroke: '#e6a59c', 'stroke-width': 1.6, opacity: .7 }, oreja);
  const ph = R() * 10, R2 = rng((o.semilla ?? 43) + 7), modo = o.cabeza ?? 'auto';
  return t => {
    const u = (t + ph) % 14, arriba = modo === 'alerta' ? 1 : modo === 'pastar' ? 0 : u < 8.6 ? 0 : u < 9.6 ? smooth(u - 8.6) : u < 12.6 ? 1 : 1 - smooth(u - 12.6);
    const mord = (1 - arriba) * Math.max(0, Math.sin(t * 5.2 + ph)) * 4, rum = arriba * Math.sin(t * 8) * 1.2;
    T(cue, `translate(${cebu ? 40 : 44} -86) rotate(${f1(lerp(64, -12, arriba) + mord * .4)})`); T(cab, `translate(60 -12) rotate(${f1(lerp(32, 40, arriba) + mord + rum * .4)})`);
    const fl = (t + ph * .7) % 3.4 < .25 ? Math.sin(((t + ph * .7) % 3.4) / .25 * Math.PI) * 30 : 0;
    T(oreja, `translate(${cebu ? 0 : -2} ${cebu ? 6 : 4}) rotate(${f1(-fl * (cebu ? .5 : 1))})`);
    const sw = Math.sin(t * 1.7 + ph) * .5 + ((t + ph) % 5 < .6 ? Math.sin(((t + ph) % 5) / .6 * Math.PI) * 1.3 : 0);
    const bx = -76 + sw * 10, by = -30, cx2 = -80 + sw * 4;
    colaP.setAttribute('d', `M-72 -98 Q${f1(cx2)} -66 ${f1(bx)} ${by}`); T(borla, `translate(${f1(bx)} ${by + 6}) rotate(${f1(-sw * 14)})`);
    const tq = (t + ph) % 7; piel.setAttribute('opacity', tq > 4 && tq < 4.3 ? f1(.18 * Math.abs(Math.sin(tq * 60))) : 0);
  };
}

/* mariposas(g, {n, zona, color, semilla}) → upd(t) · vuelo errático con aleteo (alas que se cierran por escorzo) */
function mariposas(g, o = {}) {
  const R = rng(o.semilla ?? 47), [x0, y0, x1, y1] = o.zona ?? [100, 400, 900, 560], G = s('g', {}, g), L = [];
  for (let k = 0; k < (o.n ?? 4); k++) { const m = s('g', {}, G), c = o.color ?? ['#f2a53a', '#ffffff', '#e8d13f', '#7fb3e6'][k % 4];
    const ala = s('g', {}, m); s('path', { d: 'M0 0 C-10 -12 -16 -2 -9 3 C-12 8 -4 10 0 2 Z', fill: c, stroke: tono(c, -.45), 'stroke-width': .8 }, ala); s('path', { d: 'M0 0 C10 -12 16 -2 9 3 C12 8 4 10 0 2 Z', fill: tono(c, -.1), stroke: tono(c, -.45), 'stroke-width': .8 }, ala);
    s('path', { d: 'M0 -3 L0 5', stroke: '#2b2228', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, m); L.push({ m, ala, ph: R() * 9, cx: x0 + R() * (x1 - x0), cy: y0 + R() * (y1 - y0) }); }
  return t => L.forEach(b => { const x = b.cx + Math.sin(t * .7 + b.ph) * 60 + Math.sin(t * 1.9 + b.ph * 2) * 18, y = b.cy + Math.sin(t * 1.1 + b.ph) * 26 + Math.cos(t * 2.7 + b.ph) * 8;
    T(b.m, `translate(${f1(x)} ${f1(y)})`); T(b.ala, `scale(${f1(.25 + .75 * Math.abs(Math.sin(t * 14 + b.ph)))} 1)`); });
}

/* tinte(g, {w, h}) → nada · capa de color de la hora (noche, tarde, nublado, amanecer) en modo «multiplicar»:
   se pone después de la escenografía y ANTES de los personajes, para que todo el fondo comparta la misma luz. */
function tinte(g, o = {}) { const H = ESC.pal; if (!H.k) return nada; s('rect', { x: -400, y: -400, width: (o.w ?? 1010) + 800, height: (o.h ?? 720) + 800, fill: H.tinte, opacity: H.k, style: 'mix-blend-mode:multiply;pointer-events:none' }, g); return nada; }

/* ============================== LABORATORIO ============================== */
/* Vidriería con aspecto de vidrio real: cuerpo casi transparente, borde azul acero, reflejo vertical, líquido con menisco
   y degradado, graduaciones. Todas reciben la base (y del mesón) y devuelven el grupo. */
const VIDRIO = { borde: '#8fa6b8', brillo: '#ffffff' };
function liquido(G, pathD, col, nivelY, x0, x1) { const id = uid('lq'), cp = s('clipPath', { id }, defsDe(G)); s('path', { d: pathD }, cp);
  const L = s('g', { 'clip-path': `url(#${id})` }, G); const r = s('rect', { x: x0 - 2, y: nivelY, width: x1 - x0 + 4, height: 400, fill: degradado(G, [[0, tono(col, .25)], [1, tono(col, -.25)]]) }, L);
  const men = s('path', { d: `M${x0} ${nivelY} Q${(x0 + x1) / 2} ${nivelY + 3} ${x1} ${nivelY}`, fill: 'none', stroke: tono(col, .45), 'stroke-width': 1.6 }, L); return { L, r, men }; }
function vaso(g, x, y, w, h, col, nivel = .55, marcas = true) {
  const G = s('g', {}, g), d = `M${x - w / 2} ${y - h} L${x - w / 2} ${y - 3} Q${x - w / 2} ${y} ${x - w / 2 + 3} ${y} L${x + w / 2 - 3} ${y} Q${x + w / 2} ${y} ${x + w / 2} ${y - 3} L${x + w / 2} ${y - h} Z`;
  s('ellipse', { cx: x + 3, cy: y + 1, rx: w * .62, ry: 3, fill: '#1b2230', opacity: .25 }, G);
  s('path', { d, fill: '#ffffff', opacity: .22 }, G); liquido(G, d, col, y - h * nivel, x - w / 2, x + w / 2);
  if (marcas) for (let k = 1; k <= 4; k++) s('line', { x1: x - w / 2 + 3, x2: x - w / 2 + (k % 2 ? 8 : 12), y1: y - h * k / 5, y2: y - h * k / 5, stroke: '#ffffff', 'stroke-width': 1, opacity: .85 }, G);
  s('path', { d: `M${x - w / 2} ${y - h} L${x - w / 2} ${y - 3} Q${x - w / 2} ${y} ${x - w / 2 + 3} ${y} L${x + w / 2 - 3} ${y} Q${x + w / 2} ${y} ${x + w / 2} ${y - 3} L${x + w / 2} ${y - h} M${x - w / 2 - 2} ${y - h} L${x - w / 2 + 3} ${y - h - 2}`, fill: 'none', stroke: VIDRIO.borde, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, G);
  s('path', { d: `M${x + w / 2 - 5} ${y - h + 6} L${x + w / 2 - 5} ${y - 6}`, stroke: '#fff', 'stroke-width': 2.2, opacity: .8, 'stroke-linecap': 'round' }, G);
  return G;
}
function erlenmeyer(g, x, y, w, h, col, nivel = .4) {
  const G = s('g', {}, g), cw = w * .26, d = `M${x - cw / 2} ${y - h} L${x - cw / 2} ${y - h * .62} L${x - w / 2} ${y - 4} Q${x - w / 2} ${y} ${x - w / 2 + 4} ${y} L${x + w / 2 - 4} ${y} Q${x + w / 2} ${y} ${x + w / 2} ${y - 4} L${x + cw / 2} ${y - h * .62} L${x + cw / 2} ${y - h} Z`;
  s('ellipse', { cx: x + 3, cy: y + 1, rx: w * .6, ry: 3, fill: '#1b2230', opacity: .25 }, G);
  s('path', { d, fill: '#ffffff', opacity: .22 }, G); const lq = liquido(G, d, col, y - h * nivel, x - w / 2, x + w / 2);
  s('path', { d, fill: 'none', stroke: VIDRIO.borde, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, G);
  s('path', { d: `M${x + w * .3} ${y - h * .4} L${x + cw * .3} ${y - h * .6}`, stroke: '#fff', 'stroke-width': 2, opacity: .7, 'stroke-linecap': 'round' }, G);
  G.lq = lq; return G;
}
function aforado(g, x, y, r, cuello, col) {
  const G = s('g', {}, g), cw = r * .32, d = `M${x - cw / 2} ${y - 2 * r - cuello} L${x - cw / 2} ${y - 2 * r + 2} A${r} ${r} 0 1 0 ${x + cw / 2} ${y - 2 * r + 2} L${x + cw / 2} ${y - 2 * r - cuello} Z`;
  s('ellipse', { cx: x + 2, cy: y + 1, rx: r * .9, ry: 3, fill: '#1b2230', opacity: .25 }, G);
  s('path', { d, fill: '#fff', opacity: .22 }, G); liquido(G, d, col, y - 2 * r - cuello * .55, x - r, x + r);
  s('path', { d, fill: 'none', stroke: VIDRIO.borde, 'stroke-width': 1.6 }, G); s('line', { x1: x - cw / 2 - 2, x2: x + cw / 2 + 2, y1: y - 2 * r - cuello * .55, y2: y - 2 * r - cuello * .55, stroke: '#ffffff', 'stroke-width': 1.2 }, G);
  s('path', { d: `M${x + r * .45} ${y - r * 1.5} Q${x + r * .7} ${y - r} ${x + r * .5} ${y - r * .5}`, fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .7 }, G);
  return G;
}

/* laboratorio(g, {w, h, pizarra:[líneas], balanza, color, semilla}) → upd(t)
   Laboratorio contemporáneo en perspectiva de un punto: muro con zócalo técnico, luminarias LED con conos de luz,
   ventana con persianas y haz de luz en el piso, piso de baldosas con brillo, tabla periódica, tablero con ecuaciones y
   gráfica, reloj, señal de seguridad, estantería con reactivos (ámbar, transparentes, tapas de color y etiquetas),
   campana extractora con montaje y vapor, mesón de resina negra con gabinetes, poceta y grifo de cuello de cisne,
   balanza analítica con cámara de vidrio y lectura digital, agitador magnético con imán girando, bureta goteando,
   gradilla de tubos de ensayo, microscopio y monitor con una curva que se dibuja.
   upd.meson = y de la superficie del mesón (para apoyar objetos o personajes). */
function laboratorio(g, o = {}) {
  const W = o.w ?? 1010, H = o.h ?? 720, R = rng(o.semilla ?? 53), G = s('g', {}, g), VP = [W * .5, H * .4];
  const bx0 = W * .11, bx1 = W * .89, by0 = H * .07, by1 = H * .58;          // muro del fondo
  const muro = o.color ?? '#e3e9ee', zocalo = tono(muro, -.12), piso = '#c9cfd4';
  const persp = (x, y, k) => [VP[0] + (x - VP[0]) * k, VP[1] + (y - VP[1]) * k];   // k>1 acerca al espectador
  // techo y paredes laterales
  s('path', { d: polyD([[0, 0], [W, 0], [bx1, by0], [bx0, by0]]), fill: degradado(G, [[0, '#cfd6dc'], [1, '#e9edf0']]) }, G);
  s('path', { d: polyD([[0, 0], [bx0, by0], [bx0, by1], [0, H]]), fill: degradado(G, [[0, tono(muro, -.12)], [1, tono(muro, .02)]], { x1: 0, x2: 1, y1: 0, y2: 0 }) }, G);
  s('path', { d: polyD([[W, 0], [bx1, by0], [bx1, by1], [W, H]]), fill: degradado(G, [[0, tono(muro, -.18)], [1, tono(muro, -.04)]], { x1: 1, x2: 0, y1: 0, y2: 0 }) }, G);
  // piso de baldosas en perspectiva con brillo
  s('path', { d: polyD([[bx0, by1], [bx1, by1], [W, H], [0, H]]), fill: degradado(G, [[0, tono(piso, -.05)], [1, tono(piso, .08)]]) }, G);
  const pisoG = s('g', { opacity: .45 }, G);
  for (let k = -8; k <= 8; k++) { const xb = VP[0] + k * (bx1 - bx0) / 10; const [xf] = persp(xb, by1, 3.2); s('line', { x1: f1(xb), y1: by1, x2: f1(xf + (xf - xb) * .2), y2: H + 40, stroke: '#aab3ba', 'stroke-width': 1 }, pisoG); }
  for (let k = 1; k < 9; k++) { const yy = by1 + (H - by1) * Math.pow(k / 9, 1.7); s('line', { x1: 0, x2: W, y1: f1(yy), y2: f1(yy), stroke: '#aab3ba', 'stroke-width': 1 }, pisoG); }
  // muro del fondo con zócalo técnico y canaleta de tomas
  s('rect', { x: bx0, y: by0, width: bx1 - bx0, height: by1 - by0, fill: muro }, G);
  s('rect', { x: bx0, y: by1 - 70, width: bx1 - bx0, height: 70, fill: zocalo }, G);
  s('rect', { x: bx0, y: by1 - 74, width: bx1 - bx0, height: 6, fill: '#b8c2ca' }, G);
  for (let k = 0; k < 8; k++) { const xx = bx0 + 40 + k * (bx1 - bx0 - 80) / 7; s('rect', { x: f1(xx), y: by1 - 73, width: 10, height: 4, rx: 1, fill: '#7f8a94' }, G); }
  // luminarias LED en el techo y sus conos de luz sobre el muro
  for (let k = 0; k < 3; k++) { const cx = bx0 + (bx1 - bx0) * (.2 + k * .3), [l0, t0] = persp(cx - 60, by0, 1.6), [r0] = persp(cx + 60, by0, 1.6), [l1, t1] = persp(cx - 60, by0, 1.25), [r1] = persp(cx + 60, by0, 1.25);
    s('path', { d: polyD([[l0, t0], [r0, t0], [r1, t1], [l1, t1]]), fill: '#ffffff', stroke: '#c5cdd3', 'stroke-width': 2 }, G);
    s('path', { d: polyD([[cx - 70, by0], [cx + 70, by0], [cx + 150, by1 - 80], [cx - 150, by1 - 80]]), fill: degradado(G, [[0, '#fffaf0', .55], [1, '#fffaf0', 0]]) }, G); }
  // ventana con persianas (pared izquierda) y haz de luz en el piso
  const vw = [[bx0 * .18, H * .2], [bx0 * .86, H * .16], [bx0 * .86, H * .46], [bx0 * .18, H * .58]];
  s('path', { d: polyD(vw), fill: degradado(G, [[0, '#cfe6f6'], [1, '#f6efe0']]) }, G);
  for (let k = 0; k < 11; k++) { const u = k / 11; s('line', { x1: f1(lerp(vw[0][0], vw[3][0], 0)), y1: f1(lerp(vw[0][1], vw[3][1], u)), x2: f1(vw[1][0]), y2: f1(lerp(vw[1][1], vw[2][1], u)), stroke: '#ffffff', 'stroke-width': 3, opacity: .85 }, G); }
  s('path', { d: polyD(vw), fill: 'none', stroke: '#9aa6af', 'stroke-width': 4 }, G);
  s('path', { d: polyD([[bx0 * .9, by1 + 20], [W * .42, by1 + 30], [W * .5, H], [bx0 * .3, H]]), fill: '#fff8e8', opacity: .22 }, G);
  // tabla periódica
  const tp = [bx0 + 30, by0 + 34], cel = 9.2, cats = ['#f1b8a8', '#f6d58e', '#bfe1a8', '#a8d4ec', '#d8c2ec', '#f2c4dd', '#cfd6dc'];
  s('rect', { x: tp[0] - 8, y: tp[1] - 22, width: 18 * cel + 16, height: 10 * cel + 28, rx: 3, fill: '#ffffff', stroke: '#c3ccd3' }, G);
  s('text', { x: tp[0], y: tp[1] - 8, 'font-size': 9, 'font-family': 'Poppins', 'font-weight': 700, fill: '#36424d' }, G, 'TABLA PERIÓDICA');
  const fila = (r, cols) => cols.forEach(cc => s('rect', { x: f1(tp[0] + cc * cel), y: f1(tp[1] + r * cel), width: cel - 1.2, height: cel - 1.2, fill: cats[(cc + r * 3) % 6] }, G));
  fila(0, [0, 17]); fila(1, [0, 1, 12, 13, 14, 15, 16, 17]); fila(2, [0, 1, 12, 13, 14, 15, 16, 17]);
  for (let r = 3; r < 7; r++) fila(r, Array.from({ length: 18 }, (_, i) => i));
  for (let r = 8; r < 10; r++) for (let cc = 2; cc < 17; cc++) s('rect', { x: f1(tp[0] + cc * cel), y: f1(tp[1] + r * cel - 4), width: cel - 1.2, height: cel - 1.2, fill: cats[6] }, G);
  // tablero con ecuaciones y gráfica
  const pz = [bx0 + 240, by0 + 20, 250, 140];
  s('rect', { x: pz[0] - 6, y: pz[1] - 6, width: pz[2] + 12, height: pz[3] + 16, rx: 4, fill: '#aab4bc' }, G);
  s('rect', { x: pz[0], y: pz[1], width: pz[2], height: pz[3], fill: '#fbfcfd' }, G);
  (o.pizarra || ['PV = nRT', 'C₁V₁ = C₂V₂', 'pH = −log[H₃O⁺]']).forEach((l, k) => s('text', { x: pz[0] + 14, y: pz[1] + 30 + k * 30, 'font-size': 19, 'font-family': 'Poppins', 'font-weight': 500, fill: ['#24496e', '#7a2b2b', '#2a5a3a'][k % 3] }, G, l));
  const gx = pz[0] + 165, gy = pz[1] + 112; s('path', { d: `M${gx} ${gy - 80} L${gx} ${gy} L${gx + 72} ${gy}`, fill: 'none', stroke: '#36424d', 'stroke-width': 1.6 }, G);
  s('path', { d: `M${gx + 2} ${gy - 8} C${gx + 30} ${gy - 10} ${gx + 34} ${gy - 70} ${gx + 70} ${gy - 72}`, fill: 'none', stroke: '#c94336', 'stroke-width': 2 }, G);
  s('rect', { x: pz[0] + 10, y: pz[1] + pz[3] + 2, width: pz[2] - 20, height: 5, fill: '#8c969e' }, G);
  // reloj y señal de seguridad
  const rl = [bx0 + 535, by0 + 40]; s('circle', { cx: rl[0], cy: rl[1], r: 20, fill: '#fff', stroke: '#36424d', 'stroke-width': 3 }, G);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; s('line', { x1: f1(rl[0] + Math.sin(a) * 15), y1: f1(rl[1] - Math.cos(a) * 15), x2: f1(rl[0] + Math.sin(a) * 18), y2: f1(rl[1] - Math.cos(a) * 18), stroke: '#36424d', 'stroke-width': 1.4 }, G); }
  const mh = s('line', { x1: rl[0], y1: rl[1], stroke: '#36424d', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, G), mm = s('line', { x1: rl[0], y1: rl[1], stroke: '#c94336', 'stroke-width': 1.4, 'stroke-linecap': 'round' }, G);
  s('circle', { cx: rl[0], cy: rl[1] + 62, r: 17, fill: '#1f6fb0' }, G); s('path', { d: `M${rl[0] - 10} ${rl[1] + 60} q5 -6 10 0 q5 -6 10 0`, fill: 'none', stroke: '#fff', 'stroke-width': 2.4 }, G);
  s('rect', { x: rl[0] - 11, y: rl[1] + 58, width: 22, height: 6, rx: 3, fill: 'none', stroke: '#fff', 'stroke-width': 2 }, G);
  // estantería con reactivos
  const es = [bx0 + 590, by0 + 22, 150];
  [0, 1, 2].forEach(k => { const yy = es[1] + 40 + k * 48; s('rect', { x: es[0], y: yy, width: es[2], height: 5, fill: '#9aa5ae' }, G); s('rect', { x: es[0], y: yy + 5, width: es[2], height: 3, fill: '#000', opacity: .12 }, G);
    for (let xx = es[0] + 6; xx < es[0] + es[2] - 14;) { const tipo = R(), bw = 12 + R() * 10, bh = 22 + R() * 14, col = tipo < .35 ? '#9a5a1c' : tipo < .7 ? '#e9f1f6' : '#f4f4f2', tapa = ['#2f5f9e', '#c94336', '#3c8a5a', '#2b2d42'][Math.floor(R() * 4)];
      s('rect', { x: f1(xx), y: f1(yy - bh), width: f1(bw), height: f1(bh), rx: 2, fill: col, opacity: tipo < .7 && tipo >= .35 ? .8 : 1, stroke: tono(col, -.3), 'stroke-width': .8 }, G);
      if (tipo >= .35 && tipo < .7) s('rect', { x: f1(xx + 1), y: f1(yy - bh * .55), width: f1(bw - 2), height: f1(bh * .55 - 1), fill: ['#7fb6e0', '#f0c75a', '#9ad08a'][Math.floor(R() * 3)], opacity: .8 }, G);
      s('rect', { x: f1(xx + 2), y: f1(yy - bh - 5), width: f1(bw - 4), height: 5, rx: 1, fill: tapa }, G);
      s('rect', { x: f1(xx + 1.5), y: f1(yy - bh * .7), width: f1(bw - 3), height: f1(bh * .28), fill: '#ffffff', opacity: .92 }, G);
      s('line', { x1: f1(xx + 3), x2: f1(xx + bw - 3), y1: f1(yy - bh * .6), y2: f1(yy - bh * .6), stroke: '#8a949c', 'stroke-width': .8 }, G);
      s('line', { x1: f1(xx + bw - 3), x2: f1(xx + bw - 3), y1: f1(yy - bh + 2), y2: f1(yy - 2), stroke: '#fff', 'stroke-width': 1.2, opacity: .6 }, G);
      xx += bw + 4; } });
  // campana extractora (derecha del muro)
  const cx0 = bx1 - 150, cy0 = by0 + 160, cw = 140, chh = by1 - 75 - cy0;
  s('rect', { x: cx0 - 6, y: cy0 - 30, width: cw + 12, height: chh + 30, rx: 3, fill: '#cdd3d8', stroke: '#9aa4ac', 'stroke-width': 2 }, G);
  s('rect', { x: cx0, y: cy0, width: cw, height: chh, fill: degradado(G, [[0, '#f6fbff'], [1, '#d8e2ea']]) }, G);
  s('rect', { x: cx0 + 8, y: cy0 - 24, width: 60, height: 12, rx: 2, fill: '#2b3a46' }, G); s('text', { x: cx0 + 13, y: cy0 - 15, 'font-size': 8, 'font-family': 'Poppins', fill: '#7fe0a0' }, G, 'FLUJO 0,5 m/s');
  const balon = s('g', {}, G); s('line', { x1: cx0 + 40, x2: cx0 + 40, y1: cy0 + 10, y2: cy0 + chh - 4, stroke: '#6f7a84', 'stroke-width': 3 }, balon);
  s('circle', { cx: cx0 + 80, cy: cy0 + chh - 30, r: 22, fill: '#ffffff', opacity: .3, stroke: VIDRIO.borde, 'stroke-width': 1.6 }, balon);
  s('path', { d: `M${cx0 + 58} ${cy0 + chh - 26} A22 22 0 0 0 ${cx0 + 102} ${cy0 + chh - 26} Z`, fill: '#e0a64a', opacity: .85 }, balon);
  s('path', { d: `M${cx0 + 40} ${cy0 + 40} L${cx0 + 80} ${cy0 + 40} L${cx0 + 80} ${cy0 + chh - 52}`, fill: 'none', stroke: '#6f7a84', 'stroke-width': 2.4 }, balon);
  const vapor = []; for (let k = 0; k < 6; k++) vapor.push(s('circle', { r: 5, fill: '#ffffff', opacity: 0 }, G));
  s('rect', { x: cx0, y: cy0, width: cw, height: chh * .55, fill: '#e8f3fb', opacity: .35, stroke: '#9aa4ac', 'stroke-width': 3 }, G);   // guillotina de vidrio
  s('line', { x1: cx0 + 10, x2: cx0 + cw - 10, y1: cy0 + chh * .55 - 6, y2: cy0 + chh * .55 - 6, stroke: '#7c868e', 'stroke-width': 4, 'stroke-linecap': 'round' }, G);
  // mesón: superficie de resina negra en perspectiva, borde con brillo y gabinetes
  const my = o.meson ?? H * .7, mTop = my - 34, mx0 = -20, mx1 = W + 20;
  s('path', { d: polyD([[mx0 + 40, mTop], [mx1 - 40, mTop], [mx1, my], [mx0, my]]), fill: degradado(G, [[0, '#3a4048'], [1, '#22262c']]) }, G);
  s('path', { d: `M${mx0} ${my} L${mx1} ${my}`, stroke: '#7c8792', 'stroke-width': 2 }, G);
  s('rect', { x: mx0, y: my, width: mx1 - mx0, height: 10, fill: '#1a1d22' }, G);
  s('rect', { x: mx0, y: my + 10, width: mx1 - mx0, height: H - my, fill: degradado(G, [[0, '#d9dee2'], [1, '#bfc6cc']]) }, G);
  for (let k = 0; k < 7; k++) { const xx = mx0 + 20 + k * (mx1 - mx0 - 40) / 7; s('rect', { x: f1(xx + 6), y: f1(my + 20), width: f1((mx1 - mx0 - 40) / 7 - 12), height: f1(H - my - 20), rx: 3, fill: 'none', stroke: '#a7afb6', 'stroke-width': 1.6 }, G);
    s('rect', { x: f1(xx + (mx1 - mx0 - 40) / 14 - 14), y: f1(my + 30), width: 28, height: 4, rx: 2, fill: '#8d969d' }, G); }
  s('path', { d: polyD([[mx0 + 40, mTop], [mx1 - 40, mTop], [mx1 - 36, mTop + 3], [mx0 + 36, mTop + 3]]), fill: '#5d6670', opacity: .6 }, G);
  // poceta y grifo
  const sx = W * .14; s('path', { d: polyD([[sx - 40, mTop + 8], [sx + 40, mTop + 8], [sx + 46, my - 6], [sx - 46, my - 6]]), fill: '#9aa4ac' }, G);
  s('path', { d: polyD([[sx - 34, mTop + 11], [sx + 34, mTop + 11], [sx + 38, my - 9], [sx - 38, my - 9]]), fill: '#5f6970' }, G);
  s('path', { d: `M${sx + 28} ${mTop + 8} L${sx + 28} ${mTop - 46} Q${sx + 28} ${mTop - 64} ${sx + 10} ${mTop - 64} Q${sx - 4} ${mTop - 64} ${sx - 4} ${mTop - 50}`, fill: 'none', stroke: '#b9c2c9', 'stroke-width': 5, 'stroke-linecap': 'round' }, G);
  s('path', { d: `M${sx + 27} ${mTop - 44} L${sx + 27} ${mTop - 2}`, stroke: '#ffffff', 'stroke-width': 1.4, opacity: .8 }, G);
  // balanza analítica con cámara de vidrio y lectura digital
  const bz = [W * .27, mTop + 18]; s('rect', { x: bz[0] - 46, y: bz[1] - 16, width: 92, height: 16, rx: 3, fill: '#eef1f3', stroke: '#a3adb5' }, G);
  s('rect', { x: bz[0] - 40, y: bz[1] - 74, width: 80, height: 58, fill: '#e9f4fb', opacity: .35, stroke: '#9fb0bd', 'stroke-width': 1.6 }, G);
  s('line', { x1: bz[0] - 36, x2: bz[0] + 32, y1: bz[1] - 70, y2: bz[1] - 20, stroke: '#fff', 'stroke-width': 1.6, opacity: .6 }, G);
  s('ellipse', { cx: bz[0], cy: bz[1] - 18, rx: 18, ry: 3, fill: '#c3cbd1' }, G);
  s('rect', { x: bz[0] - 30, y: bz[1] - 12, width: 40, height: 9, rx: 1.5, fill: '#1f2a30' }, G);
  const lectura = s('text', { x: bz[0] - 27, y: bz[1] - 5, 'font-size': 8, 'font-family': 'Poppins', 'font-weight': 700, fill: '#7fe0a0' }, G, '');
  // agitador magnético con erlenmeyer e imán girando
  const ag = [W * .42, mTop + 20]; s('rect', { x: ag[0] - 34, y: ag[1] - 18, width: 68, height: 18, rx: 4, fill: '#eef1f3', stroke: '#a3adb5' }, G);
  s('rect', { x: ag[0] - 30, y: ag[1] - 21, width: 60, height: 4, rx: 2, fill: '#c9d0d6' }, G); s('circle', { cx: ag[0] + 22, cy: ag[1] - 9, r: 4, fill: '#7d8790' }, G);
  const er = erlenmeyer(G, ag[0], ag[1] - 21, 54, 76, o.colorErlen ?? '#6fbf8f', .42);
  const iman = s('rect', { x: -8, y: -1.6, width: 16, height: 3.2, rx: 1.6, fill: '#f4f4f4', stroke: '#9aa4ac', 'stroke-width': .6 }, G);
  const burb = []; for (let k = 0; k < 7; k++) burb.push(s('circle', { r: 1.2 + (k % 3) * .6, fill: '#ffffff', opacity: 0 }, G));
  // bureta en soporte, goteando hacia el erlenmeyer
  const bu = ag[0] + 44; s('rect', { x: bu + 28, y: ag[1] - 4, width: 36, height: 6, rx: 2, fill: '#4a535c' }, G); s('rect', { x: bu + 44, y: mTop - 150, width: 4, height: 150, fill: '#6f7a84' }, G);
  s('rect', { x: bu - 4, y: mTop - 120, width: 52, height: 5, rx: 2, fill: '#6f7a84' }, G);
  s('rect', { x: ag[0] - 4, y: mTop - 175, width: 8, height: 120, fill: '#ffffff', opacity: .3, stroke: VIDRIO.borde, 'stroke-width': 1.2 }, G);
  const buLiq = s('rect', { x: ag[0] - 3, width: 6, fill: '#e4a03a', opacity: .9 }, G);
  for (let k = 0; k < 12; k++) s('line', { x1: ag[0] - 4, x2: ag[0] + (k % 5 ? -1 : 2), y1: mTop - 170 + k * 9.5, y2: mTop - 170 + k * 9.5, stroke: '#5d6a74', 'stroke-width': .7 }, G);
  s('path', { d: `M${ag[0] - 2} ${mTop - 55} L${ag[0]} ${mTop - 46} L${ag[0] + 2} ${mTop - 55}`, fill: '#ffffff', opacity: .5, stroke: VIDRIO.borde, 'stroke-width': .8 }, G);
  s('rect', { x: ag[0] - 7, y: mTop - 62, width: 14, height: 4, rx: 1.5, fill: '#2f5f9e' }, G);
  const gota = s('ellipse', { rx: 1.4, ry: 2, fill: '#e4a03a', opacity: 0 }, G);
  // gradilla con tubos de ensayo
  const gr = [W * .58, mTop + 18]; s('rect', { x: gr[0] - 44, y: gr[1] - 30, width: 88, height: 6, rx: 1, fill: '#d6dce1', stroke: '#9fa9b1' }, G); s('rect', { x: gr[0] - 44, y: gr[1] - 6, width: 88, height: 6, rx: 1, fill: '#d6dce1', stroke: '#9fa9b1' }, G);
  ['#e06a5a', '#f0c75a', '#6fbf8f', '#7fb6e0', '#b48ad8', '#f2a6c8'].forEach((c2, k) => { const tx = gr[0] - 36 + k * 14.4, ty = gr[1] - 52;
    s('path', { d: `M${tx - 4} ${ty} L${tx - 4} ${ty + 44} A4 4 0 0 0 ${tx + 4} ${ty + 44} L${tx + 4} ${ty} Z`, fill: '#fff', opacity: .3, stroke: VIDRIO.borde, 'stroke-width': 1.1 }, G);
    s('path', { d: `M${tx - 3.2} ${ty + 22 + k % 3 * 4} L${tx - 3.2} ${ty + 44} A3.2 3.2 0 0 0 ${tx + 3.2} ${ty + 44} L${tx + 3.2} ${ty + 22 + k % 3 * 4} Z`, fill: c2, opacity: .9 }, G);
    s('line', { x1: tx + 2, x2: tx + 2, y1: ty + 4, y2: ty + 40, stroke: '#fff', 'stroke-width': 1, opacity: .7 }, G); });
  // vasos y aforado
  vaso(G, W * .67, mTop + 16, 40, 52, '#7fb6e0', .5); aforado(G, W * .73, mTop + 16, 16, 34, '#f0a24a'); vaso(G, W * .77, mTop + 16, 26, 34, '#b48ad8', .4, false);
  // microscopio
  const mc = [W * .84, mTop + 16], mG = s('g', {}, G);
  s('ellipse', { cx: mc[0] + 4, cy: mc[1] + 1, rx: 30, ry: 4, fill: '#1b2230', opacity: .3 }, mG);
  s('path', { d: `M${mc[0] - 26} ${mc[1]} L${mc[0] + 24} ${mc[1]} L${mc[0] + 20} ${mc[1] - 10} L${mc[0] - 22} ${mc[1] - 10} Z`, fill: '#2b3038' }, mG);
  s('path', { d: `M${mc[0] + 6} ${mc[1] - 10} Q${mc[0] + 22} ${mc[1] - 40} ${mc[0] + 6} ${mc[1] - 78}`, fill: 'none', stroke: '#e9ecef', 'stroke-width': 11, 'stroke-linecap': 'round' }, mG);
  s('path', { d: `M${mc[0] + 9} ${mc[1] - 14} Q${mc[0] + 24} ${mc[1] - 42} ${mc[0] + 10} ${mc[1] - 76}`, fill: 'none', stroke: '#b9c1c8', 'stroke-width': 3, opacity: .8 }, mG);
  s('rect', { x: mc[0] - 22, y: mc[1] - 40, width: 30, height: 5, rx: 1, fill: '#2b3038' }, mG);
  s('path', { d: `M${mc[0] - 2} ${mc[1] - 78} L${mc[0] - 18} ${mc[1] - 104} L${mc[0] - 10} ${mc[1] - 108} L${mc[0] + 6} ${mc[1] - 84} Z`, fill: '#e9ecef', stroke: '#9fa9b1', 'stroke-width': 1 }, mG);
  s('rect', { x: mc[0] - 24, y: mc[1] - 116, width: 9, height: 12, rx: 2, fill: '#2b3038', transform: `rotate(-32 ${mc[0] - 20} ${mc[1] - 110})` }, mG);
  s('path', { d: `M${mc[0] - 6} ${mc[1] - 58} L${mc[0] - 6} ${mc[1] - 44} M${mc[0] - 1} ${mc[1] - 60} L${mc[0] - 1} ${mc[1] - 44}`, stroke: '#8a949c', 'stroke-width': 3 }, mG);
  s('circle', { cx: mc[0] + 15, cy: mc[1] - 30, r: 5, fill: '#2b3038' }, mG); s('circle', { cx: mc[0] + 15, cy: mc[1] - 30, r: 2, fill: '#6f7a84' }, mG);
  // monitor con curva de titulación que se dibuja
  const mo = [W * .5, mTop - 128, 120, 78]; s('rect', { x: mo[0] - 4, y: mo[1] - 4, width: mo[2] + 8, height: mo[3] + 8, rx: 4, fill: '#20262c' }, G);
  s('rect', { x: mo[0], y: mo[1], width: mo[2], height: mo[3], fill: '#0f2236' }, G); s('rect', { x: mo[0] + mo[2] / 2 - 4, y: mo[1] + mo[3] + 4, width: 8, height: 30, fill: '#3a424a' }, G);
  s('rect', { x: mo[0] + mo[2] / 2 - 22, y: mTop + 2, width: 44, height: 5, rx: 2, fill: '#3a424a' }, G);
  for (let k = 1; k < 4; k++) s('line', { x1: mo[0] + 8, x2: mo[0] + mo[2] - 8, y1: mo[1] + k * mo[3] / 4, y2: mo[1] + k * mo[3] / 4, stroke: '#24415e', 'stroke-width': 1 }, G);
  s('text', { x: mo[0] + 8, y: mo[1] + 12, 'font-size': 8, 'font-family': 'Poppins', fill: '#8fc8ff' }, G, 'pH vs. volumen (mL)');
  const curva = s('path', { fill: 'none', stroke: '#7fe0a0', 'stroke-width': 2, 'stroke-linecap': 'round' }, G);
  // luz general: viñeta suave hacia los bordes
  s('rect', { x: 0, y: 0, width: W, height: H, fill: degradado(G, [[0, '#000', 0], [.75, '#000', 0], [1, '#000', .18]], { radial: true, cx: .5, cy: .45, r: .75 }) }, G);
  const upd = t => {
    const ang = t * 6 * Math.PI * 2 / 60; mh.setAttribute('x2', f1(rl[0] + Math.sin(ang / 12 + 2) * 10)); mh.setAttribute('y2', f1(rl[1] - Math.cos(ang / 12 + 2) * 10)); mm.setAttribute('x2', f1(rl[0] + Math.sin(ang) * 15)); mm.setAttribute('y2', f1(rl[1] - Math.cos(ang) * 15));
    const vb = (o.balanza ?? 12.503) + (t % 3 < 1.2 ? Math.sin(t * 23) * .004 : 0); lectura.textContent = vb.toFixed(3).replace('.', ',') + ' g';
    const a = t * 9, bxm = ag[0], bym = ag[1] - 26; T(iman, `translate(${bxm} ${bym}) scale(${f1(Math.cos(a))} 1)`);
    burb.forEach((b, k) => { const u = (t * .8 + k / 7) % 1; b.setAttribute('cx', f1(ag[0] + Math.sin(k * 2.3 + t) * 10 * (1 - u * .6))); b.setAttribute('cy', f1(ag[1] - 26 - u * 26)); b.setAttribute('opacity', f1(Math.sin(u * Math.PI) * .8)); });
    const nivel = 120 - 60 * clamp(t / 20); buLiq.setAttribute('y', f1(mTop - 175 + (120 - nivel))); buLiq.setAttribute('height', f1(nivel - 2));
    const gu = (t * 1.4) % 1; gota.setAttribute('cx', ag[0]); gota.setAttribute('cy', f1(mTop - 44 + gu * 30)); gota.setAttribute('opacity', gu < .9 ? .9 : 0);
    let d = ''; const n = Math.floor(clamp((t % 8) / 6) * 40); for (let k = 0; k <= n; k++) { const u = k / 40, ph = 3 + 8 / (1 + Math.exp(-(u - .55) * 22)); d += (k ? ' L' : 'M') + f1(mo[0] + 8 + u * (mo[2] - 16)) + ' ' + f1(mo[1] + mo[3] - 6 - (ph - 2) / 11 * (mo[3] - 18)); } curva.setAttribute('d', d);
    vapor.forEach((v, k) => { const u = (t * .35 + k / 6) % 1; v.setAttribute('cx', f1(cx0 + 80 + Math.sin(u * 6 + k) * 8)); v.setAttribute('cy', f1(cy0 + chh - 60 - u * 80)); v.setAttribute('r', f1(4 + u * 10)); v.setAttribute('opacity', f1(Math.sin(u * Math.PI) * .45)); });
  };
  upd.meson = mTop; return upd;
}

/* ============================== AGUA ============================== */
/* rio(g, {w, lejos, cerca, color, corriente, rocas:[{x,y,r}], orillas, colorOrilla, semilla}) → upd(t)
   Río en perspectiva: color que pasa del reflejo del cielo (lejos) al agua profunda (cerca), reflejo de la orilla lejana
   que ondula por franjas, líneas de corriente más rápidas y largas cerca del espectador, brillo del sol (o de la luna),
   piedras con espuma aguas arriba y estela aguas abajo, orilla cercana con piedras y juncos que se mecen. */
function rio(g, o = {}) {
  const W = o.w ?? 1010, yF = o.lejos ?? 470, yN = o.cerca ?? 640, col = o.color ?? '#3f8f9a', R = rng(o.semilla ?? 61), v0 = o.corriente ?? 40, G = s('g', {}, g), P = ESC.pal, noche = ESC.hora === 'noche';
  const borde = x => yN + 10 * (fbm1(x / 160, (o.semilla ?? 61) + 3, 3) - .5);
  let d = `M-30 ${yF} L${W + 30} ${yF}`; for (let x = W + 30; x >= -30; x -= 15) d += ` L${x} ${f1(borde(x))}`; d += ' Z';
  s('path', { d, fill: degradado(G, [[0, mixc(P.cielo[2], col, .35)], [.3, mixc(P.cielo[1], col, .62)], [1, tono(col, -.3)]]) }, G);
  const clip = clipCon(G, d), agua = s('g', { 'clip-path': clip }, G);
  // reflejo de la orilla lejana en franjas que ondulan
  const colO = o.colorOrilla ?? '#4f7a45', id = uid('rf'); let dr = `M-40 ${yF}`; for (let x = -40; x <= W + 40; x += 20) dr += ` L${x} ${f1(yF + 10 + 26 * fbm1(x / 90, 9, 3))}`; dr += ` L${W + 40} ${yF} Z`;
  s('path', { id, d: dr, fill: tono(colO, -.25) }, defsDe(G));
  const franjas = []; for (let k = 0; k < 9; k++) { const y0 = yF + k * 5, cid = uid('fr'), cp = s('clipPath', { id: cid }, defsDe(G)); s('rect', { x: -50, y: y0, width: W + 100, height: 5.2 }, cp);
    const fg = s('g', { 'clip-path': `url(#${cid})`, opacity: f1(.55 - k * .04) }, agua); s('use', { href: '#' + id }, fg); franjas.push([fg, k]); }
  s('rect', { x: -30, y: yF, width: W + 60, height: 3, fill: '#fff', opacity: .35 }, agua);
  // brillo del astro: columna de destellos bajo el sol o la luna
  const brillos = []; const sx = ESC.sol[0];
  for (let k = 0; k < 46; k++) { const u = R(), y = yF + (yN - yF) * Math.pow(u, 1.2), ancho = 18 + 90 * u; brillos.push([s('ellipse', { cx: f1(sx + (R() - .5) * ancho), cy: f1(y), rx: f1(2 + 9 * u * R()), ry: f1(.8 + 1.2 * u), fill: noche ? '#e9ecff' : '#fffbe6', opacity: 0 }, agua), R() * 6, 2 + R() * 3]); }
  // líneas de corriente
  const lineas = []; for (let k = 0; k < (o.lineas ?? 80); k++) { const u = R(), y = yF + (yN - yF) * Math.pow(u, 1.3) + 4, L = 10 + 46 * u, w = .7 + 1.6 * u;
    lineas.push([s('path', { d: `M0 0 q${f1(L / 2)} ${f1(-1.5 - u * 2)} ${f1(L)} 0`, fill: 'none', stroke: noche ? '#c9d2ff' : '#ffffff', 'stroke-width': f1(w), 'stroke-linecap': 'round', opacity: f1(.18 + .32 * u) }, agua), R() * (W + 200), y, v0 * (.35 + u * 1.1) * (.8 + R() * .4)]); }
  // piedras con espuma y estela
  const espumas = [];
  (o.rocas || []).forEach(({ x, y, r }, i) => { const rg = s('g', {}, agua);
    for (let k = 0; k < 3; k++) espumas.push([s('path', { d: `M${f1(x + r * .4)} ${f1(y - r * .1 + k * 2)} l${f1(r * (1.6 + k))} ${f1(-r * .25 * (k + 1) * .5)} M${f1(x + r * .4)} ${f1(y + r * .25 + k * 2)} l${f1(r * (1.6 + k))} ${f1(r * .25 * (k + 1) * .6)}`, stroke: '#fff', 'stroke-width': 1.4, fill: 'none', opacity: .5, 'stroke-linecap': 'round' }, rg), k, 'estela']);
    const pts = []; for (let q = 0; q < 9; q++) { const a = Math.PI + q / 8 * Math.PI; pts.push([x + Math.cos(a) * r * (1 + (R() - .5) * .3), y + Math.sin(a) * r * .75 * (1 + (R() - .5) * .3)]); }
    s('path', { d: suaveD(pts, true), fill: degradado(G, [[0, '#9a958a'], [1, '#5d5850']]) }, G);
    s('path', { d: `M${f1(x - r * .6)} ${f1(y - r * .55)} q${f1(r * .4)} ${f1(-r * .3)} ${f1(r * .8)} ${f1(-r * .1)}`, stroke: '#fff', 'stroke-width': 1.4, opacity: .35, fill: 'none' }, G);
    for (let k = 0; k < 4; k++) espumas.push([s('ellipse', { cx: f1(x - r * .9 + k * r * .25), cy: f1(y + 1), rx: f1(r * .35), ry: f1(r * .12), fill: '#fff', opacity: .6 }, G), k + i * 2, 'espuma']); });
  // orilla cercana: barro, piedras y juncos
  const juncos = [];
  if (o.orillas !== false) {
    let dn = `M-30 ${H0(-30)}`; function H0(x) { return f1(borde(x) - 2); } for (let x = -30; x <= W + 30; x += 15) dn += ` L${x} ${H0(x)}`; dn += ` L${W + 30} ${yN + 200} L-30 ${yN + 200} Z`;
    s('path', { d: dn, fill: degradado(G, [[0, '#7a6a52'], [.12, '#8c7b5c'], [1, '#6b8a4a']]) }, G);
    s('path', { d: dn, fill: 'none', stroke: '#fff', 'stroke-width': 1.2, opacity: .25 }, G);
    for (let k = 0; k < 40; k++) { const x = R() * W, y = borde(x) + 3 + R() * 14, r = 2 + R() * 6; s('ellipse', { cx: f1(x), cy: f1(y), rx: f1(r * 1.3), ry: f1(r * .7), fill: mixc('#8f8778', '#bdb5a4', R()) }, G); s('ellipse', { cx: f1(x - r * .3), cy: f1(y - r * .25), rx: f1(r * .5), ry: f1(r * .2), fill: '#fff', opacity: .3 }, G); }
    for (let k = 0; k < (o.juncos ?? 14); k++) { const x = R() * W, y = borde(x) + 8 + R() * 10, J = s('g', {}, G), h = 30 + R() * 40;
      for (let q = 0; q < 7; q++) { const a = (q - 3) * 7 + (R() - .5) * 6, hx = Math.sin(a * Math.PI / 180) * h, hy = -Math.cos(a * Math.PI / 180) * h * (.7 + R() * .3);
        s('path', { d: `M${f1(x)} ${f1(y)} q${f1(hx * .3)} ${f1(hy * .6)} ${f1(hx)} ${f1(hy)}`, stroke: mixc('#4e7a3a', '#9bb35a', R()), 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, J); }
      if (R() < .5) s('rect', { x: f1(x - 1.6), y: f1(y - h * .95), width: 3.2, height: f1(h * .18), rx: 1.6, fill: '#6b4a2a' }, J);
      juncos.push([J, x, y, R() * 6]); }
  }
  // orilla lejana: borde de pasto con arbustos
  if (o.orillas !== false) { s('rect', { x: -30, y: yF - 4, width: W + 60, height: 5, fill: tono(colO, -.1) }, G);
    for (let k = 0; k < 26; k++) { const x = R() * W, r = 6 + R() * 12; s('ellipse', { cx: f1(x), cy: f1(yF - r * .4), rx: f1(r * 1.4), ry: f1(r * .8), fill: lejania(mixc(colO, '#2f5a30', R()), .2) }, G); } }
  return t => {
    franjas.forEach(([fg, k]) => T(fg, `translate(${f1(Math.sin(t * 1.3 + k * .9) * (2 + k * 1.2))} 0)`));
    brillos.forEach(([e, ph, fr]) => e.setAttribute('opacity', f1(Math.max(0, Math.sin(t * fr + ph)) * (noche ? .6 : .85))));
    lineas.forEach(([e, x0, y, v]) => { const x = ((x0 + v * t) % (W + 200)) - 100; T(e, `translate(${f1(x)} ${f1(y + Math.sin(t * 1.7 + x0) * .8)})`); });
    espumas.forEach(([e, k, tipo]) => e.setAttribute('opacity', f1(tipo === 'espuma' ? .35 + .35 * Math.abs(Math.sin(t * 3 + k)) : .25 + .3 * Math.abs(Math.sin(t * 2.2 + k * 1.3)))));
    const vw = ESC.viento(t); juncos.forEach(([J, x, y, ph]) => T(J, `rotate(${f1(Math.sin(t * 1.8 + ph) * 3 + vw * .02)} ${f1(x)} ${f1(y)})`));
  };
}

/* mar(g, {w, horizonte, orilla, color, arena, semilla}) → upd(t)
   Mar abierto: horizonte nítido con bruma, degradado del azul profundo al turquesa, crestas que avanzan hacia la orilla,
   brillo del sol, y la orilla con el agua que sube y baja (resaca) dejando arena mojada y espuma. */
function mar(g, o = {}) {
  const W = o.w ?? 1010, yH = o.horizonte ?? 380, yO = o.orilla ?? 600, col = o.color ?? '#1f8fa6', R = rng(o.semilla ?? 71), G = s('g', {}, g), P = ESC.pal, noche = ESC.hora === 'noche';
  s('rect', { x: -30, y: yH, width: W + 60, height: yO - yH + 40, fill: degradado(G, [[0, mixc(P.cielo[2], tono(col, -.35), .7)], [.25, tono(col, -.15)], [.75, col], [1, mixc(col, '#7fe0d2', .55)]]) }, G);
  s('rect', { x: -30, y: yH - 2, width: W + 60, height: 8, fill: P.aire, opacity: .55 }, G);
  const crestas = []; for (let k = 0; k < 34; k++) { const u = R(), L = 20 + 120 * u;
    crestas.push([s('path', { d: `M0 0 q${f1(L / 2)} ${f1(-2 - 3 * u)} ${f1(L)} 0`, fill: 'none', stroke: '#fff', 'stroke-width': f1(.8 + 2 * u), opacity: f1(.2 + .3 * u), 'stroke-linecap': 'round' }, G), R() * W, u, R() * 10]); }
  const brillos = []; for (let k = 0; k < 40; k++) { const u = R(), y = yH + 4 + (yO - yH - 30) * Math.pow(u, 1.4); brillos.push([s('ellipse', { cx: f1(ESC.sol[0] + (R() - .5) * (20 + 140 * u)), cy: f1(y), rx: f1(2 + 10 * u * R()), ry: f1(.7 + u), fill: noche ? '#e9ecff' : '#fffbe6', opacity: 0 }, G), R() * 6, 2 + R() * 3]); }
  const arena = o.arena ?? '#ecd9b0';
  s('rect', { x: -30, y: yO - 8, width: W + 60, height: 300, fill: degradado(G, [[0, tono(arena, -.18)], [.25, arena], [1, tono(arena, .1)]]) }, G);
  const mojada = s('path', { fill: tono(arena, -.3), opacity: .55 }, G), lengua = s('path', { fill: mixc(col, '#bff3ea', .6), opacity: .75 }, G), espuma = s('path', { fill: 'none', stroke: '#ffffff', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .9 }, G);
  for (let k = 0; k < 30; k++) s('circle', { cx: f1(R() * W), cy: f1(yO + 30 + R() * 200), r: f1(.8 + R() * 1.6), fill: tono(arena, -.35), opacity: .6 }, G);
  const linea = (y0, a, ph) => { let d = `M-30 ${f1(y0)}`; for (let x = -30; x <= W + 30; x += 20) d += ` L${x} ${f1(y0 + a * Math.sin(x / 70 + ph) + 3 * Math.sin(x / 23 + ph * 2))}`; return d; };
  return t => {
    crestas.forEach(([e, x0, u, ph]) => { const ciclo = (t * .12 + ph) % 1, y = yH + 6 + (yO - yH - 10) * Math.pow((u * .6 + ciclo * .4), 1.3); T(e, `translate(${f1((x0 + t * 6) % (W + 140) - 70)} ${f1(y)})`); e.setAttribute('opacity', f1(Math.sin(ciclo * Math.PI) * (.2 + .35 * u))); });
    brillos.forEach(([e, ph, fr]) => e.setAttribute('opacity', f1(Math.max(0, Math.sin(t * fr + ph)) * .85)));
    const sw = Math.sin(t * .9), y1 = yO + 14 + 14 * sw, y2 = yO + 26 + 10 * Math.max(sw, Math.sin(t * .9 - .6));
    lengua.setAttribute('d', linea(y1, 4, t * .5) + ` L${W + 30} ${yO - 10} L-30 ${yO - 10} Z`); espuma.setAttribute('d', linea(y1, 4, t * .5));
    mojada.setAttribute('d', linea(y2, 3, t * .3) + ` L${W + 30} ${yO - 10} L-30 ${yO - 10} Z`);
  };
}

/* ============================== CULTIVOS ============================== */
/* cafeto(g, x, y, esc, R) → grupo · arbusto cónico: ramas en pisos con hojas opuestas brillantes y nudos con cerezas
   (verdes, amarillas, rojas y vino). Lo usa cafetal(); también sirve suelto. */
function cafeto(g, x, y, e, R, o = {}) {
  const G = s('g', {}, g), H = 130 * e, hoja = '#2c5a32', brillo = '#6aa35a', pisos = e > .6 ? 7 : 5, mad = o.madurez ?? .6, det = e > .55, ls = ladoSol(x);
  s('ellipse', { cx: f1(x), cy: f1(y + 2), rx: f1(46 * e), ry: f1(6 * e), fill: '#2a2018', opacity: .28 }, G);
  // masa de follaje cónica (oscura) que llena los huecos entre hojas
  const cono = []; for (let i = 0; i <= 12; i++) { const u = i / 12, a = Math.PI * u; cono.push([x - Math.cos(a) * 48 * e * (.75 + .25 * Math.sin(a * 3 + x)), y - 8 * e - Math.sin(a) * H * .9 * (u < .5 ? .9 + u * .2 : 1.1 - u * .2)]); }
  s('path', { d: suaveD([[x - 50 * e, y - 6 * e], ...cono.slice(1, -1), [x + 50 * e, y - 6 * e]], true), fill: degradado(G, [[0, '#1d3f24'], [1, '#26502c']]) }, G);
  s('path', { d: `M${f1(x)} ${f1(y)} L${f1(x)} ${f1(y - 14 * e)}`, stroke: '#5a4030', 'stroke-width': f1(3.4 * e + .6), 'stroke-linecap': 'round' }, G);
  for (let p = 0; p < pisos; p++) { const u = (p + 1) / pisos, yy = y - H + H * u * .88, L = (8 + 44 * Math.sqrt(u)) * e, luz = 1 - u * .6;
    for (const sd of [-1, 1]) { const xe = x + sd * L, ye = yy + 10 * e * u;
      const nh = det ? 5 : 3; for (let k = 0; k < nh; k++) { const v = (k + .6) / nh, hx = lerp(x, xe, v), hy = lerp(yy, ye, v * v), lw = (19 - k * 1.6) * e;
        for (const lado of [-1, 1]) { const ang = sd * (lado > 0 ? 115 : 65) + (R() - .5) * 20, cx = hx + Math.cos((ang - 90) * Math.PI / 180) * lw * .45, cy = hy + Math.sin((ang - 90) * Math.PI / 180) * lw * .28;
          const c = mixc(hoja, sd === ls ? brillo : '#1f4426', (sd === ls ? .25 : .4) * luz + R() * .15);
          s('ellipse', { cx: f1(cx), cy: f1(cy), rx: f1(lw * .5), ry: f1(lw * .2), fill: c, transform: `rotate(${f1(ang - 90)} ${f1(cx)} ${f1(cy)})` }, G);
          if (det && R() < .55) s('path', { d: `M${f1(cx - lw * .35)} ${f1(cy)} L${f1(cx + lw * .35)} ${f1(cy)}`, stroke: brillo, 'stroke-width': .7, opacity: .6, transform: `rotate(${f1(ang - 90)} ${f1(cx)} ${f1(cy)})` }, G); }
        if (k > 0 && R() < .42) { const nc = det ? 3 + Math.floor(R() * 4) : 2; for (let c = 0; c < nc; c++) { const m = R(), cc = m < mad * .75 ? '#b8232b' : m < mad ? '#6e1a28' : m < mad + .12 ? '#d9ac35' : '#7c9c46', rr = 2.1 * e + .3;
          const bx = hx + (c - nc / 2) * 2.6 * e, by = hy + 4 * e + (c % 2) * 2 * e; s('circle', { cx: f1(bx), cy: f1(by), r: f1(rr), fill: cc }, G);
          if (det) s('circle', { cx: f1(bx - .6 * e), cy: f1(by - .7 * e), r: f1(rr * .32), fill: '#fff', opacity: .55 }, G); } } } } }
  return G;
}
/* cafetal(g, {x0, x1, base, filas, separacion, madurez, sombrio, semilla}) → upd(t) · surcos de café en ladera
   con sombrío de plátano; las filas de atrás más pequeñas y veladas por la bruma */
function cafetal(g, o = {}) {
  const x0 = o.x0 ?? -20, x1 = o.x1 ?? 1030, base = o.base ?? 640, nf = o.filas ?? 3, sep = o.separacion ?? 55, R = rng(o.semilla ?? 81), G = s('g', {}, g), plantas = [], extras = [];
  for (let f = 0; f < nf; f++) { const u = nf > 1 ? f / (nf - 1) : 1, e = .5 + .5 * u, y = base - (nf - 1 - f) * sep, F = s('g', { opacity: 1 }, G), paso = 62 * e;
    s('path', { d: `M${x0} ${f1(y + 4)} L${x1} ${f1(y + 4)} L${x1} ${f1(y + 14 * e)} L${x0} ${f1(y + 14 * e)} Z`, fill: '#6b5038', opacity: .5 }, F);
    for (let x = x0 + (f % 2) * paso * .5; x < x1; x += paso * (.85 + R() * .3)) {
      if (o.sombrio !== false && f === 0 && R() < .1) { extras.push(platano(F, { x, y, alto: 230 * e, semilla: Math.floor(R() * 999) })); continue; }
      const P = cafeto(F, x, y, e * (.9 + R() * .2), R, o); plantas.push([P, x, y, R() * 6, e]); }
    if (u < 1) s('rect', { x: x0, y: y - 140, width: x1 - x0, height: 160, fill: ESC.aire, opacity: f1((1 - u) * .22) }, F); }
  return t => { const v = ESC.viento(t); plantas.forEach(([P, x, y, ph, e]) => T(P, `rotate(${f1(Math.sin(t * 1.4 + ph) * .8 + v * .008)} ${f1(x)} ${f1(y)})`)); extras.forEach(u => u(t)); };
}
/* platano(g, {x, y, alto, racimo, semilla}) → upd(t) · seudotallo con vetas, hojas enormes con nervio y desgarros,
   hojas viejas secas que cuelgan, racimo con manos de plátano y bellota morada; las hojas se mecen con el viento */
function platano(g, o = {}) {
  const x = o.x ?? 500, y = o.y ?? 600, Hh = o.alto ?? 260, R = rng(o.semilla ?? 91), G = s('g', {}, g), ls = ladoSol(x), w = Hh * .032, top = y - Hh * .55;
  s('ellipse', { cx: f1(x), cy: f1(y + 2), rx: f1(w * 2.2), ry: f1(w * .35), fill: '#2a2018', opacity: .25 }, G);
  const hojasG = s('g', {}, G), hojas = [];
  const hojaD = (L, ang, cae, roto) => { const pts = [], pts2 = [], n = 10; for (let i = 0; i <= n; i++) { const u = i / n, a = ang + cae * u * u, px = Math.cos(a) * L * u, py = Math.sin(a) * L * u, ww = Hh * .08 * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (u < .1 ? u * 10 : 1);
      const nx = -Math.sin(a), ny = Math.cos(a); pts.push([px + nx * ww, py + ny * ww]); pts2.unshift([px - nx * ww * (roto && i % 3 === 1 ? .35 : 1), py - ny * ww * (roto && i % 3 === 1 ? .35 : 1)]); }
    return { d: suaveD([[0, 0], ...pts, ...pts2], true), nervio: `M0 0 Q${f1(Math.cos(ang + cae * .3) * L * .5)} ${f1(Math.sin(ang + cae * .3) * L * .5)} ${f1(Math.cos(ang + cae) * L)} ${f1(Math.sin(ang + cae) * L)}` }; };
  for (let k = 0; k < 9; k++) { const seca = k < 2, sd = k % 2 ? 1 : -1, ang = seca ? Math.PI / 2 + sd * .3 : -Math.PI / 2 + sd * (.18 + (k - 2) * .17), L = Hh * (seca ? .3 : .52 + R() * .12), cae = seca ? 0 : sd * (.35 + (k - 2) * .1 + R() * .2);
    const H = s('g', {}, hojasG), hd = hojaD(L, ang, cae, !seca && R() < .7), col = seca ? '#9b8a52' : mixc('#3f7d3a', '#6fa64a', R() * .6);
    s('path', { d: hd.d, fill: col }, H); if (!seca) s('path', { d: hd.d, fill: degradado(G, [[0, '#fff', ls > 0 ? 0 : .18], [1, '#fff', ls > 0 ? .18 : 0]], { x1: 0, x2: 1, y1: 0, y2: 0 }) }, H);
    s('path', { d: hd.nervio, fill: 'none', stroke: seca ? '#7a6a3a' : '#c9d98a', 'stroke-width': 1.6 }, H); hojas.push([H, R() * 6, seca]); }
  s('path', { d: polyD([[x - w, y], [x + w, y], [x + w * .7, top], [x - w * .7, top]]), fill: degradado(G, [[0, '#6f8f4a'], [1, '#4f6a34']], { x1: 0, x2: 1, y1: 0, y2: 0 }) }, G);
  for (let k = 0; k < 5; k++) s('path', { d: `M${f1(x - w * .7 + k * w * .35)} ${f1(y)} L${f1(x - w * .5 + k * w * .25)} ${f1(top)}`, stroke: k % 2 ? '#8a7a4a' : '#3f5a2c', 'stroke-width': 1.2, opacity: .5 }, G);
  s('path', { d: `M${f1(x - w)} ${f1(y - Hh * .2)} q${f1(-w)} ${f1(-Hh * .1)} ${f1(-w * .4)} ${f1(-Hh * .25)}`, fill: 'none', stroke: '#9b8a52', 'stroke-width': f1(w * .6), opacity: .7 }, G);
  const rac = s('g', {}, G);
  if (o.racimo !== false) { const rx = x + w * 1.2 * ls, ry = top + 10; s('path', { d: `M${f1(x)} ${f1(top)} Q${f1(rx + 10 * ls)} ${f1(top - 4)} ${f1(rx)} ${f1(ry + Hh * .22)}`, fill: 'none', stroke: '#5a6a34', 'stroke-width': 3 }, rac);
    for (let m = 0; m < 6; m++) { const my = ry + 10 + m * Hh * .028, mw = Hh * (.05 - m * .004); for (let q = 0; q < 6; q++) { const a = (q - 2.5) * .38, bx = rx + Math.sin(a) * mw, by = my;
      s('path', { d: `M${f1(rx)} ${f1(by)} Q${f1(bx + Math.sin(a) * 4)} ${f1(by + 2)} ${f1(bx + Math.sin(a) * 6)} ${f1(by - Hh * .03)}`, fill: 'none', stroke: q % 2 ? '#7aa548' : '#8fbb55', 'stroke-width': f1(Hh * .012 + 1), 'stroke-linecap': 'round' }, rac); } }
    s('path', { d: `M${f1(rx)} ${f1(ry + Hh * .22)} q${f1(-6)} ${f1(Hh * .05)} 0 ${f1(Hh * .08)} q6 ${f1(-Hh * .03)} 0 ${f1(-Hh * .08)}`, fill: '#6b2a44' }, rac); }
  T(hojasG, `translate(${f1(x)} ${f1(top)})`);
  return t => { const v = ESC.viento(t); hojas.forEach(([H, ph, seca]) => T(H, `rotate(${f1(Math.sin(t * (seca ? .8 : 1.3) + ph) * (seca ? 1.5 : 3.5) + v * .03)})`)); T(rac, `rotate(${f1(Math.sin(t * .9) * .8)} ${f1(x)} ${f1(top)})`); };
}
/* cana(g, {x0, x1, base, alto, filas, semilla}) → upd(t) · cañaduzal denso: tallos con nudos (verde amarillo a morado),
   hojas largas y finas que se arquean, espigas plateadas opcionales; se mece por grupos con el viento */
function cana(g, o = {}) {
  const x0 = o.x0 ?? -20, x1 = o.x1 ?? 1030, base = o.base ?? 640, Hh = o.alto ?? 230, R = rng(o.semilla ?? 101), G = s('g', {}, g), grupos = [];
  for (let f = 0; f < (o.filas ?? 2); f++) { const e = f ? 1 : .8, yb = base - (f ? 0 : 18), cap = s('g', {}, G);
    for (let x = x0; x < x1; x += 34 * e) { const M = s('g', {}, cap); grupos.push([M, x, yb, R() * 6, e]);
      for (let k = 0; k < 6; k++) { const xs = x + (R() - .5) * 26 * e, h = Hh * e * (.75 + R() * .35), lean = (R() - .5) * 10, col = mixc(R() < .5 ? '#9fb34a' : '#8a6a5a', '#c9c06a', R() * .4);
        s('path', { d: `M${f1(xs)} ${f1(yb)} L${f1(xs + lean)} ${f1(yb - h)}`, stroke: col, 'stroke-width': f1(3.2 * e), 'stroke-linecap': 'round' }, M);
        for (let n = 1; n < 8; n++) { const u = n / 8; s('line', { x1: f1(xs + lean * u - 2 * e), x2: f1(xs + lean * u + 2 * e), y1: f1(yb - h * u), y2: f1(yb - h * u), stroke: '#4f5a2a', 'stroke-width': 1.3, opacity: .7 }, M); }
        for (let n = 0; n < 8; n++) { const u = .4 + n * .075, hx = xs + lean * u, hy = yb - h * u, sd = n % 2 ? 1 : -1, L = (40 + R() * 40) * e;
          s('path', { d: `M${f1(hx)} ${f1(hy)} q${f1(sd * L * .5)} ${f1(-L * .45)} ${f1(sd * L)} ${f1(L * .15)}`, fill: 'none', stroke: mixc('#4f8a3a', '#8fb04a', R()), 'stroke-width': f1(2.4 * e), 'stroke-linecap': 'round' }, M); }
        if (o.espigas && R() < .3) s('path', { d: `M${f1(xs + lean)} ${f1(yb - h)} q${f1(4)} ${f1(-18 * e)} ${f1(2)} ${f1(-34 * e)}`, stroke: '#e8e2d6', 'stroke-width': 3, fill: 'none', opacity: .8 }, M); } }
    if (!f) s('rect', { x: x0, y: yb - Hh, width: x1 - x0, height: Hh, fill: ESC.aire, opacity: .18 }, cap); }
  return t => { const v = ESC.viento(t); grupos.forEach(([M, x, y, ph, e]) => T(M, `rotate(${f1(Math.sin(t * 1.5 + ph + x * .01) * 1.6 + v * .02)} ${f1(x)} ${f1(y)})`)); };
}

/* ============================== MÁS ANIMALES ============================== */
/* caballo(g, {x, y, esc, color:'castano'|'negro'|'tordo'|'bayo', mula, carga, dir, cabeza:'pastar'|'alerta'|'auto', camina:[[t0,t1,dx]], semilla}) → upd(t)
   Caballo de silla (o mula, con orejas largas y crin corta): dorso con cruz y grupa, vientre recogido, patas largas
   con rodilla, corvejón y cascos, cuello arqueado con crin en mechones, cabeza larga con ollar y ojo. Pasta, levanta
   la cabeza, mueve las orejas, espanta moscas con la cola y camina al paso (diagonales). carga: aparejo con dos bultos de café. */
const PELAJES = { castano: ['#8a5230', '#4a2a18', '#2a1c16'], negro: ['#3a302c', '#1c1614', '#141010'], tordo: ['#d8d3cb', '#8f8a84', '#5a5550'], bayo: ['#c7985a', '#7a5530', '#3a2a1e'], mula: ['#6b4a36', '#3e2a1e', '#241812'] };
function caballo(g, o = {}) {
  const x = o.x ?? 500, y = o.y ?? 600, e = o.esc ?? 1, mula = !!o.mula, [c0, c1, crin] = PELAJES[mula ? 'mula' : o.color] || PELAJES.castano, R = rng(o.semilla ?? 111), dir = o.dir ?? 1, mov = o.camina || [];
  const G = s('g', {}, g), piel = k => degradado(G, [[0, tono(c0, .15)], [.6, c0], [1, mixc(c0, c1, k)]]);
  const sombra = s('ellipse', { cx: 0, cy: 1, rx: 66, ry: 5.5, fill: '#2a2018', opacity: .26 }, G);
  const pata = (P, px, tras, lejos) => { const c = lejos ? mixc(c0, c1, .75) : c0, d = tras ? suaveD([[-11, -62], [9, -60], [6, -40], [2, -28], [3, -8], [4, -1], [-4, -1], [-4, -8], [-7, -24], [-13, -40]], true) : suaveD([[-8, -58], [8, -58], [5, -36], [4, -28], [4, -8], [4.5, -1], [-3.5, -1], [-3, -8], [-4, -28], [-5, -36]], true);
    s('path', { d, fill: lejos ? c : piel(.6) }, P); s('path', { d: polyD([[-4.5, -6], [5, -6], [6, 0], [-5, 0]]), fill: '#2b2420' }, P);
    if (!mula && o.color === 'castano') s('path', { d: polyD([[-4, -16], [4.5, -16], [4.5, -6], [-4, -6]]), fill: '#efe8dc', opacity: lejos ? .6 : .9 }, P); T(P, `translate(${px} 0)`); return P; };
  const patas = { li: pata(s('g', {}, G), 28, 0, 1), ti: pata(s('g', {}, G), -40, 1, 1) };
  const cola = s('g', {}, G), colaP = []; for (let k = 0; k < 6; k++) colaP.push(s('path', { fill: 'none', stroke: mixc(crin, c1, k / 8), 'stroke-width': mula ? 2 : 3.2, 'stroke-linecap': 'round' }, cola));
  const dB = suaveD([[-54, -100], [-30, -102], [-6, -97], [18, -99], [34, -106], [50, -90], [54, -72], [44, -60], [14, -56], [-14, -57], [-40, -62], [-56, -76]], true);
  s('path', { d: dB, fill: piel(.7) }, G);
  const cB = s('g', { 'clip-path': clipCon(G, dB) }, G);
  s('path', { d: 'M-60 -66 Q0 -50 60 -62 L60 -40 L-60 -40 Z', fill: '#000', opacity: .16 }, cB); s('path', { d: 'M40 -100 Q52 -84 44 -62', fill: 'none', stroke: '#000', 'stroke-width': 6, opacity: .08 }, cB);
  s('path', { d: 'M-44 -98 Q-30 -80 -42 -62', fill: 'none', stroke: '#000', 'stroke-width': 8, opacity: .08 }, cB); s('path', { d: 'M-52 -100 Q-6 -104 30 -103', fill: 'none', stroke: '#fff', 'stroke-width': 4, opacity: .22 }, cB);
  if (o.color === 'tordo') for (let k = 0; k < 40; k++) s('circle', { cx: f1(-50 + R() * 100), cy: f1(-100 + R() * 40), r: f1(2 + R() * 3), fill: c1, opacity: .25 }, cB);
  patas.ld = pata(s('g', {}, G), 40, 0, 0); patas.td = pata(s('g', {}, G), -30, 1, 0);
  // carga: enjalma y dos bultos de café
  if (o.carga) { s('path', { d: suaveD([[-26, -104], [24, -108], [30, -84], [-30, -82]], true), fill: '#7a2a2a' }, G); s('path', { d: 'M-24 -100 L24 -103', stroke: '#e8c27a', 'stroke-width': 2 }, G);
    [[-22, -96], [6, -98]].forEach(([bx, by], i) => { s('path', { d: suaveD([[bx - 13, by - 18], [bx + 15, by - 20], [bx + 17, by + 16], [bx - 14, by + 18]], true), fill: degradado(G, [[0, '#d9b97a'], [1, '#a8854e']]) }, G);
      for (let q = 0; q < 4; q++) s('line', { x1: bx - 12, x2: bx + 15, y1: by - 12 + q * 8, y2: by - 13 + q * 8, stroke: '#8a6a3a', 'stroke-width': .8, opacity: .6 }, G);
      s('text', { x: bx - 9, y: by + 4, 'font-size': 7, 'font-family': 'Poppins', 'font-weight': 700, fill: '#5a3a1a' }, G, 'CAFÉ'); });
    s('path', { d: 'M-34 -96 Q-46 -70 -40 -60 M30 -100 Q42 -86 40 -76', fill: 'none', stroke: '#4a3020', 'stroke-width': 2 }, G); }
  // cuello y cabeza
  const cue = s('g', {}, G), cab = s('g', {}, cue), orejas = s('g', {}, cab);
  const dN = suaveD([[-14, 6], [-6, -10], [14, -26], [36, -36], [46, -32], [40, -18], [20, 2], [6, 16], [-10, 18]], true);
  s('path', { d: dN, fill: degradado(G, [[0, tono(c0, .14)], [1, mixc(c0, c1, .5)]]) }, cue);
  const crinG = s('g', {}, cue); for (let k = 0; k < (mula ? 10 : 9); k++) { const u = k / 9, cx = lerp(-8, 38, u), cy = lerp(-8, -35, u) - 2;
    s('path', { d: mula ? `M${f1(cx)} ${f1(cy)} l2 -4` : `M${f1(cx)} ${f1(cy)} q${f1(-4)} ${f1(10)} ${f1(-3 + (R() - .5) * 4)} ${f1(16 + R() * 6)}`, stroke: crin, 'stroke-width': mula ? 3 : 4, fill: 'none', 'stroke-linecap': 'round' }, crinG); }
  T(cab, 'translate(42 -30)');
  const dH = suaveD([[-6, -6], [6, -6], [26, 4], [40, 12], [44, 20], [38, 26], [22, 22], [4, 16], [-8, 6]], true);
  s('path', { d: dH, fill: degradado(G, [[0, tono(c0, .14)], [1, mixc(c0, c1, .4)]], { x1: 0, y1: 0, x2: .3, y2: 1 }) }, cab);
  s('path', { d: suaveD([[34, 12], [43, 17], [42, 25], [35, 24]], true), fill: mixc(c0, mula ? '#c9b49a' : '#2a201c', .55) }, cab);
  s('ellipse', { cx: 40, cy: 17, rx: 1.8, ry: 1.2, fill: '#120c0a' }, cab); s('path', { d: 'M36 24 q4 1 7 -1', fill: 'none', stroke: '#120c0a', 'stroke-width': .8, opacity: .6 }, cab);
  s('ellipse', { cx: 8, cy: 2, rx: 2.8, ry: 2.2, fill: '#140e0c' }, cab); s('circle', { cx: 8.8, cy: 1.4, r: .8, fill: '#fff', opacity: .8 }, cab);
  if (!mula && o.color !== 'tordo') s('path', { d: suaveD([[2, -5], [12, -1], [30, 9], [26, 11], [10, 3]], true), fill: '#f2ece2', opacity: .85 }, cab);
  if (o.carga || o.jaquima) s('path', { d: 'M4 -6 L6 14 M6 10 L32 22 M2 4 L-6 8', stroke: '#5a3a24', 'stroke-width': 1.8, fill: 'none' }, cab);
  const ore = mula ? 'M0 0 Q2 -18 8 -22 Q8 -10 4 1 Z' : 'M0 0 Q1 -10 5 -13 Q6 -6 4 1 Z';
  s('path', { d: ore, fill: mixc(c0, c1, .3), transform: 'translate(-1 -5) rotate(-12)' }, orejas); s('path', { d: ore, fill: c0, transform: 'translate(3 -5) rotate(4)' }, orejas);
  if (!mula) s('path', { d: 'M-2 -6 q6 -4 10 2 q-2 6 -8 5', fill: crin }, cab);
  const ph = R() * 10;
  return t => {
    let dx = 0, v = 0; for (const [a, b, d] of mov) { if (t >= b) dx += d; else if (t > a) { const u = (t - a) / (b - a); dx += d * u; v = Math.abs(d) / (b - a); } }
    const andando = v > 1, fase = andando ? (dx / (36 * e)) * Math.PI : 0, bob = andando ? Math.abs(Math.sin(fase)) * 1.5 : 0;
    T(G, `translate(${f1(x + dx * dir)} ${f1(y - bob * e)}) scale(${dir * e} ${e})`);
    [['ld', 0], ['ti', 0], ['li', Math.PI], ['td', Math.PI]].forEach(([k, f]) => { const a = andando ? Math.sin(fase + f) * 16 : 0, px = { ld: 40, li: 28, td: -30, ti: -40 }[k];
      T(patas[k], `translate(${px} ${andando ? f1(-Math.max(0, Math.sin(fase + f + 1.2)) * 3) : 0}) rotate(${f1(a)} 0 -58)`); });
    const u = (t + ph) % 13, arriba = o.cabeza === 'alerta' || andando ? 1 : o.cabeza === 'pastar' ? 0 : u < 7.5 ? 0 : u < 8.5 ? smooth(u - 7.5) : u < 11.8 ? 1 : 1 - smooth(u - 11.8);
    const mord = (1 - arriba) * Math.max(0, Math.sin(t * 4.6 + ph)) * 3, cab0 = andando ? Math.sin(fase * 2) * 3 : 0;
    T(cue, `translate(36 -96) rotate(${f1(lerp(70, -4, arriba) + cab0 + mord * .4)})`); T(cab, `translate(42 -30) rotate(${f1(lerp(30, 34, arriba) + mord)})`);
    const fl = (t + ph * .5) % 4 < .3 ? Math.sin(((t + ph * .5) % 4) / .3 * Math.PI) * 25 : 0; T(orejas, `rotate(${f1(-fl)} 2 -4)`);
    const sw = Math.sin(t * 1.5 + ph) * .5 + ((t + ph) % 6 < .7 ? Math.sin(((t + ph) % 6) / .7 * Math.PI) * 1.4 : 0) + (andando ? Math.sin(fase) * .3 : 0);
    colaP.forEach((p, k) => { const L = mula ? 46 : 58 + k * 2, bx = -60 + sw * 12 - k * 1.2, by = -100 + L; p.setAttribute('d', mula && k > 2 ? '' : `M-54 -98 Q${f1(-64 - k + sw * 4)} ${f1(-82 + k)} ${f1(bx + (k - 3) * 1.6)} ${f1(by)}`); });
  };
}

/* perro(g, {x, y, esc, color:'canela'|'negro'|'blanco', pose:'parado'|'sentado', dir, semilla}) → upd(t)
   Perro criollo: pecho profundo, cintura recogida, patas finas, hocico, orejas semicaídas; mueve la cola, jadea,
   inclina la cabeza y se rasca o mira a los lados. */
const MANTOS = { canela: ['#c88a4a', '#8a5a2a', '#f2e2c6'], negro: ['#2f2a28', '#151212', '#c98a4a'], blanco: ['#efe9df', '#b9b2a6', '#8a6a4a'] };
function perro(g, o = {}) {
  const x = o.x ?? 500, y = o.y ?? 600, e = o.esc ?? 1, [c0, c1, c2] = MANTOS[o.color] || MANTOS.canela, R = rng(o.semilla ?? 121), dir = o.dir ?? 1, sent = o.pose === 'sentado';
  const G = s('g', {}, g); T(G, `translate(${x} ${y}) scale(${dir * e} ${e})`);
  const piel = degradado(G, [[0, tono(c0, .15)], [.6, c0], [1, mixc(c0, c1, .6)]]);
  s('ellipse', { cx: sent ? -4 : 0, cy: 1, rx: sent ? 22 : 30, ry: 3.5, fill: '#2a2018', opacity: .26 }, G);
  const cola = s('g', {}, G); s('path', { d: 'M0 0 q-10 -6 -12 -18 q2 -4 5 0 q1 9 9 14 Z', fill: c0 }, cola); s('path', { d: 'M-12 -18 q2 -4 5 0', fill: 'none', stroke: c2, 'stroke-width': 2 }, cola);
  const pataL = (px, tras) => { const P = s('g', {}, G); s('path', { d: tras ? 'M-5 -26 L4 -26 L1 -14 L2 -2 L-2 -1 L-3 -13 Z' : 'M-3 -24 L3 -24 L2 -2 L-2 -2 Z', fill: mixc(c0, c1, .6) }, P); T(P, `translate(${px} 0)`); };
  if (!sent) { pataL(16, 0); pataL(-18, 1); }
  const cuerpo = sent ? suaveD([[-22, -10], [-12, -34], [6, -48], [18, -46], [16, -26], [6, -8], [-16, -2]], true) : suaveD([[-24, -34], [0, -37], [20, -40], [28, -30], [24, -20], [12, -19], [0, -23], [-10, -22], [-22, -22], [-28, -28]], true);
  s('path', { d: cuerpo, fill: piel }, G);
  s('path', { d: sent ? 'M8 -48 Q18 -36 14 -22 L6 -20 Z' : 'M18 -38 Q30 -28 22 -20 L14 -22 Z', fill: c2, opacity: .85 }, G);
  if (sent) { s('path', { d: suaveD([[-24, -2], [-26, -18], [-12, -30], [4, -18], [2, -2]], true), fill: mixc(c0, c1, .25) }, G); s('path', { d: 'M-4 -2 L6 -2 L6 0 L-6 0 Z', fill: mixc(c0, c1, .6) }, G);
    [[8, 0], [14, 0]].forEach(([px]) => s('path', { d: `M${px - 2} -26 L${px + 2} -26 L${px + 2} 0 L${px - 2} 0 Z`, fill: mixc(c0, c1, .3) }, G)); }
  else { pataL(22, 0); pataL(-12, 1); }
  if (o.color === 'blanco') manchasEn(s('g', { 'clip-path': clipCon(G, cuerpo) }, G), R, sent ? [-14, -46, 14, -6] : [-24, -38, 20, -20], 3, '#8a6a4a', .8);
  const cab = s('g', {}, G), oreja = s('g', {}, cab), lengua = s('path', { d: 'M14 4 q2 7 5 6 q2 -2 0 -7 Z', fill: '#d9636b' }, cab);
  s('path', { d: suaveD([[-8, -6], [2, -9], [10, -4], [22, 0], [22, 5], [12, 6], [0, 6], [-8, 2]], true), fill: piel }, cab);
  s('path', { d: suaveD([[10, 1], [22, 1], [22, 6], [11, 6]], true), fill: c2, opacity: .9 }, cab);
  s('ellipse', { cx: 22, cy: 1.5, rx: 2.2, ry: 1.7, fill: '#1a1414' }, cab); s('path', { d: 'M12 5.4 q5 1.4 10 0', fill: 'none', stroke: '#1a1414', 'stroke-width': .8 }, cab);
  s('ellipse', { cx: 6, cy: -3, rx: 1.9, ry: 1.7, fill: '#1a1210' }, cab); s('circle', { cx: 6.6, cy: -3.5, r: .6, fill: '#fff' }, cab); s('path', { d: 'M3.5 -6 q3 -1.5 5 0', fill: 'none', stroke: c1, 'stroke-width': 1 }, cab);
  s('path', { d: 'M0 0 q-4 -4 -2 -10 q6 2 6 10 q-1 6 -4 8 Z', fill: mixc(c0, c1, .35) }, oreja);
  const ph = R() * 9;
  return t => {
    const u = (t + ph) % 8, gira = u > 5 && u < 6.6 ? Math.sin((u - 5) / 1.6 * Math.PI) : 0, ladea = u > 2 && u < 3.4 ? Math.sin((u - 2) / 1.4 * Math.PI) : 0, jad = Math.sin(t * 14) * .5 + .5;
    const hx = sent ? 14 : 26, hy = sent ? -54 : -40; T(cab, `translate(${hx} ${f1(hy + jad * .6)}) rotate(${f1(-ladea * 14 + gira * 6)}) scale(${f1(1 - gira * .12)} 1)`);
    T(oreja, `translate(-2 -6) rotate(${f1(Math.sin(t * 3 + ph) * 4 - ladea * 10)})`); lengua.setAttribute('transform', `translate(0 ${f1(jad * 1.2)})`);
    T(cola, `translate(${sent ? -12 : -26} ${sent ? -4 : -30}) rotate(${f1(Math.sin(t * 11 + ph) * (sent ? 10 : 22) - (sent ? 50 : 0))})`);
  };
}

/* cerdo(g, {x, y, esc, color:'rosado'|'negro'|'manchado', dir, semilla}) → upd(t) · cuerpo de barril, hocico de disco,
   orejas caídas hacia delante, cola rizada; hoza el suelo (cabeza abajo con empujones del hocico) y mueve la cola */
function cerdo(g, o = {}) {
  const x = o.x ?? 500, y = o.y ?? 600, e = o.esc ?? 1, R = rng(o.semilla ?? 131), dir = o.dir ?? 1, c0 = o.color === 'negro' ? '#3a3233' : '#eba9a2', c1 = o.color === 'negro' ? '#1c1718' : '#c7716c';
  const G = s('g', {}, g); T(G, `translate(${x} ${y}) scale(${dir * e} ${e})`);
  s('ellipse', { cx: 0, cy: 1, rx: 34, ry: 4, fill: '#2a2018', opacity: .26 }, G);
  [[14, 1], [-20, 1]].forEach(([px]) => s('path', { d: `M${px - 3} -16 L${px + 4} -16 L${px + 4} 0 L${px - 3} 0 Z`, fill: c1 }, G));
  const cola = s('path', { d: 'M0 0 q-6 -2 -6 -6 q0 -4 4 -3 q3 1 1 4', fill: 'none', stroke: c1, 'stroke-width': 1.8, 'stroke-linecap': 'round' }, G);
  const dB = suaveD([[-32, -22], [-20, -36], [6, -38], [26, -32], [32, -20], [24, -10], [0, -8], [-24, -10]], true);
  s('path', { d: dB, fill: degradado(G, [[0, tono(c0, .18)], [.6, c0], [1, mixc(c0, c1, .55)]]) }, G);
  if (o.color === 'manchado') manchasEn(s('g', { 'clip-path': clipCon(G, dB) }, G), R, [-30, -36, 26, -12], 3, '#3a3233');
  s('path', { d: 'M-28 -28 Q-2 -40 22 -32', fill: 'none', stroke: '#fff', 'stroke-width': 3, opacity: .25 }, G);
  [[20, 0], [-14, 0]].forEach(([px]) => s('path', { d: `M${px - 3} -14 L${px + 4} -14 L${px + 4} 0 L${px - 3} 0 Z`, fill: mixc(c0, c1, .3) }, G));
  const cab = s('g', {}, G);
  s('path', { d: suaveD([[-6, -10], [8, -12], [18, -4], [20, 6], [8, 10], [-6, 6]], true), fill: c0 }, cab);
  s('ellipse', { cx: 20, cy: 2, rx: 3, ry: 5, fill: mixc(c0, c1, .45) }, cab); [[19.6, 0], [19.6, 4]].forEach(([a, b]) => s('ellipse', { cx: a, cy: b, rx: .8, ry: 1, fill: '#4a2a2a' }, cab));
  s('circle', { cx: 9, cy: -4, r: 1.4, fill: '#1a1212' }, cab); s('path', { d: 'M2 -10 q8 -4 12 4 q-6 0 -10 2 Z', fill: mixc(c0, c1, .25) }, cab);
  const ph = R() * 7;
  return t => { const u = (t + ph) % 5, hoz = u < 3 ? 1 : u < 3.5 ? 1 - (u - 3) * 2 : u > 4.5 ? (u - 4.5) * 2 : 0, emp = hoz * Math.max(0, Math.sin(t * 9)) * 3;
    T(cab, `translate(28 -24) rotate(${f1(hoz * 32 + emp)})`); T(cola, `translate(-32 -26) rotate(${f1(Math.sin(t * 7 + ph) * 14)})`); };
}

/* ============================== PUEBLO ============================== */
/* pueblo(g, {y, w, iglesia, tienda, letrero, banderines, semilla}) → upd(t)
   Calle de pueblo colombiano: fachadas encaladas o de color con zócalo pintado, puertas y ventanas de madera con
   rejas, balcones de madera con materas, aleros de teja con canecillos, iglesia blanca de dos torres al fondo, tienda
   con letrero y toldo, faroles (encendidos de noche), andén con sardinel y calle empedrada; banderines que ondean. */
function pueblo(g, o = {}) {
  const W = o.w ?? 1010, yb = o.y ?? 520, R = rng(o.semilla ?? 141), G = s('g', {}, g), noche = ESC.hora === 'noche', ban = [], luces = [];
  const muros = ['#f4efe6', '#f3e2b8', '#d6e8ec', '#f2cdbd', '#dfeccd', '#f6f1e8'], zoc = ['#2f6f8f', '#b8452f', '#3f7a4a', '#d9a02f', '#6a3f7a', '#1f5a7a'];
  // iglesia al fondo
  if (o.iglesia !== false) { const ix = o.xIglesia ?? W * .5, ib = yb - 150, iw = 230, col = lejania('#f5f1ea', .15), IG = s('g', {}, G);
    s('rect', { x: ix - iw / 2, y: ib - 150, width: iw, height: 150, fill: col }, IG);
    [-1, 1].forEach(sd => { const tx = ix + sd * (iw / 2 - 26); s('rect', { x: tx - 26, y: ib - 250, width: 52, height: 250, fill: tono(col, sd === ladoSol(ix) ? .05 : -.08) }, IG);
      s('rect', { x: tx - 14, y: ib - 228, width: 28, height: 40, rx: 14, fill: '#4a4048' }, IG); s('circle', { cx: tx, cy: ib - 200, r: 9, fill: '#c9a24a' }, IG);
      s('path', { d: `M${tx - 30} ${ib - 250} L${tx} ${ib - 300} L${tx + 30} ${ib - 250} Z`, fill: '#b8553d' }, IG); s('path', { d: `M${tx} ${ib - 300} L${tx} ${ib - 322} M${tx - 7} ${ib - 314} L${tx + 7} ${ib - 314}`, stroke: '#6a5a4a', 'stroke-width': 2.4 }, IG);
      for (let k = 0; k < 3; k++) s('rect', { x: tx - 27, y: ib - 250 + k * 80, width: 54, height: 4, fill: tono(col, -.15) }, IG); });
    s('path', { d: `M${ix - iw / 2 + 52} ${ib - 150} L${ix} ${ib - 200} L${ix + iw / 2 - 52} ${ib - 150} Z`, fill: tono(col, -.05) }, IG);
    s('circle', { cx: ix, cy: ib - 165, r: 14, fill: '#fff', stroke: '#6a5a4a', 'stroke-width': 2 }, IG); s('path', { d: `M${ix} ${ib - 165} l0 -9 M${ix} ${ib - 165} l6 3`, stroke: '#3a3038', 'stroke-width': 1.6 }, IG);
    s('path', { d: `M${ix - 24} ${ib} L${ix - 24} ${ib - 60} A24 24 0 0 1 ${ix + 24} ${ib - 60} L${ix + 24} ${ib} Z`, fill: '#5a3a2a' }, IG);
    s('rect', { x: ix - iw / 2 - 30, y: ib - 4, width: iw + 60, height: 160, fill: lejania('#d9cdb8', .2) }, IG); }
  // fachadas
  let x = -20, i = 0; const tiendaI = o.tienda === false ? -1 : 2;
  while (x < W + 10) { const ancho = 150 + R() * 80, alto = R() < .5 ? 120 : 196, dos = alto > 150, mur = muros[Math.floor(R() * muros.length)], z = zoc[Math.floor(R() * zoc.length)], F = s('g', {}, G), x0 = x, x1 = x + ancho;
    s('rect', { x: x0, y: yb - alto, width: ancho, height: alto, fill: mur }, F);
    s('rect', { x: x0, y: yb - alto, width: ancho, height: alto, fill: degradado(G, [[0, '#000', .0], [.85, '#000', .05], [1, '#000', .14]]) }, F);
    s('rect', { x: x0, y: yb - 30, width: ancho, height: 30, fill: z }, F); s('rect', { x: x0, y: yb - 32, width: ancho, height: 3, fill: tono(z, -.3) }, F);
    // puerta
    const px = x0 + ancho * (.22 + R() * .1), pw = 40, ph = 78; s('rect', { x: px - 4, y: yb - ph - 4, width: pw + 8, height: ph + 4, fill: tono(z, -.2) }, F);
    s('rect', { x: px, y: yb - ph, width: pw, height: ph, fill: '#7a4a2a' }, F); s('line', { x1: px + pw / 2, x2: px + pw / 2, y1: yb - ph, y2: yb, stroke: '#4a2a1a', 'stroke-width': 1.5 }, F);
    for (let q = 0; q < 2; q++) for (let r = 0; r < 3; r++) s('rect', { x: px + 4 + q * pw / 2, y: yb - ph + 6 + r * 24, width: pw / 2 - 8, height: 18, fill: 'none', stroke: '#5a341e', 'stroke-width': 1 }, F);
    // ventana baja con reja y postigos
    const vx = x0 + ancho * .68, vy = yb - 92; s('rect', { x: vx - 22, y: vy, width: 44, height: 50, fill: '#3a4a58' }, F);
    for (let q = 0; q < 6; q++) s('line', { x1: vx - 20 + q * 8, x2: vx - 20 + q * 8, y1: vy, y2: vy + 50, stroke: '#2a2a2a', 'stroke-width': 1.6 }, F);
    s('rect', { x: vx - 36, y: vy, width: 13, height: 50, fill: tono(z, .1) }, F); s('rect', { x: vx + 23, y: vy, width: 13, height: 50, fill: tono(z, .1) }, F);
    s('rect', { x: vx - 26, y: vy + 50, width: 52, height: 5, fill: '#e9e2d4' }, F);
    if (dos) { const by = yb - alto + 40; s('rect', { x: x0 + 14, y: by, width: ancho - 28, height: 44, fill: '#3a4a58', opacity: .85 }, F);
      s('rect', { x: x0 + 8, y: by + 44, width: ancho - 16, height: 6, fill: '#6a3e22' }, F);
      for (let q = 0; q <= (ancho - 16) / 9; q++) s('line', { x1: x0 + 10 + q * 9, x2: x0 + 10 + q * 9, y1: by + 22, y2: by + 44, stroke: '#7a4a2a', 'stroke-width': 2.4 }, F);
      s('rect', { x: x0 + 8, y: by + 19, width: ancho - 16, height: 4, fill: '#7a4a2a' }, F);
      for (let q = 0; q < 3; q++) { const mx = x0 + 26 + q * (ancho - 52) / 2, M = s('g', {}, F); s('path', { d: `M${mx - 7} ${by + 19} L${mx + 7} ${by + 19} L${mx + 5} ${by + 8} L${mx - 5} ${by + 8} Z`, fill: '#b8603a' }, M);
        for (let f = 0; f < 6; f++) s('circle', { cx: f1(mx + (R() - .5) * 18), cy: f1(by + 6 - R() * 8), r: 3, fill: R() < .5 ? '#d9354a' : '#e8608a' }, M); s('path', { d: `M${mx - 12} ${by + 9} q12 -10 24 0`, fill: 'none', stroke: '#3f7a3a', 'stroke-width': 3 }, M); ban.push([M, mx, by + 19, R() * 6, 1.5]); } }
    // alero de teja
    const ay = yb - alto; s('path', { d: polyD([[x0 - 8, ay - 2], [x1 + 8, ay - 2], [x1 + 8, ay - 16], [x0 - 8, ay - 22]]), fill: '#a8452f' }, F);
    for (let q = 0; q < ancho / 10 + 1; q++) s('path', { d: `M${x0 - 6 + q * 10} ${ay - 3} q5 -4 10 0`, fill: 'none', stroke: '#7a2e1e', 'stroke-width': 1.2 }, F);
    for (let q = 0; q < ancho / 22; q++) s('rect', { x: x0 + 4 + q * 22, y: ay, width: 5, height: 6, fill: '#5a341e' }, F);
    s('rect', { x: x0 - 8, y: ay, width: ancho + 16, height: 10, fill: '#000', opacity: .12 }, F);
    if (i === tiendaI) { const ty = yb - 128; s('rect', { x: x0 + 18, y: ty - 20, width: ancho - 36, height: 26, rx: 3, fill: '#fff8e8', stroke: '#2f5a8a', 'stroke-width': 3 }, F);
      s('text', { x: x0 + ancho / 2, y: ty - 1, 'text-anchor': 'middle', 'font-size': 17, 'font-family': 'Poppins', 'font-weight': 700, fill: '#2f5a8a' }, F, o.letrero ?? 'TIENDA LA ESQUINA');
      const toldo = s('g', {}, F); for (let q = 0; q < 8; q++) s('path', { d: polyD([[x0 + 10 + q * (ancho - 20) / 8, ty + 8], [x0 + 10 + (q + 1) * (ancho - 20) / 8, ty + 8], [x0 + 10 + (q + 1) * (ancho - 20) / 8 + 4, ty + 30], [x0 + 10 + q * (ancho - 20) / 8 + 4, ty + 30]]), fill: q % 2 ? '#ffffff' : '#c94336' }, toldo); ban.push([toldo, x0, ty + 8, 0, .5]);
      [[x0 + ancho * .62, '#e0a030'], [x0 + ancho * .78, '#c94336']].forEach(([cx, cf]) => { s('rect', { x: cx - 16, y: yb - 22, width: 32, height: 20, fill: '#b8864a', stroke: '#7a5a2a' }, F); for (let f = 0; f < 6; f++) s('circle', { cx: cx - 11 + (f % 3) * 11, cy: yb - 24 - Math.floor(f / 3) * 6, r: 5, fill: cf }, F); }); }
    // farol en la medianera
    if (i % 2 === 1) { const lx = x0 - 2, ly = yb - (dos ? 150 : 100); s('path', { d: `M${lx} ${ly} l0 -10 l16 0`, stroke: '#2a2a2a', 'stroke-width': 2.4, fill: 'none' }, G);
      s('path', { d: `M${lx + 10} ${ly - 6} L${lx + 22} ${ly - 6} L${lx + 20} ${ly + 10} L${lx + 12} ${ly + 10} Z`, fill: noche ? '#ffe2a0' : '#e9eef0', stroke: '#2a2a2a', 'stroke-width': 1.6 }, G);
      if (noche) luces.push(s('circle', { cx: lx + 16, cy: ly + 6, r: 50, fill: degradado(G, [[0, '#ffd98a', .55], [1, '#ffd98a', 0]], { radial: true }) }, G)); }
    s('line', { x1: x1, x2: x1, y1: yb - alto, y2: yb, stroke: '#000', 'stroke-width': 2, opacity: .12 }, F);
    x = x1; i++; }
  // andén, sardinel y calle empedrada
  s('rect', { x: -20, y: yb, width: W + 40, height: 26, fill: '#c9c1b2' }, G); s('rect', { x: -20, y: yb + 26, width: W + 40, height: 7, fill: '#9a9284' }, G);
  for (let q = 0; q < W / 40 + 1; q++) s('line', { x1: q * 40, x2: q * 40 - 4, y1: yb, y2: yb + 26, stroke: '#a8a092', 'stroke-width': 1 }, G);
  s('rect', { x: -20, y: yb + 33, width: W + 40, height: 400, fill: degradado(G, [[0, '#8f8676'], [1, '#a59b88']]) }, G);
  for (let r = 0; r < 14; r++) { const yy = yb + 36 + r * (8 + r * 1.6), hh = 6 + r * 1.5; for (let q = -1; q < W / (12 + r * 3) + 1; q++) { const xx = q * (12 + r * 3) + (r % 2) * (6 + r * 1.5);
    s('rect', { x: f1(xx + 1), y: f1(yy), width: f1(10 + r * 3 - 2), height: f1(hh - 1.5), rx: f1(2 + r * .4), fill: mixc('#9a907e', '#b8ae9a', R()) }, G); } }
  // banderines
  if (o.banderines !== false) { const cols = ['#e8b12a', '#2a5aa8', '#c93a36', '#ffffff', '#3f8a4a']; for (let c = 0; c < 1; c++) { const ya = yb - 175, hilo = s('path', { d: `M-20 ${ya} Q${W / 2} ${ya + 50} ${W + 20} ${ya}`, fill: 'none', stroke: '#5a5050', 'stroke-width': 1.2 }, G);
    for (let q = 0; q < 18; q++) { const u = q / 17, bx = -20 + (W + 40) * u, by = ya + 50 * 2 * u * (1 - u) * 1, B = s('path', { d: `M${f1(bx - 9)} ${f1(by)} L${f1(bx + 9)} ${f1(by)} L${f1(bx)} ${f1(by + 20)} Z`, fill: cols[(q + c) % cols.length] }, G); ban.push([B, bx, by, q * .7 + c, 6]); } } }
  return t => { const v = ESC.viento(t); ban.forEach(([B, bx, by, ph, a]) => T(B, `rotate(${f1(Math.sin(t * 2.6 + ph) * a + v * .03 * a / 3)} ${f1(bx)} ${f1(by)})`)); luces.forEach((l, k) => l.setAttribute('opacity', f1(.85 + Math.sin(t * 9 + k * 2) * .08))); };
}

/* ============================== VEHÍCULOS ============================== */
/* vehiculo(g, {tipo:'chiva'|'willys'|'moto', x, y, esc, color, dir, ruta:[[t0,t1,x1]], carga, suelo}) → upd(t)
   Las ruedas giran según la distancia recorrida (sin patinar), la carrocería rebota sobre la suspensión, arranca y
   frena con inclinación, y suelta humo por el escape mientras anda. upd.x(t) da la posición. */
function vehiculo(g, o = {}) {
  const tipo = o.tipo ?? 'willys', e = o.esc ?? 1, dir = o.dir ?? 1, R = rng(o.semilla ?? 151), G = s('g', {}, g), cuerpo = s('g', {}), ruedas = [], suelo = o.suelo || (() => o.y ?? 600), ruta = o.ruta || [];
  const xAt = t => { let x = o.x ?? 300; for (const [a, b, x1] of ruta) { if (t >= b) x = x1; else if (t > a) { const u = (t - a) / (b - a), k = u * u * (3 - 2 * u); x = lerp(x, x1, k); break; } } return x; };
  const sombra = s('ellipse', { cx: 0, cy: 2, rx: tipo === 'chiva' ? 150 : tipo === 'willys' ? 70 : 34, ry: 6, fill: '#1f1a16', opacity: .3 }, G);
  const humo = []; for (let k = 0; k < 8; k++) humo.push(s('circle', { r: 4, fill: '#cfcac2', opacity: 0 }, G));
  G.appendChild(cuerpo);
  const rueda = (cx, r) => { const W = s('g', {}, G); s('circle', { r, fill: '#1e1c1c' }, W); s('circle', { r: r * .58, fill: '#9aa0a6' }, W); s('circle', { r: r * .2, fill: '#5a6066' }, W);
    for (let k = 0; k < 6; k++) s('line', { x1: 0, y1: 0, x2: f1(Math.cos(k * Math.PI / 3) * r * .55), y2: f1(Math.sin(k * Math.PI / 3) * r * .55), stroke: '#6a7076', 'stroke-width': 2 }, W); ruedas.push([W, cx, r]); };
  let escape = [-60, -14];
  if (tipo === 'chiva') { const c = o.color ?? '#c93a36', L = 300, Hh = 120, x0 = -150;
    s('path', { d: polyD([[x0, -26], [x0 + L - 60, -26], [x0 + L - 60, -Hh], [x0, -Hh]]), fill: '#f2e6c8' }, cuerpo);
    ['#c93a36', '#e8b12a', '#2a5aa8', '#3f8a4a'].forEach((cc, k) => s('rect', { x: x0, y: -40 - k * 7, width: L - 60, height: 7, fill: cc }, cuerpo));
    for (let k = 0; k < 6; k++) { const wx = x0 + 10 + k * 38; s('rect', { x: wx, y: -Hh + 14, width: 30, height: 44, rx: 4, fill: '#3a4a58' }, cuerpo); s('rect', { x: wx, y: -Hh + 40, width: 30, height: 4, fill: '#7a4a2a' }, cuerpo);
      s('path', { d: `M${wx - 3} ${-Hh + 12} q18 -10 36 0`, fill: 'none', stroke: ['#c93a36', '#2a5aa8', '#e8b12a'][k % 3], 'stroke-width': 4 }, cuerpo); }
    s('path', { d: `M${x0 + L - 60} -26 L${x0 + L - 60} ${-Hh} L${x0 + L - 30} ${-Hh + 30} L${x0 + L - 30} -70 L${x0 + L} -60 L${x0 + L} -26 Z`, fill: c }, cuerpo);
    s('path', { d: `M${x0 + L - 56} ${-Hh + 8} L${x0 + L - 34} ${-Hh + 32} L${x0 + L - 34} -74 L${x0 + L - 56} -74 Z`, fill: '#a8c8d8', opacity: .9 }, cuerpo);
    s('rect', { x: x0 - 4, y: -Hh - 8, width: L - 50, height: 8, fill: '#6a3e22' }, cuerpo);
    if (o.carga !== false) for (let k = 0; k < 7; k++) { const cx = x0 + 10 + k * 34 + R() * 6, cw = 26 + R() * 8, ch = 16 + R() * 16; s('rect', { x: f1(cx), y: f1(-Hh - 8 - ch), width: f1(cw), height: f1(ch), rx: 4, fill: ['#d9b97a', '#b8864a', '#7a9a5a', '#c94336'][k % 4] }, cuerpo); }
    s('text', { x: x0 + 60, y: -Hh + 8, 'font-size': 11, 'font-family': 'Poppins', 'font-weight': 700, fill: '#2a5aa8' }, cuerpo, o.letrero ?? 'LA VELOZ DEL CAUCA');
    s('rect', { x: x0 + L - 10, y: -40, width: 12, height: 8, rx: 2, fill: '#ffe9a8' }, cuerpo); s('rect', { x: x0 - 6, y: -30, width: L + 8, height: 6, fill: '#4a4a4a' }, cuerpo);
    rueda(x0 + 50, 22); rueda(x0 + L - 50, 22); escape = [x0 - 6, -18]; }
  else if (tipo === 'willys') { const c = o.color ?? '#4f6f4a', x0 = -66;
    s('path', { d: polyD([[x0, -22], [x0 + 132, -22], [x0 + 132, -48], [x0 + 92, -54], [x0 + 86, -56], [x0, -56]]), fill: degradado(G, [[0, tono(c, .15)], [1, tono(c, -.2)]]) }, cuerpo);
    s('path', { d: `M${x0 + 34} -56 L${x0 + 36} -88 L${x0 + 40} -88 L${x0 + 40} -56`, fill: '#3a3a3a' }, cuerpo); s('rect', { x: x0 + 36, y: -88, width: 4, height: 32, fill: '#9ab8c8', opacity: .6 }, cuerpo);
    s('path', { d: `M${x0 + 4} -56 Q${x0 + 20} -84 ${x0 + 36} -86 L${x0 + 36} -56 Z`, fill: o.capota === false ? 'none' : '#c9bfa0' }, cuerpo);
    s('rect', { x: x0 + 104, y: -48, width: 26, height: 22, fill: tono(c, -.25) }, cuerpo); for (let k = 0; k < 6; k++) s('line', { x1: x0 + 107 + k * 4, x2: x0 + 107 + k * 4, y1: -46, y2: -30, stroke: '#2a2a2a', 'stroke-width': 1.4 }, cuerpo);
    s('circle', { cx: x0 + 126, cy: -44, r: 4.5, fill: '#fff3c8', stroke: '#2a2a2a' }, cuerpo); s('circle', { cx: x0 - 4, cy: -40, r: 16, fill: '#1e1c1c' }, cuerpo);
    if (o.carga) for (let k = 0; k < 3; k++) s('path', { d: suaveD([[x0 + 4 + k * 12, -56], [x0 + 18 + k * 12, -58], [x0 + 20 + k * 12, -78 - k * 3], [x0 + 6 + k * 12, -76 - k * 3]], true), fill: '#d9b97a', stroke: '#8a6a3a', 'stroke-width': .8 }, cuerpo);
    rueda(x0 + 28, 17); rueda(x0 + 108, 17); escape = [x0 - 2, -16]; }
  else { const c = o.color ?? '#c93a36';
    s('path', { d: 'M-24 -22 L4 -24 L18 -36 L26 -36 L22 -24 L30 -18', fill: 'none', stroke: c, 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, cuerpo);
    s('path', { d: suaveD([[-12, -30], [10, -32], [12, -24], [-10, -22]], true), fill: '#2a2a2a' }, cuerpo); s('path', { d: 'M-6 -24 L-8 -12 L6 -12 L8 -22 Z', fill: '#6a7076' }, cuerpo);
    s('path', { d: 'M22 -36 L28 -48 L34 -48', fill: 'none', stroke: '#2a2a2a', 'stroke-width': 2.4 }, cuerpo); s('circle', { cx: 30, cy: -38, r: 3.5, fill: '#fff3c8' }, cuerpo);
    rueda(-22, 13); rueda(26, 13); escape = [-30, -12]; }
  let xPrev = xAt(-1 / 30);
  const upd = t => { const xx = xAt(t), v = (xx - xAt(t - 1 / 30)) * 30, a = (v - (xAt(t - 1 / 30) - xAt(t - 2 / 30)) * 30) * 30, yy = suelo(xx), dist = xx - (o.x ?? 300);
    const reb = Math.abs(v) > 2 ? Math.sin(t * 17) * .8 + Math.sin(t * 7.3) * .6 : 0, incl = clamp(-a * .002, -2.5, 2.5);
    T(G, `translate(${f1(xx)} ${f1(yy)}) scale(${dir * e} ${e})`); T(cuerpo, `translate(0 ${f1(reb)}) rotate(${f1(incl)})`);
    ruedas.forEach(([W, cx, r]) => T(W, `translate(${cx} ${-r}) rotate(${f1(dist / (r * e) * 180 / Math.PI * dir)})`));
    humo.forEach((h, k) => { const u = ((t * 1.6 + k / 8) % 1); const on = Math.abs(v) > 2 || tipo !== 'moto' ? (Math.abs(v) > 2 ? .5 : .15) : 0; h.setAttribute('cx', f1(escape[0] - u * 40)); h.setAttribute('cy', f1(escape[1] - u * 20)); h.setAttribute('r', f1(3 + u * 10)); h.setAttribute('opacity', f1(on * Math.sin(u * Math.PI))); }); };
  upd.x = xAt; return upd;
}

/* ============================== AULA ============================== */
/* aula(g, {w, h, tablero:[líneas], grado, semilla}) → upd(t)
   Salón de clase en perspectiva: muro con zócalo, tablero verde con marco y repisa de tizas (escritura en tiza),
   cartelera con fichas, bandera de Colombia, reloj que avanza, ventanales con luz que entra y cortinas que se mecen,
   ventilador de techo que gira, piso de baldosa, pupitres en filas con morrales y cuadernos, escritorio del profesor
   con libros y globo terráqueo. upd.filas = posiciones de los pupitres (para sentar personajes). */
function aula(g, o = {}) {
  const W = o.w ?? 1010, H = o.h ?? 720, R = rng(o.semilla ?? 161), G = s('g', {}, g), VP = [W * .55, H * .42], muro = o.color ?? '#efe6d2';
  const bx0 = W * .16, bx1 = W * .94, by0 = H * .08, by1 = H * .6, persp = (x, y, k) => [VP[0] + (x - VP[0]) * k, VP[1] + (y - VP[1]) * k];
  s('path', { d: polyD([[0, 0], [W, 0], [bx1, by0], [bx0, by0]]), fill: '#f4f0e6' }, G);
  s('path', { d: polyD([[0, 0], [bx0, by0], [bx0, by1], [0, H]]), fill: degradado(G, [[0, tono(muro, -.14)], [1, tono(muro, 0)]], { x1: 0, x2: 1, y1: 0, y2: 0 }) }, G);
  s('path', { d: polyD([[W, 0], [bx1, by0], [bx1, by1], [W, H]]), fill: tono(muro, -.1) }, G);
  s('path', { d: polyD([[bx0, by1], [bx1, by1], [W, H], [0, H]]), fill: degradado(G, [[0, '#b9a88a'], [1, '#d4c4a4']]) }, G);
  const pis = s('g', { opacity: .4 }, G); for (let k = -10; k <= 10; k++) { const xb = VP[0] + k * (bx1 - bx0) / 10, [xf] = persp(xb, by1, 3.4); s('line', { x1: f1(xb), y1: by1, x2: f1(xf), y2: H + 60, stroke: '#8f7f62', 'stroke-width': 1 }, pis); }
  for (let k = 1; k < 9; k++) { const yy = by1 + (H - by1) * Math.pow(k / 9, 1.7); s('line', { x1: 0, x2: W, y1: f1(yy), y2: f1(yy), stroke: '#8f7f62', 'stroke-width': 1 }, pis); }
  s('rect', { x: bx0, y: by0, width: bx1 - bx0, height: by1 - by0, fill: muro }, G); s('rect', { x: bx0, y: by1 - 60, width: bx1 - bx0, height: 60, fill: '#2f6f8f' }, G); s('rect', { x: bx0, y: by1 - 63, width: bx1 - bx0, height: 4, fill: '#24566f' }, G);
  // ventanales (pared izquierda) con luz y cortinas
  const vent = [[bx0 * .14, H * .16], [bx0 * .88, H * .14], [bx0 * .88, H * .44], [bx0 * .14, H * .54]];
  s('path', { d: polyD(vent), fill: degradado(G, [[0, '#cfe8f8'], [1, '#eaf3e0']]) }, G);
  for (let k = 1; k < 3; k++) { const u = k / 3; s('line', { x1: f1(lerp(vent[0][0], vent[1][0], u)), y1: f1(lerp(vent[0][1], vent[1][1], u)), x2: f1(lerp(vent[3][0], vent[2][0], u)), y2: f1(lerp(vent[3][1], vent[2][1], u)), stroke: '#8a8a8a', 'stroke-width': 3 }, G); }
  s('path', { d: polyD(vent), fill: 'none', stroke: '#9a9a9a', 'stroke-width': 5 }, G);
  s('path', { d: polyD([[bx0 * .9, by1 + 10], [W * .45, by1 + 24], [W * .55, H], [bx0 * .2, H]]), fill: '#fff6dc', opacity: .25 }, G);
  const cort = s('path', { fill: '#e8b12a', opacity: .85 }, G);
  // tablero verde con tiza
  const tb = [bx0 + 70, by0 + 36, 360, 170]; s('rect', { x: tb[0] - 8, y: tb[1] - 8, width: tb[2] + 16, height: tb[3] + 16, rx: 3, fill: '#8a5a32' }, G);
  s('rect', { x: tb[0], y: tb[1], width: tb[2], height: tb[3], fill: degradado(G, [[0, '#2f5a46'], [1, '#26493a']]) }, G);
  for (let k = 0; k < 14; k++) s('path', { d: `M${f1(tb[0] + R() * tb[2])} ${f1(tb[1] + R() * tb[3])} q20 ${f1((R() - .5) * 10)} 60 0`, stroke: '#fff', 'stroke-width': 6, opacity: .035, fill: 'none' }, G);
  (o.tablero || ['Hoy: funciones lineales', 'y = mx + b', 'm = (y₂ − y₁)/(x₂ − x₁)']).forEach((l, k) => s('text', { x: tb[0] + 18, y: tb[1] + 40 + k * 42, 'font-size': k ? 24 : 19, 'font-family': 'Poppins', fill: '#f4f1e8', opacity: .93 }, G, l));
  s('rect', { x: tb[0] - 6, y: tb[1] + tb[3] + 6, width: tb[2] + 12, height: 6, fill: '#6a4426' }, G); [10, 40, 52].forEach((dx, k) => s('rect', { x: tb[0] + dx, y: tb[1] + tb[3] + 2, width: 14, height: 4, rx: 2, fill: ['#fff', '#f2d24a', '#f2a6c8'][k] }, G));
  s('rect', { x: tb[0] + tb[2] - 70, y: tb[1] + tb[3] - 2, width: 40, height: 10, rx: 2, fill: '#5a3a2a' }, G);
  // bandera, cartelera, reloj
  const bd = [bx0 + 470, by0 + 30]; s('line', { x1: bd[0], x2: bd[0], y1: bd[1] - 6, y2: bd[1] + 70, stroke: '#7a6a5a', 'stroke-width': 3 }, G);
  const bandera = s('g', {}, G); [['#f2c400', 0, 24], ['#1f4fa0', 24, 12], ['#c8102e', 36, 12]].forEach(([c, y0, hh]) => s('rect', { x: bd[0] + 2, y: bd[1] + y0, width: 62, height: hh, fill: c }, bandera));
  const cart = [bx0 + 560, by0 + 30, 170, 110]; s('rect', { x: cart[0], y: cart[1], width: cart[2], height: cart[3], fill: '#c9a06a', stroke: '#8a6a3a', 'stroke-width': 4 }, G);
  for (let k = 0; k < 7; k++) { const cx = cart[0] + 10 + (k % 4) * 40 + R() * 4, cy = cart[1] + 10 + Math.floor(k / 4) * 50 + R() * 4; s('rect', { x: f1(cx), y: f1(cy), width: 32, height: 40, fill: ['#fff', '#f9e79f', '#aed6f1', '#f5b7b1', '#d5f5e3'][k % 5], transform: `rotate(${f1((R() - .5) * 8)} ${f1(cx + 16)} ${f1(cy + 20)})` }, G);
    s('circle', { cx: f1(cx + 16), cy: f1(cy + 3), r: 2.2, fill: '#c94336' }, G); for (let q = 0; q < 3; q++) s('line', { x1: f1(cx + 5), x2: f1(cx + 26), y1: f1(cy + 14 + q * 8), y2: f1(cy + 14 + q * 8), stroke: '#8a949c', 'stroke-width': 1 }, G); }
  const rl = [bx0 + 500, by0 + 140]; s('circle', { cx: rl[0], cy: rl[1], r: 18, fill: '#fff', stroke: '#36424d', 'stroke-width': 3 }, G);
  const mh = s('line', { x1: rl[0], y1: rl[1], stroke: '#36424d', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, G), mm = s('line', { x1: rl[0], y1: rl[1], stroke: '#c94336', 'stroke-width': 1.4 }, G);
  // ventilador de techo
  const vf = [W * .55, by0 + 6]; s('line', { x1: vf[0], x2: vf[0], y1: 0, y2: vf[1] + 14, stroke: '#6a6a6a', 'stroke-width': 3 }, G); const aspas = s('g', {}, G);
  for (let k = 0; k < 3; k++) s('ellipse', { cx: 60, cy: 0, rx: 58, ry: 7, fill: '#8a6a4a', transform: `rotate(${k * 120})` }, aspas); s('circle', { cx: vf[0], cy: vf[1] + 16, r: 9, fill: '#5a5a5a' }, G);
  // escritorio del profesor
  const ed = [bx1 - 190, by1 + 40]; s('path', { d: polyD([[ed[0], ed[1]], [ed[0] + 170, ed[1]], [ed[0] + 180, ed[1] + 14], [ed[0] - 6, ed[1] + 14]]), fill: '#8a5a32' }, G);
  s('rect', { x: ed[0] - 4, y: ed[1] + 14, width: 182, height: 70, fill: '#6f4626' }, G); s('rect', { x: ed[0] + 10, y: ed[1] + 24, width: 60, height: 50, fill: 'none', stroke: '#5a3a1e', 'stroke-width': 2 }, G);
  [['#2f5a8a', 0], ['#c94336', 1], ['#e8b12a', 2]].forEach(([c, k]) => s('rect', { x: ed[0] + 20, y: ed[1] - 8 - k * 7, width: 50 - k * 4, height: 7, fill: c }, G));
  s('circle', { cx: ed[0] + 130, cy: ed[1] - 26, r: 20, fill: '#4f9ac9' }, G); s('path', { d: `M${ed[0] + 118} ${ed[1] - 34} q8 -4 14 4 q-4 8 4 14 q-10 2 -14 -6 Z M${ed[0] + 134} ${ed[1] - 20} q8 0 10 -8`, fill: '#6fbf6f' }, G);
  s('path', { d: `M${ed[0] + 130} ${ed[1] - 6} l0 6 M${ed[0] + 120} ${ed[1]} l20 0 M${ed[0] + 108} ${ed[1] - 26} a22 22 0 0 0 22 22`, stroke: '#9a7a4a', 'stroke-width': 2.4, fill: 'none' }, G);
  // pupitres en filas (de atrás hacia delante)
  const filas = [];
  for (let r = 0; r < 3; r++) { const yy = by1 + 30 + r * 62, k = 1 + r * .38; for (let c = 0; c < 4; c++) { const xc = VP[0] + (c - 1.5) * 150 * k - 120, P = s('g', {}, G); filas.push([xc, yy + 52 * k]);
    s('path', { d: polyD([[xc - 40 * k, yy], [xc + 40 * k, yy], [xc + 46 * k, yy + 16 * k], [xc - 46 * k, yy + 16 * k]]), fill: '#c9a06a' }, P); s('rect', { x: f1(xc - 46 * k), y: f1(yy + 16 * k), width: f1(92 * k), height: f1(4 * k), fill: '#9a7a4a' }, P);
    [[-38, 1], [38, 1]].forEach(([dx]) => s('rect', { x: f1(xc + dx * k - 2 * k), y: f1(yy + 20 * k), width: f1(4 * k), height: f1(32 * k), fill: '#4a4a4a' }, P));
    s('rect', { x: f1(xc - 20 * k), y: f1(yy - 30 * k), width: f1(40 * k), height: f1(26 * k), rx: f1(3 * k), fill: '#2f6f8f' }, P);
    if (R() < .7) s('rect', { x: f1(xc - 14 * k), y: f1(yy + 3 * k), width: f1(24 * k), height: f1(9 * k), fill: ['#fff', '#f9e79f', '#aed6f1'][c % 3], transform: `rotate(${f1((R() - .5) * 10)} ${f1(xc)} ${f1(yy + 7 * k)})` }, P);
    if (R() < .5) s('path', { d: suaveD([[xc + 44 * k, yy + 52 * k], [xc + 42 * k, yy + 28 * k], [xc + 60 * k, yy + 26 * k], [xc + 62 * k, yy + 52 * k]], true), fill: ['#c94336', '#2f5a8a', '#3f8a4a', '#e8b12a'][(c + r) % 4] }, P); } }
  s('rect', { x: 0, y: 0, width: W, height: H, fill: degradado(G, [[0, '#000', 0], [.75, '#000', 0], [1, '#000', .16]], { radial: true, cx: .5, cy: .45, r: .75 }) }, G);
  const upd = t => { T(aspas, `translate(${vf[0]} ${vf[1] + 16}) scale(1 .28) rotate(${f1(t * 300)})`);
    const ang = t * 6 * Math.PI / 30; mh.setAttribute('x2', f1(rl[0] + Math.sin(ang / 12 + 1) * 9)); mh.setAttribute('y2', f1(rl[1] - Math.cos(ang / 12 + 1) * 9)); mm.setAttribute('x2', f1(rl[0] + Math.sin(ang) * 14)); mm.setAttribute('y2', f1(rl[1] - Math.cos(ang) * 14));
    const sw = Math.sin(t * 1.3) * 6 + Math.sin(t * 2.9) * 2; cort.setAttribute('d', `M${f1(vent[1][0] - 2)} ${f1(vent[1][1] - 2)} L${f1(vent[1][0] + 20)} ${f1(vent[1][1] - 4)} Q${f1(vent[1][0] + 26 + sw)} ${f1((vent[1][1] + vent[2][1]) / 2)} ${f1(vent[2][0] + 18 + sw * 1.6)} ${f1(vent[2][1] + 6)} L${f1(vent[2][0] - 2)} ${f1(vent[2][1] + 4)} Z`);
    T(bandera, `skewY(${f1(Math.sin(t * 2.2) * 2)})`); };
  upd.filas = filas; return upd;
}

return { ESC, HORAS, tinte, rio, mar, cafeto, cafetal, platano, cana, caballo, perro, cerdo, pueblo, vehiculo, aula, luzEscena, tono, lejania, ladoSol, suaveD, polyD, fbm1, degradado, cielo, cordillera, dunas, terreno, rocas, lluvia, aves, hojaCompuesta, arbol, cultivoMora, casa, observatorio, gallina, vaca, mariposas, vaso, erlenmeyer, aforado, laboratorio };
})();
