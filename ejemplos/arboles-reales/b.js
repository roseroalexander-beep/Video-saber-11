/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  /* ---------- piezas comunes ---------- */
  const rand = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const fusiona = (gr, pa) => { gr.updateMatrixWorld(true); const M = new Map(); gr.traverse(o => { if (!o.isMesh) return; const k = o.material.uuid; if (!M.has(k)) M.set(k, { m: o.material, L: [] }); const q = o.geometry.clone().applyMatrix4(o.matrixWorld); if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); if (!q.attributes.normal) q.computeVertexNormals(); M.get(k).L.push(q); }); gr.parent && gr.parent.remove(gr); const inv = new THREE.Matrix4().copy(pa.matrixWorld).invert(); M.forEach(({ m, L }) => { const g = une(L).applyMatrix4(inv); const q = new THREE.Mesh(g, m); q.castShadow = true; q.receiveShadow = true; pa.add(q); }); };
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .7 }, o));
  const ST1 = nuevoSet('S', 0);
  /* ---------- el bosque de Illinois en primavera: hojarasca, sendero, robles y arces de hojas nuevas ---------- */
  const CO = [mt('#6ab040', { roughness: .85 }), mt('#8ac850', { roughness: .85 }), mt('#4a9a3a', { roughness: .85 }), mt('#a8d060', { roughness: .85 })], CO0 = CO.map(m => m.color.clone());
  const MTR = mt('#6a5440', { roughness: .95 }), TR = [];
  { const g = new THREE.Group(); ST1.add(g); const tP = lien(512, 512, q => { const r = P3D.azar(41); q.fillStyle = '#7a6a48'; q.fillRect(0, 0, 512, 512); for (let i = 0; i < 4200; i++) { q.fillStyle = ['rgba(150,120,70,.55)', 'rgba(90,70,40,.5)', 'rgba(110,150,60,.5)', 'rgba(180,150,90,.45)', 'rgba(70,110,40,.45)'][i % 5]; q.save(); q.translate(r() * 512, r() * 512); q.rotate(r() * 7); q.beginPath(); q.ellipse(0, 0, 3 + r() * 4, 1.5 + r() * 2, 0, 0, 7); q.fill(); q.restore(); } }, 30, 30);
    suelo(g, 260, 260, STD('#ffffff', { map: tP, roughness: .95 }), 0, 0, 0);
    const tS = lien(256, 256, q => { const r = P3D.azar(3); q.fillStyle = '#c8b088'; q.fillRect(0, 0, 256, 256); for (let i = 0; i < 1400; i++) { q.fillStyle = ['rgba(230,210,170,.6)', 'rgba(140,110,70,.45)'][i % 2]; q.beginPath(); q.arc(r() * 256, r() * 256, 1 + r() * 2.2, 0, 7); q.fill(); } }, 4, 30);
    const sen = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 120, 1, 60).rotateX(-PI / 2), STD('#ffffff', { map: tS, roughness: .92 })); const pp = sen.geometry.attributes.position; for (let i = 0; i < pp.count; i++) pp.setX(i, pp.getX(i) + 1.6 * Math.sin(pp.getZ(i) * .08)); sen.geometry.computeVertexNormals(); sen.position.set(0, .012, -30); sen.receiveShadow = true; g.add(sen);
    const r = rand(7), MHE = mt('#5a9a3a', { roughness: .9 }), MFL = [mt('#f2f0f8'), mt('#f8d040'), mt('#c890e8')];
    for (let i = 0; i < 300; i++) { const x = (r() - .5) * 70, z = 20 - r() * 100; if (Math.abs(x - 1.6 * Math.sin(z * .08)) < 1.8) continue; const m = en(g, new THREE.ConeGeometry(.08 + r() * .1, .25 + r() * .3, 5), MHE, x, .15, z); m.rotation.z = (r() - .5) * .4; if (i % 3 === 0) en(g, new THREE.SphereGeometry(.05, 6, 5), MFL[i % 3], x + .05, .35, z); }
    fusiona(g, ST1); }
  /* árboles: tronco con corteza, ramas y copa de hojas nuevas (las copas usan CO: su color cambia con las estaciones) */
  const tCor = lien(256, 512, q => { const r = P3D.azar(9); q.fillStyle = '#6a5440'; q.fillRect(0, 0, 256, 512); for (let i = 0; i < 260; i++) { q.strokeStyle = ['rgba(40,30,20,.55)', 'rgba(140,120,100,.4)'][i % 2]; q.lineWidth = 2 + r() * 4; const x = r() * 256; q.beginPath(); q.moveTo(x, r() * 512); q.lineTo(x + (r() - .5) * 10, r() * 512); q.stroke(); } }, 3, 5);
  const MCor = STD('#ffffff', { map: tCor, roughness: .95 });
  /* árboles reales (EZ-Tree en el motor: P3D.arb): robles, fresnos y álamos de Illinois, hojas y corteza con textura; los iguales comparten geometría */
  const ARB = P3D.arb, HOJ_EZ = new Set(), LEJ = {};
  { const r = rand(11), VAR = [['roble', 1], ['alamo', 2], ['fresno', 3], ['alamo', 4], ['roble', 5], ['roble', 6]];
    for (let i = 0; i < 90; i++) { const x = (r() - .5) * 80, z = 22 - r() * 110; if (Math.abs(x - 1.6 * Math.sin(z * .08)) < 3.2) continue; if (Math.hypot(x - 3.2, z + 2) < 4.5 || Math.hypot(x + 3.4, z + 6) < 3.5) continue; if (z > 5 && z < 16 && Math.abs(x) < 16) continue; if (z > 14 && Math.abs(x - 5) < 9) continue;
      const [esp, sem] = VAR[i % VAR.length], lejos = Math.hypot(x, z + 4) > 24, alto = (esp === 'alamo' ? 11 : 10) * (.85 + .4 * r()); if (lejos) { (LEJ[esp + '|' + sem] = LEJ[esp + '|' + sem] || []).push([x, z, alto / 10]); TR.push([x, z, 1]); continue; } const A = ARB.arbol({ especie: esp, semilla: sem, alto, hojas: .55 }); A.children[0].children[1].castShadow = false; A.position.set(x, 0, z); A.rotation.y = r() * 6.28; ST1.add(A); HOJ_EZ.add(A.userData.hojas); TR.push([x, z, 1]); }
    for (let i = 0; i < 26; i++) { const z = 14 - i * 4.2 + r() * 2, x = 1.6 * Math.sin(z * .08) + (i % 2 ? 1 : -1) * (3.4 + r() * 2.5); if (Math.hypot(x - 3.2, z + 2) < 3 || Math.hypot(x + 3.4, z + 6) < 3 || (z > 5 && z < 16 && Math.abs(x) < 14)) continue; const A = ARB.arbol({ especie: ['arbusto', 'arbusto2', 'arbusto3'][i % 3], semilla: i % 2 + 1, alto: .9 + .6 * r() }); A.position.set(x, 0, z); ST1.add(A); HOJ_EZ.add(A.userData.hojas); } }
  /* los lejanos: fotos de los mismos árboles (con sus cuatro estaciones), casi gratis al renderizar */
  const LEJOS = []; for (const k in LEJ) { const [esp, sem] = k.split('|'), I = ARB.lejanos(P, { especie: esp, semilla: +sem, alto: 10, hojas: .55 }, LEJ[k], [{}, { tinte: '#b4d49c' }, { tinte: '#ffa04a' }, { sinHojas: true }]); ST1.add(I); LEJOS.push(I); }
  /* los dos árboles de la historia: el roble de las cigarras de 13 años (cinta naranja) y el fresno de las de 17 (cinta rosa) */
  const RO = [3.2, -2], AR = [-3.4, -6], TRO = {};
  for (const [[x, z], c, esp, sem, alto, k] of [[RO, NAR, 'roble_grande', 7, 13.5, 'ro'], [AR, ROS, 'fresno_grande', 8, 13, 'ar']]) { const A = ARB.arbol({ especie: esp, semilla: sem, alto, hojas: .7 }), c0 = ARB.tronco(A, 3);
    A.position.set(x - c0.x, 0, z - c0.z); ST1.add(A); HOJ_EZ.add(A.userData.hojas);
    TRO[k] = [...Array(41)].map((_, i) => { const q = ARB.tronco(A, i * .25); return [q.x - c0.x, q.z - c0.z, q.r]; });
    const rc = TRO[k][6][2] + .035; en(ST1, Cy(rc, rc, .22, 20), mt(c, { roughness: .5 }), x + TRO[k][6][0], 1.5, z + TRO[k][6][1]); }
  /* punto sobre la corteza del árbol k ('ro' o 'ar') a la altura h y el ángulo a, separado d del tronco */
  const enCorteza = (k, h, a, d = .02) => { const T = TRO[k], i = Math.max(0, Math.min(39.99, h / .25)), j = Math.floor(i), u = i - j, q = T[j].map((v, n) => v + (T[j + 1][n] - v) * u), [x0, z0] = k === 'ro' ? RO : AR, r = q[2] + d; return [x0 + q[0] + r * Math.sin(a), h, z0 + q[1] + r * Math.cos(a)]; };
  ARB.hdri(P, 'bosque'); await ARB.listos();
  /* letrero del bosque y un tronco caído para sentarse */
  cartel(ST1, 3.2, .9, -2.6, 1.6, 4.2, letra('FOREST PRESERVE · ILLINOIS', '#2f5a2a', '#fffaf0', '#f2c230'), '#5a3a1a', .25);
  { const g = new THREE.Group(); ST1.add(g); en(g, Cy(.08, .08, 1.6, 6), MTR, -3.9, .8, 4.2); en(g, Cy(.08, .08, 1.6, 6), MTR, -1.3, .8, 4.2); const m = en(g, Cy(.36, .42, 4.2, 12).rotateZ(PI / 2), MCor, -1.0, .36, -3.4); m.rotation.y = .5; fusiona(g, ST1); }
  /* hoyos de salida en la tierra alrededor de los dos árboles */
  { const g = new THREE.Group(); ST1.add(g); const r = rand(21), MH = mt('#2a1e14', { roughness: 1 }); for (const [x0, z0] of [RO, AR]) for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = .8 + r() * 3; en(g, new THREE.CircleGeometry(.05, 8).rotateX(-PI / 2), MH, x0 + Math.cos(a) * d, .02, z0 + Math.sin(a) * d, { s: false }); } fusiona(g, ST1); }
  /* las cigarras: cuerpo negro, ojos rojos y alas transparentes con venas (naranja = 13 años, rosa = 17 años) */
  const CUE = pool(new THREE.CapsuleGeometry(.045, .09, 4, 8).rotateX(PI / 2), mt('#1a1a1a', { roughness: .4 }), 260), OJO = pool(new THREE.SphereGeometry(.02, 8, 6), STD('#ffffff', { roughness: .3, emissive: '#c8102e', emissiveIntensity: .4 }), 520);
  const ALA = pool(new THREE.PlaneGeometry(.06, .17).translate(0, 0, 0).rotateX(-PI / 2).translate(0, 0, -.06), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .62, side: THREE.DoubleSide, roughness: .3, depthWrite: false }), 520);
  ALA.m.castShadow = false; OJO.m.castShadow = false; POOLS.push(CUE, OJO, ALA);
  /* pone una cigarra en (x, y, z) mirando ry; vuela: abre las alas y las bate; ala: color del grupo */
  const cig = (x, y, z, ry, ala, t, vuela = 0, s = 1, pitch = 0) => { const fx = Math.sin(ry), fz = Math.cos(ry); CUE.pon(x, y, z, s, [pitch, ry, 0]); for (const q of [-1, 1]) OJO.pon(x + fx * .07 * s + q * fz * .035 * s, y + .015 * s, z + fz * .07 * s - q * fx * .035 * s, s, [0, 0, 0], '#c8102e');
    const ab = vuela ? .5 + .9 * Math.abs(Math.sin(t * 60 + x * 9)) : .12; for (const q of [-1, 1]) ALA.pon(x - fx * .01, y + .03 * s, z - fz * .01, s, [vuela ? 0 : -.15, ry + q * ab, vuela ? 0 : q * .55], ala); };
  const NIN = pool(new THREE.CapsuleGeometry(.05, .1, 4, 8), mt('#8a6a3a', { roughness: .8 }), 80); POOLS.push(NIN);
  /* utilería: el contador de Hannah, la agenda de Luisa y una lupa */
  const CON = sue(g => { en(g, B(.07, .1, .04), mt('#c8ccd0', { metalness: .6, roughness: .3 }), 0, 0, 0); en(g, B(.05, .02, .01), STD('#20262c'), 0, .02, .021, { s: false }); });
  const AGE = sue(g => { en(g, B(.17, .23, .025), mt('#7a3ab0'), 0, 0, 0); en(g, B(.155, .215, .022), mt('#fffaf0'), .004, 0, .004); g.hoja = en(g, B(.15, .2, .004), mt('#fffaf0'), 0, 0, .016, { s: false }); });
  const LAP = sue(g => { en(g, Cy(.006, .006, .14, 6), mt('#f2c230'), 0, 0, 0); });
