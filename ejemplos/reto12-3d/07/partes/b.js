/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  /* ---------- piezas comunes ---------- */
  const rand = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const fusiona = (gr, pa) => { gr.updateMatrixWorld(true); const M = new Map(); gr.traverse(o => { if (!o.isMesh) return; const k = o.material.uuid; if (!M.has(k)) M.set(k, { m: o.material, L: [] }); const q = o.geometry.clone().applyMatrix4(o.matrixWorld); if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); if (!q.attributes.normal) q.computeVertexNormals(); M.get(k).L.push(q); }); gr.parent && gr.parent.remove(gr); const inv = new THREE.Matrix4().copy(pa.matrixWorld).invert(); M.forEach(({ m, L }) => { const g = une(L).applyMatrix4(inv); const q = new THREE.Mesh(g, m); q.castShadow = true; q.receiveShadow = true; pa.add(q); }); };
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .7 }, o));
  const BLA = mt('#f8f4ea', { roughness: .45 }), NEG = mt('#20262c', { roughness: .5 }), MET = mt('#c8d0d4', { roughness: .3, metalness: .7 }), ORM = mt('#e0b040', { roughness: .3, metalness: .7 });
  const ST1 = nuevoSet('S', 0);
  /* ---------- la calle de Rosario: vereda, adoquines, plátanos y fachadas de enfrente ---------- */
  const PW = .5, PHh = 2.4, WZ = .36;   /* media puerta, alto, grosor del muro */
  { const g = new THREE.Group(); ST1.add(g);
    const tV = lien(256, 256, q => { q.fillStyle = '#d8c8b0'; q.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { q.fillStyle = ['#e0d0b8', '#ccbca4'][(x + y) / 64 % 2]; q.fillRect(x + 2, y + 2, 60, 60); for (let k = 0; k < 9; k++) { q.fillStyle = 'rgba(140,120,96,.4)'; q.fillRect(x + 8 + (k % 3) * 18, y + 8 + Math.floor(k / 3) * 18, 10, 10); } } }, 20, 2);
    const tA = lien(256, 256, q => { const r = P3D.azar(5); q.fillStyle = '#6a6460'; q.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 22) for (let x = (y / 22) % 2 * 16; x < 256; x += 32) { const c = 110 + 50 * r(); q.fillStyle = `rgb(${c},${c - 8},${c - 16})`; q.beginPath(); q.ellipse(x + 15, y + 11, 14, 9.5, 0, 0, 7); q.fill(); } }, 40, 8);
    suelo(g, 60, 3, STD('#ffffff', { map: tV, roughness: .8 }), 0, 1.5, .1); en(g, B(60, .2, .2), mt('#b8b0a4'), 0, .05, 3.0); suelo(g, 60, 14, STD('#ffffff', { map: tA, roughness: .85 }), 0, 10, -.02); suelo(g, 60, 3, STD('#ffffff', { map: tV, roughness: .8 }), 0, 18.5, .1);
    const CO = ['#e8b860', '#f2c0a0', '#a8d0c8', '#f4e4c0', '#e8a0a0', '#c8d8a0'], r = rand(3);
    const tF = (c) => lien(256, 256, q => { q.fillStyle = c; q.fillRect(0, 0, 256, 256); q.fillStyle = 'rgba(255,255,255,.75)'; q.fillRect(0, 118, 256, 10); q.fillRect(0, 0, 256, 12); q.fillStyle = '#4a3a2a'; for (const x of [40, 150]) { q.fillRect(x, 30, 56, 80); q.fillRect(x, 150, 56, 96); } q.fillStyle = '#2a2a2a'; for (let x = 30; x < 226; x += 10) q.fillRect(x, 100, 3, 18); q.fillRect(28, 98, 200, 4); }, 1, 1);
    for (let i = 0; i < 9; i++) { const x = -24 + i * 6, hh = 7 + 2 * r(); en(g, B(5.9, hh, 4), STD('#ffffff', { map: tF(CO[i % 6]), roughness: .8 }), x, hh / 2, 22); en(g, B(6.1, .4, 4.3), mt('#f8f0e0'), x, hh, 22); }
    const MTR = mt('#7a6a5a'), MCO = [mt('#5a9a3a', { roughness: .85 }), mt('#7ab048', { roughness: .85 })]; for (const [x, z] of [[-6.5, 2.3], [6.5, 2.3], [-14, 2.3], [14, 2.3], [-6.5, 17.6], [6.5, 17.6]]) { en(g, Cy(.16, .22, 5, 8), MTR, x, 2.5, z); for (let k = 0; k < 6; k++) en(g, new THREE.IcosahedronGeometry(1.2 + .5 * r(), 1), MCO[k % 2], x + 1.4 * Math.cos(k), 5.4 + .8 * r(), z + 1.4 * Math.sin(k)).scale.y = .75; }
    for (const x of [-3, 9]) { en(g, Cy(.06, .08, 4, 8), NEG, x, 2, 2.6); en(g, B(.3, .4, .3), NEG, x, 4.1, 2.6); }
    fusiona(g, ST1); }
  const FAROL = [-3, 9].map(x => { const m = en(ST1, new THREE.SphereGeometry(.14, 12, 8), STD('#fff0c8', { emissive: '#ffc870', emissiveIntensity: 0 }), x, 4.0, 2.6, { s: false }); return m; });
  /* ---------- el salón El Bandoneón: fachada ocre con balcón, puerta centenaria de 1 × 2,40 ---------- */
  { const g = new THREE.Group(); ST1.add(g); const tFa = lien(512, 512, q => { const r = P3D.azar(9); q.fillStyle = '#e8b860'; q.fillRect(0, 0, 512, 512); for (let i = 0; i < 2000; i++) { q.fillStyle = `rgba(${r() < .5 ? '160,110,50' : '255,240,200'},${r() * .1})`; q.beginPath(); q.arc(r() * 512, r() * 512, 1 + r() * 4, 0, 7); q.fill(); } }, 4, 2), MF = STD('#ffffff', { map: tFa, roughness: .85 });
    const muro = (xa, xb, ya, yb) => en(g, B(xb - xa, yb - ya, WZ), MF, (xa + xb) / 2, (ya + yb) / 2, -WZ / 2);
    muro(-9, -PW - .12, 0, 7); muro(PW + .12, 9, 0, 7); muro(-PW - .12, PW + .12, PHh + .12, 7);
    en(g, B(18.4, .3, .6), mt('#f8f0e0'), 0, 3.6, .1); en(g, B(18.4, .4, .7), mt('#f8f0e0'), 0, 7.0, .1); en(g, B(18, .5, .1), mt('#b85a3a'), 0, .25, .03);
    /* marco de madera de la puerta (centenaria) */ const MM = STD('#ffffff', { map: tMadera('#5a3a22', '#2a1a0e', 23, 1, 2), roughness: .6 }); en(g, B(.12, PHh + .12, WZ + .06), MM, -PW - .06, (PHh + .12) / 2, -WZ / 2); en(g, B(.12, PHh + .12, WZ + .06), MM, PW + .06, (PHh + .12) / 2, -WZ / 2); en(g, B(2 * PW + .24, .12, WZ + .06), MM, 0, PHh + .06, -WZ / 2);
    /* ventanas con rejas, balcón y macetas */ for (const x of [-5.5, -2.6, 2.6, 5.5]) { en(g, B(1.3, 2.0, .1), mt('#2f5a4a'), x, 1.5, .02); for (let k = -2; k <= 2; k++) en(g, B(.03, 2.0, .03), NEG, x + k * .26, 1.5, .1); }
    en(g, B(7, .12, 1.0), mt('#f8f0e0'), 0, 4.6, .5); for (let x = -3.4; x <= 3.4; x += .15) en(g, B(.025, .8, .025), NEG, x, 5.0, .98); en(g, B(7, .04, .04), NEG, 0, 5.4, .98); for (const x of [-2.2, 0, 2.2]) { en(g, B(1.2, 2.2, .1), mt('#2f5a4a'), x, 5.75, .02); }
    for (const x of [-3, -1.2, 1.2, 3]) { en(g, Cy(.18, .13, .25, 10), mt('#b85a3a'), x, 4.8, .7); for (let k = 0; k < 5; k++) en(g, new THREE.SphereGeometry(.12, 8, 6), mt(k % 2 ? '#e0408a' : '#c8102e'), x + .12 * Math.cos(k * 1.3), 5.0, .7 + .12 * Math.sin(k * 1.3)); }
    fusiona(g, ST1); }
  cartel(ST1, 3.6, .7, 0, 3.05, .12, letra('SALÓN EL BANDONEÓN', '#2a1e2c', '#ffd84a', '#c8102e'), '#2a1e2c', .35);
  /* la hoja de la puerta, abierta hacia adentro */
  const HOJA = new THREE.Group(); HOJA.position.set(PW, 0, -WZ); ST1.add(HOJA); { const t2 = lien(256, 512, q => { q.fillStyle = '#3a5a3a'; q.fillRect(0, 0, 256, 512); q.strokeStyle = '#2a3a2a'; q.lineWidth = 12; q.strokeRect(24, 24, 208, 210); q.strokeRect(24, 270, 208, 216); q.fillStyle = 'rgba(255,255,255,.08)'; q.fillRect(40, 40, 176, 178); q.fillRect(40, 286, 176, 184); }); en(HOJA, B(.98, 2.38, .06), STD('#ffffff', { map: t2, roughness: .55 }), -.49, 1.19, 0); en(HOJA, new THREE.SphereGeometry(.035, 10, 8), ORM, -.88, 1.05, -.05); } HOJA.rotation.y = -1.55;
  /* ---------- adentro: parqué, paredes rojo vino, arañas de cristal, mesas y el escenario ---------- */
  const IZ0 = -WZ, IZ1 = -14, IX = 8, IH = 5.5;
  { const g = new THREE.Group(); ST1.add(g); const tPq = lien(512, 512, q => { const r = P3D.azar(4); for (let y = 0; y < 512; y += 32) for (let x = 0; x < 512; x += 128) { const o = (y / 32) % 2 ? 64 : 0; q.fillStyle = ['#b07848', '#a06838', '#c08858', '#986030'][(x / 128 + y / 32) % 4 | 0]; q.fillRect(x + o, y, 126, 30); q.fillStyle = 'rgba(60,30,10,.15)'; for (let k = 0; k < 6; k++) q.fillRect(x + o + r() * 120, y + r() * 28, 20 + r() * 30, 1); } }, 8, 8);
    suelo(g, 2 * IX, IZ0 - IZ1, STD('#ffffff', { map: tPq, roughness: .35 }), 0, (IZ0 + IZ1) / 2, .005);
    const tPa = lien(256, 512, q => { q.fillStyle = '#a82438'; q.fillRect(0, 0, 256, 512); q.fillStyle = 'rgba(255,200,120,.12)'; for (let y = 0; y < 512; y += 64) for (let x = 0; x < 256; x += 64) { q.beginPath(); q.moveTo(x + 32, y + 8); q.lineTo(x + 56, y + 32); q.lineTo(x + 32, y + 56); q.lineTo(x + 8, y + 32); q.fill(); } q.fillStyle = '#5a2a1a'; q.fillRect(0, 400, 256, 112); q.fillStyle = '#e0b040'; q.fillRect(0, 396, 256, 8); }, 6, 1), MP = STD('#ffffff', { map: tPa, roughness: .8 });
    en(g, B(2 * IX, IH, .2), MP, 0, IH / 2, IZ1); en(g, B(.2, IH, IZ0 - IZ1), MP, -IX, IH / 2, (IZ0 + IZ1) / 2); en(g, B(.2, IH, IZ0 - IZ1), MP, IX, IH / 2, (IZ0 + IZ1) / 2); en(g, B(2 * IX, IH, .05), MP, 0, IH / 2, IZ0 - .03).visible = false;
    const tT = lien(256, 256, q => { q.fillStyle = '#f4ead8'; q.fillRect(0, 0, 256, 256); q.strokeStyle = '#e0b040'; q.lineWidth = 6; for (let i = 0; i < 256; i += 64) { q.strokeRect(i + 8, 8, 48, 240); } }, 8, 6); const tec = en(g, new THREE.PlaneGeometry(2 * IX, IZ0 - IZ1), STD('#ffffff', { map: tT, roughness: .8 }), 0, IH, (IZ0 + IZ1) / 2, { s: false }); tec.rotation.x = PI / 2;
    /* escenario con silla y bandoneón */ en(g, B(5, .4, 2.4), MP, 0, .2, IZ1 + 1.3); en(g, B(5.2, .08, 2.6), mt('#e0b040', { metalness: .4, roughness: .4 }), 0, .42, IZ1 + 1.3); en(g, B(.45, .05, .45), mt('#3a2a1a'), -.6, .88, IZ1 + 1.4); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) en(g, B(.04, .45, .04), mt('#3a2a1a'), -.6 + a * .2, .65, IZ1 + 1.4 + b * .2); en(g, B(.45, .5, .04), mt('#3a2a1a'), -.6, 1.15, IZ1 + 1.2);
    en(g, B(.42, .26, .3), mt('#1a1a1a', { roughness: .3 }), -.6, 1.05, IZ1 + 1.4); for (let k = 0; k < 5; k++) en(g, B(.02, .26, .32), mt(k % 2 ? '#c8102e' : '#f4ead8'), -.6 - .16 + k * .08, 1.05, IZ1 + 1.4);
    /* mesas redondas con mantel rojo y sillas */ for (const [x, z] of [[-6, -4], [-6, -7.5], [-6, -11], [6, -4], [6, -7.5], [6, -11]]) { en(g, Cy(.5, .55, .76, 20), mt('#c8102e', { roughness: .8 }), x, .38, z); en(g, Cy(.5, .5, .02, 20), BLA, x, .77, z); en(g, Cy(.04, .04, .14, 8), mt('#f4f0e8', { roughness: .1 }), x, .85, z); for (const a of [0, 2.1, 4.2]) { const cx = x + .85 * Math.cos(a), cz = z + .85 * Math.sin(a); en(g, B(.4, .04, .4), mt('#2a1a10'), cx, .46, cz); en(g, B(.04, .46, .04), mt('#2a1a10'), cx, .23, cz); } }
    /* el clavo y la marca donde va el espejo */ en(g, Cy(.03, .03, .08, 8).rotateX(PI / 2), ORM, 0, 4.0, IZ1 + .12);
    fusiona(g, ST1); }
  const ARA = [[-3, -5], [3, -5], [0, -10]].map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, IH - .9, z); ST1.add(g); en(g, Cy(.005, .005, .9, 4), NEG, 0, .45, 0); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; en(g, new THREE.SphereGeometry(.05, 8, 6), STD('#fff6dc', { emissive: '#ffd890', emissiveIntensity: 1.6 }), .35 * Math.cos(a), 0, .35 * Math.sin(a), { s: false }); en(g, new THREE.OctahedronGeometry(.04), mt('#ffffff', { roughness: .05, transparent: true, opacity: .7 }), .35 * Math.cos(a), -.12, .35 * Math.sin(a), { s: false }); } en(g, new THREE.TorusGeometry(.35, .015, 6, 24).rotateX(PI / 2), ORM, 0, 0, 0); return g; });
  const LUZI = [luz(ST1, '#ffd8a0', 2.6, 12, -3, 4.3, -5), luz(ST1, '#ffd8a0', 2.6, 12, 3, 4.3, -5), luz(ST1, '#ffd8a0', 2.4, 12, 0, 4.3, -10)];
  /* ---------- el camión de mudanzas ---------- */
  const CAMI = new THREE.Group(); CAMI.position.set(6.5, 0, 6.0); ST1.add(CAMI);
  { const g = new THREE.Group(); CAMI.add(g); const tC = lien(512, 256, q => { q.fillStyle = '#f4f0e8'; q.fillRect(0, 0, 512, 256); q.fillStyle = '#2f6fb0'; q.fillRect(0, 170, 512, 40); q.fillStyle = '#c8102e'; q.font = '800 54px Poppins'; q.textAlign = 'center'; q.fillText('MUDANZAS ROSARIO', 256, 120); }, 1, 1);
    en(g, B(4.6, 2.4, 2.3), STD('#ffffff', { map: tC, roughness: .6 }), .8, 1.95, 0); en(g, B(1.6, 1.7, 2.2), mt('#2f6fb0', { roughness: .4 }), 3.9, 1.6, 0); en(g, B(.05, .8, 1.9), STD('#cfe6f4', { roughness: .05, transparent: true, opacity: .5 }), 4.72, 2.0, 0, { s: false });
    for (const [x, z] of [[-.6, -1.1], [-.6, 1.1], [3.8, -1.1], [3.8, 1.1]]) en(g, Cy(.42, .42, .3, 18).rotateX(PI / 2), mt('#1a1a1a', { roughness: .9 }), x, .42, z);
    for (const s of [-1, 1]) { const p = en(g, B(.05, 2.3, 1.15), mt('#e8e4dc'), -1.55, 1.95, s * .58 + s * .55); p.rotation.y = s * 1.3; }
    en(g, B(.8, .1, 1.6), MET, -1.9, .3, 0).rotation.z = .5; fusiona(g, CAMI); }
  /* ---------- el espejo circular: 2,5 m, delgado, con filo dorado ---------- */
  const ESP = new THREE.Group(); ST1.add(ESP);
  { const m = en(ESP, new THREE.CylinderGeometry(1.25, 1.25, .03, 64).rotateX(PI / 2), [mt('#e0b040', { roughness: .3, metalness: .8 }), STD('#e8f2f6', { roughness: .03, metalness: 1 }), STD('#e8f2f6', { roughness: .03, metalness: 1 })], 0, 0, 0); en(ESP, new THREE.TorusGeometry(1.25, .03, 8, 64), mt('#e0b040', { roughness: .3, metalness: .8 }), 0, 0, 0); }
  /* espejo con normal N y centro C */
  const espejo = (C, N, giro = 0) => { ESP.visible = true; ESP.position.copy(C); ESP.quaternion.setFromUnitVectors(V3(0, 0, 1), N.clone().normalize()); if (giro) ESP.rotateZ(giro); };
  /* cinta métrica amarilla: cinta(A, B) */
  const CINTA = (() => { const m = en(ST1, B(.03, 1, .004), STD('#ffffff', { map: lz(32, 512, q => { q.fillStyle = '#f6d21e'; q.fillRect(0, 0, 32, 512); q.fillStyle = '#1a1a1a'; for (let y = 0; y < 512; y += 16) q.fillRect(0, y, y % 64 ? 10 : 20, 2); }), roughness: .5 }), 0, -50, 0, { s: false }); return m; })();
  const CAJ = sue(g => { en(g, B(.08, .08, .04), mt('#f6c21e', { roughness: .4 }), 0, 0, 0); });
  const cinta = (A, Bp) => { const d = Bp.clone().sub(A); CINTA.visible = true; CINTA.position.copy(A).addScaledVector(d, .5); CINTA.scale.set(1, d.length(), 1); CINTA.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
  /* el serrucho */
  const SERR = sue(g => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(.6, .02); s.lineTo(.6, .1); s.lineTo(0, .14); s.lineTo(0, 0); for (let k = 0; k < 24; k++) { } en(g, new THREE.ShapeGeometry(s), STD('#d8dee2', { metalness: .8, roughness: .25, side: THREE.DoubleSide }), 0, -.07, 0); en(g, B(.14, .16, .04), mt('#8a4a22'), -.06, 0, 0); });
  /* pareja de la milonga (extras) y otros bailarines simples */
  const BAI = gente(10);
