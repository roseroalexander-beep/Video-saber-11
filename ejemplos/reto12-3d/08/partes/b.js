/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  /* ---------- piezas comunes ---------- */
  const rand = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const fusiona = (gr, pa) => { gr.updateMatrixWorld(true); const M = new Map(); gr.traverse(o => { if (!o.isMesh) return; const k = o.material.uuid; if (!M.has(k)) M.set(k, { m: o.material, L: [] }); const q = o.geometry.clone().applyMatrix4(o.matrixWorld); if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); if (!q.attributes.normal) q.computeVertexNormals(); M.get(k).L.push(q); }); gr.parent && gr.parent.remove(gr); const inv = new THREE.Matrix4().copy(pa.matrixWorld).invert(); M.forEach(({ m, L }) => { const g = une(L).applyMatrix4(inv); const q = new THREE.Mesh(g, m); q.castShadow = true; q.receiveShadow = true; pa.add(q); }); };
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .7 }, o));
  const BLA = mt('#f8f6f0', { roughness: .45 }), NEG = mt('#20262c', { roughness: .5 }), MET = mt('#c8d0d4', { roughness: .3, metalness: .7 }), AZB = mt('#3a7ad0', { roughness: .45 }), CEL = mt('#8ac8f0', { roughness: .45 });
  const ST1 = nuevoSet('S', 0);
  /* ---------- el Támesis y sus orillas ---------- */
  const DY = 8, RX = 46;
  const AGU = AG.agua({ A: { colSol: '#fffaf0', int: 1.6, env: 1.1, cenit: '#7aa4d0', medio: '#b8d0e4', hor: '#eef2f0', nubes: .9, colNube: '#ffffff' }, ds: V3(-.4, .8, .5).normalize() }, { x0: -RX, x1: RX, z0: -220, z1: 220, y: 0, hondo: '#126a7a', claro: '#48b4bc', olas: .5, esc: 1.4 }); ST1.add(AGU);
  { const g = new THREE.Group(); ST1.add(g); const tP = txSu('#d8ccb4', 71, 3000, '120,100,70', '255,250,235'), MP = STD('#ffffff', { map: tP, roughness: .85 });
    for (const s of [-1, 1]) { en(g, B(4, 6, 440), MP, s * (RX + 2), 1, 0); suelo(g, 60, 440, mt('#c8c0b0', { roughness: .85 }), s * (RX + 34), 0, 4.0); for (let z = -200; z <= 200; z += 9) { en(g, Cy(.06, .08, 3.4, 8), NEG, s * (RX + 1), 5.7, z); en(g, new THREE.SphereGeometry(.18, 10, 8), mt('#fff4d0'), s * (RX + 1), 7.5, z); } }
    const MTR = mt('#6a5a48'), MCO = [mt('#4a9a44', { roughness: .85 }), mt('#6ab04a', { roughness: .85 })], r = rand(7);
    for (const s of [-1, 1]) for (let z = -160; z <= 160; z += 14) { const x = s * (RX + 6); en(g, Cy(.22, .3, 6, 8), MTR, x, 7, z); for (let k = 0; k < 5; k++) en(g, new THREE.IcosahedronGeometry(1.8 + .6 * r(), 1), MCO[k % 2], x + 1.8 * Math.cos(k * 1.3), 10.4 + r(), z + 1.8 * Math.sin(k * 1.3)).scale.y = .75; }
    /* casas de ladrillo y blancas de Londres, y una torre del reloj a lo lejos */
    const tL = (c, v) => lien(256, 256, q => { q.fillStyle = c; q.fillRect(0, 0, 256, 256); if (v) { q.fillStyle = 'rgba(0,0,0,.08)'; for (let y = 0; y < 256; y += 8) q.fillRect(0, y, 256, 1); } q.fillStyle = '#f8f6f0'; for (let y = 20; y < 256; y += 64) for (let x = 18; x < 256; x += 60) { q.fillRect(x - 4, y - 4, 36, 48); q.fillStyle = '#4a6a8a'; q.fillRect(x, y, 28, 40); q.fillStyle = '#f8f6f0'; } }, 1, 1);
    const CO = [['#b8583a', 1], ['#f4f0e8', 0], ['#c8683a', 1], ['#e8e0d0', 0], ['#a84a32', 1], ['#8ab0c8', 0]];
    for (const s of [-1, 1]) for (let i = 0; i < 26; i++) { const z = -170 + i * 13, [c, v] = CO[(i + (s > 0 ? 3 : 0)) % 6], hh = 12 + 8 * r(); en(g, B(10, hh, 12), STD('#ffffff', { map: tL(c, v), roughness: .8 }), s * (RX + 30), 4 + hh / 2, z); en(g, B(10.4, 1, 12.4), mt('#4a5260'), s * (RX + 30), 4 + hh + .5, z); }
    en(g, B(6, 50, 6), mt('#e0c890'), 80, 25, -120); en(g, B(7, 7, 7), mt('#e8d4a0'), 80, 52, -120); en(g, new THREE.ConeGeometry(4.2, 12, 4).rotateY(PI / 4), mt('#3a5a7a'), 80, 61.5, -120); for (const z of [-123.6, -116.4]) { const m = en(g, new THREE.CircleGeometry(2.4, 32), mt('#fffaf0'), 80, 52, z, { s: false }); m.rotation.y = z < -120 ? PI : 0; }
    fusiona(g, ST1); }
  /* ---------- el puente levadizo: torres de piedra con agujas, pasarela alta azul y dos hojas de 30 m ---------- */
  const tPie = txSu('#e8dcc0', 81, 3600, '140,120,90', '255,250,235');
  { const g = new THREE.Group(); ST1.add(g); const MPi = STD('#ffffff', { map: tPie, roughness: .8 });
    for (const s of [-1, 1]) { const x = s * 33.5; for (const z of [-6.8, 6.8]) { en(g, B(7, DY + 28, 3.4), MPi, x, (DY + 28) / 2 - 2, z); en(g, new THREE.ConeGeometry(1.6, 7, 4).rotateY(PI / 4), mt('#3a5a7a'), x, DY + 29.5, z); for (const dx of [-3, 3]) en(g, new THREE.ConeGeometry(.6, 4, 4).rotateY(PI / 4), mt('#3a5a7a'), x + dx, DY + 28, z); for (let k = 0; k < 4; k++) en(g, B(.9, 2.2, .1), mt('#3a4a5a'), x - 1.8 + k * 1.2, DY + 8 + 6 * (k % 2), z + s0(z) * 1.72); }
      en(g, B(7, 4, 17), MPi, x, DY + 24, 0); en(g, B(8, 2.5, 18), MPi, x, -1, 0);
      en(g, B(26, 1.1, 10.4), mt('#6a6a6e'), s * 49, DY - .55, 0); for (const z of [-5, 5]) en(g, B(26, .9, .3), BLA, s * 49, DY + .45, z); }
    for (const y of [DY + 22, DY + 25]) for (const z of [-3, 3]) { en(g, B(60, 1.6, 1.4), AZB, 0, y, z); en(g, B(60, .3, 1.5), BLA, 0, y + .9, z); }
    fusiona(g, ST1); }
  function s0(z) { return z < 0 ? -1 : 1; }
  /* las hojas: giran sobre su extremo fijo (x = ±30) y suben el ángulo θ */
  const HOJAS = [-1, 1].map(s => { const piv = new THREE.Group(); piv.position.set(s * 30, DY, 0); ST1.add(piv); const g = new THREE.Group(); piv.add(g);
    const tAs = lien(512, 256, q => { q.fillStyle = '#5a5e64'; q.fillRect(0, 0, 512, 256); q.fillStyle = '#f8f6f0'; for (let x = 0; x < 512; x += 64) q.fillRect(x, 124, 36, 8); q.fillStyle = '#f2c230'; q.fillRect(0, 10, 512, 6); q.fillRect(0, 240, 512, 6); }, 2, 1);
    const cx = -s * 15; en(g, B(30, .3, 10), STD('#ffffff', { map: tAs, roughness: .9 }), cx, -.15, 0); en(g, B(30, 1.0, 10.2), AZB, cx, -.8, 0); for (const z of [-5, 5]) { en(g, B(30, .12, .12), BLA, cx, 1.0, z); for (let x = -29.5; x <= -.5; x += 1.5) en(g, B(.08, 1.0, .08), BLA, -s * (-x), .5, z); en(g, B(30, .5, .25), CEL, cx, -1.1, z); }
    en(g, B(.4, 1.3, 10.2), mt('#f2c230'), -s * 29.8, -.5, 0); fusiona(g, piv); return piv; });
  const ponTH = th => { const r = th * PI / 180; HOJAS[0].rotation.z = r; HOJAS[1].rotation.z = -r; };
  /* ---------- la cabina de control: ventanal hacia el puente, consola, tablero y la taza de té ---------- */
  const CX0 = -41.5, CX1 = -36.5, CZ0 = -14.5, CZ1 = -9.5, CY = DY + .5;
  { const g = new THREE.Group(); ST1.add(g); const MPi = STD('#ffffff', { map: tPie, roughness: .8 }), MI = mt('#f0e8d8', { roughness: .8 });
    en(g, B(CX1 - CX0, .3, CZ1 - CZ0), mt('#6a4a32'), (CX0 + CX1) / 2, CY - .15, (CZ0 + CZ1) / 2); en(g, B(CX1 - CX0, CY + .2, CZ1 - CZ0), MPi, (CX0 + CX1) / 2, (CY - .2) / 2, (CZ0 + CZ1) / 2);
    en(g, B(.2, 3.2, CZ1 - CZ0), MI, CX0, CY + 1.6, (CZ0 + CZ1) / 2); en(g, B(CX1 - CX0, 3.2, .2), MI, (CX0 + CX1) / 2, CY + 1.6, CZ0); en(g, B(CX1 - CX0, 3.2, .2), MI, (CX0 + CX1) / 2, CY + 1.6, CZ1);
    en(g, B(.25, .9, CZ1 - CZ0), MI, CX1, CY + .45, (CZ0 + CZ1) / 2); en(g, B(.25, .4, CZ1 - CZ0), MI, CX1, CY + 3.0, (CZ0 + CZ1) / 2); for (let z = CZ0; z <= CZ1 + .01; z += 1.25) en(g, B(.2, 2.0, .12), mt('#2f5a8a'), CX1, CY + 1.9, z);
    en(g, B(CX1 - CX0 + .6, .25, CZ1 - CZ0 + .6), mt('#2f5a8a'), (CX0 + CX1) / 2, CY + 3.3, (CZ0 + CZ1) / 2);
    /* consola con palancas y botones */ en(g, B(.8, 1.0, 3.2), mt('#3a4250', { roughness: .4 }), CX1 - .7, CY + .5, (CZ0 + CZ1) / 2); const pan = en(g, B(.85, .06, 3.2), mt('#2a2f38', { roughness: .3 }), CX1 - .75, CY + 1.05, (CZ0 + CZ1) / 2); pan.rotation.z = .25;
    for (let k = 0; k < 8; k++) en(g, Cy(.035, .035, .03, 10), mt(['#d8202e', '#2fb04a', '#f2c230', '#2f8ae0'][k % 4], { roughness: .3 }), CX1 - .75, CY + 1.12, CZ0 + 1.2 + k * .35);
    fusiona(g, ST1); }
  const PALA = new THREE.Group(); PALA.position.set(CX1 - .7, CY + 1.1, (CZ0 + CZ1) / 2 + 1.1); ST1.add(PALA); en(PALA, Cy(.02, .02, .4, 8), MET, 0, .2, 0); en(PALA, new THREE.SphereGeometry(.05, 10, 8), mt('#d8202e'), 0, .42, 0);
  luz(ST1, '#ffe8c8', 2.2, 8, (CX0 + CX1) / 2, CY + 2.8, (CZ0 + CZ1) / 2);
  /* el tablero de Kwame: un dibujo del puente y garabatos (sin fórmulas legibles) */
  const TAB = P3D.pantalla(1024, 640); { const m = en(ST1, B(.04, 1.4, 2.2), [STD('#ffffff', { map: TAB.tex, roughness: .5 }), mt('#c8ccd0'), mt('#c8ccd0'), mt('#c8ccd0'), mt('#c8ccd0'), mt('#c8ccd0')], CX0 + .14, CY + 1.65, (CZ0 + CZ1) / 2); }
  const tablero = (k, gar) => TAB.dib('t' + Math.round(k * 20) + '_' + Math.round(gar * 20), (q, w, hh) => { q.fillStyle = '#fbfbf8'; q.fillRect(0, 0, w, hh); q.strokeStyle = '#1a3a8a'; q.lineWidth = 9; q.lineCap = 'round'; const n = Math.round(k * 4); q.beginPath(); if (n > 0) { q.moveTo(120, 420); q.lineTo(400, 420); } if (n > 1) { q.moveTo(120, 420); q.lineTo(360, 260); } if (n > 2) { q.moveTo(900, 420); q.lineTo(620, 420); } if (n > 3) { q.moveTo(900, 420); q.lineTo(660, 260); } q.stroke(); q.strokeStyle = '#3a7ad0'; q.lineWidth = 6; for (let x = 100; x < 940; x += 40) { q.beginPath(); q.moveTo(x, 470); q.quadraticCurveTo(x + 10, 460, x + 20, 470); q.stroke(); }
    q.strokeStyle = '#c8102e'; q.lineWidth = 7; for (let i = 0; i < Math.round(gar * 18); i++) { q.beginPath(); q.moveTo(380 + (i % 9) * 30, 110 + Math.floor(i / 9) * 70); q.bezierCurveTo(395 + (i % 9) * 30, 80 + Math.floor(i / 9) * 70, 400 + (i % 9) * 30, 140 + Math.floor(i / 9) * 70, 405 + (i % 9) * 30, 110 + Math.floor(i / 9) * 70); q.stroke(); } });
  const TAZA = sue(g => { en(g, Cy(.045, .04, .1, 16), mt('#d8202e', { roughness: .3 }), 0, 0, 0); en(g, new THREE.TorusGeometry(.03, .008, 6, 12), mt('#d8202e'), .05, 0, 0).rotation.y = PI / 2; en(g, Cy(.04, .04, .005, 14), mt('#8a5a2a'), 0, .042, 0); });
  const MIC = new THREE.Group(); MIC.position.set(CX1 - .55, CY + 1.08, (CZ0 + CZ1) / 2 - .9); ST1.add(MIC); en(MIC, Cy(.015, .015, .35, 8), NEG, 0, .17, 0); en(MIC, new THREE.SphereGeometry(.045, 12, 8), mt('#3a3a3a', { roughness: .4 }), 0, .37, 0);
  const MARC = sue(g => { en(g, Cy(.012, .012, .14, 8), mt('#1a3a8a'), 0, 0, 0); });
  const BAND = sue(g => { en(g, Cy(.012, .012, .8, 8), mt('#8a6a4a'), 0, .4, 0); const m = en(g, new THREE.PlaneGeometry(.5, .35), mt('#2fb04a', { side: THREE.DoubleSide }), .25, .62, 0); m.castShadow = false; });
  /* ---------- el velero de mástil alto (casco blanco, velas rojas) ---------- */
  const VELR = new THREE.Group(); ST1.add(VELR);
  { const g = new THREE.Group(); VELR.add(g); const sh = new THREE.Shape(); sh.moveTo(-2, -7); sh.quadraticCurveTo(2.6, -5, 2.4, 0); sh.quadraticCurveTo(2.2, 5, 0, 8); sh.quadraticCurveTo(-2.2, 5, -2.4, 0); sh.quadraticCurveTo(-2.6, -5, -2, -7); const geo = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }); geo.rotateX(PI / 2); geo.translate(0, 1.0, 0);
    en(g, geo, mt('#f8f6f0', { roughness: .35 }), 0, 0, 0); en(g, B(4.9, .12, 13), mt('#b88a5a'), 0, 1.0, .2); en(g, B(4.95, .35, 14.4), mt('#c8102e'), 0, .55, .3).scale.set(1, 1, .98);
    en(g, Cy(.14, .18, 22, 10), BLA, 0, 12, 1.0); en(g, Cy(.07, .07, 8, 8).rotateX(PI / 2), BLA, 0, 3.2, -2.5);
    const vela = (pts, c) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(p => s.lineTo(...p)); const m = en(g, new THREE.ShapeGeometry(s), STD(c, { roughness: .8, side: THREE.DoubleSide }), 0, 0, 0); m.rotation.y = PI / 2; return m; };
    vela([[-1.0, 3.4], [6.5, 3.4], [-1.0, 22]], '#d8303a'); vela([[-.6, 3.0], [-7.2, 1.5], [-.6, 18]], '#f2c230');
    en(g, B(2.4, 1.4, 3), mt('#f8f6f0'), 0, 1.7, -3.5); en(g, new THREE.TorusGeometry(.4, .04, 6, 20), mt('#6a4a2a'), 0, 2.2, -5.6).rotation.x = .3; fusiona(g, VELR); }
  /* autobús rojo de dos pisos y taxi negro esperando en la rampa */
  { const g = new THREE.Group(); ST1.add(g); const tBus = lien(512, 256, q => { q.fillStyle = '#d8202e'; q.fillRect(0, 0, 512, 256); q.fillStyle = '#2a3a4a'; for (const y of [40, 150]) for (let x = 20; x < 500; x += 70) q.fillRect(x, y, 56, 56); q.fillStyle = '#f2c230'; q.fillRect(0, 120, 512, 10); }, 1, 1);
    en(g, B(10, 4.2, 2.5), STD('#ffffff', { map: tBus, roughness: .5 }), -46, DY + 2.5, -2.4); for (const x of [-49, -43]) for (const z of [-3.6, -1.2]) en(g, Cy(.5, .5, .3, 14).rotateX(PI / 2), NEG, x, DY + .5, z);
    en(g, B(4.4, 1.5, 1.9), mt('#1a1a1a', { roughness: .3, metalness: .3 }), -40.5, DY + .95, 2.6); en(g, B(2.2, .7, 1.7), mt('#1a1a1a', { roughness: .3 }), -40.7, DY + 1.95, 2.6); fusiona(g, ST1); }
  const GAV = pool((() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .12, -.4, .06, -.03, 0, 0, -.14, 0, 0, .12, .4, .06, -.03, 0, 0, -.14], 3)); g.computeVertexNormals(); return g; })(), new THREE.MeshBasicMaterial({ color: '#f8f8f8', side: THREE.DoubleSide }), 30); GAV.m.castShadow = false; POOLS.push(GAV);
  const PUF = suave(20, .6, '#ffffff'); POOLS.push(PUF); const ESC = suave(30, .35, '#ffffff'); POOLS.push(ESC);
