/* =====================================================================
   Video 04 · Reto 3 · Pregunta 4 · La ruta de Ana Milena (Eixample, Barcelona) · respuesta A (910 m)
   Rehecho el 6-dic-2026 con las reglas nuevas: Película 3D, atmósfera «atardecer», guion de rodaje (rodaje.md),
   reparto fijo con pelo, película sin recuadro, zona de arriba del mismo momento del día, arcos de pincel en las esquinas.
   Audio: el del video anterior (voz ya mezclada; final.sh con MIX_SIN_COLCHON=1).
   Piezas reutilizables: ciudad en cuadrícula con chaflanes (InstancedMesh: fachadas, azoteas, patios, aceras de panot,
   árboles, faroles, pasos de cebra), coches que circulan, museo con reloj y puertas que se cierran, dron, brazos que
   sostienen un objeto (mapa, calculadora) con su texto que cambia, rutas que se dibujan, recta que perfora manzanas.
   ===================================================================== */
const ATM = 'atardecer', ZA = P3D.zona(ATM);
const VIDEO = { dur: 119.6, css: ZA.css };
SENTS[3].es = 'Ana Milena, una turista de Pasto, está en la esquina A, en el punto (1, 1), y quiere llegar al museo, en la esquina C, en el punto (5, 4), caminando solo por las calles.';
SENTS[7].es = 'A, 910 metros; B, 650; C, 520; y D, 390.';
SENTS[11].es = 'De x = 1 a x = 5:'; SENTS[15].es = 'De y = 1 a y = 4:'; SENTS[20].es = 'Y 7 × 130:';
SENTS[27].es = '√(4² + 3²), 5 cuadras, 650 metros.';
const EN = ["Here Pythagoras doesn't walk:", 'the typical mistake is measuring the straight line between 2 points, even when the path has to follow the streets.',
  'In Barcelona, in the Eixample district, the blocks form a perfect grid, and between 2 consecutive corners there are 130 meters.',
  'Ana Milena, a tourist from Pasto, is at corner A, at point (1, 1), and wants to reach the museum, at corner C, at point (5, 4), walking only along the streets.',
  'The question:', 'what is the shortest distance she must walk?', 'The options are:', 'A, 910 meters; B, 650; C, 520; and D, 390.', 'Pause and try it.',
  'Step 1:', 'the horizontal displacement.', 'From x = 1 to x = 5:', '4 blocks.', 'Step 2:', 'the vertical displacement.', 'From y = 1 to y = 4:', '3 blocks.', 'Step 3:',
  "along the streets you can't cut diagonally, so they are added.", '4 + 3, 7 blocks.', 'And 7 × 130:', '910 meters.', 'On the map:',
  "it doesn't matter whether she turns first or later, or how many times she turns a corner.", 'As long as she never walks backwards, any route measures 7 blocks:', '910 meters.',
  'But Matías, her son, takes out the calculator and applies Pythagoras:', '√(4² + 3²), 5 blocks, 650 meters.', 'That route goes through entire buildings:',
  'only a drone could follow it.', 'And by trusting that calculation, they arrive late at the museum entrance.', 'The answer is A:', '910 meters.',
  "B, 650, is Matías's straight line.", 'C, 520, counts only the 4 horizontal blocks.', 'And D, 390, only the 3 vertical ones.', 'What topic do you want to see solved?',
  'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D;
const SN = i => SENTS[i], tw = (p, a = 0) => palabra(p, a);
const U = (a, b, t) => ease(cl((t - a) / (b - a)));

/* ------------------------------ tiempos de la voz (rodaje.md) ------------------------------ */
const tCalles = tw('calles', 6.5), tBar = SN(2).t0, tManz = tw('manzanas', tBar), tCuad = tw('cuadricula', tBar), tDosE = tw('dos', 12.6), t130 = tw('ciento', 14);
const tAna = SN(3).t0, tEsqA = tw('esquina', tAna), tUno = tw('uno', tEsqA), tMuseo = tw('museo', 21), tEsqC = tw('esquina', tMuseo), tCinco = tw('cinco', tEsqC), tCamin = tw('caminando', tCinco);
const tPreg = SN(4).t0, tMenor = tw('menor', tPreg), tOpc = SN(6).t0, tO = secuencia(['novecientos', 'seiscientos', 'quinientos', 'trescientos'], SN(7).t0);
const tP0 = SN(8).t0, tP1 = SN(8).t1;
const tPaso1 = SN(9).t0, tX1 = tw('uno', SN(11).t0 + .8), tX5 = tw('cinco', tX1), t4c = SN(12).t0;
const tPaso2 = SN(13).t0, tY1 = tw('uno', SN(15).t0 + .8), tY4 = tw('cuatro', tY1), t3c = SN(16).t0;
const tPaso3 = SN(17).t0, tCortar = tw('cortar', tPaso3), tSuman = tw('suman', tCortar), tSum = SN(19).t0, tMas = tw('mas', tSum), tSiete = tw('siete', tSum);
const tPor = SN(20).t0, tPor130 = tw('ciento', tPor), t910 = SN(21).t0;
const tMapa = SN(22).t0, tPrim = tw('primero', tMapa), tDesp = tw('despues', tPrim), tVeces = tw('cuantas', tDesp), tMientras = SN(24).t0, tAtras = tw('atras', tMientras), tMide = tw('siete', tAtras), t910b = SN(25).t0;
const tMat = SN(26).t0, tSaca = tw('saca', tMat), tPit = tw('pitagoras', tSaca), tRaiz = SN(27).t0, tCuatro2 = tw('cuatro', tRaiz), tTres2 = tw('tres', tCuatro2), tCinco2 = tw('cinco', tTres2), t650 = tw('seiscientos', tCinco2);
const tAtrav = SN(28).t0, tEdif = tw('edificios', tAtrav), tDron = tw('dron', tAtrav), tTarde = SN(30).t0, tLlegan = tw('llegan', tTarde), tTardeW = tw('tarde', tLlegan), tEntrada = tw('entrada', tLlegan);
const tResp = SN(31).t0, tA = tw('a', tResp + .9), tBe = SN(33).t0, tCe = SN(34).t0, tDe = SN(35).t0, tOut = SN(36).t0, tLink = SN(39).t0;
/* la película se congela en la pausa y va en cámara lenta en el error de Matías (después de «650»), hasta el corte seco */
const SLO = [t650 + .2, tAtrav - .03], frz = congelar(tP0, tP1);
const mtime = t0 => { const t = frz(t0); return (t >= SLO[0] && t < SLO[1]) ? SLO[0] + (t - SLO[0]) * .35 : t; };

boot(VIDEO);
const { BG, Z, MV } = buildStage(ZA.fondo);          // fondo de arriba: crepúsculo (continúa el cielo de la película)
P3D.decorarZona(BG, ATM);
MV.style.display = 'none';
/* película a sangre (pedido de Alex, 6-dic-2026): todo el ancho, desde debajo de la matemática hasta el borde inferior; sin arcos de pincel */
const MW = document.getElementById('movieW'), PW = 1080, PH = 945;
Object.assign(MW.style, { left: '0px', top: '975px', width: PW + 'px', height: PH + 'px', webkitMaskImage: 'linear-gradient(to bottom,transparent 0,#000 130px,#000 100%)', maskImage: 'linear-gradient(to bottom,transparent 0,#000 130px,#000 100%)' });
h('div', { class: 'abs', style: 'left:0;right:0;bottom:0;height:240px;z-index:2;pointer-events:none;background:linear-gradient(to top,rgba(28,18,10,.5),rgba(28,18,10,0))' }, MW);   // el inglés se lee sobre la película
window.ESPERAR = window.ESPERAR || [];
let peli = null, fotoPortada = null;
/* viñeta roja del error (cámara lenta de la calculadora) */
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.66) 100%)' }, document.getElementById('movieW'));
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1]) / .05))).toFixed(3); });

