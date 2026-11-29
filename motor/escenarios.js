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

return { ESC, HORAS, tinte, luzEscena, tono, lejania, ladoSol, suaveD, polyD, fbm1, degradado, cielo, cordillera, dunas, terreno, rocas, lluvia, aves, hojaCompuesta, arbol, cultivoMora, casa, observatorio, gallina, vaca, mariposas, vaso, erlenmeyer, aforado, laboratorio };
})();
