/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
//@ENERGIA
  /* ---------- C · la cancha del colegio al final de la tarde (x = 0): piso pintado, aro con red, malla, marcador, colegio, casas y postes ---------- */
  const SC = nuevoSet('C', 0);
  /* pasto, andén de cemento y cancha pintada con sus líneas */
  { const qg = txSu('#7d9a62', 121, 9000, '40,60,20', '170,210,120'); qg.repeat.set(60, 60); en(SC, new THREE.PlaneGeometry(400, 400), STD('#ffffff', { map: qg, roughness: .95 }), 0, -.02, 0, { s: false }).rotation.x = -PI / 2;
    const qc = txSu('#cfc4b2', 131, 7000, '60,50,40', '255,250,240'); qc.repeat.set(6, 6); suelo(SC, 22, 22, STD('#ffffff', { map: qc, roughness: .92 }), 0, -1, -.008);
    const cv = P3D.pantalla(1024, 1024), k = 1024 / 18, X = x => (x + 9) * k, Zc = z => (z + 9) * k;
    cv.dib('c', (g) => { g.fillStyle = '#b9a48e'; g.fillRect(0, 0, 1024, 1024); g.fillStyle = '#4e8098'; g.fillRect(X(-7.5), Zc(-7.2), 15 * k, 16.2 * k); g.fillStyle = '#d9903f'; g.fillRect(X(-2.45), Zc(-7.2), 4.9 * k, 5.8 * k); g.beginPath(); g.arc(X(0), Zc(-1.4), 1.8 * k, 0, PI); g.fill();
      const r = P3D.azar(5); for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(255,255,255,${r() * .04})`; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 34, 1 + r() * 3); } for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(0,0,0,${r() * .05})`; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 6, 2 + r() * 6); }
      g.strokeStyle = '#fbf6ea'; g.lineWidth = .075 * k; g.strokeRect(X(-7.5), Zc(-7.2), 15 * k, 16.2 * k); g.strokeRect(X(-2.45), Zc(-7.2), 4.9 * k, 5.8 * k); g.beginPath(); g.arc(X(0), Zc(-1.4), 1.8 * k, 0, PI * 2); g.stroke();
      const a = Math.asin(6.6 / 6.75); g.beginPath(); g.moveTo(X(-6.6), Zc(-7.2)); g.lineTo(X(-6.6), Zc(-5.55 + 6.75 * Math.cos(a))); g.arc(X(0), Zc(-5.55), 6.75 * k, PI / 2 + a, PI / 2 - a, true); g.lineTo(X(6.6), Zc(-7.2)); g.stroke(); });
    const cm = en(SC, new THREE.PlaneGeometry(18, 18), STD('#ffffff', { map: cv.tex, roughness: .55, metalness: .05 }), 0, .004, 0, { s: false }); cm.rotation.x = -PI / 2; cm.receiveShadow = true; }
  /* aro: poste, brazo, tablero de vidrio con marco, aro naranja y red que se deforma */
  const AZP = STD('#33485a', { roughness: .45, metalness: .5 }), RIM = STD('#ff5a2a', { roughness: .35, metalness: .45 });
  en(SC, Cy(.09, .11, 3.9, 16), AZP, 0, 1.95, -7.35); barra(SC, [0, 3.55, -7.35], [0, 3.55, -6.05], .06, AZP);
  const TAB = new THREE.Group(); TAB.position.set(0, 3.6, -6.0); SC.add(TAB);
  { en(TAB, B(1.8, 1.05, .04), STD('#cfe6f4', { roughness: .05, metalness: .2, transparent: true, opacity: .42 }), 0, 0, 0); for (const [w, h, x, y] of [[1.84, .05, 0, .53], [1.84, .05, 0, -.53], [.05, 1.1, .92, 0], [.05, 1.1, -.92, 0]]) en(TAB, B(w, h, .06), STD('#d8dde2', { metalness: .6, roughness: .3 }), x, y, 0);
    const cu = P3D.pantalla(512, 300); cu.dib('q', g => { g.clearRect(0, 0, 512, 300); g.strokeStyle = '#C8102E'; g.lineWidth = 14; g.strokeRect(7, 7, 498, 286); g.strokeRect(170, 150, 172, 130); }); const q = en(TAB, new THREE.PlaneGeometry(1.8, 1.05), STD('#ffffff', { map: cu.tex, transparent: true, roughness: .4 }), 0, 0, .024, { s: false }); }
  const ARO = new THREE.Vector3(0, 3.05, -5.55);
  { const r = en(SC, new THREE.TorusGeometry(.23, .017, 10, 36), RIM, ARO.x, ARO.y, ARO.z); r.rotation.x = PI / 2; en(SC, B(.1, .05, .22), RIM, 0, 3.05, -5.87); }
  const redT = P3D.pantalla(256, 128); redT.dib('r', g => { g.clearRect(0, 0, 256, 128); g.strokeStyle = '#ffffff'; g.lineWidth = 5; for (let i = -8; i < 16; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 128, 128); g.stroke(); g.beginPath(); g.moveTo(i * 32 + 128, 0); g.lineTo(i * 32, 128); g.stroke(); } });
  const redG = new THREE.CylinderGeometry(.23, .14, .43, 24, 6, true); redG.translate(0, -.215, 0); const RED0 = Float32Array.from(redG.attributes.position.array);
  const RED = en(SC, redG, STD('#ffffff', { map: redT.tex, transparent: true, alphaTest: .35, side: THREE.DoubleSide, roughness: .8 }), ARO.x, ARO.y - .01, ARO.z, { s: true });
  /* balón con costuras */
  const balT = P3D.pantalla(512, 256); balT.dib('b', g => { g.fillStyle = '#e06a26'; g.fillRect(0, 0, 512, 256); const r = P3D.azar(3); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(110,40,10,${r() * .14})`; g.fillRect(r() * 512, r() * 256, 2, 2); } g.strokeStyle = '#26120a'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 128); g.lineTo(512, 128); g.stroke(); [128, 384].forEach(x => { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); }); g.beginPath(); for (let x = 0; x <= 512; x += 4) g.lineTo(x, 128 + 92 * Math.sin(x / 512 * PI * 2) * Math.cos(x / 512 * PI * 2) * 1.6); g.stroke(); });
  const BAL = en(sc, new THREE.SphereGeometry(.12, 32, 22), STD('#ffffff', { map: balT.tex, roughness: .62 }), 0, 1, 0);
  /* marcador con reloj */
  const MAR = new THREE.Group(); MAR.position.set(-5.4, 0, -7.7); MAR.rotation.y = .45; SC.add(MAR); en(MAR, B(.16, 2.9, .16), AZP, 0, 1.45, -.05); en(MAR, B(2.3, 1.25, .2), STD('#2a3140', { roughness: .5, metalness: .3 }), 0, 3.4, 0);
  const marP = P3D.pantalla(512, 256); let marK = '';
  const marcador = (loc, vis, reloj) => { const k = loc + vis + reloj; if (k === marK) return; marK = k; marP.dib(k, g => { g.fillStyle = '#141820'; g.fillRect(0, 0, 512, 256); g.font = '700 30px Poppins'; g.fillStyle = '#e8eef8'; g.textAlign = 'center'; g.fillText('LOCAL', 110, 48); g.fillText('VISITA', 402, 48); g.font = '700 96px Poppins'; g.fillStyle = '#ffb43a'; g.shadowColor = '#ff9a1a'; g.shadowBlur = 16; g.fillText(loc, 110, 150); g.fillText(vis, 402, 150); g.fillStyle = reloj === '0:00' ? '#ff3a2a' : '#ff6a4a'; g.shadowColor = '#ff3020'; g.font = '700 80px Poppins'; g.fillText(reloj, 256, 232); }); };
  marcador('58', '59', '0:03'); { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.05), new THREE.MeshBasicMaterial({ map: marP.tex, toneMapped: false })); m.position.set(0, 3.4, .105); MAR.add(m); }
  /* malla perimetral de eslabones con postes */
  const malT = P3D.pantalla(128, 128); malT.dib('m', g => { g.clearRect(0, 0, 128, 128); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 64); g.lineTo(64, 0); g.lineTo(128, 64); g.lineTo(64, 128); g.closePath(); g.stroke(); });
  const malla = (x0, z0, x1, z1, h = 3.8) => { const L = Math.hypot(x1 - x0, z1 - z0), t = malT.tex.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(L / .5, h / .5); t.needsUpdate = true;
    const m = en(SC, new THREE.PlaneGeometry(L, h), STD('#3e4c52', { map: t, alphaMap: t, transparent: true, alphaTest: .02, depthWrite: false, side: THREE.DoubleSide, metalness: .6, roughness: .4 }), (x0 + x1) / 2, h / 2, (z0 + z1) / 2, { s: false }); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
    const n = Math.round(L / 3); for (let k = 0; k <= n; k++) en(SC, Cy(.045, .045, h + .1, 8), AZP, lp(x0, x1, k / n), h / 2, lp(z0, z1, k / n)); barra(SC, [x0, h, z0], [x1, h, z1], .035, AZP); };
  malla(-9.4, -9.2, 9.4, -9.2); malla(-9.4, -9.2, -9.4, 9); malla(9.4, -9.2, 9.4, 9); malla(-9.4, 9, -2, 9); malla(2, 9, 9.4, 9);
  /* banco con morral y botellas */
  { const g = new THREE.Group(); g.position.set(6.4, 0, -2.2); g.rotation.y = -PI / 2; SC.add(g); en(g, B(2.6, .07, .42), STD('#ffffff', { map: tMadera('#c98a4b', '#7a4a24', 9), roughness: .7 }), 0, .45, 0); [-1.1, 1.1].forEach(x => en(g, B(.08, .45, .38), AZP, x, .22, 0));
    en(g, B(.5, .3, .25), STD('#2b9aa0', { roughness: .8 }), -.6, .64, 0); [[.3, '#5ec8f0'], [.48, '#ff8a3a']].forEach(([x, c]) => en(g, Cy(.04, .04, .22, 12), STD(c, { roughness: .25, transparent: true, opacity: .85 }), x, .6, .05)); }
  /* el colegio detrás del aro: tres pisos, ventanas con reflejo del cielo y reloj */
  { const fa = lien(1024, 512, g => { g.fillStyle = '#e3e8ea'; g.fillRect(0, 0, 1024, 512); const ph = 512 / 3, cw = 1024 / 10; for (let p = 0; p < 3; p++) { g.fillStyle = 'rgba(120,80,40,.12)'; g.fillRect(0, p * ph + ph - 10, 1024, 10);
      for (let c = 0; c < 10; c++) { const x = c * cw + cw * .18, y = p * ph + ph * .2, w = cw * .64, h = ph * .58, gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#dff3ff'); gr.addColorStop(.45, '#8cc7ee'); gr.addColorStop(1, '#4f86b8'); g.fillStyle = '#5d7c93'; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = gr; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(x + w * .15, y + h); g.lineTo(x + w * .45, y); g.lineTo(x + w * .6, y); g.lineTo(x + w * .3, y + h); g.fill(); g.fillStyle = '#5d7c93'; g.fillRect(x + w / 2 - 3, y, 6, h); } } }, 3, 1);
    const mu = STD('#d8dfe3', { roughness: .9 }), ed = en(SC, B(30, 10.5, 5), [mu, mu, STD('#8a6a5a'), mu, STD('#ffffff', { map: fa, roughness: .6 }), mu], 0, 5.25, -20.5); en(SC, B(30.6, .35, 5.6), STD('#7a5a4c', { roughness: .8 }), 0, 10.67, -20.5);
    relojC(SC, 0, 9.2, -17.9, .9, '#1f2a44').hora(5 * 60 + 10); en(SC, Cy(1.2, 1.2, 1.8, 18), STD('#8fb4d6', { metalness: .4, roughness: .4 }), 9, 11.7, -20); }
  /* casas de colores, postes y cables detrás de Antonella (se ven en su primer plano) */
  { const r = P3D.azar(77), cols = ['#9fbfd0', '#e8cf9a', '#d9a090', '#b9cfa0', '#d8c0cc', '#d9b48a'];
    for (let i = 0; i < 9; i++) { const x = -20 + i * 5 + r() * 1.2, w = 4.2 + r(), h = 3.2 + r() * 2.6, z = 19.5 + r() * 2, g = new THREE.Group(); g.position.set(x, 0, z); SC.add(g); const q = txSu(cols[i % 6], 200 + i, 3000, '90,70,50', '255,250,235'); q.repeat.set(2, 2);
      en(g, B(w, h, 4), STD('#ffffff', { map: q, roughness: .9 }), 0, h / 2, 0); const te = en(g, new THREE.CylinderGeometry(.01, 2.6, 1.2, 4, 1), STD('#b9553b', { roughness: .8 }), 0, h + .6, 0); te.rotation.y = PI / 4; te.scale.set(w / 3.6, 1, 1.15);
      [-1, 1].forEach(s => en(g, B(.8, 1, .05), STD('#5aa0d8', { roughness: .15, metalness: .3 }), s * w * .25, h * .55, -2.03)); en(g, B(.9, 1.7, .05), STD('#7a4a2a', { roughness: .7 }), 0, .85, -2.03); }
    const PX = [-22, -11, 0, 11, 22]; PX.forEach(x => { en(SC, Cy(.13, .17, 9, 10), STD('#8d8f94', { roughness: .9 }), x, 4.5, 14.5); en(SC, B(2.4, .12, .12), STD('#6b6e74'), x, 8.3, 14.5); en(SC, B(1.6, .1, .1), STD('#6b6e74'), x, 7.6, 14.5); });
    const CAB = STD('#22262e', { roughness: .6 }); for (const [dx, y] of [[-1.1, 8.36], [0, 8.36], [1.1, 8.36], [-.7, 7.65], [.7, 7.65]]) for (let i = 0; i < PX.length - 1; i++) { const a = new THREE.Vector3(PX[i] + dx, y, 14.5), b = new THREE.Vector3(PX[i + 1] + dx, y, 14.5), cu = new THREE.CatmullRomCurve3([a, new THREE.Vector3((a.x + b.x) / 2, y - .9, 14.5), b]); en(SC, new THREE.TubeGeometry(cu, 20, .02, 5), CAB, 0, 0, 0, { s: false }); } }
  /* árboles del motor alrededor */
  [[-12, 4, 1.25], [-13, -5, 1.15], [12.5, 2, 1.2], [13, -7, 1.3], [-6, 13, 1.3], [5, 13.5, 1.15], [11, 12, 1.35], [-12.5, 11, 1.1], [17, -13, 1.4], [-18, -13, 1.3]].forEach(a => P3D.arbol(P, ...a));
  /* la paloma del tablero (modelo del motor) */
  const PAL = P3D.ani.paloma(); sc.add(PAL.raiz);
