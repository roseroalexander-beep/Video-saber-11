/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .6 }, o));
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const MAD = STD('#ffffff', { map: tMadera('#7a4a2a', '#3a1e10', 9), roughness: .55 }), BRO = mt('#b8842e', { roughness: .3, metalness: .85 }), GRN = mt('#7a1f2e', { roughness: .55 });
  /* ---------------------------- T · el pendopo con el teatro de sombras ---------------------------- */
  const ST = nuevoSet('T', 0);
  /* piso de baldosa de barro y el patio de afuera */
  { const t = lien(512, 512, g => { const r = P3D.azar(4); g.fillStyle = '#2c3a28'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2400; i++) { g.fillStyle = ['rgba(60,80,40,.5)', 'rgba(30,40,22,.5)', 'rgba(90,100,60,.35)'][i % 3]; g.fillRect(r() * 512, r() * 512, 2 + r() * 4, 2 + r() * 4); } }, 26, 26); suelo(ST, 120, 120, STD('#ffffff', { map: t, roughness: .95 }), 0, -2, -.01); }
  suelo(ST, 10.5, 12.5, STD('#ffffff', { map: tBaldosa('#8a4a32', '#7a3e2a', '#4a2418', 4, 8, 10), roughness: .55 }), 0, -2.2, 0);
  /* columnas de madera, vigas y el techo de cuatro aguas del pendopo */
  for (const [x, z] of [[-3.2, -6.0], [3.2, -6.0], [-3.2, 1.6], [3.2, 1.6], [-3.2, -2.2], [3.2, -2.2]]) { en(ST, Cy(.13, .15, 3.3, 14), MAD, x, 1.65, z); en(ST, B(.36, .12, .36), mt('#3a2418'), x, .06, z); }
  for (const z of [-6.0, -2.2, 1.6]) en(ST, B(6.6, .18, .2), MAD, 0, 3.3, z); for (const x of [-3.2, 3.2]) en(ST, B(.2, .18, 7.8), MAD, x, 3.3, -2.2);
  { const g = new THREE.ConeGeometry(7.4, 2.4, 4, 1, true); g.rotateY(PI / 4); g.scale(1, 1, 1.25); const m = en(ST, g, mt('#5a2e22', { roughness: .8, side: THREE.DoubleSide }), 0, 4.55, -2.2); void m; en(ST, B(.3, .5, .3), mt('#b8842e', { metalness: .6, roughness: .4 }), 0, 5.9, -2.2); }
  { const p = lz(64, 64, g => { g.fillStyle = '#3a1e14'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#5a3020'; g.lineWidth = 3; for (let i = 0; i < 64; i += 8) { g.beginPath(); g.moveTo(0, i); g.lineTo(64, i); g.stroke(); } }); p.wrapS = p.wrapT = THREE.RepeatWrapping; p.repeat.set(8, 10); const m = en(ST, new THREE.PlaneGeometry(6.6, 7.8), STD('#ffffff', { map: p, roughness: .9 }), 0, 3.4, -2.2, { s: false }); m.rotation.x = PI / 2; }
  /* la pantalla (kelir): marco granate, tela que brilla con la lámpara */
  const ZP = -1.8, YL = 1.25;
  for (const x of [-1.5, 1.5]) en(ST, B(.1, 2.65, .1), GRN, x, 1.325, ZP); en(ST, B(3.1, .12, .12), GRN, 0, 2.39, ZP); en(ST, B(3.1, .12, .12), GRN, 0, .41, ZP); for (const x of [-1.5, 1.5]) en(ST, B(.5, .06, .5), GRN, x, .03, ZP);
  en(ST, B(3.4, .22, .1), mt('#c9a24a', { roughness: .4, metalness: .5 }), 0, 2.55, ZP);
  const tTela = lz(512, 352, (g, w, hh) => { const q = g.createRadialGradient(w / 2, hh * .55, 10, w / 2, hh * .55, w * .62); q.addColorStop(0, '#ffe8b8'); q.addColorStop(.45, '#f2c27a'); q.addColorStop(1, '#a8683a'); g.fillStyle = q; g.fillRect(0, 0, w, hh); const r = P3D.azar(8); for (let i = 0; i < 2000; i++) { g.fillStyle = `rgba(120,70,30,${r() * .05})`; g.fillRect(r() * w, r() * hh, 2, 2); } });
  const MTE = STD('#ffffff', { map: tTela, emissive: '#ffffff', emissiveMap: tTela, emissiveIntensity: .5, roughness: .9, side: THREE.DoubleSide }), TELA = en(ST, new THREE.PlaneGeometry(2.9, 1.9), MTE, 0, 1.4, ZP, { s: false });
  /* el títere gigante (wayang raksasa) pintado y perforado; y su sombra (misma silueta) */
  const dibT = (g, w, hh, pint) => { g.save(); g.lineJoin = 'round'; const C = (c, f) => { g.fillStyle = pint ? c : '#000'; f(); g.fill(); };
    C('#2a1a12', () => { g.beginPath(); g.moveTo(w * .36, hh * .5); g.lineTo(w * .64, hh * .5); g.lineTo(w * .72, hh * .97); g.lineTo(w * .28, hh * .97); g.closePath(); });
    C('#d9a44a', () => { g.beginPath(); g.moveTo(w * .3, hh * .62); g.lineTo(w * .7, hh * .62); g.lineTo(w * .76, hh * .97); g.lineTo(w * .24, hh * .97); g.closePath(); });
    C('#2a1a12', () => { g.beginPath(); g.ellipse(w * .5, hh * .43, w * .2, hh * .1, 0, 0, 7); });
    C('#c8302a', () => { g.beginPath(); g.moveTo(w * .34, hh * .36); g.quadraticCurveTo(w * .4, hh * .16, w * .62, hh * .2); g.quadraticCurveTo(w * .86, hh * .24, w * .92, hh * .32); g.lineTo(w * .74, hh * .34); g.quadraticCurveTo(w * .8, hh * .4, w * .66, hh * .42); g.lineTo(w * .4, hh * .44); g.closePath(); });
    C('#e0b040', () => { g.beginPath(); g.moveTo(w * .3, hh * .22); g.lineTo(w * .34, hh * .06); g.lineTo(w * .44, hh * .12); g.lineTo(w * .52, hh * .02); g.lineTo(w * .58, hh * .12); g.lineTo(w * .66, hh * .08); g.lineTo(w * .64, hh * .22); g.closePath(); });
    C('#c8302a', () => { g.beginPath(); g.moveTo(w * .56, hh * .46); g.quadraticCurveTo(w * .86, hh * .5, w * .96, hh * .68); g.lineTo(w * .9, hh * .7); g.quadraticCurveTo(w * .78, hh * .56, w * .56, hh * .54); g.closePath(); });
    C('#c8302a', () => { g.beginPath(); g.moveTo(w * .42, hh * .48); g.quadraticCurveTo(w * .2, hh * .58, w * .12, hh * .76); g.lineTo(w * .18, hh * .78); g.quadraticCurveTo(w * .28, hh * .6, w * .46, hh * .56); g.closePath(); });
    if (pint) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(w * .66, hh * .25, w * .05, hh * .022, 0, 0, 7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(w * .67, hh * .25, w * .022, 0, 7); g.fill(); g.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(w * (.74 + i * .04), hh * .33); g.lineTo(w * (.75 + i * .04), hh * .37); g.lineTo(w * (.76 + i * .04), hh * .33); g.fill(); } g.strokeStyle = '#7a4a18'; g.lineWidth = 2; for (let y = .66; y < .96; y += .05) { g.beginPath(); g.moveTo(w * .28, hh * y); g.lineTo(w * .72, hh * y); g.stroke(); } }
    /* perforaciones del cuero: el encaje que se ve en la sombra */
    g.globalCompositeOperation = 'destination-out'; const r = P3D.azar(5); for (let i = 0; i < 70; i++) { const x = w * (.32 + r() * .36), y = hh * (.5 + r() * .44); g.beginPath(); g.arc(x, y, 1.6 + r() * 2.2, 0, 7); g.fill(); } for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(w * (.4 + r() * .2), hh * (.08 + r() * .1), 1.5, 0, 7); g.fill(); } g.restore(); };
  const tPup = lz(256, 512, (g, w, hh) => dibT(g, w, hh, true)), tSom = lz(256, 512, (g, w, hh) => { g.filter = 'blur(3px)'; dibT(g, w, hh, false); });
  const PUP = new THREE.Group(); sc.add(PUP); en(PUP, new THREE.PlaneGeometry(.15, .3), STD('#ffffff', { map: tPup, transparent: true, alphaTest: .4, side: THREE.DoubleSide, roughness: .6 }), 0, 0, 0); en(PUP, Cy(.004, .004, .3, 6), mt('#6a4020'), 0, -.27, 0); for (const k of [-1, 1]) en(PUP, Cy(.002, .002, .2, 5), mt('#6a4020'), k * .065, -.12, .004).rotation.z = k * .3;
  const SOM = [1, -1].map(k => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.15, .3), new THREE.MeshBasicMaterial({ map: tSom, transparent: true, opacity: .86, depthWrite: false, color: '#1a0e08' })); m.position.z = ZP + k * .004; if (k < 0) { m.rotation.y = PI; } m.renderOrder = 3; ST.add(m); return m; });
  /* sombra en la pantalla: centro = lámpara + (títere − lámpara) · (distancia a la pantalla / distancia del títere) */
  const LAMP = V3(0, YL, 0);
  const ponTitere = (x, y, z, rz = 0) => { PUP.position.set(x, y, z); PUP.rotation.set(0, 0, rz); const d = LAMP.z - z, S = (LAMP.z - ZP) / Math.max(.05, d); SOM.forEach((m, i) => { m.position.x = LAMP.x + (x - LAMP.x) * S; m.position.y = LAMP.y + (y - LAMP.y) * S; m.scale.set(S * (i ? -1 : 1), S, 1); m.rotation.z = i ? -rz : rz; }); return S * .3; };
  /* la lámpara (blencong) de bronce, con su llama y su luz */
  en(ST, Cy(.012, .016, YL - .07, 8), BRO, 0, (YL - .07) / 2, .08); en(ST, Cy(.12, .14, .03, 18), BRO, 0, .015, .08); en(ST, B(.02, .02, .1), BRO, 0, YL - .07, .04);
  { const g = new THREE.Group(); ST.add(g); g.position.set(0, YL - .05, 0); const c = en(g, new THREE.SphereGeometry(.06, 18, 12), BRO, 0, 0, .03); c.scale.set(.8, .55, 1.3); const pi = en(g, new THREE.ConeGeometry(.02, .1, 10), BRO, 0, .04, -.07); pi.rotation.x = -1.2; const co = en(g, new THREE.ConeGeometry(.035, .16, 10), BRO, 0, .06, .12); co.rotation.x = 1.0; en(g, Cy(.035, .045, .03, 14), mt('#3a2a1a'), 0, .03, .02); }
  const LLA = en(ST, new THREE.ConeGeometry(.018, .07, 12), new THREE.MeshBasicMaterial({ color: '#ffc46a' }), 0, YL + .035, 0, { s: false }), LLA2 = en(ST, new THREE.SphereGeometry(.012, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff4c8' }), 0, YL + .02, 0, { s: false });
  const LUZL = luz(ST, '#ffb060', 2.0, 6, 0, YL + .05, 0), LUZP = luz(ST, '#ffc880', 1.0, 6, 0, 1.3, ZP - .6);
  /* el tronco de plátano (gedebog) con títeres clavados y el cofre del titiritero */
  { const t = lz(256, 64, (g, w, hh) => { g.fillStyle = '#9aa860'; g.fillRect(0, 0, w, hh); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(60,70,30,${.2 + .2 * Math.sin(i)})`; g.fillRect(0, i * 1.6, w, 1); } }); const m = en(ST, Cy(.12, .12, 2.7, 16), STD('#ffffff', { map: t, roughness: .7 }), 0, .14, -1.58); m.rotation.z = PI / 2; }
  { const fig = (x, c1, c2, hh, k) => { const t = lz(128, 256, (g, w, h2) => { g.fillStyle = c1; g.beginPath(); g.ellipse(w / 2, h2 * .3, w * .16, h2 * .13, 0, 0, 7); g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(w * .3, h2 * .42); g.lineTo(w * .7, h2 * .42); g.lineTo(w * .78, h2 * .98); g.lineTo(w * .22, h2 * .98); g.fill(); g.fillStyle = '#e0b040'; g.fillRect(w * .34, h2 * .14, w * .32, h2 * .06); g.fillStyle = c1; g.beginPath(); g.moveTo(w * .66, h2 * .45); g.lineTo(w * .95, h2 * .7); g.lineTo(w * .9, h2 * .73); g.lineTo(w * .62, h2 * .52); g.fill(); });
      const m = en(ST, new THREE.PlaneGeometry(hh * .5, hh), STD('#ffffff', { map: t, transparent: true, alphaTest: .4, side: THREE.DoubleSide }), x, .24 + hh / 2, -1.58 + .02 * k); m.rotation.y = .3 * k; en(ST, Cy(.004, .004, .25, 5), mt('#6a4020'), x, .2, -1.58); };
    [[-1.15, '#2a2a2a', '#3a6a8a', .42, 1], [-.82, '#d9b080', '#7a2a2a', .36, -1], [-.55, '#2a2a2a', '#c9a24a', .3, 1], [.6, '#c8302a', '#2a1a12', .46, -1], [.95, '#e0c090', '#2a4a3a', .34, 1], [1.2, '#2a2a2a', '#8a3a2a', .4, -1]].forEach(([x, a, b, hh, k]) => fig(x, a, b, hh, k)); }
  en(ST, B(.9, .45, .5), MAD, -1.15, .225, .55); en(ST, B(.94, .04, .54), mt('#5a3018'), -1.15, .47, .55);
  /* gamelan: dos gongos colgados, bonang y saron sobre una estera */
  { const g = new THREE.Group(); ST.add(g); g.position.set(2.6, 0, .2); en(g, B(2.2, .01, 2.0), mt('#8a6a3a', { roughness: .9 }), 0, .005, 0, { s: false });
    for (const x of [-.55, .55]) en(g, B(.08, 1.45, .08), GRN, x, .72, -.7); en(g, B(1.3, .08, .1), GRN, 0, 1.45, -.7); for (const [x, r] of [[-.26, .26], [.26, .22]]) { const m = en(g, Cy(r, r, .05, 28), BRO, x, 1.05, -.7); m.rotation.x = PI / 2; const k = en(g, new THREE.SphereGeometry(r * .3, 14, 10), BRO, x, 1.05, -.66); k.scale.z = .6; }
    en(g, B(1.2, .22, .45), GRN, 0, .11, .25); for (let i = 0; i < 2; i++) for (let j = 0; j < 6; j++) { const x = -.5 + j * .2, z = .15 + i * .2; en(g, Cy(.07, .08, .06, 14), BRO, x, .25, z); en(g, new THREE.SphereGeometry(.025, 10, 8), BRO, x, .29, z); }
    en(g, B(.9, .14, .3), GRN, .1, .07, .8); for (let j = 0; j < 7; j++) en(g, B(.1, .02, .26), BRO, -.22 + j * .11, .15, .8); }
  /* el público sentado en esteras (del lado de la sombra) */
  for (const [x, z] of [[-1.5, -4.2], [1.5, -4.2], [-1.5, -5.8], [1.5, -5.8]]) en(ST, B(2.6, .01, 1.4), mt(['#c9a24a', '#b0783a'][(x > 0 ? 1 : 0)], { roughness: .9 }), x, .006, z, { s: false });
  const PUB = gente(44), SPUB = [...Array(36)].map((_, i) => { const f = Math.floor(i / 9), c = i % 9; return [-2.4 + c * .6 + .15 * Math.sin(i * 3), -3.7 - f * .75 - .1 * Math.cos(i * 5), .82 + .14 * hash(i * 3) - (f === 0 && c % 3 === 0 ? .18 : 0), ['#c8302a', '#2f6fb8', '#e0a526', '#2f8a4a', '#7a3a8a', '#e8741a', '#f2f2f2', '#1f3340'][i % 8], ['#d8a878', '#b8865a', '#8a5a3a', '#c99870'][i % 4]]; });
  /* lámparas de aceite en las columnas y aldea con luces a lo lejos */
  for (const [x, z] of [[-3.0, -6.0], [3.0, -6.0], [-3.0, 1.6], [3.0, 1.6]]) { en(ST, new THREE.SphereGeometry(.06, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffcf80' }), x + (x > 0 ? -.18 : .18), 2.3, z, { s: false }); luz(ST, '#ffb868', 1.2, 4.5, x + (x > 0 ? -.2 : .2), 2.3, z); }
  { const O1 = AG.palma({ alto: 9, semilla: 3 }); ST.add(AG.palmar(O1, [[-8, 0, -10, 0, 1], [8.5, 0, -9, 1, 1.1], [-9, 0, 4, 2, .95], [9, 0, 5, 3, 1.05], [-12, 0, -2, 4, 1.1], [12, 0, -3, 1, 1], [0, 0, 9, 2, 1.1], [-5, 0, 10, 3, .9]])); }
  for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI, r = 22 + 6 * hash(i); en(ST, B(.5 + hash(i) * .6, .35, .05), new THREE.MeshBasicMaterial({ color: '#ffc870' }), Math.cos(a) * r, 1 + hash(i * 3), Math.sin(a) * r - 2, { s: false }).lookAt(0, 1, -2); }
  /* cinta de costurera para medir el títere (sin números) */
  const tCin = lz(32, 512, (g, w, hh) => { g.fillStyle = '#f2d23a'; g.fillRect(0, 0, w, hh); g.fillStyle = '#2a2a2a'; for (let i = 0; i < 64; i++) g.fillRect(0, i * 8, i % 5 ? 10 : 18, 2); });
  const CIN = sue(g => { en(g, B(.02, .34, .003), STD('#ffffff', { map: tCin, roughness: .6 }), 0, 0, 0); });
