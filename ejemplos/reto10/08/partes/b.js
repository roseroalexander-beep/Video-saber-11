/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .6 }, o));
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const NEG = mt('#24282c', { roughness: .45 }), BLA = mt('#f6f4ee', { roughness: .45 }), ACE = mt('#cdd5d8', { roughness: .28, metalness: .75 }), r0 = P3D.azar(808);
  /* ---------------------------- C · el coliseo de Cúcuta ---------------------------- */
  const STC = nuevoSet('C', 0);
  /* cancha de madera con sus líneas: la pintura turquesa bajo el aro (que está en z = −6) */
  const tCan = lz(2048, 1280, (g, w, hh) => { for (let i = 0; i < 40; i++) { g.fillStyle = ['#d9a066', '#cf9558', '#dfa870', '#c98c52'][i % 4]; g.fillRect(0, i * hh / 40, w, hh / 40 + 1); } const r = P3D.azar(4); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(90,50,20,${r() * .08})`; g.fillRect(r() * w, r() * hh, 30 + r() * 60, 2); }
    /* u: a lo largo de la cancha (16 m), v: a lo ancho (10 m); la cancha es simétrica: las dos mitades iguales */
    const X = u => w / 2 + u * w / 16, Y = v => hh / 2 + v * hh / 10, M = 128; g.fillStyle = 'rgba(200,16,46,.85)'; g.beginPath(); g.arc(X(0), Y(0), 1.8 * M, 0, 7); g.fill();
    for (const s of [-1, 1]) { g.fillStyle = 'rgba(11,138,150,.88)'; g.fillRect(Math.min(X(s * 8), X(s * 2.2)), Y(-2.45), Math.abs(X(s * 8) - X(s * 2.2)), Y(2.45) - Y(-2.45)); }
    g.strokeStyle = '#fffaf0'; g.lineWidth = 9; g.strokeRect(X(-7.95), Y(-4.95), X(7.95) - X(-7.95), Y(4.95) - Y(-4.95)); g.beginPath(); g.moveTo(X(0), Y(-4.95)); g.lineTo(X(0), Y(4.95)); g.stroke(); g.beginPath(); g.arc(X(0), Y(0), 1.8 * M, 0, 7); g.stroke();
    for (const s of [-1, 1]) { g.strokeRect(Math.min(X(s * 7.95), X(s * 2.2)), Y(-2.45), Math.abs(X(s * 7.95) - X(s * 2.2)), Y(2.45) - Y(-2.45)); g.beginPath(); g.arc(X(s * 2.2), Y(0), 1.8 * M, 0, 7); g.stroke(); g.save(); g.beginPath(); g.rect(Math.min(X(s * 8), X(0)), Y(-4.95), Math.abs(X(s * 8) - X(0)), Y(4.95) - Y(-4.95)); g.clip(); g.beginPath(); g.arc(X(s * 5.6), Y(0), 6.75 * M, 0, 7); g.stroke(); g.restore(); }
    g.fillStyle = 'rgba(255,250,240,.9)'; g.font = '700 70px Poppins'; g.textAlign = 'center'; g.save(); g.translate(X(0), Y(0)); g.rotate(-PI / 2); g.fillText('CÚCUTA', 0, 24); g.restore(); });
  { const m = en(STC, new THREE.PlaneGeometry(16, 10), STD('#ffffff', { map: tCan, roughness: .35, metalness: .05 }), 0, .005, 0, { s: false }); m.rotation.set(-PI / 2, 0, PI / 2); m.receiveShadow = true; }
  suelo(STC, 34, 30, mt('#3a4450', { roughness: .8 }), 0, 0, -.01);
  /* aro: tablero, aro naranja y malla (z = −6 es la línea de fondo) */
  const AR = V3(0, 3.05, -5.6); { en(STC, B(1.8, 1.05, .04), STD('#eaf6fa', { roughness: .1, transparent: true, opacity: .55 }), 0, 3.35, -6.0, { s: false }); for (const [x, y, w, hh] of [[0, 3.86, 1.8, .05], [0, 2.84, 1.8, .05], [-.88, 3.35, .05, 1.05], [.88, 3.35, .05, 1.05], [0, 3.22, .59, .04], [-.27, 3.38, .04, .36], [.27, 3.38, .04, .36], [0, 3.55, .59, .04]]) en(STC, B(w, hh, .05), BLA, x, y, -5.98);
    const aro = en(STC, new THREE.TorusGeometry(.23, .013, 8, 30), mt('#e8741a', { roughness: .4, metalness: .3 }), AR.x, AR.y, AR.z); aro.rotation.x = PI / 2; en(STC, B(.06, .04, .18), mt('#e8741a'), 0, AR.y, -5.88);
    const red = en(STC, new THREE.CylinderGeometry(.23, .15, .42, 14, 4, true), STD('#ffffff', { map: lz(128, 64, (g, w, hh) => { g.clearRect(0, 0, w, hh); g.strokeStyle = '#ffffff'; g.lineWidth = 3; for (let x = -hh; x < w + hh; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + hh, hh); g.moveTo(x + hh, 0); g.lineTo(x, hh); g.stroke(); } }), transparent: true, alphaTest: .3, side: THREE.DoubleSide }), AR.x, AR.y - .21, AR.z, { s: false }); void red;
    for (const x of [-.5, .5]) barra(STC, [x, 0, -7.4], [x, 3.0, -7.4], .07, mt('#1f2a3a')); barra(STC, [0, 3.2, -7.4], [0, 3.35, -6.05], .06, mt('#1f2a3a')); en(STC, B(1.6, .9, .25), mt('#c8102e'), 0, .45, -7.4); }
  /* graderías a los lados (x = ±8,2) y al fondo, con público */
  const GRA = (x0, s) => { for (let k = 0; k < 6; k++) en(STC, B(1.0, .45 * (k + 1), 18), mt(k % 2 ? '#2f5f8a' : '#26507a', { roughness: .7 }), s * (x0 + k * 1.0), .225 * (k + 1), 0); };
  GRA(8.2, -1); GRA(8.2, 1);
  for (let k = 0; k < 5; k++) en(STC, B(18, .45 * (k + 1), 1.0), mt(k % 2 ? '#0b8a96' : '#097a86', { roughness: .7 }), 0, .225 * (k + 1), -9.2 - k);
  /* muros altos con ventanales del atardecer y techo de cerchas */
  for (const s of [-1, 1]) { en(STC, B(.3, 9, 22), mt('#e9ddca', { roughness: .9 }), s * 14.4, 4.5, 0); for (let i = 0; i < 5; i++) en(STC, B(.1, 1.6, 2.6), STD('#ffd9a0', { emissive: '#ffb860', emissiveIntensity: 1.2 }), s * 14.3, 6.6, -8 + i * 4, { s: false }); }
  en(STC, B(30, 9, .3), mt('#e9ddca', { roughness: .9 }), 0, 4.5, -14.6); en(STC, B(30, 9, .3), mt('#e9ddca', { roughness: .9 }), 0, 4.5, 11.5);
  en(STC, B(30, .1, 27), mt('#d8ccb8', { roughness: .9 }), 0, 9.1, -1.5, { s: false }); for (let z = -13; z <= 10; z += 3) en(STC, B(29, .25, .2), mt('#8a8a8a', { metalness: .5, roughness: .4 }), 0, 8.8, z);
  for (const [x, z] of [[-6, -4], [6, -4], [-6, 4], [6, 4], [0, 0]]) luz(STC, '#fff0d8', 4.5, 16, x, 8, z);
  /* pancartas de los colegios */
  cartel(STC, 5, .9, -3.2, 3.2, -14.4, (g, w, hh) => { g.fillStyle = '#c8102e'; g.fillRect(0, 0, w, hh); TXT(g, '¡VAMOS ROJAS!', w / 2, hh * .55, hh * .5, '#fffaf0', w * .9); }, '#8a0c20', .2);
  cartel(STC, 5, .9, 3.2, 3.2, -14.4, (g, w, hh) => { g.fillStyle = '#0b8a96'; g.fillRect(0, 0, w, hh); TXT(g, '¡ARRIBA TURQUESA!', w / 2, hh * .55, hh * .45, '#fffaf0', w * .9); }, '#076a74', .2);
  /* marcador colgado sobre la cancha: nombres y «FINAL»; en el turno, la puntería del partido */
  const MAR = new THREE.Group(); STC.add(MAR); MAR.position.set(0, 6.4, -1); const PM = P3D.pantalla(1024, 512); for (let i = 0; i < 4; i++) { const q = new THREE.Group(); q.rotation.y = i * PI / 2; MAR.add(q); en(q, B(2.6, 1.3, .08), NEG, 0, 0, 1.3); en(q, new THREE.PlaneGeometry(2.4, 1.15), STD('#ffffff', { map: PM.tex, emissive: '#ffffff', emissiveMap: PM.tex, emissiveIntensity: .9 }), 0, 0, 1.345, { s: false }); } en(MAR, B(2.62, .3, 2.62), NEG, 0, .8, 0); barra(STC, [0, 7.2, -1], [0, 8.8, -1], .03, NEG);
  const marcador = modo => PM.dib(modo, (g, w, hh) => { g.fillStyle = '#0d1420'; g.fillRect(0, 0, w, hh); g.textAlign = 'center';
    if (modo === 'P') { g.fillStyle = '#ffd84a'; g.font = '700 70px Poppins'; g.fillText('PUNTERÍA DEL PARTIDO', w / 2, 100); g.fillStyle = '#3fe0e8'; g.font = '800 120px Poppins'; g.fillText('SOFÍA 53 %', w / 2, 270); g.fillStyle = '#ff6a6a'; g.font = '700 96px Poppins'; g.fillText('LAURA 47 %', w / 2, 420); return; }
    g.fillStyle = '#ff6a6a'; g.font = '800 96px Poppins'; g.fillText('ROJAS', w * .27, 200); g.fillStyle = '#3fe0e8'; g.fillText('TURQUESA', w * .7, 200); g.fillStyle = '#ffd84a'; g.font = '700 76px Poppins'; g.fillText('FINAL INTERCOLEGIAL', w / 2, 380); });
  marcador('N');
  /* mesa de control junto a la cancha (z = 5,6, mira a −z): planilla, micrófono, tinto */
  const MESA = new THREE.Group(); STC.add(MESA); MESA.position.set(-6.4, 0, .5); MESA.rotation.y = -PI / 2; const MZ = 0;
  en(MESA, B(2.8, .06, .7), mt('#1f2a3a'), 0, .76, MZ); en(MESA, B(2.8, .7, .06), mt('#c8102e'), 0, .4, MZ - .32); cartel(MESA, 2.2, .34, 0, .45, MZ - .36, (g, w, hh) => { g.fillStyle = '#c8102e'; g.fillRect(0, 0, w, hh); TXT(g, 'MESA DE CONTROL', w / 2, hh * .55, hh * .62, '#fffaf0', w * .9); }, '#8a0c20', .2);
  for (const x of [-.8, .8]) for (const z of [-.3, .3]) en(MESA, B(.05, .74, .05), NEG, x * 1.6, .37, MZ + z);
  for (const x of [-.55, .65]) { en(MESA, B(.45, .05, .45), NEG, x, .46, MZ + .55); en(MESA, B(.45, .5, .05), NEG, x, .73, MZ + .78); for (const dx of [-.2, .2]) for (const dz of [-.2, .2]) en(MESA, B(.03, .46, .03), NEG, x + dx, .23, MZ + .55 + dz); }
  { const MIC = new THREE.Group(); MESA.add(MIC); MIC.position.set(.65, .79, MZ - .05); en(MIC, Cy(.06, .07, .02, 16), NEG, 0, 0, 0); en(MIC, Cy(.008, .008, .28, 8), ACE, 0, .14, 0); const c = en(MIC, Cy(.025, .02, .09, 12), NEG, 0, .3, .03); c.rotation.x = .9; }
  /* puestos en el mundo: Xiomara (−6,95; −0,05) y don Hermes (−6,95; 1,15), los dos miran a +x */
  const PX = [-6.95, -.05], PH = [-6.95, 1.15], TX = -6.35;
  const TAZA = new THREE.Group(); sc.add(TAZA); en(TAZA, Cy(.04, .033, .09, 14), mt('#f3efe6', { roughness: .3 }), 0, .045, 0); en(TAZA, Cy(.036, .036, .005, 14), mt('#3a2214'), 0, .083, 0); en(TAZA, new THREE.TorusGeometry(.022, .006, 6, 12), mt('#f3efe6'), .045, .05, 0);
  /* la planilla: hoja con casillas y garabatos (sin cifras legibles), y la mancha de tinto */
  const tPla = manch => lz(256, 340, (g, w, hh) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, hh); g.fillStyle = '#c8102e'; g.fillRect(0, 0, w, 36); g.fillStyle = '#fffaf0'; g.font = '700 22px Poppins'; g.textAlign = 'center'; g.fillText('PLANILLA', w / 2, 26); g.strokeStyle = '#9ab0c0'; g.lineWidth = 2; for (let y = 60; y < hh; y += 26) { g.beginPath(); g.moveTo(12, y); g.lineTo(w - 12, y); g.stroke(); } for (const x of [90, 170]) { g.beginPath(); g.moveTo(x, 46); g.lineTo(x, hh - 10); g.stroke(); } g.strokeStyle = 'rgba(40,40,80,.6)'; g.lineWidth = 3; for (let k = 0; k < 9; k++) { g.beginPath(); for (let x = 18; x < 80; x += 6) g.lineTo(x, 76 + k * 26 + 3 * Math.sin(x * .4 + k)); g.stroke(); }
    if (manch) { const q = g.createRadialGradient(w * .55, hh * .55, 10, w * .55, hh * .55, 120); q.addColorStop(0, 'rgba(90,50,20,.85)'); q.addColorStop(.7, 'rgba(110,70,30,.6)'); q.addColorStop(1, 'rgba(110,70,30,0)'); g.fillStyle = q; g.beginPath(); g.ellipse(w * .55, hh * .55, 120, 150, .3, 0, 7); g.fill(); } });
  const PLA = en(sc, new THREE.PlaneGeometry(.21, .28), STD('#ffffff', { map: tPla(0), roughness: .9, side: THREE.DoubleSide }), 0, -10, 0, { s: false }), PLAm = STD('#ffffff', { map: tPla(1), roughness: .9, side: THREE.DoubleSide }), PLA0 = PLA.material;
  const CAL = en(sc, B(.08, .015, .13), mt('#2a3440'), 0, -10, 0); en(CAL, B(.06, .004, .03), STD('#cfe8b8', { emissive: '#b8e0a0', emissiveIntensity: .4 }), 0, .009, -.04, { s: false });
  /* el chorro de tinto (gotas) */
  const TIN = pool(new THREE.SphereGeometry(.012, 8, 6), mt('#4a2a14', { roughness: .2 }), 40); POOLS.push(TIN);
  /* balón con sus líneas */
  const BAL = en(sc, new THREE.SphereGeometry(.12, 28, 20), STD('#ffffff', { map: lz(512, 256, (g, w, hh) => { g.fillStyle = '#e8741a'; g.fillRect(0, 0, w, hh); const r = P3D.azar(2); for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(120,50,10,${r() * .25})`; g.fillRect(r() * w, r() * hh, 2, 2); } g.strokeStyle = '#1b1210'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, hh / 2); g.lineTo(w, hh / 2); for (const x of [w / 4, 3 * w / 4]) { g.moveTo(x, 0); g.lineTo(x, hh); } g.stroke(); g.beginPath(); g.ellipse(w / 2, hh / 2, w * .16, hh * .5, 0, 0, 7); g.stroke(); }), roughness: .7 }), 0, -10, 0);
  /* trofeo de la mejor puntería */
  const TRO = new THREE.Group(); sc.add(TRO); { const O = mt('#e8b830', { roughness: .25, metalness: .8 }); en(TRO, B(.14, .06, .14), mt('#3a2a1c'), 0, .03, 0); en(TRO, Cy(.02, .03, .12, 12), O, 0, .12, 0); en(TRO, new THREE.LatheGeometry([[0, 0], [.07, .02], [.1, .12], [.11, .2], [0, .2]].map(([x, y]) => new THREE.Vector2(x, y)), 24), O, 0, .18, 0); en(TRO, new THREE.SphereGeometry(.05, 16, 12), mt('#e8741a', { roughness: .6 }), 0, .43, 0); } TRO.visible = false;
  /* público en las graderías: 120 personas sentadas */
  const PUB = gente(120), SPUB = []; { const CC = ['#c8302a', '#0b8a96', '#e0a526', '#f2f2f2', '#c8102e', '#1f3340', '#3fc0c8', '#e8741a'], CK = ['#d8a878', '#b8865a', '#8a5a3a', '#c99870', '#6a4430'];
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) for (let i = 0; i < 8; i++) { if (r0() < .25) continue; SPUB.push([s * (8.2 + k * 1.0), .45 * (k + 1), -7.5 + i * 2.0 + r0() * .8, 1, (s < 0 ? PI / 2 : -PI / 2), CC[(s < 0 ? 0 : 1) * 4 + (i + k) % 4], CK[(i * 3 + k) % 5]]); }
    for (let k = 0; k < 5; k++) for (let i = 0; i < 9; i++) { if (r0() < .3) continue; SPUB.push([-8 + i * 2 + r0() * .6, .45 * (k + 1), -9.2 - k, 1, 0, CC[(i + k) % 8], CK[(i + k * 2) % 5]]); } }
  const publico = (t, fuerte = 0) => SPUB.slice(0, 120).forEach(([x, y, z, e, ry, c, k], i) => { const b = fuerte ? .1 * Math.abs(Math.sin(t * 7 + i)) : .01 * Math.sin(t * 1.3 + i); PUB.pon(x, y - .5 * e + .05 + b, z, e, [0, ry + .1 * Math.sin(i * 7), 0], c, k); });
  /* ---------------------------- E · por fuera: el coliseo al atardecer ---------------------------- */
  const OE = 300, STE = nuevoSet('E', OE);
  mete(STE, () => { P3D.suelo(P, '#b8a888'); P3D.calle(P, { z: 6, ancho: 8 }); });
  { en(STE, B(26, 9, 18), mt('#e9ddca', { roughness: .9 }), 0, 4.5, -8); en(STE, B(26.6, .5, 18.6), mt('#0b8a96', { roughness: .5, metalness: .2 }), 0, 9.25, -8); en(STE, B(26.8, .3, .4), mt('#c8102e'), 0, 8.95, 1.1);
    for (let i = 0; i < 9; i++) en(STE, B(1.6, 2.6, .1), STD('#ffd9a0', { emissive: '#ffb860', emissiveIntensity: 1.1 }), -10 + i * 2.5, 5.2, .95, { s: false });
    en(STE, B(4.2, 3.2, .2), mt('#c8102e'), 0, 1.6, .95); cartel(STE, 9, 1.2, 0, 7.4, 1.05, (g, w, hh) => { g.fillStyle = '#1f2a3a'; g.fillRect(0, 0, w, hh); TXT(g, 'COLISEO · CÚCUTA', w / 2, hh * .55, hh * .5, '#ffd84a', w * .9); }, '#0d1420', .3);
    for (const x of [-11, -6, 6, 11]) { en(STE, Cy(.12, .16, 3.4, 10), mt('#6a4a30'), x, 1.7, 3.2); en(STE, new THREE.IcosahedronGeometry(1.6, 1), mt('#4f8a3a', { roughness: .85 }), x, 4.0, 3.2); } }
  const GEX = gente(16);
