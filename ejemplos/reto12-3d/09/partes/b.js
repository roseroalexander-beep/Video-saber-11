/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  /* ---------- piezas comunes ---------- */
  const rand = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const fusiona = (gr, pa) => { gr.updateMatrixWorld(true); const M = new Map(); gr.traverse(o => { if (!o.isMesh) return; const k = o.material.uuid; if (!M.has(k)) M.set(k, { m: o.material, L: [] }); const q = o.geometry.clone().applyMatrix4(o.matrixWorld); if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); if (!q.attributes.normal) q.computeVertexNormals(); M.get(k).L.push(q); }); gr.parent && gr.parent.remove(gr); const inv = new THREE.Matrix4().copy(pa.matrixWorld).invert(); M.forEach(({ m, L }) => { const g = une(L).applyMatrix4(inv); const q = new THREE.Mesh(g, m); q.castShadow = true; q.receiveShadow = true; pa.add(q); }); };
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .7 }, o));
  const BLA = mt('#f8f6f0', { roughness: .45 }), NEG = mt('#20262c', { roughness: .5 }), MET = mt('#c8d0d4', { roughness: .3, metalness: .7 }), ROJ3 = mt('#d8202e', { roughness: .4 });
  const ST1 = nuevoSet('S', 0);
  /* ---------- el Prater en otoño: pasto, caminos de gravilla y árboles de colores ---------- */
  const HC = CEN, RR = RAD, ZP0 = -5.2, ZP1 = -2.1, YP = HMN, ZPM = (ZP0 + ZP1) / 2;
  { const g = new THREE.Group(); ST1.add(g); const tP = lien(512, 512, q => { const r = P3D.azar(31); q.fillStyle = '#6a9a3a'; q.fillRect(0, 0, 512, 512); for (let i = 0; i < 4000; i++) { q.fillStyle = ['rgba(120,170,60,.5)', 'rgba(60,110,40,.45)', 'rgba(232,140,40,.55)', 'rgba(242,194,48,.5)', 'rgba(200,70,40,.45)'][i % 5]; q.save(); q.translate(r() * 512, r() * 512); q.rotate(r() * 7); q.fillRect(0, 0, 3 + r() * 4, 2 + r() * 3); q.restore(); } }, 40, 40);
    suelo(g, 300, 300, STD('#ffffff', { map: tP, roughness: .95 }), 0, 0, 0);
    const tG = lien(256, 256, q => { const r = P3D.azar(2); q.fillStyle = '#d8c8a8'; q.fillRect(0, 0, 256, 256); for (let i = 0; i < 1600; i++) { q.fillStyle = ['rgba(240,230,210,.6)', 'rgba(140,120,90,.45)', 'rgba(232,140,40,.4)'][i % 3]; q.beginPath(); q.arc(r() * 256, r() * 256, 1 + r() * 2.4, 0, 7); q.fill(); } }, 10, 10);
    const MG = STD('#ffffff', { map: tG, roughness: .9 }); suelo(g, 40, 40, MG, 0, -6, .01); suelo(g, 8, 120, MG, 0, -70, .012); suelo(g, 120, 8, MG, 0, -20, .012);
    const MTR = mt('#5a4434'), CO = [mt('#e8782a', { roughness: .85 }), mt('#f2c230', { roughness: .85 }), mt('#c8402a', { roughness: .85 }), mt('#7aa040', { roughness: .85 })], r = rand(5);
    const arbol = (x, z, s) => { en(g, Cy(.2 * s, .3 * s, 5 * s, 8), MTR, x, 2.5 * s, z); for (let k = 0; k < 7; k++) { const a = r() * 6.28, d = .8 + r() * 1.6; en(g, new THREE.IcosahedronGeometry((1.3 + r() * .9) * s, 1), CO[k % 4], x + Math.cos(a) * d * s, (5 + r() * 2) * s, z + Math.sin(a) * d * s).scale.y = .8; } };
    for (let i = 0; i < 40; i++) { const a = i / 40 * 6.28 + .3, d = 34 + 16 * r(); const x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x) < 8 && z < 0) continue; arbol(x, z, .9 + .5 * r()); }
    for (const x of [-7, 7]) for (let z = -16; z >= -60; z -= 11) arbol(x, z, 1);
    for (let z = -14; z >= -60; z -= 11) for (const x of [-4.5, 4.5]) { en(g, Cy(.06, .08, 3.6, 8), NEG, x, 1.8, z); en(g, new THREE.SphereGeometry(.2, 10, 8), mt('#fff4d0'), x, 3.7, z); }
    for (const [x, z] of [[-5, -9], [5, -9], [-5, -12], [5, -12]]) { en(g, B(1.6, .08, .5), mt('#2f8a4a'), x, .45, z); en(g, B(1.6, .5, .06), mt('#2f8a4a'), x, .75, z + .25 * Math.sign(-x)); }
    fusiona(g, ST1); }
  /* atracciones de fondo: carrusel de colores y una montaña rusa */
  { const g = new THREE.Group(); ST1.add(g); const cx = -26, cz = -30; en(g, Cy(5, 5, .5, 32), mt('#f4e8d0'), cx, .25, cz); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28; en(g, Cy(.08, .08, 3.2, 8), ORO2(), cx + 4.3 * Math.cos(a), 2, cz + 4.3 * Math.sin(a)); } const tCa = lz(512, 64, q => { for (let i = 0; i < 16; i++) { q.fillStyle = i % 2 ? '#c8102e' : '#fffaf0'; q.fillRect(i * 32, 0, 32, 64); } }); en(g, new THREE.ConeGeometry(5.6, 2.4, 32, 1, true), STD('#ffffff', { map: tCa, roughness: .6, side: THREE.DoubleSide }), cx, 4.6, cz); en(g, Cy(.12, .12, 4.4, 8), MET, cx, 2.2, cz);
    const curva = new THREE.CatmullRomCurve3([[30, 1, -40], [36, 9, -30], [44, 3, -20], [52, 12, -32], [44, 6, -46], [34, 2, -50]].map(p => V3(...p)), true); en(g, new THREE.TubeGeometry(curva, 120, .25, 8, true), mt('#f2c230', { roughness: .4 }), 0, 0, 0); for (let i = 0; i < 24; i++) { const p = curva.getPointAt(i / 24); en(g, Cy(.12, .12, p.y, 6), mt('#2f6fb0'), p.x, p.y / 2, p.z); }
    fusiona(g, ST1); }
  var _oro; function ORO2() { return _oro || (_oro = mt('#e0b040', { roughness: .3, metalness: .7 })); }
  /* el sensor va en el piso de la cabina: describe una circunferencia de radio 30 m con centro a 34 m */
  /* ---------- la rueda gigante: eje a 34 m, cabinas a 30 m del eje ---------- */
  const RUE = new THREE.Group(); RUE.position.set(0, HC, 0); ST1.add(RUE);
  { const g = new THREE.Group(); RUE.add(g); const MR = mt('#f4f0e8', { roughness: .4, metalness: .3 }), MS = mt('#c8ccd0', { roughness: .3, metalness: .6 });
    for (const z of [-1.6, 1.6]) { en(g, new THREE.TorusGeometry(RR + 1.2, .2, 10, 120), MR, 0, 0, z); en(g, new THREE.TorusGeometry(RR - 1.4, .12, 8, 120), MR, 0, 0, z); for (let k = 0; k < 30; k++) { const a = k / 30 * 2 * PI, m = en(g, Cy(.045, .045, RR + 1.2, 6), MS, Math.cos(a) * (RR + 1.2) / 2, Math.sin(a) * (RR + 1.2) / 2, z); m.rotation.z = a - PI / 2; } }
    for (let k = 0; k < 30; k++) { const a = k / 30 * 2 * PI; en(g, Cy(.08, .08, 3.2, 6).rotateX(PI / 2), MR, Math.cos(a) * (RR + 1.2), Math.sin(a) * (RR + 1.2), 0); }
    fusiona(g, RUE); }
  { const g = new THREE.Group(); ST1.add(g); const MP = mt('#8a3a2a', { roughness: .5, metalness: .4 }); en(g, Cy(1.0, 1.0, 5.2, 24).rotateX(PI / 2), MP, 0, HC, 0); for (const z of [-2.7, 2.7]) en(g, Cy(1.4, 1.4, .6, 24).rotateX(PI / 2), mt('#f2c230', { metalness: .5, roughness: .3 }), 0, HC, z);
    const pata = (a, b) => { const A = V3(...a), Bv = V3(...b), d = Bv.clone().sub(A), m = en(g, Cy(.45, .55, d.length(), 10), MP, 0, 0, 0); m.position.copy(A).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
    for (const z of [-2.7, 2.7]) { pata([-17, 0, z * 2.6], [0, HC, z]); pata([17, 0, z * 2.6], [0, HC, z]); }
    /* plataforma de abordaje a la altura de la cabina más baja, con escalera y caseta de control */
    en(g, B(9, .3, ZP1 - ZP0), mt('#6a4a32'), 0, YP - .15, ZPM); for (const x of [-4.3, 4.3]) for (const z of [ZP0 + .2, ZP1 - .2]) en(g, B(.25, YP, .25), MET, x, YP / 2, z);
    en(g, B(9, .06, .06), ROJ3, 0, YP + 1, ZP0); for (let x = -4.4; x <= 4.4; x += .4) en(g, B(.04, 1, .04), ROJ3, x, YP + .5, ZP0); for (const x of [-4.5, 4.5]) { en(g, B(.06, .06, ZP1 - ZP0), ROJ3, x * (x < 0 ? 1 : 1), YP + 1, ZPM); }
    /* escalera de 15 peldaños que baja hacia +x */
    for (let i = 0; i < 15; i++) en(g, B(.32, .08, 1.5), mt('#6a4a32'), 4.66 + i * .32, YP - .27 * (i + 1) + .04, ZPM); for (const s of [-1, 1]) { const m = en(g, B(4.9, .06, .06), ROJ3, 4.5 + 2.4, YP / 2 + .95, ZPM + s * .75); m.rotation.z = -Math.atan2(YP, 4.8); for (let k = 0; k < 5; k++) en(g, B(.05, 1, .05), ROJ3, 4.7 + k * 1.15, YP - .27 * (k * 3.6 + 1) + .5, ZPM + s * .75); }
    /* caseta de control con vidrio y techo rojo */
    en(g, B(2.0, 2.3, 1.8), mt('#f4e8d0'), -3.2, YP + 1.15, ZP0 + 1.05); en(g, B(2.3, .2, 2.1), mt('#c8102e'), -3.2, YP + 2.4, ZP0 + 1.05); en(g, B(1.5, .9, .05), STD('#cfe6f4', { roughness: .05, transparent: true, opacity: .5 }), -3.2, YP + 1.5, ZP0 + 1.97, { s: false });
    fusiona(g, ST1); }
  cartel(ST1, 5.6, 1.0, 0, YP + 3.4, ZP0 - .2, letra('RIESENRAD · PRUEBA', '#c8102e', '#fffaf0', '#f2c230'), '#c8102e', .3);
  /* las 15 cabinas rojas: la n.º 0 lleva el sensor amarillo */
  const NC = 15, txCab = lz(256, 256, q => { q.fillStyle = '#d8202e'; q.fillRect(0, 0, 256, 256); q.fillStyle = '#fffaf0'; q.fillRect(0, 0, 256, 26); q.fillStyle = '#2a3a4a'; for (const x of [20, 100, 180]) q.fillRect(x, 60, 56, 90); q.fillStyle = '#f2c230'; q.fillRect(0, 200, 256, 14); });
  const MCab = STD('#ffffff', { map: txCab, roughness: .45 }), MCr = mt('#d8202e', { roughness: .4 }), MVi = STD('#d8f0ff', { roughness: .05, metalness: .1, transparent: true, opacity: .28 }), MPi = mt('#8a6a4a');
  const CABS = [...Array(NC)].map((_, k) => { const g = new THREE.Group(); ST1.add(g); en(g, B(3.0, .12, 2.2), MPi, 0, -1.05, 0); for (const z of [-1.07, 1.07]) en(g, B(3.0, .9, .06), MCr, 0, -.55, z); for (const x of [-1.47, 1.47]) en(g, B(.06, .9, 2.2), MCr, x, -.55, 0);
    for (const x of [-1.47, 1.47]) for (const z of [-1.07, 1.07]) en(g, B(.08, 2.1, .08), BLA, x, 0, z); en(g, B(3.3, .24, 2.5), BLA, 0, 1.12, 0); en(g, B(3.34, .08, 2.54), mt('#f2c230', { roughness: .35 }), 0, .98, 0); en(g, Cy(.06, .06, 1.0, 6), MET, 0, 1.7, 0);
    for (const z of [-1.07, 1.07]) en(g, B(2.9, 1.0, .03), MVi, 0, .45, z, { s: false }); for (const x of [-1.47, 1.47]) en(g, B(.03, 1.0, 2.1), MVi, x, .45, 0, { s: false });
    if (k === 0) { en(g, B(.4, .3, .3), mt('#f2c230', { roughness: .3 }), 0, -1.25, 0); g.led = en(g, new THREE.SphereGeometry(.07, 10, 8), STD('#40ff60', { emissive: '#30ff50', emissiveIntensity: 2 }), 0, -1.45, 0, { s: false }); } return g; });
  /* ángulo de la rueda (gira despacio) y posición de cada cabina: la n.º 0 pasa por abajo cuando conviene a la historia */
  const cabinas = (t, fi) => { RUE.rotation.z = fi; CABS.forEach((g, k) => { const a = fi + k * 2 * PI / NC; g.position.set(Math.cos(a) * RR, HC + Math.sin(a) * RR + 1.25, 0); g.rotation.set(0, 0, .02 * Math.sin(t * 1.3 + k)); }); };
  /* utilería: tableta, sombrero que vuela, visitantes de fondo, palomas y hojas que caen */
  const TAB = sue(g => { en(g, B(.28, .2, .015), NEG, 0, 0, 0); en(g, B(.25, .17, .002), STD('#9ad8ff', { emissive: '#4ab0f0', emissiveIntensity: .6 }), 0, 0, .009, { s: false }); });
  const GEN = gente(14);
  const HOJ = pool((() => { const s = new THREE.Shape(); s.moveTo(0, -.1); s.quadraticCurveTo(.08, -.02, 0, .1); s.quadraticCurveTo(-.08, -.02, 0, -.1); return new THREE.ShapeGeometry(s); })(), new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: .8 }), 140); HOJ.m.castShadow = false; POOLS.push(HOJ);
  const LUCES = pool(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffe8a0' }), 90); LUCES.m.castShadow = false; POOLS.push(LUCES);