/* ============================== película 3D ============================== */
const BQ = 130, HB = 21, CH = 14;                          // 130 m entre esquinas; manzanas de 110 m con chaflán de 14 m y 21 m de alto
const X = i => i * BQ, Zc = j => -j * BQ;                  // esquina (i, j) del plano → (x, z) en metros; y crece hacia −z (norte)
const PA = [X(1), Zc(1)], PC = [X(5), Zc(4)];
const armado = (async () => {
  await P3D.fuentes();
  const P = P3D.crearPelicula(MW, { atm: ATM, fov: 40, ancho: PW, alto: PH });
  /* los encuadres se pensaron para 1010 × 720: el campo vertical crece para conservar el ancho del encuadre */
  const fovAncho = f => 2 * Math.atan(Math.tan(f * Math.PI / 360) * (1010 / 720) / (PW / PH)) * 180 / Math.PI;
  const plano0 = P.plano; P.plano = (A0, B0, u) => { plano0(A0, B0, u); P.cam.fov = fovAncho(P.cam.fov); P.cam.updateProjectionMatrix(); };
  const THREE = P.THREE, sc = P.sc, STD = P3D.STD, rnd = P3D.azar(9), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  /* lo lejano sigue a la cámara también en z y queda 12 veces más lejos: la ciudad mide casi un kilómetro */
  P.cam.far = 6000; P.cam.updateProjectionMatrix();
  const act0 = P.actualizar; P.actualizar = t => { act0(t); P.lejos.position.set(P.cam.position.x, 0, P.cam.position.z); P.lejos.scale.setScalar(12); };
  const lienzo = (w, hh, fn, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(...rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const conRep = (tx, rx, ry = 1) => { const t = tx.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; };
  const basic = op => new THREE.MeshBasicMaterial(Object.assign({ toneMapped: false }, op));

  /* ---------------------------- texturas del Eixample ---------------------------- */
  const FW = 28.8, PXM = 1536 / FW;                       // un tramo de fachada: 8 vanos de 3,6 m × 21 m
  const fachada = (luz) => lienzo(1536, Math.round(HB * PXM), (g, w, hh) => { const r = P3D.azar(5), r2 = P3D.azar(77), m = v => v * PXM, Y = v => hh - m(v);
    g.fillStyle = luz ? '#000' : '#efe5d3'; g.fillRect(0, 0, w, hh);
    if (!luz) { for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${120 + r2() * 60},${100 + r2() * 50},${80 + r2() * 40},${r2() * .07})`; const s = 2 + r2() * 16; g.fillRect(r2() * w, r2() * hh, s, s * (.4 + r2())); }
      g.fillStyle = '#d3c3a6'; g.fillRect(0, Y(4.6), w, m(4.6)); g.fillStyle = 'rgba(70,50,30,.25)'; for (let y = .6; y < 4.6; y += .55) g.fillRect(0, Y(y), w, 2);   // planta baja almohadillada
      g.fillStyle = '#e4d6bd'; g.fillRect(0, Y(4.9), w, m(.3)); g.fillRect(0, Y(19.9), w, m(.5)); g.fillStyle = 'rgba(60,40,25,.35)'; g.fillRect(0, Y(19.45), w, m(.12)); g.fillRect(0, Y(4.62), w, m(.08));
      g.fillStyle = '#e8dcc6'; g.fillRect(0, Y(21), w, m(1.1)); g.fillStyle = 'rgba(60,40,25,.25)'; for (let x = 0; x < w; x += m(.9)) g.fillRect(x, Y(21), m(.12), m(.9)); }   // balaustrada de la azotea
    for (let b = 0; b < 8; b++) { const cx = m(1.8 + b * 3.6), k = r();
      // planta baja: tiendas con vidriera y toldo
      g.fillStyle = luz ? (k < .55 ? 'rgba(255,170,90,.85)' : 'rgba(255,190,120,.25)') : '#2a221d'; g.fillRect(cx - m(1.2), Y(3.6), m(2.4), m(3.4));
      if (!luz) { g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(cx - m(1.2), Y(3.6), m(.5), m(3.4)); g.fillStyle = '#5b4636'; g.fillRect(cx - m(1.25), Y(3.65), m(2.5), m(.12));
        if (k > .35) { const col = ['#8f2a1c', '#2d5a3f', '#c8812c', '#24476b'][b % 4]; for (let s2 = 0; s2 < 6; s2++) { g.fillStyle = s2 % 2 ? '#efe6d6' : col; g.fillRect(cx - m(1.35) + s2 * m(.45), Y(4.25), m(.45), m(.55)); } } }
      // entresuelo y cuatro pisos con balcones de hierro y persianas
      [[5.4, 1.5], [8.0, 2.3], [11.0, 2.3], [14.0, 2.3], [17.0, 2.2]].forEach(([y0, hv], f) => {
        const on = r() < (f ? .32 : .2), half = .3 + r() * .5;
        if (luz) { if (on) { g.fillStyle = `rgba(255,${150 + r() * 60},${80 + r() * 40},.9)`; g.fillRect(cx - m(.6), Y(y0 + hv * half), m(1.2), m(hv * half)); } return; }
        g.fillStyle = '#d9cab0'; g.fillRect(cx - m(.85), Y(y0 + hv + .35), m(1.7), m(hv + .5));      // marco de piedra
        g.fillStyle = '#1d1a18'; g.fillRect(cx - m(.62), Y(y0 + hv), m(1.24), m(hv));                 // vano
        g.fillStyle = ['#3e5c3f', '#6b4a2e', '#40534f'][(b + f) % 3]; g.fillRect(cx - m(.62), Y(y0 + hv), m(1.24), m(hv * (1 - half)));   // persiana bajada
        g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = y0 + hv * half; y < y0 + hv; y += .12) g.fillRect(cx - m(.62), Y(y), m(1.24), 1.5);
        if (f) { g.fillStyle = '#cbbb9f'; g.fillRect(cx - m(1.05), Y(y0 + .05), m(2.1), m(.16)); g.fillStyle = 'rgba(40,28,20,.3)'; g.fillRect(cx - m(1.05), Y(y0 - .12), m(2.1), m(.17));   // losa del balcón y su sombra
          g.strokeStyle = '#1e1b19'; g.lineWidth = 2.2; g.strokeRect(cx - m(1.0), Y(y0 + 1.05), m(2.0), m(.95));
          for (let x = -0.95; x <= .95; x += .14) { g.beginPath(); g.moveTo(cx + m(x), Y(y0 + 1.05)); g.lineTo(cx + m(x), Y(y0 + .1)); g.stroke(); }
          g.beginPath(); g.arc(cx, Y(y0 + .58), m(.22), 0, 7); g.stroke(); }
      });
    }
  });
  const facC = fachada(false), facL = fachada(true);
  const roofT = lienzo(512, 512, (g, w, hh) => { const r = P3D.azar(21); g.fillStyle = '#a99886'; g.fillRect(0, 0, w, hh);
    for (let y = 0; y < hh; y += 16) for (let x = 0; x < w; x += 16) { const v = r() * 26 - 13; g.fillStyle = `rgb(${176 + v},${150 + v},${128 + v})`; g.fillRect(x + 1, y + 1, 14, 14); }
    for (let i = 0; i < 9; i++) { g.fillStyle = ['#8a8580', '#d6d0c4', '#6f6a64'][i % 3]; g.fillRect(r() * 470, r() * 470, 24 + r() * 40, 24 + r() * 30); } }, [1 / 25, 1 / 25]);
  const panot = lienzo(256, 256, (g, w) => { g.fillStyle = '#9b958b'; g.fillRect(0, 0, w, w); const q = w / 4;
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * q + q / 2, cy = y * q + q / 2; g.fillStyle = '#aba59b'; g.fillRect(x * q + 2, y * q + 2, q - 4, q - 4);
      g.fillStyle = '#8f897f'; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(cx + Math.cos(k * Math.PI / 2) * q * .22, cy + Math.sin(k * Math.PI / 2) * q * .22, q * .16, q * .09, k * Math.PI / 2, 0, 7); g.fill(); }
      g.beginPath(); g.arc(cx, cy, q * .07, 0, 7); g.fill(); } }, [1 / .8, 1 / .8]);
  const asfalto = lienzo(512, 512, (g, w) => { const r = P3D.azar(4); g.fillStyle = '#45423f'; g.fillRect(0, 0, w, w); for (let i = 0; i < 9000; i++) { const v = 50 + r() * 40; g.fillStyle = `rgba(${v},${v - 2},${v - 4},.5)`; g.fillRect(r() * w, r() * w, 2, 2); } }, [180, 180]);

  /* ---------------------------- ciudad (InstancedMesh: una manzana igual repetida) ---------------------------- */
  const BI = [-1, 7], BJ = [-1, 6];                         // manzanas i = −1…6, j = −1…5
  const blocks = []; for (let i = BI[0]; i < BI[1]; i++) for (let j = BJ[0]; j < BJ[1]; j++) blocks.push({ i, j, cx: X(i) + BQ / 2, cz: Zc(j) - BQ / 2 });
  const nB = blocks.length, hS = 55, LS = 2 * (hS - CH), LC = CH * Math.SQRT2, QP = 30;
  const TONO = ['#f3ebdd', '#eadbc2', '#f1e2d6', '#e1d8c8', '#ede0c6', '#e6d3bc', '#f2e9dc', '#dcd6cc'];
  const tono = blocks.map(() => new THREE.Color(TONO[Math.floor(rnd() * TONO.length)]));
  const mat4 = (x, y, z, ry = 0, rx = 0, s = [1, 1, 1]) => new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0)), V3(...s));
  const inst = (geo, mat, n, sombra = true) => { const m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = sombra; m.receiveShadow = true; m.frustumCulled = false; sc.add(m); return m; };
  const matFach = (rx) => STD('#ffffff', { map: conRep(facC, rx), emissive: '#ffffff', emissiveMap: conRep(facL, rx), emissiveIntensity: .55, roughness: .9, shadowSide: THREE.DoubleSide });
  const mLargo = matFach(LS / FW), mChaf = matFach(LC / FW), mInt = matFach(2 * QP / FW);
  const fL = inst(new THREE.PlaneGeometry(LS, HB), mLargo, nB * 4), fC = inst(new THREE.PlaneGeometry(LC, HB), mChaf, nB * 4), fI = inst(new THREE.PlaneGeometry(2 * QP, HB), mInt, nB * 4);
  const oct = (hh, c, hole) => { const s = new THREE.Shape(); [[-hh + c, -hh], [hh - c, -hh], [hh, -hh + c], [hh, hh - c], [hh - c, hh], [-hh + c, hh], [-hh, hh - c], [-hh, -hh + c]].forEach(([x, y], k) => k ? s.lineTo(x, y) : s.moveTo(x, y));
    if (hole) { const p = new THREE.Path(); p.moveTo(-hole, -hole); p.lineTo(-hole, hole); p.lineTo(hole, hole); p.lineTo(hole, -hole); p.lineTo(-hole, -hole); s.holes.push(p); } return s; };
  const roofG = new THREE.ShapeGeometry(oct(hS, CH, QP)); roofG.rotateX(-Math.PI / 2);
  const rF = inst(roofG, STD('#ffffff', { map: roofT, roughness: .95, shadowSide: THREE.DoubleSide }), nB);
  const patioG = new THREE.PlaneGeometry(2 * QP, 2 * QP); patioG.rotateX(-Math.PI / 2);
  const pF = inst(patioG, STD('#4f6b3a', { roughness: 1 }), nB, false);
  const aceraG = new THREE.ExtrudeGeometry(oct(hS + 5, CH + 5 * (2 - Math.SQRT2)), { depth: .16, bevelEnabled: false }); aceraG.rotateX(-Math.PI / 2);
  const aF = inst(aceraG, STD('#ffffff', { map: panot, roughness: .85 }), nB, false);
  const SID = [[0, hS, 0], [0, -hS, Math.PI], [hS, 0, Math.PI / 2], [-hS, 0, -Math.PI / 2]];                         // lados largos: dx, dz, giro
  const CHF = [[hS - CH / 2, hS - CH / 2, Math.PI / 4], [hS - CH / 2, -hS + CH / 2, 3 * Math.PI / 4], [-hS + CH / 2, -hS + CH / 2, -3 * Math.PI / 4], [-hS + CH / 2, hS - CH / 2, -Math.PI / 4]];   // SE, NE, NO, SO
  const INN = [[0, QP, Math.PI], [0, -QP, 0], [QP, 0, -Math.PI / 2], [-QP, 0, Math.PI / 2]];
  const esMuseo = b => b.i === 5 && b.j === 4;               // su chaflán suroeste es el museo
  blocks.forEach((b, k) => {
    SID.forEach(([dx, dz, ry], s) => { fL.setMatrixAt(k * 4 + s, mat4(b.cx + dx, HB / 2, b.cz + dz, ry)); fL.setColorAt(k * 4 + s, tono[k]); });
    CHF.forEach(([dx, dz, ry], s) => { fC.setMatrixAt(k * 4 + s, esMuseo(b) && s === 3 ? new THREE.Matrix4().makeScale(0, 0, 0) : mat4(b.cx + dx, HB / 2, b.cz + dz, ry)); fC.setColorAt(k * 4 + s, tono[k]); });
    INN.forEach(([dx, dz, ry], s) => { fI.setMatrixAt(k * 4 + s, mat4(b.cx + dx, HB / 2, b.cz + dz, ry)); fI.setColorAt(k * 4 + s, tono[k].clone().multiplyScalar(.8)); });
    rF.setMatrixAt(k, mat4(b.cx, HB, b.cz, (k % 4) * Math.PI / 2)); pF.setMatrixAt(k, mat4(b.cx, .05, b.cz)); aF.setMatrixAt(k, mat4(b.cx, 0, b.cz));
  });
  [fL, fC, fI].forEach(m => { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; });
  // suelo: asfalto con pasos de cebra en cada cruce
  P.M(new THREE.PlaneGeometry(3000, 3000), STD('#ffffff', { map: asfalto, roughness: .92 }), 300, 0, -300, false).rotation.x = -Math.PI / 2;
  { const cebra = []; for (let i = 0; i <= 6; i++) for (let j = 0; j <= 5; j++) for (const s of [-1, 1]) for (let q = -4; q <= 4; q++) {
      cebra.push(mat4(X(i) + s * 17, .03, Zc(j) + q * 1.1, 0)); cebra.push(mat4(X(i) + q * 1.1, .03, Zc(j) + s * 17, Math.PI / 2)); }
    const m = inst(new THREE.BoxGeometry(4, .04, .55), STD('#e9e4d8', { roughness: .7 }), cebra.length, false); cebra.forEach((x, k) => m.setMatrixAt(k, x)); }
  // árboles (plátanos) y faroles a lo largo de las aceras
  { const tr = [], co = [], fa = [];
    blocks.forEach(b => SID.forEach(([dx, dz]) => { const n = [Math.sign(dx), Math.sign(dz)], tg = [-n[1], n[0]];
      for (let s = -36; s <= 36; s += 9) { const x = b.cx + n[0] * 58.7 + tg[0] * s, z = b.cz + n[1] * 58.7 + tg[1] * s, k = .85 + rnd() * .3; tr.push(mat4(x, 2.4 * k, z, 0, 0, [k, k, k])); co.push([mat4(x, 6.4 * k, z, rnd() * 3, 0, [k * (1 + rnd() * .2), k * .78, k * (1 + rnd() * .2)]), rnd()]); }
      for (const s of [-30, 0, 30]) fa.push([b.cx + n[0] * 59.3 + tg[0] * (s + 4.5), b.cz + n[1] * 59.3 + tg[1] * (s + 4.5)]); }));
    const mt = inst(new THREE.CylinderGeometry(.2, .3, 4.8, 7), STD('#8c8a74', { roughness: .9 }), tr.length); tr.forEach((x, k) => mt.setMatrixAt(k, x));
    const mc = inst(new THREE.IcosahedronGeometry(2.6, 1), STD('#ffffff', { roughness: .9, flatShading: true }), co.length);
    co.forEach(([x, r], k) => { mc.setMatrixAt(k, x); mc.setColorAt(k, new THREE.Color().setHSL(.2 + r * .06, .42, .3 + r * .08)); }); mc.instanceColor.needsUpdate = true;
    const mc2 = inst(new THREE.IcosahedronGeometry(1.9, 1), STD('#ffffff', { roughness: .9, flatShading: true }), co.length);
    co.forEach(([x, r], k) => { const p = V3(), q = new THREE.Quaternion(), sc2 = V3(); x.decompose(p, q, sc2); mc2.setMatrixAt(k, mat4(p.x + (r - .5) * 2.2, p.y + 1.2, p.z + (rnd() - .5) * 2.2, r * 5, 0, [sc2.x * .9, sc2.y * 1.1, sc2.z * .9]));
      mc2.setColorAt(k, new THREE.Color().setHSL(.21 + r * .05, .4, .36 + r * .08)); }); mc2.instanceColor.needsUpdate = true;
    const mp = inst(new THREE.CylinderGeometry(.08, .11, 5.4, 6), STD('#2b2926', { roughness: .5, metalness: .6 }), fa.length); fa.forEach(([x, z], k) => mp.setMatrixAt(k, mat4(x, 2.7, z)));
    P.farolM = STD('#e8dcc6', { emissive: '#ffc27a', emissiveIntensity: 1 });
    const mh = inst(new THREE.SphereGeometry(.3, 12, 8), P.farolM, fa.length, false); fa.forEach(([x, z], k) => mh.setMatrixAt(k, mat4(x, 5.55, z))); }
  // las calles se encienden en dorado («cuadrícula perfecta»)
  const rejilla = new THREE.Group(); sc.add(rejilla); const rejM = basic({ color: '#ffd27a', transparent: true, opacity: 0, depthWrite: false });
  for (let i = -1; i <= 7; i++) rejilla.add(new THREE.Mesh(new THREE.BoxGeometry(1.6, .1, 1000), rejM).translateX(X(i)).translateY(.4).translateZ(-300));
  for (let j = -1; j <= 6; j++) rejilla.add(new THREE.Mesh(new THREE.BoxGeometry(1100, .1, 1.6), rejM).translateX(350).translateY(.4).translateZ(Zc(j)));
  // farol con luz real junto a la esquina A y al museo (los demás solo brillan)
  for (const [x, z] of [[X(1) + 9, Zc(1) - 9.5], [X(5) + 21, Zc(4) - 9.5], [X(5) + 9.5, Zc(4) - 21]]) { const l = new THREE.PointLight('#ffb067', 0, 16, 2); l.position.set(x, 5, z); sc.add(l); (P.luces = P.luces || []).push(l); }

  /* ---------------------------- placas de esquina (mármol, como las de Barcelona) ---------------------------- */
  const placa = (txt, b, lx, ly) => { const blk = blocks.find(q => q.i === b[0] && q.j === b[1]), [dx, dz, ry] = CHF[3], g = new THREE.Group();
    g.position.set(blk.cx + dx, 0, blk.cz + dz); g.rotation.y = ry; sc.add(g);
    const tx = lienzo(512, 300, (c, w, hh) => { c.fillStyle = '#f1ede4'; c.fillRect(0, 0, w, hh); c.strokeStyle = '#2b2a28'; c.lineWidth = 10; c.strokeRect(14, 14, w - 28, hh - 28);
      c.fillStyle = '#1d1c1a'; c.textAlign = 'center'; c.font = '700 60px Poppins'; c.fillText('ESQUINA', w / 2, 98); c.font = '700 110px Poppins'; c.fillText(txt, w / 2, 222); });
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.3, .76, .06), [STD('#d9d4c8'), STD('#d9d4c8'), STD('#d9d4c8'), STD('#d9d4c8'), STD('#ffffff', { map: tx, roughness: .35 }), STD('#d9d4c8')]);
    m.position.set(lx, ly, .05); m.castShadow = true; g.add(m); g.updateMatrixWorld(true); return { g, m }; };
  const plA = placa('A · (1, 1)', [1, 1], 2.6, 3.4);

  /* ---------------------------- museo en el chaflán suroeste de la manzana (5, 4) ---------------------------- */
  const MB = blocks.find(q => esMuseo(q)), MU = new THREE.Group(); MU.position.set(MB.cx + CHF[3][0], 0, MB.cz + CHF[3][1]); MU.rotation.y = CHF[3][2]; sc.add(MU);
  const mu = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat.isMaterial ? mat : STD(mat)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; MU.add(m); return m; };
  const piedra = STD('#ffffff', { map: conRep(P.tex.estuco, 3, 3), color: '#e6d9c0', roughness: .8 });
  mu(new THREE.BoxGeometry(LC, HB + 3, .6), piedra, 0, (HB + 3) / 2, -.3);                         // muro del museo (más alto que la manzana)
  mu(new THREE.BoxGeometry(LC + .6, .7, 1.1), STD('#d8c9ac'), 0, HB + 3.1, -.1);                    // cornisa
  { const fr = new THREE.Shape(); fr.moveTo(-8.6, 0); fr.lineTo(8.6, 0); fr.lineTo(0, 3.2); fr.lineTo(-8.6, 0); const fg = new THREE.ExtrudeGeometry(fr, { depth: .8, bevelEnabled: false }); mu(fg, STD('#dfd0b4'), 0, HB + 3.4, -.5); }
  for (const x of [-7.2, -3.4, 3.4, 7.2]) { mu(new THREE.CylinderGeometry(.55, .62, 13, 20), STD('#efe4cf', { roughness: .6 }), x, 7.5, .9); mu(new THREE.BoxGeometry(1.6, .6, 1.6), STD('#d8c9ac'), x, 14.3, .9); mu(new THREE.BoxGeometry(1.5, 1, 1.5), STD('#d8c9ac'), x, .5, .9); }
  mu(new THREE.BoxGeometry(LC, .9, 2.4), STD('#d8c9ac'), 0, 15.0, .6);                              // entablamento
  for (let k = 0; k < 3; k++) mu(new THREE.BoxGeometry(9 - k * .6, .22, 1.2 - k * .3), STD('#cdbf9f', { roughness: .7 }), 0, .11 + k * .22, 2.6 - k * .3);   // escalones
  mu(new THREE.BoxGeometry(9.4, .66, 1.6), STD('#d3c4a6', { roughness: .7 }), 0, .33, .9);
  const interior = mu(new THREE.BoxGeometry(4.2, 5.8, .1), STD('#2a1a0e', { emissive: '#ffb873', emissiveIntensity: 1.1 }), 0, 2.9, .02);
  const puerta = [-1, 1].map(s => { const piv = new THREE.Group(); piv.position.set(s * 2.1, 0, .25); MU.add(piv);
    const tx = lienzo(256, 512, (c, w, hh) => { c.fillStyle = '#5a3018'; c.fillRect(0, 0, w, hh); c.strokeStyle = '#3a1c0c'; c.lineWidth = 12; for (const [y0, y1] of [[30, 230], [270, 480]]) c.strokeRect(30, y0, w - 60, y1 - y0);
      c.fillStyle = '#c9a24a'; c.beginPath(); c.arc(s > 0 ? 40 : w - 40, 260, 12, 0, 7); c.fill(); });
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.1, 5.8, .14), STD('#ffffff', { map: tx, roughness: .6 })); m.position.set(-s * 1.05, 2.9, 0); m.castShadow = true; piv.add(m); return piv; });
  mu(new THREE.BoxGeometry(5.2, .5, .5), STD('#d8c9ac'), 0, 6.05, .3);
  const avisoMu = (() => { const t1 = P3D.texto('MUSEO DEL EIXAMPLE', 1024, 140, '#7d0d1c', '#ffe3b0', 84), t2 = P3D.texto('MUSEO DEL EIXAMPLE', 1024, 140, '#000000', '#ffb15c', 84), r = STD('#7d0d1c');
    return mu(new THREE.BoxGeometry(9.5, 1.3, .12), [r, r, r, r, STD('#ffffff', { map: t1, emissive: '#ffffff', emissiveMap: t2, emissiveIntensity: .45 }), r], 0, 16.9, 1.05); })();
  const dibReloj = P3D.reloj(P, { x: 0, y: 0, z: 0, r: 1.25 }); { const caras = P.sc.children.slice(-2); caras.forEach(o => { P.sc.remove(o); o.position.set(0, 10.6, o.position.z + 1.3); MU.add(o); }); }
  // horario en la puerta: «CIERRA 7:00 p. m.» → «CERRADO»
  const horC = document.createElement('canvas'); horC.width = 512; horC.height = 256; const horT = new THREE.CanvasTexture(horC); horT.colorSpace = THREE.SRGBColorSpace; let horK = '';
  const horario = (cerrado) => { if (horK === String(cerrado)) return; horK = String(cerrado); const g = horC.getContext('2d'); g.fillStyle = cerrado ? '#8f0b20' : '#0f4f58'; g.fillRect(0, 0, 512, 256);
    g.strokeStyle = '#ffe3b0'; g.lineWidth = 8; g.strokeRect(12, 12, 488, 232); g.fillStyle = '#ffe3b0'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (cerrado) { g.font = '700 108px Poppins'; g.fillText('CERRADO', 256, 132); } else { g.font = '700 60px Poppins'; g.fillText('CIERRA', 256, 84); g.font = '700 74px Poppins'; g.fillText('7:00 p. m.', 256, 172); } horT.needsUpdate = true; };
  horario(false); { const sg = new THREE.Mesh(new THREE.BoxGeometry(1.5, .75, .04), [STD('#333'), STD('#333'), STD('#333'), STD('#333'), STD('#ffffff', { map: horT, emissive: '#ffffff', emissiveMap: horT, emissiveIntensity: .3 }), STD('#333')]);
    sg.position.set(-.95, 3.35, .11); sg.castShadow = true; puerta[1].add(sg); }
  for (const s of [-1, 1]) { const tx = lienzo(256, 900, (c, w, hh) => { c.fillStyle = '#9b1426'; c.fillRect(0, 0, w, hh); c.fillStyle = '#E7C99F'; c.fillRect(0, 0, w, 22); c.textAlign = 'center'; c.font = '700 92px Poppins';
      'MUSEO'.split('').forEach((L, k) => c.fillText(L, w / 2, 190 + k * 128)); });
    const bn = mu(new THREE.PlaneGeometry(1.5, 5.4), STD('#ffffff', { map: tx, side: THREE.DoubleSide, roughness: .8 }), s * 5.3, 9.6, 1.6); bn.rotation.y = s * .06; }
  const plC = (() => { const tx = lienzo(512, 300, (c, w, hh) => { c.fillStyle = '#f1ede4'; c.fillRect(0, 0, w, hh); c.strokeStyle = '#2b2a28'; c.lineWidth = 10; c.strokeRect(14, 14, w - 28, hh - 28);
      c.fillStyle = '#1d1c1a'; c.textAlign = 'center'; c.font = '700 60px Poppins'; c.fillText('ESQUINA', w / 2, 98); c.font = '700 110px Poppins'; c.fillText('C · (5, 4)', w / 2, 222); });
    return mu(new THREE.BoxGeometry(1.3, .76, .06), [STD('#d9d4c8'), STD('#d9d4c8'), STD('#d9d4c8'), STD('#d9d4c8'), STD('#ffffff', { map: tx, roughness: .35 }), STD('#d9d4c8')], -5.3, 3.7, 1.0); })();
  for (const s of [-1, 1]) { mu(new THREE.CylinderGeometry(.07, .09, 3.4, 8), STD('#22201d', { metalness: .6, roughness: .4 }), s * 3.3, 1.9, 2.4); mu(new THREE.SphereGeometry(.26, 14, 10), STD('#e8dcc6', { emissive: '#ffc27a', emissiveIntensity: 1.4 }), s * 3.3, 3.7, 2.4); }
  const muW = (lx, ly, lz) => V3(lx, ly, lz).applyMatrix4(MU.matrixWorld);   // punto del museo en el mundo
  MU.updateMatrixWorld(true);

  /* ---------------------------- coches (el taxi negro y amarillo del Eixample) ---------------------------- */
  const coche = (col, taxi) => { const g = new THREE.Group(), m = STD(col, { roughness: .3, metalness: .45 }), add = (geo, mt, x, y, z) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
    add(new THREE.BoxGeometry(4.3, .72, 1.8), m, 0, .66, 0); add(new THREE.BoxGeometry(2.3, .6, 1.62), taxi ? STD('#121212', { roughness: .3, metalness: .5 }) : m, -.25, 1.3, 0);
    add(new THREE.BoxGeometry(2.33, .42, 1.65), STD('#1b2430', { roughness: .08, metalness: .7 }), -.25, 1.31, 0);
    if (taxi) { add(new THREE.BoxGeometry(2.4, .6, 1.83), STD('#f2c230', { roughness: .35 }), -.1, .68, 0); add(new THREE.BoxGeometry(.5, .16, .3), STD('#f7f0d0', { emissive: '#ffe9a8', emissiveIntensity: .6 }), -.25, 1.68, 0); }
    for (const x of [-1.38, 1.38]) for (const z of [-.86, .86]) add(new THREE.CylinderGeometry(.34, .34, .24, 14), STD('#151515'), x, .34, z).rotation.x = Math.PI / 2;
    for (const z of [-.6, .6]) { add(new THREE.BoxGeometry(.06, .16, .3), STD('#fff6dd', { emissive: '#ffe7b0', emissiveIntensity: 1.6 }), 2.16, .78, z); add(new THREE.BoxGeometry(.06, .14, .28), STD('#7a0a12', { emissive: '#ff2030', emissiveIntensity: 1.4 }), -2.16, .8, z); }
    sc.add(g); return g; };
  const CARS = []; { const COL = ['#7a1f2b', '#2f4f6f', '#c9c3b8', '#1f3b2d', '#ddd6c8', '#444851', '#8a6a3a'];
    const calles = [['x', 0], ['x', 2], ['x', 3], ['x', 5], ['z', 0], ['z', 2], ['z', 3], ['z', 4], ['z', 6], ['x', -1]];
    calles.forEach(([ax, n], k) => [0, 1].forEach(q => { const taxi = (k + q) % 3 === 0, dir = q ? 1 : -1;
      CARS.push({ g: coche(taxi ? '#151515' : COL[(k * 2 + q) % COL.length], taxi), ax, n, lane: dir * 2.5, dir, v: 8 + (k * 7 + q * 3) % 5, ph: (k * 173 + q * 311) % 900 }); })); }
  const taxiA = coche('#151515', true);                     // el taxi que pasa por la calle de la esquina A
  function coches(t) { CARS.forEach(c => { const s = ((c.ph + c.v * t) % 960) - 160, p = c.dir > 0 ? s : 800 - s;
      if (c.ax === 'x') { c.g.position.set(p, 0, Zc(c.n) + c.lane); c.g.rotation.y = c.dir > 0 ? 0 : Math.PI; } else { c.g.position.set(X(c.n) + c.lane, 0, -p); c.g.rotation.y = c.dir > 0 ? Math.PI / 2 : -Math.PI / 2; } });
    taxiA.position.set(95 + 13 * (t - 11.8), 0, Zc(1) - 2.5); taxiA.rotation.y = 0; taxiA.visible = t > 11 && t < 19; }

  /* ---------------------------- dron ---------------------------- */
  const DR = new THREE.Group(); sc.add(DR); const dmat = STD('#ece8e0', { roughness: .35, metalness: .2 }), dosc = STD('#34373d', { roughness: .4, metalness: .5 });
  { const add = (geo, mt, x, y, z) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); o.castShadow = true; DR.add(o); return o; };
    add(new THREE.BoxGeometry(.38, .12, .3), dmat, 0, 0, 0); add(new THREE.BoxGeometry(.2, .05, .2), STD('#d35400', { roughness: .4 }), 0, .08, 0); add(new THREE.SphereGeometry(.07, 10, 8), STD('#111', { roughness: .1, metalness: .8 }), 0, -.1, .14);
    for (const [x, z] of [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]]) { const a = add(new THREE.BoxGeometry(.42, .03, .04), dosc, x / 2, 0, z / 2); a.rotation.y = -Math.atan2(z, x);
      add(new THREE.CylinderGeometry(.03, .03, .07, 8), dosc, x, .05, z); const r = add(new THREE.CylinderGeometry(.16, .16, .008, 18), STD('#cfd6de', { transparent: true, opacity: .45, roughness: .2 }), x, .09, z); r.userData.rotor = 1; }
    add(new THREE.SphereGeometry(.025, 8, 6), basic({ color: '#ff3040' }), -.2, -.02, -.16); add(new THREE.SphereGeometry(.025, 8, 6), basic({ color: '#40ff70' }), .2, -.02, -.16);
    DR.scale.setScalar(4.2); DR.traverse(o => { if (o.isMesh) { o.renderOrder = 5; o.material = o.material.clone(); o.material.transparent = true; } }); }
  const dirAC = V3(PC[0] - PA[0], 0, PC[1] - PA[1]).normalize(), LAC = Math.hypot(PC[0] - PA[0], PC[1] - PA[1]);
  const dronEn = (u, y = 27) => V3(lp(PA[0], PC[0], u), y, lp(PA[1], PC[1], u));
  function dron(t) { let u = 0, y = 27, vis = false;
    if (t < tBar + .1) { u = lp(.16, .4, cl((t - 4.4) / 3.5)); vis = true; }
    else if (t >= tAtrav && t < tTarde) { const k = cl((t - tDron + .5) / 1.2); u = .07 + .3 * ease(cl((t - tDron) / 2.4)); y = lp(HB + .6, 27, ease(k)); vis = true; }
    DR.visible = vis; if (!vis) return; DR.position.copy(dronEn(u, y)); DR.rotation.set(.12, Math.atan2(dirAC.x, dirAC.z), 0); DR.children.forEach(o => { if (o.userData.rotor) o.rotation.y = t * 90; }); }

  /* ---------------------------- rutas (se dibujan) y recta de Matías ---------------------------- */
  const tubo = (pts, col, r = 3.0, y = 1.4, op = {}) => { const cp = new THREE.CurvePath(); for (let i = 1; i < pts.length; i++) cp.add(new THREE.LineCurve3(V3(pts[i - 1][0], y, pts[i - 1][1]), V3(pts[i][0], y, pts[i][1])));
    const m = new THREE.Mesh(new THREE.TubeGeometry(cp, 60 * (pts.length - 1), r, 10, false), basic(Object.assign({ color: col }, op))); m.visible = false; sc.add(m); m.userData.n = m.geometry.index.count; return m; };
  const ver = (m, k, op = 1) => { m.visible = k > 0 && op > 0; if (!m.visible) return; m.geometry.setDrawRange(0, Math.round(m.userData.n * cl(k) / 6) * 6); if (m.material.transparent) m.material.opacity = op; };
  const PT = (i, j) => [X(i), Zc(j)];
  const rH = tubo([PT(1, 1), PT(5, 1)], '#35d6ea'), rV = tubo([PT(5, 1), PT(5, 4)], '#ff9a3c'), rOro = tubo([PT(1, 1), PT(5, 1), PT(5, 4)], '#ffc93c', 3.3, 1.6);
  const r2 = tubo([PT(1, 1), PT(1, 4), PT(5, 4)], '#3fe0a6', 3.0, 1.2), r3 = tubo([PT(1, 1), PT(2, 1), PT(2, 2), PT(3, 2), PT(3, 3), PT(4, 3), PT(4, 4), PT(5, 4)], '#c08bff', 3.0, 1.4);
  const rD = tubo([PT(1, 1), PT(1, 4)], '#ff9a3c');
  const recta = tubo([PA, PC], '#ff2a3d', 1.4, 9), rectaX = tubo([PA, PC], '#ff4a5a', 1.4, 9, { transparent: true, depthTest: false, opacity: .4 }); rectaX.renderOrder = 4;
  // manzanas que atraviesa la recta: se tiñen de rojo
  const cruzadas = blocks.map((b, k) => { for (let s = 0; s <= 1; s += .002) { const x = lp(PA[0], PC[0], s), z = lp(PA[1], PC[1], s); if (Math.abs(x - b.cx) < hS && Math.abs(z - b.cz) < hS) return k; } return -1; }).filter(k => k >= 0);
  const ROJO = new THREE.Color('#ff5a5a'); let tinteK = -1;
  const tinte = k => { k = Math.round(k * 20) / 20; if (k === tinteK) return; tinteK = k;
    cruzadas.forEach(b => { const c = tono[b].clone().lerp(ROJO, k); for (let s = 0; s < 4; s++) { fL.setColorAt(b * 4 + s, c); fC.setColorAt(b * 4 + s, c); } rF.setColorAt(b, tonoTecho[b].clone().lerp(ROJO, k * .8)); });
    fL.instanceColor.needsUpdate = fC.instanceColor.needsUpdate = true; if (rF.instanceColor) rF.instanceColor.needsUpdate = true; };
  const tonoTecho = blocks.map(() => new THREE.Color().setHSL(.07 + rnd() * .03, .18 + rnd() * .12, .78 + rnd() * .14)); blocks.forEach((b, k) => rF.setColorAt(k, tonoTecho[k])); rF.instanceColor.needsUpdate = true;
  // cinta de 130 m entre dos esquinas seguidas (calle de la esquina A)
  const cinta = tubo([[X(1), Zc(1) - 1.2], [X(2), Zc(1) - 1.2]], '#ffc93c', .09, .06), postes = [X(1), X(2)].map(x => P.M(new THREE.CylinderGeometry(.06, .06, 1.3, 8), basic({ color: '#ffc93c' }), x, .65, Zc(1) - 1.2, false));
  // flecha diagonal que choca contra el chaflán (no se puede cortar en diagonal)
  const flecha = tubo([[X(1) + 2.5, Zc(1) - 2.5], [X(1) + 16.6, Zc(1) - 16.6]], '#ff2a3d', .16, 1.25);

  /* ---------------------------- etiquetas y pines (sprites) ---------------------------- */
  const spr = (tx, sx, sy, dt = false) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthTest: dt, depthWrite: false, fog: false, toneMapped: false })); s.scale.set(sx, sy, 1); s.visible = false; sc.add(s); return s; };
  const etq = (txt, col, fg = '#fff6e5', w = 640) => P3D.texto(txt, w, 200, col, fg, 118);
  const pin = (L, col) => lienzo(256, 320, (g) => { g.fillStyle = col; g.beginPath(); g.arc(128, 118, 104, Math.PI * .82, Math.PI * .18); g.lineTo(128, 312); g.closePath(); g.fill();
    g.strokeStyle = '#fff6e5'; g.lineWidth = 10; g.stroke(); g.fillStyle = '#fff6e5'; g.font = '700 132px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(L, 128, 124); });
  const pinA = spr(pin('A', '#1d2a44'), 34, 42.5), pinC = spr(pin('C', '#8f0b20'), 34, 42.5);
  const e130 = spr(etq('130 m', '#b8860b'), 11, 3.4, true), eQ = spr(etq('?', '#8f0b20', '#fff6e5', 200), 46, 46);
  const cuentaH = [1, 2, 3, 4].map(n => spr(etq(String(n), '#0f7f8f', '#fff6e5', 200), 15, 15)), cuentaV = [1, 2, 3].map(n => spr(etq(String(n), '#c25e12', '#fff6e5', 200), 15, 15));
  const e7 = [0, 1, 2].map(() => spr(etq('7 cuadras', '#3a2a10'), 104, 32)), e910s = [0, 1, 2].map(() => spr(etq('910 m', '#b8860b'), 96, 30));
  const eOK = spr(etq('910 m ✔', '#b8860b'), 120, 38), e520 = spr(etq('520 m ✗', '#8f0b20'), 104, 32), e390 = spr(etq('390 m ✗', '#8f0b20'), 104, 32), e650 = spr(etq('650 m', '#8f0b20'), 64, 20);
  const eX = spr(etq('✗', '#c8102e', '#fff6e5', 200), 2.6, 2.6, false);

  /* ---------------------------- reparto (fijo en todos los planos) ---------------------------- */
  const R = await P3D.reparto({
    ana: { piel: 'triguena', pelo: 'negro', peinado: 'largo', cuerpo: 'm', camisa: '#1f5f73', pantalon: '#33363d', zapatos: '#efeae0', mangaLarga: true, bolso: '#c08a3e', semilla: .6 },
    matias: { piel: 'triguena', pelo: 'castano', peinado: 'corto', camisa: '#d9a23f', pantalon: '#2f4a72', zapatos: '#ece6da', escala: .84, semilla: 1.7 },
    guarda: { piel: 'media', pelo: 'castano', peinado: 'corto', camisa: '#22305a', chaleco: '#9b1426', pantalon: '#1e2128', zapatos: '#151515', mangaLarga: true, semilla: 2.4 },
    e1: { piel: 'clara', pelo: 'rubio', peinado: 'largo', cuerpo: 'm', camisa: '#7c8d9a', pantalon: '#2b2f36', semilla: 3.1 },
    e2: { piel: 'morena', pelo: 'negro', peinado: 'corto', camisa: '#6b4b3a', pantalon: '#33363d', semilla: 3.7 },
    e3: { piel: 'media', pelo: 'castanoClaro', peinado: 'cola', cuerpo: 'm', camisa: '#a64d5b', pantalon: '#24262b', semilla: 4.3 },
    e4: { piel: 'oscura', pelo: 'negro', peinado: 'rizado', camisa: '#3f6b5a', pantalon: '#2a2a2a', gafas: true, semilla: 4.9 },
  }, P);
  const ANA = R.ana, MAT = R.matias, GUA = R.guarda, EX = [R.e1, R.e2, R.e3, R.e4];
  const vW = P3D.medirVelocidad(ANA, 'walk') * .85, rMW = vW / P3D.medirVelocidad(MAT, 'walk'), vR = P3D.medirVelocidad(ANA, 'run') * 1.05, rMR = vR / P3D.medirVelocidad(MAT, 'run');
  const tLlegada = tEntrada + .25;                          // llegan corriendo a la puerta del museo
  ANA.tramos = [['walk', 10, tEsqA + .3, .35, .85], ['idle', tEsqA + .3, tPaso1, .35], ['walk', tPaso1, tPaso2 + 3.1, .35, .85], ['idle', tPaso2 + 3.1, tSum + .9, .35], ['agree', tSum + .9, tSum + 2.6, .3],
    ['idle', tSum + 2.6, tMat, .35], ['idle', tMat, tTarde, .35], ['run', tTarde, tLlegada, .25, 1.05], ['idle', tLlegada, tLlegada + .2, .3], ['headShake', tLlegada + .2, tLlegada + 2.4, .3],
    ['idle', tLlegada + 2.4, tOut + .3, .3], ['agree', tOut + .3, tOut + 2, .3], ['walk', tOut + 2, 999, .4, .85]];
  MAT.tramos = [['walk', 10, tEsqA + .3, .35, rMW], ['idle', tEsqA + .3, tPaso1, .35], ['walk', tPaso1, tPaso2 + 3.1, .35, rMW], ['idle', tPaso2 + 3.1, tMat, .35], ['walk', tMat - .2, tMat + 1.2, .3, rMW],
    ['idle', tMat + 1.2, tTarde, .35], ['run', tTarde, tLlegada, .25, rMR], ['sad_pose', tLlegada + .1, tOut + 1.5, .4], ['idle', tOut + 1.5, tOut + 2, .3], ['walk', tOut + 2, 999, .4, rMW]];
  ANA.gestos = [[tLlegada, tOut, 'preocupacion']]; MAT.gestos = [[t650, tAtrav, 'sorpresa'], [tLlegada, tOut, 'preocupacion']]; MAT.habla = [[tPit - .3, tPit + .8]]; ANA.habla = [[tSum + .2, tSum + 1.6]];
  GUA.tramos = [['idle', -2, tLlegada + .3, .3], ['headShake', tLlegada + .3, tLlegada + 2.3, .3], ['idle', tLlegada + 2.3, 999, .3]];
  EX.forEach(e => { e.tramos = [['walk', -2, 999, .3, .85]]; });

  /* brazos que sostienen un objeto (mapa con las dos manos, calculadora con la derecha): después de pose(t) */
  const qp = new THREE.Quaternion(), qt = new THREE.Quaternion(), Yax = V3(0, 1, 0);
  function apunta(per, nb, nh, dl, k) { const b = per.huesos[nb]; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(qp);
    const d = dl.clone().applyAxisAngle(Yax, per.raiz.rotation.y).applyQuaternion(qp.invert()).normalize(); qt.setFromUnitVectors(per.huesos[nh].position.clone().normalize(), d); b.quaternion.slerp(qt, k); b.updateMatrixWorld(true); }
  function sostener(per, k, modo) { if (k <= 0) return; if (modo !== 'calc') { apunta(per, 'LeftArm', 'LeftForeArm', V3(.22, -.86, .42), k); apunta(per, 'LeftForeArm', 'LeftHand', V3(-.42, .22, .88), k); }
    apunta(per, 'RightArm', 'RightForeArm', V3(-.22, -.86, .42), k); apunta(per, 'RightForeArm', 'RightHand', V3(modo === 'calc' ? .28 : .42, modo === 'calc' ? .36 : .22, .88), k);
    const hd = per.huesos.Head; hd.rotateX(.3 * k); hd.updateMatrixWorld(true); }
  const wp = (per, n) => per.huesos[n].getWorldPosition(V3(0, 0, 0));
  // mapa de papel de Ana (texto que cambia con la voz) y calculadora de Matías
  const mapaC = document.createElement('canvas'); mapaC.width = 1024; mapaC.height = 740; const mapaT = new THREE.CanvasTexture(mapaC); mapaT.colorSpace = THREE.SRGBColorSpace; mapaT.anisotropy = 8; let mapaK = '';
  function dibMapa(st) { if (st === mapaK) return; mapaK = st; const g = mapaC.getContext('2d'), W = 1024, H = 740, ox = 120, oy = 650, u = 132, px = i => ox + i * u, py = j => oy - j * u;
    g.fillStyle = '#f2e8d2'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,0,0,.06)'; g.fillRect(W / 2 - 3, 0, 6, H); g.fillRect(0, H / 2 - 3, W, 6);
    g.fillStyle = '#1d2a44'; g.font = '700 40px Poppins'; g.textAlign = 'left'; g.fillText('BARCELONA · EIXAMPLE', 30, 52);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const x0 = px(i) + 12, y0 = py(j + 1) + 12, s = u - 24, c = 16; if (y0 < 70) continue; g.fillStyle = '#dcc49a'; g.beginPath();
      g.moveTo(x0 + c, y0); g.lineTo(x0 + s - c, y0); g.lineTo(x0 + s, y0 + c); g.lineTo(x0 + s, y0 + s - c); g.lineTo(x0 + s - c, y0 + s); g.lineTo(x0 + c, y0 + s); g.lineTo(x0, y0 + s - c); g.lineTo(x0, y0 + c); g.fill(); }
    const linea = (pts, col, w, dash) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash(dash || []); g.beginPath(); pts.forEach(([i, j], k) => k ? g.lineTo(px(i), py(j)) : g.moveTo(px(i), py(j))); g.stroke(); g.setLineDash([]); };
    if (st === 'q') { g.fillStyle = '#8f0b20'; g.font = '700 120px Poppins'; g.textAlign = 'center'; g.fillText('?', px(3), py(2.3)); }
    if (st !== 'q') { linea([[1, 1], [5, 1]], '#0f9fb0', 14); linea([[5, 1], [5, 4]], '#e07b1f', 14); g.font = '700 54px Poppins'; g.textAlign = 'center'; g.fillStyle = '#0f7f8f'; g.fillText('4', px(3), py(1) + 62); g.fillStyle = '#c25e12'; g.fillText('3', px(5) + 50, py(2.5)); }
    const punto = (i, j, L, col) => { g.fillStyle = col; g.beginPath(); g.arc(px(i), py(j), 26, 0, 7); g.fill(); g.fillStyle = '#fff6e5'; g.font = '700 34px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(L, px(i), py(j) + 1); g.textBaseline = 'alphabetic'; };
    punto(1, 1, 'A', '#1d2a44'); punto(5, 4, 'C', '#8f0b20'); g.fillStyle = '#8f0b20'; g.font = '700 30px Poppins'; g.textAlign = 'center'; g.fillText('MUSEO', px(5), py(4) - 40);
    if (st === 'suma' || st === 'total') { g.save(); g.translate(650, 232); g.rotate(-.05); g.fillStyle = 'rgba(255,250,235,.85)'; g.fillRect(-250, -70, 500, 120); g.fillStyle = '#1d2a44'; g.font = '700 70px Poppins'; g.textAlign = 'center'; g.fillText('4 + 3 = 7', 0, 22); g.restore(); }
    if (st === 'total') { g.save(); g.translate(650, 352); g.rotate(-.04); g.fillStyle = 'rgba(255,250,235,.9)'; g.fillRect(-330, -70, 660, 120); g.fillStyle = '#8a5a00'; g.font = '700 70px Poppins'; g.textAlign = 'center'; g.fillText('7 × 130 = 910 m', 0, 22); g.restore(); }
    mapaT.needsUpdate = true; }
  dibMapa('q');
  const mapa = new THREE.Group(); sc.add(mapa);                 // cara impresa hacia Ana; el reverso es papel liso con los dobleces
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(.6, .434), STD('#ffffff', { map: mapaT, roughness: .9 })); f.castShadow = true; mapa.add(f);
    const rv = lienzo(256, 186, (g, w, hh) => { g.fillStyle = '#efe4cc'; g.fillRect(0, 0, w, hh); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(w / 2 - 1, 0, 2, hh); g.fillRect(0, hh / 2 - 1, w, 2);
      g.fillStyle = '#8f0b20'; g.fillRect(0, 0, w, 14); g.fillStyle = '#5a4a32'; g.font = '700 20px Poppins'; g.textAlign = 'center'; g.fillText('BARCELONA', w / 2, 52); });
    const b = new THREE.Mesh(new THREE.PlaneGeometry(.6, .434), STD('#ffffff', { map: rv, roughness: .95 })); b.rotation.y = Math.PI; b.castShadow = true; mapa.add(b); }
  const calcC = document.createElement('canvas'); calcC.width = 360; calcC.height = 600; const calcT = new THREE.CanvasTexture(calcC); calcT.colorSpace = THREE.SRGBColorSpace; calcT.anisotropy = 8; let calcK = '';
  function dibCalc(st) { if (st === calcK) return; calcK = st; const g = calcC.getContext('2d'), W = 360, H = 600; g.fillStyle = '#2a2d34'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#b9c7a3'; g.fillRect(22, 26, W - 44, 210); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(22, 26, W - 44, 10);
    g.textAlign = 'right'; g.fillStyle = '#1b2116'; const l1 = { r: '√(', r4: '√(4²', r43: '√(4² + 3²)', r5: '√(4² + 3²)', r650: '5 × 130', x: '5 × 130' }[st] || '', l2 = { r5: '= 5', r650: '= 650 m', x: '650 m ✗' }[st] || '';
    g.font = '700 46px Poppins'; g.fillText(l1, W - 36, 100); g.font = '700 64px Poppins'; g.fillStyle = st === 'x' ? '#a3101f' : '#1b2116'; g.fillText(l2, W - 36, 200);
    const keys = ['√', 'x²', '÷', '×', '7', '8', '9', '−', '4', '5', '6', '+', '1', '2', '3', '='];
    keys.forEach((k, i) => { const x = 22 + (i % 4) * 80, y = 262 + Math.floor(i / 4) * 82; g.fillStyle = i % 4 === 3 || k === '√' ? '#c25e12' : '#4a4f5a'; g.fillRect(x, y, 70, 70); g.fillStyle = '#f2ede1'; g.font = '700 34px Poppins'; g.textAlign = 'center'; g.fillText(k, x + 35, y + 47); });
    calcT.needsUpdate = true; }
  dibCalc('');
  const calc = (() => { const d = STD('#2a2d34', { roughness: .4 }); return new THREE.Mesh(new THREE.BoxGeometry(.13, .215, .018), [d, d, d, d, STD('#ffffff', { map: calcT, roughness: .3, emissive: '#ffffff', emissiveMap: calcT, emissiveIntensity: .25 }), d]); })();
  calc.castShadow = true; sc.add(calc);
  function props(t) {
    const holdA = t >= 32.6 && t < tPaso1 ? U(32.6, 33.3, t) : t >= tSum - .4 && t < tMapa ? 1 : 0;
    const holdM = t >= tSaca - .1 && t < tAtrav ? U(tSaca - .1, tSaca + .6, t) : t >= tBe && t < tCe ? 1 : 0;
    sostener(ANA, holdA, 'mapa'); sostener(MAT, holdM, 'calc');
    mapa.visible = holdA > .5; if (mapa.visible) { const a = wp(ANA, 'LeftHand'), b = wp(ANA, 'RightHand'), hd = wp(ANA, 'Head'); mapa.position.copy(a).add(b).multiplyScalar(.5).add(V3(0, .05, 0)); mapa.lookAt(hd); }
    calc.visible = holdM > .5; if (calc.visible) { const a = wp(MAT, 'RightHand'), hd = wp(MAT, 'Head'); calc.position.copy(a).add(V3(0, .04, 0)).addScaledVector(hd.clone().sub(a).normalize(), .05); calc.lookAt(t >= tBe && t < tCe ? P.cam.position : hd); }
    dibMapa(t < tSum - .2 ? 'q' : t < tPor130 - .2 ? 'suma' : 'total');
    dibCalc(t < tRaiz ? '' : t < tCuatro2 ? 'r' : t < tTres2 ? 'r4' : t < tCinco2 ? 'r43' : t < t650 ? 'r5' : t < tBe ? 'r650' : 'x');
  }
  const derecha = per => { const a = per.raiz.rotation.y; return V3(-Math.cos(a), 0, Math.sin(a)); };   // mano derecha del personaje
  const sobreHombro = (obj, per, k0, k1, lado, u, fov = 34, dy = 0) => { const up = V3(0, 1, 0).applyQuaternion(obj.quaternion), m = obj.position.clone().addScaledVector(up, dy), hd = wp(per, 'Head'), d = hd.clone().sub(m), r = derecha(per);
    P.cam.up.copy(up);   // el texto del objeto queda derecho en el cuadro
    PL({ pos: [m.x + d.x * k0 + r.x * lado, m.y + d.y * k0 + .04, m.z + d.z * k0 + r.z * lado], mira: [m.x, m.y, m.z], fov }, { pos: [m.x + d.x * k1 + r.x * lado * .8, m.y + d.y * k1 + .03, m.z + d.z * k1 + r.z * lado * .8], mira: [m.x, m.y, m.z], fov }, u); };

  /* ---------------------------- personajes en cada plano ---------------------------- */
  const SA = Zc(1) - 7.4;                                    // acera norte de la calle de la esquina A
  const lado = (per, x, z, ry) => { per.raiz.position.set(x, 0, z); per.raiz.rotation.y = ry; per.raiz.visible = true; };
  const caminar = (per, p0, p1, t0, t, v = vW) => { const dx = p1[0] - p0[0], dz = p1[1] - p0[1], L = Math.hypot(dx, dz), s = cl((t - t0) * v, 0, L);
    per.raiz.position.set(p0[0] + dx * s / L, 0, p0[1] + dz * s / L); per.raiz.rotation.y = Math.atan2(dx, dz); per.raiz.visible = true; return s >= L - .01; };
  const xMus = muW(-1.2, 0, 3.4), xMus2 = muW(.9, 0, 3.1), xGua = muW(3.1, .66, 1.6);
  const SC = Zc(1) + 7.4, S4 = Zc(4) - 7.6, S4s = Zc(4) + 7.4;   // acera sur de la calle 1; aceras norte y sur de la calle 4
  const EXT = [   // transeúntes (solo en los planos de calle): [personaje, [[t0, t1, desde, hacia], …]] — caminan a paso natural
    [0, [[11.5, 16.1, [160, SA - .6], [90, SA - .6]], [41.6, 45.2, [150, SC], [90, SC]], [107, 120, [600, S4s], [720, S4s]]]],
    [1, [[11.5, 16.1, [128, SC + .2], [220, SC + .2]], [16.1, 41.9, [X(1) - 7.5, -150], [X(1) - 7.5, -220]], [107, 120, [592, S4], [520, S4]]]],
    [2, [[16.1, 41.9, [104, Zc(1) - 17], [146, Zc(1) - 17]], [60.5, 66.2, [380, SA - .5], [440, SA - .5]]]],
    [3, [[16.1, 41.9, [150, SA - .4], [220, SA - .4]], [76.6, 85.6, [X(5) - 7.6, Zc(2) - 30], [X(5) - 7.6, Zc(2) + 10]]]]];
  const ESQ = [X(1) + 7.6, SA], tLlegaA = tEsqA + .3;
  function actores(t) {
    // Ana y Matías
    if (t < tPaso1) {                                       // llegan caminando a la esquina A y se quedan ahí
      const t0 = tLlegaA - 2.9; caminar(ANA, [ESQ[0] - vW * 2.9, ESQ[1]], ESQ, t0, t); caminar(MAT, [ESQ[0] - vW * 2.9 + 1.2, ESQ[1] + 1.1], [ESQ[0] + 1.2, ESQ[1] + 1.1], t0, t);
      ANA.raiz.visible = MAT.raiz.visible = t >= tAna - .1;
      if (t >= tLlegaA) { ANA.raiz.rotation.y = lp(Math.PI / 2, 1.95, U(tLlegaA, tLlegaA + .8, t)); MAT.raiz.rotation.y = lp(Math.PI / 2, 2.15, U(tLlegaA + .2, tLlegaA + 1, t)); }
      if (t >= 31.6) { ANA.raiz.rotation.y = lp(1.95, -.55, U(31.6, 32.5, t)); MAT.raiz.rotation.y = lp(2.15, -1.2, U(31.8, 32.7, t)); }
    } else if (t < tPaso2) { const x = ESQ[0] + (t - tPaso1) * vW; lado(ANA, x, SA, Math.PI / 2); lado(MAT, x - 1.0, SA + 1.05, Math.PI / 2); }
    else if (t < tPaso3) {                                  // doblan la esquina (5, 1) hacia el norte
      const path = [[X(5) - 15, SA], [X(5) - 12.5, SA], [X(5) - 7.6, SA - 4.9], [X(5) - 7.6, SA - 40]], s = (t - tPaso2) * vW;
      const seg = (off, dx, dz) => { let r = s - off; for (let i = 1; i < path.length; i++) { const a = path[i - 1], b = path[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (r <= L || i === path.length - 1) { const k = cl(r / L); return [a[0] + (b[0] - a[0]) * k + dx, a[1] + (b[1] - a[1]) * k + dz, Math.atan2(b[0] - a[0], b[1] - a[1])]; } r -= L; } };
      const pa = seg(0, 0, 0), pm = seg(1.0, .9, .95); lado(ANA, pa[0], pa[1], pa[2]); lado(MAT, pm[0], pm[1], pm[2]); }
    else if (t < tMat - .4) { lado(ANA, 402, SA, -.85); lado(MAT, 403.3, SA - .9, -.95); }   // a mitad de camino: Ana revisa el mapa
    else if (t < tTarde) { const z = Zc(2) - 14; lado(ANA, X(5) - 8.0, z - 1.7, .3); caminar(MAT, [X(5) - 7.1, z + 1.2], [X(5) - 7.0, z - .3], tMat - .2, t, vW * .9);   // Matías se detiene y saca la calculadora
      if (t > tMat + 1.0) MAT.raiz.rotation.y = lp(Math.PI, .55, U(tMat + 1.0, tMat + 1.8, t)); }
    else if (t < tOut) {                                    // corren al museo y llegan tarde
      const fin = [xMus.x, xMus.z], fin2 = [xMus2.x, xMus2.z], ini = [fin[0] - 6.2, fin[1] + 8.3], ini2 = [fin2[0] - 7.4, fin2[1] + 8.8];
      const tr = tLlegada - Math.hypot(fin[0] - ini[0], fin[1] - ini[1]) / vR, tr2 = tLlegada - Math.hypot(fin2[0] - ini2[0], fin2[1] - ini2[1]) / vR;
      caminar(ANA, ini, fin, tr, t, vR); caminar(MAT, ini2, fin2, tr2, t, vR);
      if (t > tLlegada) { const r0 = ANA.raiz.rotation.y; ANA.raiz.rotation.y = lp(r0, r0 - 1.1, U(tLlegada + 1.4, tLlegada + 2.2, t)); const m0 = MAT.raiz.rotation.y; MAT.raiz.rotation.y = lp(m0, m0 + 3.0, U(tBe - .5, tBe, t)); } }
    else { const x0 = xMus.x - 2, t0 = tOut + 2; caminar(ANA, [x0, S4], [x0 - 80, S4], t0, t); caminar(MAT, [x0 + .3, S4 + 1.0], [x0 - 79.7, S4 + 1.0], t0, t);
      ANA.raiz.rotation.y = lp(1.25, -Math.PI / 2, U(t0 - .2, t0 + .5, t)); MAT.raiz.rotation.y = lp(1.9, -Math.PI / 2, U(t0 - .1, t0 + .6, t)); }
    lado(GUA, xGua.x, xGua.z, -Math.PI / 4 - .8 * U(tLlegada + .1, tLlegada + .7, t)); GUA.raiz.position.y = xGua.y; GUA.raiz.visible = t > tMuseo - 1 && t < tResp + 5 || t >= tOut;
    EXT.forEach(([k, L]) => { const e = EX[k], q = L.find(([a, b]) => t >= a && t < b); e.raiz.visible = !!q; if (q) caminar(e, q[2], q[3], q[0], t); });
    [ANA, MAT, GUA, ...EX].forEach(p => p.pose(t));
  }

  /* ---------------------------- luz y aire según el plano ---------------------------- */
  const SD = V3(...P.A.sol[2]).normalize();
  function sol(x, z, half) { const S = P.sol, c = S.shadow.camera; S.target.position.set(x, 0, z); S.position.set(x + SD.x * 500, SD.y * 500, z + SD.z * 500);
    if (c.right !== half) { c.left = c.bottom = -half; c.right = c.top = half; c.near = 20; c.far = 1400; c.updateProjectionMatrix(); S.shadow.normalBias = half > 100 ? .9 : .05; S.shadow.bias = half > 100 ? -.002 : -.0004; } }

  /* ---------------------------- planos (tabla del guion de rodaje) ---------------------------- */
  const PL = (A, B, u) => P.plano(A, B, u);
  const MAPA = { pos: [390, 560, -60], mira: [390, 0, -322], fov: 40 };
  let aereo = false, aereoK = 0, set = '';
  function camara(t) {
    aereo = false; aereoK = 0; P.cam.up.set(0, 1, 0);
    if (t < tBar) { const d = dronEn(lp(.16, .4, cl((t - 4.4) / 3.5))), k = U(tCalles - .5, tBar, t);   // 1 · detrás del dron, sobre las azoteas
      const pe = V3(-dirAC.z, 0, dirAC.x), C0 = { pos: [d.x - dirAC.x * 8 + pe.x * 2.5, d.y + 5.5 + 4 * k, d.z - dirAC.z * 8 + pe.z * 2.5], mira: [d.x + dirAC.x * 30, d.y - 12 - 8 * k, d.z + dirAC.z * 30], fov: 46 }; PL(C0, C0, 0);
      aereo = true; return 'dron'; }
    if (t < 12) { const u = U(tBar, 12, t); PL({ pos: [140, 300, 80], mira: [380, 0, -290], fov: 42 }, { pos: [250, 430, 70], mira: [400, 0, -330], fov: 40 }, u); aereo = true; return 'aire'; }   // 2
    if (t < tAna) { const u = U(12, tAna, t); PL({ pos: [X(1) - 6, 1.65, SA + 1.8], mira: [X(2) + 40, 2.2, Zc(1) - 1], fov: 40 }, { pos: [X(1) + 12, 1.65, SA + 1.8], mira: [X(2) + 40, 2.0, Zc(1) - 1], fov: 38 }, u); return 'calle'; }   // 3
    if (t < 19.3) { const x = ANA.raiz.position.x, u = U(tAna, 19.3, t); PL({ pos: [x - .2, 1.5, Zc(1) + 1.2], mira: [x + .4, 1.25, SA - 2], fov: 38 }, { pos: [X(1) + 5.2, 1.6, Zc(1) + 1.6], mira: [X(1) + 9, 1.9, SA - 4.5], fov: 40 }, u); return 'calle'; }   // 4
    if (t < 21.6) { const c = V3(2.6, 3.4, 0).applyMatrix4(plA.g.matrixWorld), n = V3(Math.cos(Math.PI / 4) * -1, 0, Math.cos(Math.PI / 4)), u = U(19.3, 21.6, t);   // 5 · la placa
      PL({ pos: [c.x + n.x * 3.4 - .4, c.y - .45, c.z + n.z * 3.4 + .4], mira: [c.x - .25, c.y - .1, c.z + .25], fov: 34 }, { pos: [c.x + n.x * 2.5 - .25, c.y - .25, c.z + n.z * 2.5 + .25], mira: [c.x, c.y, c.z], fov: 32 }, u); return 'calle'; }
    if (t < tCamin) { const a = muW(0, 1.2, 25), b = muW(-2, 7, 21), m0 = muW(0, 9, 0), u = U(21.6, tCamin, t);   // 6 · el museo
      PL({ pos: [a.x, a.y, a.z], mira: [m0.x, m0.y - 1, m0.z], fov: 44 }, { pos: [b.x, b.y, b.z], mira: [m0.x, m0.y + .5, m0.z], fov: 42 }, u); return 'museo'; }
    if (t < tPreg) { const u = U(tCamin, tPreg, t); PL({ pos: [200, 330, -60], mira: [390, 0, -325], fov: 44 }, { pos: [225, 360, -75], mira: [390, 0, -325], fov: 44 }, u); aereo = true; return 'aire'; }   // 7
    if (t < 32) { const u = U(tPreg, 32, t); PL({ pos: [360, 520, -40], mira: [390, 0, -322], fov: 42 }, MAPA, u); aereo = true; return 'aire'; }   // 8 · la pregunta
    if (t < 36.2) { const u = U(32, 36.2, t), a = ANA.raiz.position; PL({ pos: [a.x - 1.0, 1.5, a.z + 3.7], mira: [a.x + 1.0, 1.3, a.z - .3], fov: 38 }, { pos: [a.x - .75, 1.48, a.z + 3.15], mira: [a.x + .95, 1.32, a.z - .3], fov: 38 }, u); return 'calle'; }   // 9
    if (t < tPaso1) { sobreHombro(mapa, ANA, 1.8, 1.6, .5, U(36.2, tP0, t), 36); return 'calle'; }   // 10 · inserto del mapa sobre el hombro
    if (t < tX1 - 1.1) { const a = ANA.raiz.position; PL({ pos: [a.x + 4.3, 1.25, SA + 2.0], mira: [a.x - .5, 1.3, SA + .4], fov: 38 }, { pos: [a.x + 4.3, 1.25, SA + 2.0], mira: [a.x - .5, 1.3, SA + .4] }, 0); return 'calle'; }   // 11 · de frente, sol a la espalda
    if (t < tPaso2) { const u = U(tX1 - 1.1, tPaso2, t); PL({ pos: [380, 430, 120], mira: [390, 0, -165], fov: 46 }, { pos: [400, 420, 105], mira: [395, 0, -170], fov: 46 }, u); aereo = true; return 'aire'; }   // 12
    if (t < tY1 - .9) { const u = U(tPaso2, tY1 - .9, t); const a = ANA.raiz.position; PL({ pos: [X(5) - 5.5, 1.5, Zc(1) - 1.6], mira: [a.x + .8, 1.15, a.z - .6], fov: 36 }, { pos: [X(5) - 4.6, 1.55, Zc(1) - 2.2], mira: [a.x + .2, 1.15, a.z - 1.2], fov: 36 }, u); return 'calle'; }   // 13
    if (t < tPaso3) { const u = U(tY1 - .9, tPaso3, t); PL({ pos: [860, 360, -260], mira: [650, 0, -330], fov: 42 }, { pos: [870, 340, -330], mira: [650, 0, -330], fov: 42 }, u); aereo = true; return 'aire'; }   // 14
    if (t < tSum) { const u = U(tPaso3, tSum, t); PL({ pos: [X(1) - 3, 1.1, Zc(1) + 10], mira: [X(1) + 11, 4.5, Zc(1) - 11], fov: 46 }, { pos: [X(1) - 1, 1.2, Zc(1) + 8.5], mira: [X(1) + 12, 4, Zc(1) - 12], fov: 44 }, u); return 'calle'; }   // 15
    if (t < tPor + .4) { const a = ANA.raiz.position, u = U(tSum, tPor + .4, t); PL({ pos: [a.x - 2.2, 1.68, a.z + 1.9], mira: [a.x, 1.58, a.z], fov: 34 }, { pos: [a.x - 1.9, 1.66, a.z + 1.6], mira: [a.x, 1.6, a.z], fov: 32 }, u); return 'calle'; }   // 16
    if (t < tMapa) { sobreHombro(mapa, ANA, 1.9, 1.7, .62, U(tPor + .4, tMapa, t), 36); return 'calle'; }   // 17 · inserto: 7 × 130 = 910 m
    if (t < tMientras) { const u = U(tMapa, tMientras, t); PL({ pos: [390, 620, -150], mira: [390, 0, -325], fov: 40 }, { pos: [400, 600, -170], mira: [390, 0, -325], fov: 40 }, u); aereo = true; return 'aire'; }   // 18
    if (t < tMat) { const a = lp(-1.75, -1.1, U(tMientras, tMat, t)); PL({ pos: [390 + 330 * Math.cos(a), 430, -325 - 330 * Math.sin(a)], mira: [390, 0, -325], fov: 42 }, { pos: [390 + 330 * Math.cos(a), 430, -325 - 330 * Math.sin(a)], mira: [390, 0, -325] }, 0); aereo = true; return 'aire'; }   // 19
    if (t < tRaiz) { const m = MAT.raiz.position, u = U(tMat, tRaiz, t); PL({ pos: [m.x + 2.9, 1.25, m.z + 2.6], mira: [m.x - .3, 1.05, m.z - .4], fov: 36 }, { pos: [m.x + 2.2, 1.15, m.z + 2.0], mira: [m.x - .2, 1.05, m.z - .3], fov: 34 }, u); return 'calle'; }   // 20
    if (t < tAtrav) { sobreHombro(calc, MAT, 1.45, 1.15, .2, U(tRaiz, SLO[0], t), 30 - 6 * U(SLO[0], SLO[0] + .3, t), .035); return 'calle'; }   // 21 · la pantalla; golpe de zoom en el error
    if (t < tTarde) { const u = U(tAtrav, tTarde, t), k = U(tDron - .6, tTarde, t), d = DR.position;   // 22 · la recta perfora manzanas; el dron la sigue
      PL({ pos: [60, 95, -40], mira: [300, 8, -260], fov: 44 }, { pos: [lp(90, d.x - dirAC.x * 22, k), lp(80, d.y + 9, k), lp(-60, d.z - dirAC.z * 22, k)], mira: [lp(310, d.x + dirAC.x * 30, k), lp(8, d.y - 8, k), lp(-270, d.z + dirAC.z * 30, k)], fov: 44 }, u);
      const sk = 1 - cl((t - tAtrav) / .6); if (sk > 0) { P.cam.position.x += Math.sin(t * 70) * .9 * sk; P.cam.position.y += Math.sin(t * 53) * .7 * sk; } aereo = true; return 'aire'; }
    if (t < tResp) { const a = muW(-6.5, 1.75, 17.5), b = muW(-3.4, 1.65, 10.5), m0 = muW(-.5, 3.0, 0), u = U(tTarde, tResp, t);   // 23 · llegan tarde
      PL({ pos: [a.x, a.y, a.z], mira: [m0.x, m0.y + 1.5, m0.z], fov: 44 }, { pos: [b.x, b.y, b.z], mira: [m0.x, m0.y, m0.z], fov: 44 }, u); return 'museo'; }
    if (t < tBe) { const u = U(tResp, tBe, t); PL({ pos: [380, 540, -70], mira: [390, 0, -322], fov: 40 }, MAPA, u); aereo = true; return 'aire'; }   // 24
    if (t < tCe) { const m = MAT.raiz.position, u = U(tBe, tCe, t), f = V3(Math.sin(MAT.raiz.rotation.y), 0, Math.cos(MAT.raiz.rotation.y)), iz = V3(-.707, 0, -.707);   // 25 · Matías, cabizbajo
      PL({ pos: [m.x + f.x * 1.75 + iz.x * .45, 1.08, m.z + f.z * 1.75 + iz.z * .45], mira: [m.x + iz.x * .12, 1.0, m.z + iz.z * .12], fov: 32 }, { pos: [m.x + f.x * 1.45 + iz.x * .38, 1.05, m.z + f.z * 1.45 + iz.z * .38], mira: [m.x + iz.x * .1, 1.0, m.z + iz.z * .1], fov: 32 }, u); return 'museo'; }
    if (t < tDe) { const u = U(tCe, tDe, t); PL({ pos: [390, 430, 130], mira: [390, 0, -170], fov: 46 }, { pos: [400, 420, 110], mira: [395, 0, -175], fov: 46 }, u); aereo = true; return 'aire'; }   // 26
    if (t < tOut) { const u = U(tDe, tOut, t); PL({ pos: [150, 470, 10], mira: [140, 0, -330], fov: 46 }, { pos: [160, 460, -5], mira: [140, 0, -335], fov: 46 }, u); aereo = true; return 'aire'; }   // 27
    { const k = U(tLink - 3.5, VIDEO.dur, t), u = U(tOut, tLink - 3.5, t), a = ANA.raiz.position;   // 28 · se van hacia el sol; grúa a la cuadrícula
      const x0 = xMus.x - 2, cp = [x0 + 5.2 - u * 2, 1.5, S4 + 2.3];   // la grúa sube detrás de ellos y al final mira la cuadrícula
      P.cam.fov = fovAncho(lp(40, 44, k)); P.cam.updateProjectionMatrix(); P.cam.position.set(lp(cp[0], a.x + 9, k), lp(cp[1], 12, k), lp(cp[2], S4 + 3.5, k));   // grúa que sube detrás de ellos: la calle hacia el sol
      P.cam.lookAt(lp(a.x - 6, a.x - 24, k), lp(1.45, .2, k), S4 + .2);
      aereoK = k; return 'calle'; }
  }

  /* ---------------------------- estado de la película en cada cuadro ---------------------------- */
  const dibujar = tv => {
    const t = mtime(tv);
    coches(t); dron(t); actores(t); props(t);
    const kSet = camara(t); set = kSet;
    // rutas y etiquetas (solo en los planos aéreos)
    const A = aereo, k1 = U(tX1, tX5, t), k2 = U(tY1, tY4, t);
    ver(rH, A && ((t >= tX1 && t < tPaso3) || (t >= tCe && t < tDe)) ? (t >= tCe ? U(tCe, tCe + 1.2, t) : k1) : 0);
    ver(rV, A && t >= tY1 && t < tPaso3 ? k2 : 0);
    ver(rOro, A ? (t < tBar ? U(tCalles - .2, tBar, t) : t >= tPrim && t < tMat ? U(tPrim, tPrim + .9, t) : t >= tResp && t < tBe ? U(tResp, tResp + 1, t) : t >= tLink - 3 ? U(tLink - 3, tLink - 1.5, t) : 0) : 0);
    ver(r2, A && t >= tDesp && t < tMat ? U(tDesp, tDesp + .9, t) : A && t >= 28 && t < 32 ? (Math.sin(t * 5) > .3 ? 1 : 0) : 0);
    ver(r3, A && t >= tVeces && t < tMat ? U(tVeces, tVeces + 1.1, t) : A && t >= 28.6 && t < 32 ? (Math.sin(t * 5 + 2) > .3 ? 1 : 0) : 0);
    if (A && t >= 28 && t < 32) ver(rOro, Math.sin(t * 5 + 4) > .3 ? 1 : 0);
    ver(rD, A && t >= tDe && t < tOut ? U(tDe, tDe + 1.2, t) : 0);
    const kR = t < tBar ? U(4.6, 6.2, t) : t >= tAtrav && t < tTarde ? U(tAtrav - .1, tAtrav + .5, t) : t >= tBe && t < tCe && A ? 1 : 0;
    ver(recta, A ? kR : 0); ver(rectaX, A ? kR : 0, t < tBar ? .6 : .42);
    tinte(t >= tAtrav && t < tTarde ? U(tEdif - .2, tEdif + .5, t) : 0);
    rejM.opacity = A ? (t >= tCuad - .3 && t < tPreg ? .55 * U(tCuad - .3, tCuad + .5, t) : 0) : 0; rejilla.visible = rejM.opacity > 0;
    const sinPin = t >= tAtrav && t < tTarde, vPin = A && t >= tEsqA && t < tOut && !sinPin; pinA.visible = vPin; pinC.visible = A && t >= tEsqC && t < tOut && !sinPin;
    pinA.position.set(PA[0], 44, PA[1]); pinC.position.set(PC[0], 44, PC[1]);
    if (A && t >= tCe && t < tDe) pinA.position.set(lp(PA[0], X(5), U(tCe, tCe + 1.2, t)), 44, PA[1]);
    if (A && t >= tDe && t < tOut) pinA.position.set(PA[0], 44, lp(PA[1], Zc(4), U(tDe, tDe + 1.2, t)));
    eQ.visible = A && t >= tMenor - .2 && t < 32; eQ.position.set(390, 40 + 3 * Math.sin(t * 4), -325);
    cuentaH.forEach((s, i) => { s.visible = A && t >= t4c + i * .22 && t < tPaso2; s.position.set(X(1) + 65 + i * 130, 30, Zc(1)); });
    cuentaV.forEach((s, i) => { s.visible = A && t >= t3c + i * .22 && t < tPaso3; s.position.set(X(5), 30, Zc(1) - 65 - i * 130); });
    const rutasM = [[X(3), Zc(1) - 0], [X(1), Zc(2.5)], [X(3), Zc(2)]];
    e7.forEach((s, i) => { s.visible = A && t >= tMide + i * .15 && t < t910b; s.position.set(rutasM[i][0], 40, rutasM[i][1]); });
    e910s.forEach((s, i) => { s.visible = A && t >= t910b + i * .12 && t < tMat; s.position.set(rutasM[i][0], 40, rutasM[i][1]); });
    eOK.visible = A && t >= tA && t < tBe; eOK.position.set(X(4.2), 46, Zc(1.9));
    e650.visible = A && ((t >= tPit + .5 && t < tTarde) || (t >= tBe && t < tCe)); e650.position.set(390, 40, -330);
    e520.visible = A && t >= tCe + 1 && t < tDe; e520.position.set(X(4.4), 52, Zc(1));
    e390.visible = A && t >= tDe + 1 && t < tOut; e390.position.set(X(1), 52, Zc(3.7));
    // calle: cinta de 130 m, flecha diagonal, placa
    ver(cinta, kSet === 'calle' && t >= tDosE && t < tAna ? U(tDosE, t130, t) : 0); postes.forEach((p, i) => p.visible = kSet === 'calle' && t >= tDosE + i * 1.2 && t < tAna);
    e130.visible = kSet === 'calle' && t >= t130 && t < tAna; e130.position.set(X(1) + 65, 3.1, Zc(1) - 1.2);
    ver(flecha, kSet === 'calle' && t >= tPaso3 + .6 && t < tSum ? U(tPaso3 + .6, tCortar, t) : 0);
    eX.visible = kSet === 'calle' && t >= tCortar && t < tSum; eX.position.set(X(1) + 15.6, 1.7, Zc(1) - 15.6); eX.scale.setScalar(2.6 * (1 + .25 * Math.max(0, 1 - (t - tCortar) * 3)));
    // museo: reloj, puertas, horario, faroles
    const mins = lp(45, 60, U(21, tTarde + .6, t)), seg = (((t - tTarde - .6) % 60) + 60) % 60; dibReloj(mins >= 60 ? 0 : mins, seg, mins >= 60 ? 7 : 6);
    const kP = U(tTarde + .8, tTardeW, t); puerta.forEach((p, i) => p.rotation.y = (i ? -1 : 1) * lp(-1.35, 0, kP)); interior.material.emissiveIntensity = 1.1 * (1 - kP * .8);
    horario(t >= tTardeW); const kF = U(tTardeW - .3, tTardeW + 1.5, t); P.farolM.emissiveIntensity = lp(.35, 1.6, kF); P.luces.forEach(l => l.intensity = lp(0, 28, kF));
    mLargo.emissiveIntensity = mChaf.emissiveIntensity = lp(.35, .8, U(20, 110, t));
    // luz y aire
    P.cam.near = A || aereoK > .2 ? 1.5 : .06; P.cam.updateProjectionMatrix();
    const kA = A ? 1 : aereoK, c = P.cam.position; sol(lp(c.x, 390, kA), lp(c.z, -325, kA), lp(45, 520, kA)); sc.fog.density = lp(.0032, .00042, kA); P.caraI = lp(kSet === 'calle' ? .9 : .8, .3, kA);
    P.enMano(t, A ? 3 : 1); P.render(t); return tv;
  };
  // sonido: el audio del video ya trae música y efectos; solo se suman los de la película nueva
  [tBar, tAna, tMuseo - .5, tPaso1, tPaso2, tPaso3, tMapa, tMat, tTarde, tResp, tOut].forEach(x => sfx('whoosh', x - .3, .35));
  for (let x = tMuseo - .4; x < tCamin; x += 1) sfx('tac', x, .8); for (let x = tTarde; x < tTardeW + .5; x += 1) sfx('tac', x, 1);
  sfx('campana', tTarde + .6, .9); sfx('metal', tTarde + .9, .5); sfx('thud', tTardeW, .7); sfx('thud', tCortar, .5); sfx('err', SLO[0], .8); sfx('thud', tAtrav, .7); sfx('wind', tDron - .3, .6); sfx('ding', tA, .5);
  [[tPaso1, tX1 - 1.1], [tPaso2, tY1 - .9], [tAna, tEsqA + .3]].forEach(([a, b]) => { for (let x = a + .25; x < b; x += .52) sfx('paso', x, .5); });
  for (let x = tLlegada - 2.4; x < tLlegada; x += .3) sfx('carrera', x, .6);
  // portada: el dron sobre la recta roja y la ruta dorada por las calles, al atardecer
  fotoPortada = P.foto(() => { const tf = dibujar(6.4); ver(rOro, 1); ver(recta, 1); ver(rectaX, 1, .35); pinA.visible = pinC.visible = true; pinA.position.set(PA[0], 34, PA[1]); pinC.position.set(PC[0], 34, PC[1]);
    tinte(1); ver(rectaX, 1, .85); DR.visible = false; P.cam.near = 1.5; P.plano({ pos: [250, 380, 70], mira: [395, 0, -330], fov: 46 }, { pos: [250, 380, 70], mira: [395, 0, -330] }, 0); sol(390, -325, 520); sc.fog.density = .00042; return tf; });
  peli = t => dibujar(t);
})();
window.ESPERAR.push(armado);
CUSTOM.push(t => { if (peli) peli(t); });

/* ============================== zona de arriba (y 120–930) ============================== */
const CYc = '#0f9fb0', ORc = '#e07b1f', GOc = '#c8920a', RDc = '#c8102e', fin = tOut - .3;
// gancho y contexto
pc(strip(Z, 'El error típico', 540, 170, 58, 'red'), 5.05, tBar - .2);
{ const w = strip(Z, 'medir la línea recta… aunque haya que seguir las calles', 540, 275, 44, ''); fit(w._e, 1000, 44); pc(w, 5.3, tBar - .2); }
pc(strip(Z, 'Barcelona · barrio del Eixample', 540, 160, 54, 'teal'), tBar + .1, tAna - .2);
/* plano cartesiano = el Eixample visto desde arriba (tarjeta crema a la izquierda) */
const CW = 652, CHh = 612, OX = 70, OY = 548, UU = 90, gx = i => OX + i * UU, gy = j => OY - j * UU;
const card = h('div', { class: 'abs strip fr', style: `left:16px;top:304px;width:${CW}px;height:${CHh}px;padding:0;border-radius:22px;background:#fbf3e3` }, Z);
const SV = s('svg', { width: CW, height: CHh, style: 'position:absolute;left:0;top:0;overflow:visible' }); card.appendChild(SV);
s('text', { x: CW / 2, y: 40, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: '#5a4a32', 'font-family': 'Poppins' }, SV, 'El Eixample desde arriba · 1 cuadra = 130 m');
const bloques = [];
for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const x0 = gx(i) + 7, y0 = gy(j + 1) + 7, sz = UU - 14, c = 10;
  bloques.push({ i, j, el: s('path', { d: `M${x0 + c} ${y0} L${x0 + sz - c} ${y0} L${x0 + sz} ${y0 + c} L${x0 + sz} ${y0 + sz - c} L${x0 + sz - c} ${y0 + sz} L${x0 + c} ${y0 + sz} L${x0} ${y0 + sz - c} L${x0} ${y0 + c} Z`, fill: '#e2cba2', stroke: '#c7ad80', 'stroke-width': 2 }, SV) }); }
s('path', { d: `M${gx(0)} ${gy(0)} L${gx(6.35)} ${gy(0)} M${gx(0)} ${gy(0)} L${gx(0)} ${gy(5.4)}`, stroke: '#1f2a44', 'stroke-width': 4, fill: 'none' }, SV);
s('path', { d: `M${gx(6.35)} ${gy(0) - 9} L${gx(6.35) + 16} ${gy(0)} L${gx(6.35)} ${gy(0) + 9} Z M${gx(0) - 9} ${gy(5.4)} L${gx(0)} ${gy(5.4) - 16} L${gx(0) + 9} ${gy(5.4)} Z`, fill: '#1f2a44' }, SV);
for (let i = 0; i <= 6; i++) s('text', { x: gx(i), y: gy(0) + 34, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: '#1f2a44', 'font-family': 'Poppins' }, SV, String(i));
for (let j = 1; j <= 5; j++) s('text', { x: gx(0) - 22, y: gy(j) + 9, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: '#1f2a44', 'font-family': 'Poppins' }, SV, String(j));
s('text', { x: gx(6.35) + 6, y: gy(0) + 40, 'font-size': 28, 'font-weight': 700, fill: '#1f2a44', 'font-family': 'Poppins', 'font-style': 'italic' }, SV, 'x');
s('text', { x: gx(0) + 14, y: gy(5.4) + 4, 'font-size': 28, 'font-weight': 700, fill: '#1f2a44', 'font-family': 'Poppins', 'font-style': 'italic' }, SV, 'y');
const trazo = (pts, col, w = 9, dash) => { const p = s('path', { d: 'M' + pts.map(([i, j]) => `${gx(i)} ${gy(j)}`).join(' L'), fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1, opacity: 0 }, SV);
  if (dash) { p.setAttribute('stroke-dasharray', dash); p.removeAttribute('pathLength'); } return p; };
const etqS = (txt, x, y, col, size = 26, bg = '#fff6e5') => { const g = s('g', { opacity: 0 }, SV); const tx = s('text', { x, y, 'text-anchor': 'middle', 'font-size': size, 'font-weight': 700, fill: col, 'font-family': 'Poppins', 'paint-order': 'stroke', stroke: bg, 'stroke-width': 7 }, g, txt); return g; };
const tH = trazo([[1, 1], [5, 1]], CYc), tV = trazo([[5, 1], [5, 4]], ORc), tOro = trazo([[1, 1], [5, 1], [5, 4]], '#e8ad2e', 10), t2 = trazo([[1, 1], [1, 4], [5, 4]], '#2a9d8f', 8), t3 = trazo([[1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3], [4, 4], [5, 4]], '#8e5bd6', 8);
const tRe = trazo([[1, 1], [5, 4]], RDc, 8), tDiag = trazo([[1, 1], [5, 4]], RDc, 6, '14 12'), tD = trazo([[1, 1], [1, 4]], ORc), tC = trazo([[1, 1], [5, 1]], CYc);
const m130 = etqS('130 m', gx(1.5), gy(1) + 36, GOc, 28), b130 = trazo([[1, 1], [2, 1]], '#e8ad2e', 10);
const numH = [0, 1, 2, 3].map(k => etqS(String(k + 1), gx(1.5 + k), gy(1) + 36, CYc, 32)), numV = [0, 1, 2].map(k => etqS(String(k + 1), gx(5) + 24, gy(1.5 + k) + 10, ORc, 30));
const eQs = etqS('?', gx(3), gy(2.5) + 12, RDc, 64), eXd = etqS('✗', gx(2.4), gy(2.05) + 12, RDc, 54);
const e650s = etqS('650 m', gx(3.2), gy(2.5) - 6, RDc, 30), e910 = etqS('910 m ✔', gx(2.9), gy(1) + 40, GOc, 32), e520s = etqS('520 m ✗', gx(5), gy(1) + 40, RDc, 30), e390s = etqS('390 m ✗', gx(1), gy(4) - 22, RDc, 30);
const ptA = s('g', { opacity: 0 }, SV); s('circle', { cx: gx(1), cy: gy(1), r: 15, fill: '#1f2a44', stroke: '#fbf3e3', 'stroke-width': 4 }, ptA);
s('text', { x: gx(1) - 34, y: gy(1) - 22, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#1f2a44', 'font-family': 'Poppins', 'paint-order': 'stroke', stroke: '#fbf3e3', 'stroke-width': 6 }, ptA, 'A(1, 1)');
const ptC = s('g', { opacity: 0 }, SV); s('path', { d: `M${gx(5) - 18} ${gy(4) + 12} L${gx(5) + 18} ${gy(4) + 12} L${gx(5) + 18} ${gy(4) - 6} L${gx(5)} ${gy(4) - 18} L${gx(5) - 18} ${gy(4) - 6} Z`, fill: '#8f0b20', stroke: '#fbf3e3', 'stroke-width': 4 }, ptC);
s('text', { x: gx(5) - 30, y: gy(4) - 30, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#8f0b20', 'font-family': 'Poppins', 'paint-order': 'stroke', stroke: '#fbf3e3', 'stroke-width': 6 }, ptC, 'C(5, 4) · museo');
const dronS = s('g', { opacity: 0 }, SV); s('rect', { x: -12, y: -5, width: 24, height: 10, rx: 4, fill: '#24262b' }, dronS); [[-13, -9], [13, -9], [-13, 9], [13, 9]].forEach(([x, y]) => s('circle', { cx: x, cy: y, r: 7, fill: 'none', stroke: '#24262b', 'stroke-width': 3 }, dronS));
const cruzS = bloques.filter(b => { for (let k = 0; k <= 1; k += .01) { const x = 1 + 4 * k, y = 1 + 3 * k; if (x > b.i + .06 && x < b.i + .94 && y > b.j + .06 && y < b.j + .94) return true; } return false; });
const dibuja = (p, a, d) => t => { const k = cl((t - a) / d); p.setAttribute('stroke-dashoffset', (1 - ease(k)).toFixed(4)); };
const op = (el, a, b, f = .3) => t => el.setAttribute('opacity', (Math.min(cl((t - a) / f), cl((b - t) / f))).toFixed(3));
CUSTOM.push(t => {
  card.style.opacity = Math.min(cl((t - tManz) / .4), cl((fin - t) / .4)); card.style.visibility = t > tManz && t < fin + .4 ? 'visible' : 'hidden';
  card.style.transform = `translateY(${(30 * (1 - ease(cl((t - tManz) / .5)))).toFixed(1)}px) rotate(${(-.006 + jit(t, 5, .002)).toFixed(4)}rad)`;
  op(b130, t130 - .2, tAna)(t); dibuja(b130, t130 - .2, .5)(t); op(m130, t130, tAna)(t);
  op(ptA, tEsqA, fin)(t); op(ptC, tEsqC, fin)(t);
  op(eQs, tMenor, tP0)(t);
  op(tH, tX1, tPaso3 - .1)(t); dibuja(tH, tX1, tX5 - tX1)(t); numH.forEach((e, k) => op(e, t4c + k * .22, tPaso3 - .1)(t));
  op(tV, tY1, tPaso3 - .1)(t); dibuja(tV, tY1, tY4 - tY1)(t); numV.forEach((e, k) => op(e, t3c + k * .22, tPaso3 - .1)(t));
  if (t >= tPaso3 && t < tMapa) { tH.setAttribute('opacity', 1); tV.setAttribute('opacity', 1); tH.setAttribute('stroke-dashoffset', 0); tV.setAttribute('stroke-dashoffset', 0); }
  tDiag.setAttribute('opacity', t >= tPaso3 + .6 && t < tSum ? 1 : 0); op(eXd, tCortar, tSum)(t);
  op(tOro, tPrim, tMat)(t); dibuja(tOro, tPrim, .9)(t); op(t2, tDesp, tMat)(t); dibuja(t2, tDesp, .9)(t); op(t3, tVeces, tMat)(t); dibuja(t3, tVeces, 1.1)(t);
  op(tRe, tPit, tTarde)(t); dibuja(tRe, tPit, .8)(t); op(e650s, t650, tTarde)(t);
  cruzS.forEach(b => b.el.setAttribute('fill', t >= tEdif && t < tTarde ? '#f0a0a0' : '#e2cba2'));
  const kd2 = cl((t - tDron) / 2.2); dronS.setAttribute('opacity', t >= tDron && t < tTarde ? 1 : 0); dronS.setAttribute('transform', `translate(${gx(1 + 4 * kd2)} ${gy(1 + 3 * kd2) - 14})`);
  if (t >= tResp) { op(tOro, tResp, fin)(t); dibuja(tOro, tResp, 1)(t); op(e910, tA, fin)(t);
    op(tRe, tBe, fin)(t); dibuja(tRe, tBe, .8)(t); op(e650s, tBe + .3, fin)(t); op(tC, tCe, fin)(t); dibuja(tC, tCe, .8)(t); op(e520s, tCe + .5, fin)(t); op(tD, tDe, fin)(t); dibuja(tD, tDe, .8)(t); op(e390s, tDe + .5, fin)(t);
    tOro.setAttribute('stroke-width', 13); } else { e910.setAttribute('opacity', 0); tC.setAttribute('opacity', 0); tD.setAttribute('opacity', 0); e520s.setAttribute('opacity', 0); e390s.setAttribute('opacity', 0); tOro.setAttribute('stroke-width', 10); }
});
/* columna derecha (x ≈ 860): datos, cuentas y opciones */
const paso = (txt, a, b, cls) => pc(strip(Z, txt, 540, 150, 42, cls || '', cls ? {} : { style: 'background:#E7C99F;color:#1f2a44' }), a, b);
const RX = 876, col = (html, y, size, cls, a, b, o = {}) => { const w = strip(Z, html, RX, y, size, cls); fit(w._e, 372, size); return pc(w, a, b, o); };
col('cuadrícula perfecta', 360, 44, '', tCuad, tAna - .2, { from: 'right' });
col('entre 2 esquinas', 470, 44, '', tDosE, tAna - .2, { from: 'right' }); col('130 m', 560, 96, 'gold', t130, tAna - .2);
pc(strip(Z, 'Ana Milena · turista de Pasto', 540, 160, 50, 'teal'), tAna + .1, tPreg - .2);
col('A(1, 1)', 380, 64, 'ink', tUno, tPreg - .2); col('→ C(5, 4)', 480, 64, 'ink', tCinco, tPreg - .2); col('solo por calles', 590, 46, 'red', tCamin, tPreg - .2);
pc(strip(Z, 'La pregunta', 540, 150, 44, 'teal'), tPreg, tP0 - .1);
{ const w = strip(Z, '¿Cuál es la menor distancia caminando?', 540, 238, 50, ''); fit(w._e, 1000, 50); pc(w, tMenor - .3, tP0 - .1); }
const oH = (L, v) => `<span style="display:inline-block;width:1.2em;height:1.2em;line-height:1.2em;border-radius:50%;background:#1f2a44;color:#fbf3e3;text-align:center;margin-right:.35em;font-size:.85em">${L}</span>${v}`;
[['A', '910 m'], ['B', '650 m'], ['C', '520 m'], ['D', '390 m']].forEach(([L, v], i) => col(oH(L, v), 390 + i * 112, 60, '', tO[i] - .2, tP0 - .1, { from: 'right' }));
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
// paso 1, paso 2, paso 3
paso('PASO 1 · desplazamiento horizontal', tPaso1, tPaso2 - .1);
col('x: 1 → 5', 390, 62, '', tX1, tPaso2 - .1); col('5 − 1 = 4', 500, 62, '', tX5, tPaso2 - .1); col('4 cuadras', 610, 70, 'teal', t4c, tPaso2 - .1);
paso('PASO 2 · desplazamiento vertical', tPaso2, tPaso3 - .1);
col('y: 1 → 4', 390, 62, '', tY1, tPaso3 - .1); col('4 − 1 = 3', 500, 62, '', tY4, tPaso3 - .1); col(`<span style="color:${ORc}">3 cuadras</span>`, 610, 70, '', t3c, tPaso3 - .1);
paso('PASO 3 · se suman', tPaso3, tMapa - .1);
col('sin diagonal ✗', 240, 46, 'red', tCortar, tMapa - .1);
col(`<span style="color:${CYc}">4</span> + <span style="color:${ORc}">3</span> = 7`, 370, 66, '', tMas, tMapa - .1); col('7 cuadras', 470, 56, '', tSiete, tMapa - .1);
col('7 × 130 m', 580, 60, '', tPor130 - .3, tMapa - .1);
{ const w = strip(Z, '= <b id="c910">0</b> m', RX, 690, 86, 'gold'); fit(w._e, 372, 86); pc(w, t910, tMapa - .1); counter(document.getElementById('c910'), t910 + .05, .9, 0, 910, v => num(Math.round(v))); }
// en el mapa: cualquier ruta
pc(strip(Z, 'En el mapa', 540, 160, 50, 'teal'), tMapa, tMat - .2);
col('gira primero…', 370, 44, '', tPrim, tMat - .2); col('…o después', 460, 44, '', tDesp, tMat - .2); col('dobla 6 veces', 550, 44, '', tVeces, tMat - .2);
col('nunca hacia atrás', 250, 40, 'red', tAtras - .2, tMat - .2);
col('siempre 7 cuadras', 660, 46, 'teal', tMide, tMat - .2); col('910 m', 760, 80, 'gold', t910b, tMat - .2);
// el error de Matías
paso('EL ERROR DE MATÍAS', tMat, tResp - .2, 'red');
col('Pitágoras', 380, 50, 'red', tPit, tResp - .2);
col('√(4² + 3²)', 480, 60, '', tRaiz, tResp - .2); col('= 5 cuadras', 580, 56, '', tCinco2, tResp - .2); col('650 m ✗', 690, 80, 'red', t650, tResp - .2);
{ const w = strip(Z, 'atraviesa edificios: solo un dron', 540, 240, 44, 'red'); fit(w._e, 1000, 44); pc(w, tEdif, tTarde - .1); }
{ const w = strip(Z, '7:00 p. m. · el museo cerró', 540, 240, 46, 'ink'); fit(w._e, 1000, 46); pc(w, tTardeW, tResp - .2); }
// respuesta y descartes (las opciones vuelven a la columna derecha)
pc(strip(Z, 'Respuesta', 540, 150, 44, 'teal'), tResp, fin);
const tDes = { A: tA, B: tw('be', tBe), C: tw('ce', tCe), D: tw('de', tDe) };
[['A', '910 m'], ['B', '650 m'], ['C', '520 m'], ['D', '390 m']].forEach(([L, v], i) => { const w = strip(Z, oH(L, v), RX, 390 + i * 112, 60, ''); fit(w._e, 372, 60);
  pc(w, tResp + .1 + i * .08, fin, { extra: t => { const k = cl((t - tDes[L]) / .35); if (L === 'A') { w._e.style.background = k > 0 ? '#e8ad2e' : 'var(--cream)'; return ` scale(${1 + .06 * k})`; }
    w._e.style.background = k > .5 ? '#f6c9c2' : 'var(--cream)'; const f = cl((t - tDes[L] - 2.3) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .07 * f})`; } }); });
razones(Z, [['A · 4 + 3 = 7 cuadras → 910 m ✔', tA, tBe - .1, 'gold'], ['B · 650 m: la recta de Matías, sobre los edificios', tBe, tCe - .1, 'red'],
  ['C · 520 m: solo las 4 horizontales', tCe, tDe - .1, 'red'], ['D · 390 m: solo las 3 verticales', tDe, fin, 'red']], 236, 44);

finish({
  EN, tOut,
  tema: 'Plano cartesiano: desplazamientos y puntos cardinales',
  portada: { bg0: '#FBE3CF', bg1: '#FFF6E5', tema1: 'Plano cartesiano:', tema2: 'desplazamientos y puntos cardinales', historieta: 'la ruta de Ana Milena', gancho1: 'Aquí Pitágoras', gancho2: 'no camina', pregunta: 'RETO 3 · PREGUNTA 4',
    artY: 690, artH: 560, art: svg => { const im = s('image', { x: 0, y: 0, width: 1010, height: 720, preserveAspectRatio: 'xMidYMid slice' }, svg);
      armado.then(() => im.setAttribute('href', fotoPortada));
      return t => im.setAttribute('transform', `translate(505 360) scale(${(1 + t * .012).toFixed(4)}) translate(-505 -360)`); } },
});
// el audio del video anterior ya trae los sonidos de papel, lápiz y pausa: no se duplican
SFX.splice(0, SFX.length, ...SFX.filter(x => !['paper', 'pencil', 'pop', 'tick'].includes(x.k)));
