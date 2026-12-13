/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  /* ---------- animales del Reto 10 (mismos modelos de la ilustración), con aletas y patas que se mueven ---------- */
  const ZOO = (() => {
    const T = THREE, v3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), rand = s => () => (s = (s * 16807) % 2147483647) / 2147483647, mezc = (a, b, k) => a + (b - a) * k, sua = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    const std = (c, o = {}) => c && c.isMaterial ? c : STD(c, Object.assign({ roughness: .85, metalness: 0 }, o));
    const fis = (c, o = {}) => new T.MeshPhysicalMaterial(Object.assign({ color: c, roughness: .3, clearcoat: .6, clearcoatRoughness: .2 }, o));
    const pn = (g, m, x = 0, y = 0, z = 0, o = {}) => { const q = new T.Mesh(g, std(m, o.m)); q.position.set(x, y, z); if (o.r) q.rotation.set(...o.r); if (o.s) Array.isArray(o.s) ? q.scale.set(...o.s) : q.scale.setScalar(o.s); q.castShadow = o.sombra !== false; q.receiveShadow = true; o.en.add(q); return q; };
    const esf = (r, c, x, y, z, o = {}) => pn(new T.SphereGeometry(r, o.n || 28, (o.n || 28) * .7 | 0), c, x, y, z, o);
    const grupo = (x = 0, y = 0, z = 0, en) => { const g = new T.Group(); g.position.set(x, y, z); en.add(g); return g; };
    function cuerpo(pts, rad, m, o = {}) { const n = o.n || 22, S = o.s || 48, cu = new T.CatmullRomCurve3(pts.map(p => v3(...p))), up = v3(...(o.arriba || ([0, .25, .5, .75, 1].some(t => Math.abs(cu.getTangentAt(t).y) > .97) ? [0, 0, 1] : [0, 1, 0]))), pos = [], uv = [], id = []; for (let i = 0; i <= S; i++) { const t = i / S, c = cu.getPointAt(t), d = cu.getTangentAt(t), l = v3().crossVectors(up, d).normalize(), u = v3().crossVectors(d, l).normalize(), r = [].concat(rad(t)), a = r[0], b = r[1] ?? r[0]; for (let j = 0; j <= n; j++) { const g = j / n * 2 * PI; pos.push(...c.clone().addScaledVector(l, a * Math.cos(g)).addScaledVector(u, b * Math.sin(g)).toArray()); uv.push(j / n, t); } } for (let i = 0; i < S; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + 1, c = a + n + 1, d = c + 1; id.push(a, b, c, b, d, c); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals(); const q = pn(g, m, 0, 0, 0, Object.assign({}, o, { s: null })); if (q.material.side !== T.DoubleSide) { q.material = q.material.clone(); q.material.side = T.DoubleSide; } return q; }
    const perfil = L => t => { for (let i = 1; i < L.length; i++) if (t <= L[i][0]) { const k = sua((t - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); const a = [].concat(L[i - 1][1]), b = [].concat(L[i][1]); return [0, 1].map(j => mezc(a[j] ?? a[0], b[j] ?? b[0], k)); } return L[L.length - 1][1]; };
    const lz = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
    const rel = (L, p) => L.map(q => [q[0] - p[0], q[1] - p[1], q[2] - p[2]]);
    /* pingüino: mira hacia +z; a.al = aletas (rotación z) */
    function pinguino(g, x, y, z, s, ry, i) { const a = grupo(x, y, z, g); a.scale.setScalar(s); a.rotation.y = ry; const n = std('#20262e', { roughness: .55 }), b = std('#e9e6dc'), nar = std('#e58a1f');
      esf(1, n, 0, .5, 0, { en: a, s: [.24, .4, .22] }); esf(1, b, 0, .46, .06, { en: a, s: [.19, .34, .185] }); const ca = grupo(0, .98, .01, a); a.ca = ca; esf(1, n, 0, 0, 0, { en: ca, s: [.16, .165, .165], n: 24 });
      a.al = []; [-1, 1].forEach(k => { esf(1, b, k * .075, -.01, .075, { en: ca, s: [.07, .085, .085], n: 16 }); esf(.024, '#0b0b0d', k * .085, .02, .155, { en: ca, n: 12 }); const piv = grupo(k * .2, .78, 0, a), al = esf(1, n, k * .05, -.23, 0, { en: piv, s: [.04, .24, .1], n: 18 }); piv.rotation.z = k * (.22 + .2 * (i % 3 === 0)); piv.k = k; a.al.push(piv); void al; esf(1, nar, k * .1, .05, .08, { en: a, s: [.085, .035, .13], n: 14 }); });
      pn(new T.ConeGeometry(.045, .17, 12), nar, 0, -.025, .21, { en: ca, r: [PI / 2, 0, 0] }); return a; }
    /* león marino: cabeza hacia +x; a.fd = aletas de adelante, a.ft = aletas de atrás, a.boca = punto de la boca */
    function leonMarino(g, x, y, z, s) { const a = grupo(x, y, z, g); a.scale.setScalar(s); const p = fis('#6b4a36', { roughness: .45, clearcoat: .3 });
      cuerpo([[-1.0, -.06, 0], [-.6, .02, 0], [-.1, .0, 0], [.35, .06, 0], [.66, .24, 0], [.92, .34, 0], [1.1, .33, 0]], perfil([[0, .03], [.12, .09], [.45, .25], [.62, .23], [.78, .135], [.88, .125], [.95, .085], [1, .02]]), p, { en: a });
      a.fd = []; a.ft = []; [-1, 1].forEach(k => { const p1 = [.28, -.06, k * .14], g1 = grupo(...p1, a); cuerpo(rel([[.28, -.06, k * .14], [.16, -.2, k * .34], [-.02, -.3, k * .52]], p1), perfil([[0, [.1, .05]], [.5, [.1, .025]], [1, [.02, .008]]]), p, { en: g1, arriba: [0, 1, 0] }); g1.k = k; a.fd.push(g1);
        const p2 = [-.9, -.06, k * .02], g2 = grupo(...p2, a); cuerpo(rel([[-.9, -.06, k * .02], [-1.12, -.06, k * .12], [-1.32, -.02, k * .2]], p2), perfil([[0, [.05, .04]], [.5, [.09, .02]], [1, [.02, .006]]]), p, { en: g2 }); g2.k = k; a.ft.push(g2);
        esf(.024, fis('#0a0807'), .97, .41, k * .085, { en: a }); pn(new T.ConeGeometry(.018, .06, 8), p, .84, .4, k * .12, { en: a, r: [k * 1.9, 0, .6] }); for (let i = 0; i < 3; i++) cuerpo([[1.07, .31 - i * .012, k * .04], [1.1, .29 - i * .02, k * .13]], () => .003, '#e9e0d2', { en: a, s: 4, n: 5 }); });
      esf(.03, '#1a1210', 1.125, .345, 0, { en: a }); a.boca = grupo(1.13, .27, 0, a); return a; }
    /* nutria boca arriba (panza clara hacia arriba), cabeza hacia +x; a.pa = patas de adelante */
    function nutria(g, x, y, z, s) { const a = grupo(x, y, z, g); a.scale.setScalar(s); const p = std('#5a3c28', { roughness: .8 }), c = std('#c9a884');
      cuerpo([[-.78, -.05, 0], [-.5, -.04, 0], [-.1, 0, 0], [.22, .05, 0], [.42, .13, 0]], perfil([[0, .02], [.2, .055], [.5, .15], [.8, .13], [1, .08]]), p, { en: a }); const ca = grupo(.5, .19, 0, a); a.ca = ca; esf(.125, p, 0, 0, 0, { en: ca, s: [1.05, .95, 1] }); esf(.085, c, .085, -.025, 0, { en: ca, s: [.9, .8, 1] }); esf(.026, '#17100c', .165, 0, 0, { en: ca });
      a.pa = []; [-1, 1].forEach(k => { esf(.018, fis('#0a0807'), .09, .055, k * .062, { en: ca }); esf(.03, p, -.03, .105, k * .09, { en: ca }); const p1 = [.16, .12, k * .09], g1 = grupo(...p1, a); cuerpo(rel([[.16, .12, k * .09], [.26, .21, k * .05], [.33, .2, k * .015]], p1), () => .032, p, { en: g1, s: 14 }); g1.k = k; a.pa.push(g1); cuerpo([[-.48, .02, k * .06], [-.62, .12, k * .08], [-.7, .15, k * .09]], perfil([[0, .045], [1, .035]]), p, { en: a, s: 12 }); });
      cuerpo([[-.14, .1, 0], [.1, .14, 0], [.24, .15, 0]], () => [.085, .03], c, { en: a, s: 20 }); a.mano = grupo(.34, .26, 0, a); return a; }
    /* raya: cabeza hacia +z; a.ala(f) dobla las alas con la fase f */
    function raya(g, x, y, z, s, sem) { const a = grupo(x, y, z, g); a.scale.setScalar(s); const gm = new T.SphereGeometry(1, 48, 24), p = gm.attributes.position, B = Float32Array.from(p.array), r = rand(9 + sem), tx = lz(256, 256, (c, w, h) => { c.fillStyle = '#6d6f9c'; c.fillRect(0, 0, w, h); c.fillStyle = '#dfe0ef'; for (let i = 0; i < 70; i++) { c.beginPath(); c.arc(r() * w, r() * h * .5, 2 + r() * 3, 0, 7); c.fill(); } c.fillStyle = '#dcdce6'; c.fillRect(0, h * .56, w, h); });
      const def = f => { for (let i = 0; i < p.count; i++) { const X = B[i * 3], Y = B[i * 3 + 1], Z = B[i * 3 + 2], al = Math.abs(X), w = Math.max(0, 1 - Math.pow(al, 1.15)); p.setXYZ(i, X * .62, Y * .09 * (w * 1.1 + .06) + .16 * al * al * Math.sin(f) + .04 * al * Math.sin(f * 2 - Z * 3), Z * .42 * (w * .95 + .12) / Math.max(.25, Math.sqrt(1 - Math.min(.94, X * X))) - .06 * al); } p.needsUpdate = true; gm.computeVertexNormals(); };
      def(0); pn(gm, new T.MeshStandardMaterial({ map: tx, roughness: .5 }), 0, 0, 0, { en: a }); const co = grupo(0, 0, -.34, a); cuerpo([[0, 0, 0], [.02, .02, -.36], [.1, .0, -.81]], perfil([[0, .032], [1, .004]]), '#54567e', { en: co, s: 18, n: 8 }); a.co = co; [-1, 1].forEach(k => esf(.026, fis('#0b0b10'), k * .1, .085, .24, { en: a, n: 12 })); a.ala = def; return a; }
    function alga(g, x, y, z, h, c, s = 1) { const r = rand(Math.round(Math.abs(x * 970 + z * 31)) + 5), L = []; for (let i = 0; i < 5; i++) { const dx = (r() - .5) * .3, f = r() * 6; L.push(cuerpo([0, .25, .5, .75, 1].map(t => [x + dx + .1 * Math.sin(t * 5 + f), y + h * t * (.7 + r() * .1), z + (r() - .5) * .1]), t => [.045 * (1 - t * .8) * s, .01], c, { en: g, s: 16, n: 6 })); } return L; }
    function coral(g, x, y, z, s, c, sem) { const r = rand(sem), m = std(c, { roughness: .7 }), rama = (p, d, l, rd, n) => { const q = p.clone().addScaledVector(d, l); cuerpo([p.toArray(), p.clone().lerp(q, .5).add(v3((r() - .5) * .02, 0, (r() - .5) * .02)).toArray(), q.toArray()], t => rd * (1 - .25 * t), m, { en: g, s: 6, n: 7 }); esf(rd * .78, m, q.x, q.y, q.z, { en: g, n: 9 }); if (n) for (let i = 0; i < 3; i++) rama(q, d.clone().add(v3((r() - .5) * 1.3, .25, (r() - .5) * 1.1)).normalize(), l * .72, rd * .76, n - 1); }; for (let i = 0; i < 4; i++) rama(v3(x, y, z), v3((r() - .5) * 1.1, 1, (r() - .5) * .8).normalize(), .13 * s, .026 * s, 2); }
    return { pinguino, leonMarino, nutria, raya, alga, coral, lz, rand, fis };
  })();
  /* une las mallas estáticas de un grupo por material (menos llamadas de dibujo) */
  const fusiona = (gr, pa) => { gr.updateMatrixWorld(true); const M = new Map(); gr.traverse(o => { if (!o.isMesh) return; const k = o.material.type + o.material.color.getHexString() + o.material.side; if (!M.has(k)) M.set(k, { m: o.material, L: [] }); const q = o.geometry.clone().applyMatrix4(o.matrixWorld); if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); M.get(k).L.push(q); }); gr.parent && gr.parent.remove(gr); const inv = new THREE.Matrix4().copy(pa.matrixWorld).invert(); M.forEach(({ m, L }) => { const g = une(L).applyMatrix4(inv); const q = new THREE.Mesh(g, m); q.castShadow = true; q.receiveShadow = true; pa.add(q); }); };

  /* ---------- materiales ---------- */
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .6 }, o));
  const ACE = mt('#c9d2d6', { roughness: .32, metalness: .65 }), BLA = mt('#f6f4ee', { roughness: .55 }), NEG = mt('#22282e', { roughness: .6 }), PIE = STD('#ffffff', { map: txSu('#d6cfbf', 21, 5000, '110,100,86', '244,240,230'), roughness: .85 }), AZB = mt('#2f7fc8', { roughness: .45 }), AMA = mt('#f2b233', { roughness: .5 }), TUR = mt('#0f7f8a', { roughness: .55 }), VID = STD('#bfe4ee', { roughness: .05, metalness: .2, transparent: true, opacity: .28, depthWrite: false });
  PIE.map.repeat.set(10, 10);
  /* pez de una sola malla (para baldes, cajas y cardúmenes): cabeza hacia +x, largo ≈ 0,3 m */
  const GPEZ = (() => { const s = new THREE.SphereGeometry(1, 14, 10); s.scale(.15, .055, .035); const f = new THREE.Shape(); f.moveTo(0, 0); f.lineTo(-.09, .065); f.quadraticCurveTo(-.06, 0, -.09, -.065); f.lineTo(0, 0); const c = new THREE.ExtrudeGeometry(f, { depth: .01, bevelEnabled: false }); c.translate(-.13, 0, -.005); return une([s, c]); })();
  const MPEZ = STD('#8ea6b6', { roughness: .32, metalness: .3 }), CPEZ = ['#9fb4c0', '#b8c6cc', '#8aa2b2', '#c2ccd0'];
  /* pictogramas de cada especie (blanco sobre color) */
  const picto = (g, k, cx, cy, s, c = '#ffffff') => { g.save(); g.translate(cx, cy); g.fillStyle = c; g.beginPath();
    if (k === 0) { g.ellipse(0, s * .08, s * .46, s * .16, 0, 0, 7); g.fill(); g.beginPath(); g.arc(s * .44, -s * .04, s * .14, 0, 7); g.fill(); g.beginPath(); g.ellipse(-s * .5, s * .02, s * .16, s * .05, -.4, 0, 7); g.fill(); }
    else if (k === 1) { g.ellipse(0, s * .08, s * .2, s * .34, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, -s * .32, s * .14, 0, 7); g.fill(); g.beginPath(); g.moveTo(s * .1, -s * .34); g.lineTo(s * .28, -s * .3); g.lineTo(s * .1, -s * .26); g.fill(); }
    else if (k === 2) { g.moveTo(-s * .5, s * .2); g.quadraticCurveTo(-s * .1, s * .3, s * .2, -s * .05); g.quadraticCurveTo(s * .3, -s * .3, s * .48, -s * .28); g.lineTo(s * .5, -s * .18); g.quadraticCurveTo(s * .3, -s * .1, s * .25, s * .2); g.quadraticCurveTo(0, s * .38, -s * .5, s * .28); g.fill(); }
    else { g.moveTo(0, -s * .34); g.quadraticCurveTo(s * .5, -s * .05, s * .5, 0); g.quadraticCurveTo(s * .2, s * .1, 0, s * .2); g.quadraticCurveTo(-s * .2, s * .1, -s * .5, 0); g.quadraticCurveTo(-s * .5, -s * .05, 0, -s * .34); g.fill(); g.strokeStyle = c; g.lineWidth = s * .05; g.beginPath(); g.moveTo(0, s * .2); g.quadraticCurveTo(s * .05, s * .4, -s * .05, s * .55); g.stroke(); }
    g.restore(); };
  /* balde de plástico con pictograma; b.peces(n) muestra n pescados adentro; esc = tamaño */
  const PERF = [[0, 0], [.135, 0], [.175, .3], [.185, .3], [.185, .325], [.165, .325], [.13, .02], [0, .02]];
  const balde = (pa, k, esc = 1, col = '#2f7fc8') => { const g = new THREE.Group(); pa.add(g); g.scale.setScalar(esc); const cu = en(g, new THREE.LatheGeometry(PERF.map(p => new THREE.Vector2(...p)), 36), STD(col, { roughness: .4, side: THREE.DoubleSide }), 0, 0, 0); void cu;
    const et = new THREE.CylinderGeometry(.182, .152, .16, 30, 1, true, -.75, 1.5), q = en(g, et, STD('#ffffff', { map: ZOO.lz(512, 190, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = COLE[k]; c.beginPath(); c.roundRect(150, 14, 212, 162, 30); c.fill(); picto(c, k, 256, 98, 150); }), roughness: .7 }), 0, .17, 0, { s: false }); q.rotation.y = 0;
    const asa = en(g, new THREE.TorusGeometry(.17, .008, 6, 24, PI), ACE, 0, .33, 0); asa.rotation.y = PI / 2;
    const PZ = [...Array(16)].map((_, i) => { const m = en(g, GPEZ, MPEZ, 0, 0, 0, { s: false }); m.material = MPEZ; const r = ZOO.rand(i * 7 + k * 31 + 3); m.position.set((r() - .5) * .16, .06 + .018 * i, (r() - .5) * .16); m.rotation.set(r() * .6 - .3, r() * 6.28, .3 + r() * .5); m.visible = false; return m; });
    g.peces = n => PZ.forEach((m, i) => m.visible = i < n); g.asa = asa; return g; };

  /* =================== T · la piscina exterior, la cubierta y la plaza (Valencia) =================== */
  const ST1 = nuevoSet('T', 0), SC = nuevoSet('C', 300);
  const YAG = -.3, YFO = -3.3;
  /* plaza y cubiertas alrededor de la piscina (x −7…7, z −6…0) */
  for (const [x0, x1, z0, z1] of [[-30, 30, 0, 30], [-30, 30, -14, -6], [-30, -7, -6, 0], [7, 30, -6, 0]]) en(ST1, B(x1 - x0, .3, z1 - z0), PIE, (x0 + x1) / 2, -.15, (z0 + z1) / 2);
  { const L = []; for (let x = -7; x <= 7.01; x += 1) L.push([x, .04, 0, [1.02, .08, .3], 0, '#f8f6f0'], [x, .04, -6, [1.02, .08, .3], 0, '#f8f6f0']); for (let z = -6; z <= 0; z += 1) L.push([-7, .04, z, [.3, .08, 1.02], 0, '#f8f6f0'], [7, .04, z, [.3, .08, 1.02], 0, '#f8f6f0']); fijo(ST1, B(1, 1, 1), mt('#ffffff', { roughness: .5 }), L); }
  /* paredes interiores de roca, fondo de arena y la ventana del túnel (z = 0) */
  const tRoca = txSu('#7d9096', 31, 7000, '40,60,66', '190,214,216'); tRoca.repeat.set(6, 2);
  const MRO = STD('#ffffff', { map: tRoca, roughness: .9 });
  en(ST1, B(14.6, 3.2, .3), MRO, 0, -1.6 - .05, -6.15); en(ST1, B(.3, 3.2, 6.3), MRO, -7.15, -1.65, -3); en(ST1, B(.3, 3.2, 6.3), MRO, 7.15, -1.65, -3); en(ST1, B(14.6, 3.2, .3), STD('#1d4a5c', { roughness: .2, metalness: .3 }), 0, -1.65, .15);
  const tAre = txSu('#e4cf9c', 41, 9000, '150,120,70', '255,246,220'); tAre.repeat.set(8, 4); suelo(ST1, 14.4, 6.2, STD('#ffffff', { map: tAre, roughness: .95 }), 0, -3, YFO);
  /* cáusticas que se mueven sobre la arena (dos capas aditivas) */
  const tCau = ZOO.lz(512, 512, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const r = ZOO.rand(5); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineCap = 'round'; for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h, a = r() * 7, l = 18 + r() * 40; g.lineWidth = 2 + r() * 4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + 10, y + Math.sin(a) * l * .5 - 8, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } });
  tCau.wrapS = tCau.wrapT = THREE.RepeatWrapping; tCau.repeat.set(5, 2.2); const tCau2 = tCau.clone(); tCau2.needsUpdate = true; tCau2.repeat.set(3.4, 1.6);
  const CAU = [tCau, tCau2].map((tx, i) => { const m = suelo(ST1, 14.2, 6, new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: .28, blending: THREE.AdditiveBlending, depthWrite: false, color: '#d8f6ff' }), 0, -3, YFO + .02 + i * .01); m.castShadow = false; m.receiveShadow = false; return m; });
  /* agua: superficie vista desde arriba (transparente) y desde abajo (espejo claro) */
  const tAg = ZOO.lz(512, 512, (g, w, h) => { const r = ZOO.rand(8); g.fillStyle = '#3aa8c4'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const x = r() * w, y = r() * h, l = 8 + r() * 40; g.strokeStyle = `rgba(${r() < .6 ? '230,250,252' : '10,80,100'},${.08 + r() * .22})`; g.lineWidth = 1 + r() * 2.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 3 - r() * 4, x + l, y); g.stroke(); } });
  tAg.wrapS = tAg.wrapT = THREE.RepeatWrapping; tAg.repeat.set(4, 2);
  const AGUA = suelo(ST1, 14, 6, STD('#ffffff', { map: tAg, roughness: .12, metalness: .1, transparent: true, opacity: .72, depthWrite: false }), 0, -3, YAG); AGUA.castShadow = AGUA.receiveShadow = false; AGUA.renderOrder = 2;
  const tAb = ZOO.lz(512, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#d8f4fa'); q.addColorStop(1, '#8fd2e4'); g.fillStyle = q; g.fillRect(0, 0, w, h); const r = ZOO.rand(13); g.strokeStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 300; i++) { const x = r() * w, y = r() * h; g.lineWidth = 1 + r() * 2; g.beginPath(); g.arc(x, y, 6 + r() * 16, 0, 2); g.stroke(); } });
  tAb.wrapS = tAb.wrapT = THREE.RepeatWrapping; tAb.repeat.set(3, 1.5);
  const ABA = en(ST1, new THREE.PlaneGeometry(14, 6), new THREE.MeshBasicMaterial({ map: tAb, transparent: true, opacity: .9, depthWrite: false, fog: true }), 0, YAG - .01, -3, { s: false }); ABA.rotation.x = PI / 2; ABA.receiveShadow = false;
  /* haces de luz bajo el agua */
  const tHaz = ZOO.lz(32, 128, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, 'rgba(255,255,255,.75)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, w, h); });
  const HAZ = [...Array(9)].map((_, i) => { const m = en(ST1, new THREE.PlaneGeometry(.5 + .3 * (i % 3), 3.2), new THREE.MeshBasicMaterial({ map: tHaz, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false, color: '#e8fbff' }), -6 + i * 1.5, -1.9, -4.8 + (i % 3) * 1.6, { s: false }); m.rotation.z = .22; m.receiveShadow = false; return m; });
  /* témpano con 12 pingüinos (a la derecha) y rocas con tobogán (a la izquierda) */
  const TEMP = (() => { const hi = new THREE.SphereGeometry(1, 64, 32), hp = hi.attributes.position; for (let i = 0; i < hp.count; i++) { const y = hp.getY(i), x = hp.getX(i), z = hp.getZ(i), f = 1 + .06 * Math.sin(x * 9 + z * 5) + .05 * Math.sin(y * 11 + x * 4); hp.setXYZ(i, x * 2.3 * f, y > 0 ? .62 * Math.min(1, y * 4) : y * 1.6 * f, z * 1.35 * f); } hi.computeVertexNormals(); return en(ST1, hi, ZOO.fis('#e6f2f6', { roughness: .35 }), 3.8, YAG, -3.3); })();
  const PIN = []; for (let i = 0; i < 12; i++) { const fila = i > 5 ? 1 : 0, c = i % 6; PIN.push(ZOO.pinguino(ST1, 3.8 + (c - 2.5) * .62 + (fila ? .3 : 0), YAG + .6, -3.9 + fila * .95, .55 + .04 * ((i * 7) % 3), (fila ? .15 : -.1) + ((i * 5) % 7 - 3) * .1, i)); }
  { const r = ZOO.rand(17), L = []; for (let i = 0; i < 12; i++) L.push([-6.6 + r() * 1.6, YAG - .2 + r() * .5, -5.6 + r() * 1.0, [.6 + r() * .8, .4 + r() * .7, .5 + r() * .6], r() * 6, ['#8b989c', '#9aa4a4', '#7a868c'][i % 3]]); fijo(ST1, new THREE.DodecahedronGeometry(1, 1), mt('#ffffff', { roughness: .95 }), L); }
  /* algas, corales y piedras del fondo (unidos para dibujarse rápido) */
  { const gr = new THREE.Group(); ST1.add(gr); [[-6.2, '#3f8f5a', 1.6], [-4.6, '#57a04c', 1.2], [-2.0, '#3f8f5a', 1.4], [.4, '#8a9a3a', 1.1], [2.4, '#3f8f5a', 1.7], [5.4, '#57a04c', 1.3], [6.3, '#3f8f5a', 1.5]].forEach(([x, c, h], i) => ZOO.alga(gr, x, YFO, -5.6 + .35 * (i % 3), h, c, 1.6));
    [[-5.2, '#e0684f', 3.2, 3], [-1.0, '#d95f8c', 2.8, 8], [1.6, '#f0913a', 3.0, 12], [4.4, '#e0684f', 2.6, 21], [6.0, '#d95f8c', 2.4, 5]].forEach(([x, c, s, q]) => ZOO.coral(gr, x, YFO + .02, -5.3, s, c, q)); fusiona(gr, ST1); }
  { const r = ZOO.rand(4), L = []; for (let i = 0; i < 40; i++) L.push([-6.6 + r() * 13.2, YFO + .04, -5.8 + r() * 5.4, [.1 + r() * .2, .06 + r() * .1, .1 + r() * .2], r() * 6, ['#7d8a8e', '#94917f', '#5f6f76'][i % 3]]); fijo(ST1, new THREE.SphereGeometry(1, 10, 8), mt('#ffffff', { roughness: .9 }), L); }
  /* animales del estanque: 3 nutrias, 2 leones marinos, 5 rayas */
  const NUT = [0, 1, 2].map(() => ZOO.nutria(ST1, 0, YAG, 0, .78)), LEO = [0, 1].map(() => ZOO.leonMarino(ST1, 0, -1.5, 0, .8)), RAY = [0, 1, 2, 3, 4].map(i => ZOO.raya(ST1, 0, -2.8, 0, .9 + .12 * (i % 3), i));
  const PIEDRA = en(ST1, new THREE.SphereGeometry(.05, 12, 10), mt('#8a8f94', { roughness: .8 }), 0, 0, 0);
  /* cardumen y burbujas */
  const CAR = pool(GPEZ, MPEZ, 40), BUR = pool(new THREE.SphereGeometry(.03, 8, 6), STD('#e8f8ff', { roughness: .05, transparent: true, opacity: .55 }), 60); POOLS.push(CAR, BUR); CAR.m.castShadow = BUR.m.castShadow = false;
  /* cubierta de servicio: edificio blanco con la puerta de la cocina; barandas de vidrio al frente */
  en(ST1, B(28, 4.2, 6), BLA, 0, 2.1, -17); en(ST1, B(28.2, .4, 6.2), TUR, 0, 4.3, -17); en(ST1, B(1.5, 2.4, .1), NEG, -3, 1.2, -13.98, { s: false });
  const PCO = en(ST1, B(1.4, 2.3, .06), mt('#d8dee2', { roughness: .4, metalness: .4 }), -3.7, 1.15, -13.6); PCO.rotation.y = -1.2;
  cartel(ST1, 3.0, .55, -3, 2.9, -13.95, letra('ALIMENTACIÓN', '#0f7f8a', '#ffffff'), '#0f7f8a', .25, 1024);
  for (const x of [-11, -8, 2, 5, 8, 11]) en(ST1, B(1.6, 1.1, .08), STD('#bcd8e4', { roughness: .1, metalness: .4 }), x, 2.2, -13.97, { s: false });
  { const L = [], G2 = []; for (let x = -13; x <= 13; x += 1.6) { L.push([x, .55, 4.6, [.06, 1.1, .06], 0, '#c9d2d6']); G2.push([x + .8, .6, 4.6, [1.5, .9, .02], 0, '#ffffff']); } fijo(ST1, B(1, 1, 1), ACE, L); fijo(ST1, B(1, 1, 1), VID, G2, false); en(ST1, B(27, .06, .08), ACE, 0, 1.12, 4.6); }
  /* entrada del público (puertas de vidrio que se abren a las 9:00), letrero y visitantes que esperan */
  const ENT = new THREE.Group(); ST1.add(ENT); ENT.position.set(9, 0, 12); ENT.rotation.y = -.5;
  en(ENT, B(.5, 4, .5), BLA, -2.6, 2, 0); en(ENT, B(.5, 4, .5), BLA, 2.6, 2, 0); en(ENT, B(5.8, .7, .6), TUR, 0, 4.2, 0); cartel(ENT, 4.6, .55, 0, 4.2, .32, letra('ACUARIO · VALENCIA', '#0f7f8a', '#ffffff'), '#0f7f8a', .25, 1024);
  const PU = [-1, 1].map(s => en(ENT, B(2.4, 3.2, .06), VID, s * 1.2, 1.65, 0, { s: false }));
  const RELE = (() => { const p = P3D.pantalla(256, 96), m = en(ENT, B(1.1, .42, .08), [NEG, NEG, NEG, NEG, STD('#ffffff', { map: p.tex, emissive: '#ffffff', emissiveMap: p.tex, emissiveIntensity: .8 }), NEG], 0, 3.45, .3); return (txt, col) => p.dib(txt, g => { g.fillStyle = '#081418'; g.fillRect(0, 0, 256, 96); g.fillStyle = col; g.font = '700 64px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 128, 52); }); })();
  { const s = cartel(ENT, 1.2, .9, 3.6, 1.1, .6, (g, w, hh) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, hh); TXT(g, 'ABRE', w / 2, hh * .32, hh * .24, '#16324a', w * .9); TXT(g, '9:00', w / 2, hh * .68, hh * .34, '#c8102e', w * .9); }, '#16324a', .25, 512); s.rotation.y = -.3; en(ENT, Cy(.04, .04, .7), ACE, 3.6, .35, .55); }
  const GEN = gente(14); const VIS = [[-1.4, 3.6, .2], [-.6, 4.4, -.3], [.3, 3.4, .1], [1.2, 4.1, .4], [2.1, 3.7, -.2], [-2.2, 4.8, .3], [.9, 5.2, 0], [-.2, 6.0, .2], [1.8, 5.6, -.4], [2.8, 4.6, .1]].map(([x, z, r], i) => [x, z, r, ['#c8443c', '#2f5f9a', '#e8b04a', '#5a8a5a', '#b06a9a', '#2a8f86', '#d8622f', '#3a3f4c', '#f0ece2', '#6b6fa8'][i], ['#e8c4a0', '#b57f58', '#8a5a3c', '#d7a07a', '#f0d0b0'][i % 5]]);
  /* edificio de cubiertas blancas al fondo (8 pétalos de paraboloide) y su tambor de vidrio */
  { const CX = 0, CZ = -60, Rr = 15, g = new THREE.Group(); g.position.set(CX, 0, CZ); ST1.add(g); const pe = () => { const N = 22, P0 = [], I = []; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const u = i / N * 2 - 1, v = j / N, w = Rr * v * Math.tan(PI / 8) * 1.02; P0.push(Rr * v, 7 + 6 * v * v - 3.6 * u * u * v * v, u * w); } for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; I.push(a, c, b, b, c, d); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P0, 3)); q.setIndex(I); q.computeVertexNormals(); return q; };
    const mb = STD('#fbfbf8', { roughness: .4, side: THREE.DoubleSide }); for (let k = 0; k < 8; k++) { const m = new THREE.Mesh(pe(), mb); m.rotation.y = k * PI / 4; m.castShadow = true; m.receiveShadow = true; g.add(m); }
    const tb = en(g, new THREE.CylinderGeometry(10.5, 10.5, 7, 32, 1, true), STD('#2d6f8c', { roughness: .1, metalness: .5, side: THREE.DoubleSide }), 0, 3.5, 0); void tb; const es2 = suelo(g, 120, 22, STD('#ffffff', { map: rep(tAg, 18, 4), roughness: .1, metalness: .2 }), 0, 27, .03); es2.receiveShadow = false; }
  /* suelo de la ciudad alrededor de la plaza (sin tapar la piscina) */
  { const tP = rep(PIE.map, 40, 40), MS = STD('#ffffff', { map: tP, roughness: .9 }); for (const [x0, x1, z0, z1] of [[-160, 160, -160, -14], [-160, 160, 30, 160], [-160, -30, -14, 30], [30, 160, -14, 30]]) suelo(ST1, x1 - x0, z1 - z0, MS, (x0 + x1) / 2, (z0 + z1) / 2, -.01); }
  /* palmas (agua.js) y faroles */
  { const O1 = AG.palma({ alto: 9, semilla: 5 }), sitios = [[-13, 0, -8, 0, 1], [13, 0, -9, 1, .95], [-14, 0, 2, 2, 1.05], [14, 0, 3, 3, .9], [-12, 0, 10, 4, 1], [14.5, 0, 9, 5, 1.1], [-22, 0, -26, 1, 1.1], [22, 0, -28, 2, 1], [-8, 0, -30, 3, .9], [9, 0, -31, 4, 1]]; ST1.add(AG.palmar(O1, sitios)); }
  for (const x of [-10, -4, 4, 10]) { en(ST1, Cy(.06, .08, 4.4, 8), NEG, x, 2.2, 6.5); en(ST1, new THREE.SphereGeometry(.22, 12, 10), BLA, x, 4.5, 6.5); }
  /* gaviotas */
  const GAV = [0, 1, 2, 3, 4].map(() => { const g = new THREE.Group(); ST1.add(g); en(g, new THREE.SphereGeometry(1, 12, 8), BLA, 0, 0, 0).scale.set(.22, .1, .1); g.al = [-1, 1].map(s => { const a = new THREE.Group(); g.add(a); const m = en(a, B(.55, .02, .18), BLA, s * .28, 0, 0); void m; const p = en(a, B(.14, .022, .16), NEG, s * .5, 0, 0); void p; return a; }); return g; });

  /* =================== C · la cocina de alimentación =================== */
  { suelo(SC, 9.2, 7.2, STD('#ffffff', { map: tBaldosa('#cfd8dc', '#c2ccd0', '#aab6ba', 6, 4, 3), roughness: .45 })); const mz = STD('#ffffff', { map: tBaldosa('#f4f6f4', '#eef0ee', '#d4dad8', 8, 5, 2), roughness: .4 });
    en(SC, B(9.2, 3.4, .2), mz, 0, 1.7, -3.6); en(SC, B(.2, 3.4, 7.2), mz, -4.6, 1.7, 0); en(SC, B(.2, 3.4, 7.2), mz, 4.6, 1.7, 0); en(SC, B(9.2, .14, .22), TUR, 0, 1.25, -3.48, { s: false }); en(SC, B(.22, .14, 7.2), TUR, -4.48, 1.25, 0, { s: false });
    en(SC, B(9.2, .2, 7.2), mt('#eef0ee', { roughness: .9 }), 0, 3.45, 0, { s: false }); for (const x of [-2.4, 0, 2.4]) en(SC, B(1.6, .04, 1.0), STD('#ffffff', { emissive: '#f4fbff', emissiveIntensity: 1.6 }), x, 3.34, -.6, { s: false }); }
  const LZC = [[-2.2, -1], [2.2, -1], [0, 1.6]].map(([x, z]) => luz(SC, '#f6f9ff', 2.6, 9, x, 3.0, z));
  /* puerta abierta a la cubierta (luz del día) y cuarto frío */
  en(SC, new THREE.PlaneGeometry(1.4, 2.4), STD('#ffffff', { emissive: '#eaf6fa', emissiveIntensity: 1.2, roughness: 1 }), 4.48, 1.2, 1.6, { s: false }).rotation.y = -PI / 2;
  const PCC = en(SC, B(.06, 2.3, 1.36), mt('#d8dee2', { roughness: .4, metalness: .4 }), 4.0, 1.15, 2.35); PCC.rotation.y = .9;
  en(SC, B(1.5, 2.5, .12), ACE, -2.9, 1.25, -3.46); en(SC, B(.1, .5, .06), NEG, -2.3, 1.2, -3.38);
  /* mesón de acero central, mesón del fondo con lavaplatos y báscula */
  const meson = (x, z, w, d) => { en(SC, B(w, .06, d), ACE, x, .92, z); en(SC, B(w - .1, .04, d - .1), ACE, x, .25, z); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) en(SC, Cy(.025, .025, .9, 8), ACE, x + a * (w / 2 - .08), .45, z + b * (d / 2 - .08)); };
  meson(0, .2, 2.6, 1.0); meson(1.2, -3.05, 4.2, .8); en(SC, B(.8, .2, .55), mt('#9aa6ac', { roughness: .2, metalness: .8 }), 2.6, .88, -3.05); en(SC, Cy(.02, .02, .5, 8), ACE, 2.6, 1.2, -3.3);
  const BAS = new THREE.Group(); SC.add(BAS); BAS.position.set(-.85, .95, .2); en(BAS, B(.5, .05, .42), mt('#5a6064', { metalness: .6, roughness: .35 }), 0, .025, 0); en(BAS, B(.38, .1, .1), NEG, 0, .05, .25);
  const PBA = P3D.pantalla(256, 110), BASP = en(BAS, B(.34, .14, .05), [NEG, NEG, NEG, NEG, STD('#ffffff', { map: PBA.tex, emissive: '#ffffff', emissiveMap: PBA.tex, emissiveIntensity: .9 }), NEG], 0, .08, .305); BASP.rotation.x = -.55;
  const pBas = v => PBA.dib('b' + v, (g, w, hh) => { g.fillStyle = '#071410'; g.fillRect(0, 0, w, hh); g.fillStyle = '#5aff8a'; g.font = '700 70px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v === null ? '- - -' : `${v} kg`, w / 2, hh / 2 + 4); });
  /* caja de pescado con hielo (la trae Pau) */
  const CAJA = sue(g => { en(g, B(.62, .22, .42), STD('#2f7fc8', { roughness: .45 }), 0, .11, 0); en(g, B(.56, .02, .36), STD('#dfeef6', { roughness: .2 }), 0, .19, 0); const r = ZOO.rand(3); for (let i = 0; i < 22; i++) { const m = en(g, GPEZ, MPEZ, (r() - .5) * .44, .2 + r() * .06, (r() - .5) * .28, { s: false }); m.rotation.set(-.1 + r() * .2, r() * 6, .1 * r()); } for (let i = 0; i < 12; i++) en(g, B(.05, .04, .05), STD('#eaf8ff', { roughness: .05, transparent: true, opacity: .8 }), (r() - .5) * .5, .22 + r() * .05, (r() - .5) * .32, { s: false }); });
  /* tablero de corcho con la hoja en blanco, el reloj de pared y estantes */
  const tCor = txSu('#c4955c', 51, 6000, '120,80,40', '230,190,140'); cartel(SC, 1.5, 1.05, 1.0, 1.75, -3.45, (g, w, hh) => { g.drawImage(tCor.image, 0, 0, w, hh); }, '#6a4a2a', .1, 512);
  const HOJA = cartel(SC, .62, .86, 1.0, 1.73, -3.36, (g, w, hh) => { g.fillStyle = '#fdfcf8'; g.fillRect(0, 0, w, hh); g.fillStyle = '#c8102e'; g.beginPath(); g.arc(w / 2, 18, 9, 0, 7); g.fill(); }, '#ffffff', .15, 512);
  const REL = relojC(SC, -.9, 2.45, -3.47, .34, '#0f7f8a');
  for (const y of [1.6, 2.2]) en(SC, B(2.0, .05, .35), ACE, -3.3, y, -3.32);
  { const L = []; for (let i = 0; i < 6; i++) L.push([-3.9 + i * .3, 1.75, -3.32, 1, 0, ['#2f7fc8', '#f2b233', '#2f7fc8', '#e8eef2', '#0f7f8a', '#2f7fc8'][i]]); fijo(SC, Cy(.1, .08, .22, 16), mt('#ffffff', { roughness: .5 }), L); }
  /* los 4 baldes de Nuria (pictogramas: nutrias, pingüinos, leones marinos, rayas) y el carrito */
  const BN = [0, 1, 2, 3].map(k => balde(sc, k, 1.25)); BN.forEach(b => { b.visible = false; UTI.push(b); });
  const CART = sue(g => { en(g, B(1.2, .05, .62), ACE, 0, .62, 0); en(g, B(1.15, .04, .58), ACE, 0, .2, 0); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { en(g, Cy(.02, .02, .6, 8), ACE, a * .55, .4, b * .27); en(g, Cy(.06, .06, .04, 12), NEG, a * .55, .06, b * .27).rotation.x = PI / 2; } en(g, Cy(.018, .018, .62, 8), ACE, -.6, .95, 0).rotation.x = PI / 2; });
  /* los baldes de Pau: el más grande (pingüinos) y el pequeño (leones marinos); pescados que lanza; hoja arrugada; caneca; planillas */
  const BPG = balde(sc, 1, 1.75, '#2f7fc8'), BPL = balde(sc, 2, .9, '#2f7fc8'); [BPG, BPL].forEach(b => { b.visible = false; UTI.push(b); });
  const PZL = [0, 1].map(() => sue(g => en(g, GPEZ, MPEZ, 0, 0, 0)));
  const PZN = sue(g => en(g, GPEZ, MPEZ, 0, 0, 0));
  const BOLA = sue(g => en(g, new THREE.IcosahedronGeometry(.08, 1), STD('#fdfcf6', { roughness: .9, flatShading: true }), 0, 0, 0));
  const CANE = new THREE.Group(); ST1.add(CANE); CANE.position.set(1.2, 0, -8.2); en(CANE, Cy(.25, .21, .7, 18), mt('#2e7a3a', { roughness: .6 }), 0, .35, 0); en(CANE, Cy(.27, .27, .05, 18), mt('#23602c'), 0, .72, 0);
  const PLAN = [0, 1].map(i => sue(g => { en(g, B(.24, .32, .012), mt(i ? '#f2b233' : '#3a7a9a', { roughness: .6 }), 0, 0, 0); en(g, B(.21, .27, .004), BLA, 0, -.01, .008, { s: false }); en(g, B(.08, .03, .02), ACE, 0, .15, .01); }));
  const MARC = sue(g => { const m = en(g, Cy(.012, .012, .15, 8), mt('#c8102e'), 0, 0, 0); m.rotation.x = PI / 2; });
