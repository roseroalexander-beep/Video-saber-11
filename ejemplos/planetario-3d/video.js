/* =====================================================================
   Video 03 · Reto 3 · Pregunta 3 · Porcentaje ocupado del sector C (Planetario de Medellín)
   Rehecho el 5-dic-2026 con las reglas nuevas: Película 3D, atmósfera «noche», guion de rodaje (rodaje.md),
   reparto fijo con pelo, película sin recuadro, zona de arriba del mismo momento del día, arcos de pincel en las esquinas.
   Audio: el del video anterior (voz ya mezclada; final.sh con MIX_SIN_COLCHON=1). Respuesta D (80 %).
   Piezas reutilizables: cúpula con cielo de la función, proyector de estrellas, público sentado con InstancedMesh (156 personas con pelo),
   anillos de luz por silla (todo / parte / vacías), contorno del sector, consola con pantalla que cambia (tabla, cuentas, informe), texto proyectado.
   ===================================================================== */
const ATM = 'noche', ZA = P3D.zona(ATM);
const VIDEO = { dur: 118.9, css: ZA.css };
SENTS[3].es = 'Se habilitaron 200 sillas en 3 sectores:';
SENTS[9].es = 'A, 20 %; B, 25 %; C, 78 %; y D, 80 %.';
SENTS[27].es = '156 ocupadas de 200, y anuncia que el sector C estuvo al 78 %.';
SENTS[34].es = 'usó el total de las 200 sillas.';
const EN = ['Percentage of the section or of the total?:', 'the typical mistake is always dividing by the table total, even when the question is only about one part.',
  'At the Medellín Planetarium, Maritza runs the night show under the dome.', '200 seats were set up in 3 sections:',
  'in section A, 80 seats, and 60 were filled; in section B, 70, and 56 were filled; and in section C, 50 seats, and 40 were filled.', 'In total, 156 people.', 'The question:',
  'what percentage of the seats set up in section C was filled?', 'The options are:', 'A, 20%; B, 25%; C, 78%; and D, 80%.', 'Pause and try it.', 'Step 1:', 'the whole is what section C had:',
  '50 seats set up.', 'The part is what was filled:', '40 seats.', 'Step 2:', 'we divide the part by the whole.', '40 divided by 50:', '0.8.', 'Step 3:', 'we multiply by 100.', '80%.', 'In the dome:',
  'out of every 10 seats in section C, 8 had someone watching the stars and 2 were empty.', 'In total, 10 empty seats out of 50.', 'But Brandon, the usher, looks at the total row:',
  '156 filled out of 200, and announces that section C was at 78%.', 'That number mixes the 3 sections:', "it's the occupancy of the whole planetarium.",
  'And section C, tied with B as the fullest, ends up in the report below its true 80%.', 'The answer is D:', '80%.', "C, 78, is Brandon's mistake:", 'he used the total of the 200 seats.',
  'A, 20%, is what was left empty:', '10 out of 50.', 'And B, 25%, compares the 10 empty seats with the 40 filled ones:', 'it takes the wrong whole.', 'What topic do you want to see solved?',
  'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 math study material.'];
if (EN.length !== SENTS.length) throw new Error('EN ' + EN.length + ' ≠ SENTS ' + SENTS.length);
const { clamp: cl, lerp: lp, ease } = P3D;
const SN = i => SENTS[i], tw = (p, a = 0) => palabra(p, a);
/* tiempos de la voz (rodaje.md) */
const tPl = SN(2).t0, tNoche = tw('noche', tPl), tCup = tw('cupula', tPl), tHab = SN(3).t0, tTres = tw('tres', tHab), tSA = SN(4).t0;
const tA80 = tw('ochenta', tSA), tA60 = tw('sesenta', tSA), tB = tw('b', tA60), tB70 = tw('setenta', tSA), tB56 = tw('cincuenta', tB70), tC = tw('c', tB56 + 1), tC50 = tw('cincuenta', tC), tC40 = tw('cuarenta', tC50);
const tTot = SN(5).t0, tT156 = tw('ciento', tTot), tPreg = SN(6).t0, tOpc = SN(8).t0, tO = secuencia(['veinte', 'veinticinco', 'setenta', 'ochenta'], SN(9).t0);
const tP0 = SN(10).t0, tP1 = SN(10).t1, tPaso1 = SN(11).t0, tTodo = tw('todo', SN(12).t0), t50 = tw('cincuenta', SN(13).t0), tParte = tw('parte', SN(14).t0), t40 = tw('cuarenta', SN(15).t0);
const tPaso2 = SN(16).t0, tDiv = tw('cuarenta', SN(18).t0), t08 = tw('cero', SN(19).t0), tPaso3 = SN(20).t0, tX100 = tw('cien', SN(21).t0), t80 = tw('ochenta', SN(22).t0);
const tCup2 = SN(23).t0, tCada = tw('cada', tCup2), tOcho = tw('ocho', tCada), tDos = tw('dos', tOcho), tVac = SN(25).t0, tDiez = tw('diez', tVac);
const tBra = SN(26).t0, tFila = tw('fila', tBra), t156 = SN(27).t0, tAnun = tw('anuncia', t156), t78 = tw('setenta', tAnun), tMez = SN(28).t0, tMezW = tw('mezcla', tMez), tTodoP = SN(29).t0;
const tInf = SN(30).t0, tEmp = tw('empato', tInf), tInfW = tw('informe', tInf), tVerd = tw('ochenta', tInf);
const tResp = SN(31).t0, tD = tw('de', tResp + .5), tDe80 = SN(32).t0, tCe = SN(33).t0, tErrB = tw('error', tCe), tA = SN(35).t0, tVacio = tw('vacio', tA), tBe = SN(37).t0, tComp = tw('compara', tBe), tOut = SN(39).t0;
const mtime = congelar(tP0, tP1);                    // la película se congela en la pausa

boot(VIDEO);
const { BG, Z, MV } = buildStage(ZA.fondo);          // fondo de arriba: azul noche (continúa el cielo de la película)
P3D.decorarZona(BG, ATM);                            // trazos de grafito y estrellas
MV.style.display = 'none';
window.ESPERAR = window.ESPERAR || [];
let peli = null, fotoPortada = null;

/* viñeta roja del error (cámara lenta del anuncio de Brandon) */
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 52%,rgba(200,16,46,.62) 100%)' }, document.getElementById('movieW'));
CUSTOM.push(t => { vin.style.opacity = Math.max(cl((t - tAnun) / .3) * (1 - cl((t - tMez) / .4)), cl((t - tMezW) / .3) * (1 - cl((t - tInf) / .4)) * .55).toFixed(3); });

/* ============================== película 3D ============================== */
const armado = (async () => {
  await P3D.fuentes();
  const P = P3D.crearPelicula(document.getElementById('movieW'), { atm: ATM });
  const THREE = P.THREE, sc = P.sc, STD = P3D.STD, rnd = P3D.azar(7);
  const hemi = sc.children.find(o => o.isHemisphereLight), rel = sc.children.find(o => o.isDirectionalLight && o !== P.sol && o !== P.cara);
  const LUZ = { sol: P.sol.intensity, hemi: hemi.intensity, rel: rel.intensity };
  const lienzo = (w, hh, fn, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(...rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const basic = (op) => new THREE.MeshBasicMaterial(Object.assign({ toneMapped: false }, op));

  /* ---------------------------- exterior: el planetario de noche ---------------------------- */
  const PZ = -16;                                     // centro del edificio
  P3D.suelo(P);
  const losas = lienzo(256, 256, (g, w, hh) => { g.fillStyle = '#4b4741'; g.fillRect(0, 0, w, hh); for (let y = 0; y < hh; y += 64) for (let x = 0; x < w; x += 64) { const v = 92 + rnd() * 26; g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; g.fillRect(x + 2, y + 2, 60, 60); } }, [22, 22]);
  const charcos = P.tex.charcos.clone(); charcos.repeat.set(5, 5); charcos.needsUpdate = true;
  P.M(new THREE.CircleGeometry(34, 64), STD('#ffffff', { map: losas, roughnessMap: charcos, roughness: .95, metalness: .08 }), 0, .015, -4, false).rotation.x = -Math.PI / 2;   // plaza mojada que refleja
  const estuco = P.tex.estuco;
  P.M(new THREE.CylinderGeometry(10, 10.3, 5.2, 72), STD('#d3cdc0', { map: estuco }), 0, 2.6, PZ);
  P.M(new THREE.CylinderGeometry(10.65, 10.65, .4, 72), STD('#b9b2a5', { roughness: .6 }), 0, 5.35, PZ);
  const vidrio = STD('#1a2230', { emissive: '#ffcf8a', emissiveIntensity: .75, roughness: .15, metalness: .3 });
  for (let k = 0; k < 36; k++) { const a = k / 36 * Math.PI * 2; if (Math.cos(a) < -.2) continue; const m = P.M(new THREE.BoxGeometry(.85, 2.3, .12), vidrio, 10.33 * Math.sin(a), 2.35, PZ + 10.33 * Math.cos(a), false); m.rotation.y = a; }
  P.M(new THREE.SphereGeometry(9.7, 72, 36, 0, Math.PI * 2, 0, Math.PI / 2), STD('#e6ecf2', { roughness: .32, metalness: .25, emissive: '#5b7bb8', emissiveIntensity: .16 }), 0, 5.5, PZ);
  P.M(new THREE.SphereGeometry(.35, 16, 12), STD('#ff3b3b', { emissive: '#ff2a2a', emissiveIntensity: 2.5 }), 0, 15.3, PZ, false);   // baliza roja en la cima
  for (const sx of [-7.5, 7.5]) { const s = new THREE.SpotLight('#cfe0ff', 240, 45, .5, .75, 1.6); s.position.set(sx, .5, PZ + 13); s.target.position.set(sx * .25, 11, PZ); sc.add(s, s.target);
    P.M(new THREE.CylinderGeometry(.22, .28, .4, 14), STD('#22201d', { metalness: .6, roughness: .4 }), sx, .2, PZ + 13); }
  // pórtico de entrada, puertas de vidrio encendidas y aviso
  P.M(new THREE.BoxGeometry(8.4, 3.5, 3), STD('#cbc4b8', { map: estuco }), 0, 1.75, PZ + 10.9);
  P.M(new THREE.BoxGeometry(10.5, .28, 4.6), STD('#8d877c', { roughness: .6 }), 0, 3.62, PZ + 11.4);
  P.M(new THREE.BoxGeometry(5.2, 2.55, .1), STD('#20160c', { emissive: '#ffcf8a', emissiveIntensity: .85, roughness: .1 }), 0, 1.28, PZ + 12.42, false);
  { const tx = P3D.texto('PLANETARIO DE MEDELLÍN', 1024, 96, '#10161f', '#ffe3b0', 62), em = P3D.texto('PLANETARIO DE MEDELLÍN', 1024, 96, '#000000', '#ffcf7a', 62);
    P.M(new THREE.BoxGeometry(8, .62, .08), [STD('#10161f'), STD('#10161f'), STD('#10161f'), STD('#10161f'), STD('#ffffff', { map: tx, emissive: '#ffffff', emissiveMap: em, emissiveIntensity: .9 }), STD('#10161f')], 0, 3.0, PZ + 12.43, false); }
  const luzPuerta = new THREE.PointLight('#ffc27a', 5, 12, 2); luzPuerta.position.set(0, 2.2, PZ + 14.2); sc.add(luzPuerta);
  // banderola de la función (se despliega en «noche»)
  P.M(new THREE.CylinderGeometry(.06, .07, 5.6, 10), STD('#22201d', { metalness: .6, roughness: .45 }), 5.4, 2.8, PZ + 15, true);
  const banG = new THREE.PlaneGeometry(1.5, 3.3); banG.translate(0, -1.65, 0);
  const banTx = lienzo(300, 660, (g, w, hh) => { const gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#1d2c5e'); gr.addColorStop(1, '#0d1430'); g.fillStyle = gr; g.fillRect(0, 0, w, hh);
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(230,235,255,${.3 + rnd() * .6})`; g.beginPath(); g.arc(rnd() * w, rnd() * hh, rnd() * 1.6 + .4, 0, 7); g.fill(); }
    g.fillStyle = '#C8102E'; g.fillRect(0, 0, w, 16); g.fillStyle = '#E7C99F'; g.textAlign = 'center'; g.font = '700 54px Poppins'; g.fillText('FUNCIÓN', w / 2, 130); g.fillText('DE LA', w / 2, 196); g.fillText('NOCHE', w / 2, 262);
    g.fillStyle = '#4cc3cf'; g.font = '700 46px Poppins'; g.fillText('7:00 p. m.', w / 2, 360); g.strokeStyle = '#E7C99F'; g.lineWidth = 3; g.beginPath(); g.arc(w / 2, 500, 70, 0, 7); g.stroke();
    g.beginPath(); g.ellipse(w / 2, 500, 110, 24, -.3, 0, 7); g.stroke(); });
  const banM = new THREE.Mesh(banG, STD('#ffffff', { map: banTx, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: banTx, emissiveIntensity: .25 })); banM.position.set(4.7, 5.3, PZ + 15); banM.castShadow = true; sc.add(banM);
  for (const [x, z] of [[-4.6, -1.5], [4.6, -1.5]]) P3D.poste(P, x, z);
  [[-15, PZ + 5, 1.5], [15, PZ + 6, 1.4], [-19, PZ + 15, 1.3], [18, PZ + 17, 1.6], [-12, PZ - 6, 1.6], [13, PZ - 5, 1.5], [-16, 6, 1.2], [17, 5, 1.3]].forEach(a => P3D.arbol(P, ...a));
  // luces de las laderas de Medellín (siguen a la cámara con lo lejano)
  { const g = new THREE.BufferGeometry(), p = [], c = []; for (let i = 0; i < 2600; i++) { const x = -160 + rnd() * 320, y = .4 + Math.pow(rnd(), 1.7) * 12, z = -57 - rnd() * 6; p.push(x, y, z);
      const col = new THREE.Color(rnd() < .78 ? '#ffc27a' : rnd() < .5 ? '#fff1d6' : '#bcd6ff'); c.push(col.r, col.g, col.b); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    P.lejos.add(new THREE.Points(g, new THREE.PointsMaterial({ size: .5, vertexColors: true, fog: false, transparent: true, opacity: .95 }))); }

  /* ---------------------------- sala bajo la cúpula (lejos del exterior) ---------------------------- */
  const IX = 400, I = (x, y, z) => [IX + x, y, z];
  P.M(new THREE.CircleGeometry(16, 64), STD('#1c1e2a', { roughness: .95 }), IX, .01, 0, false).rotation.x = -Math.PI / 2;
  P.M(new THREE.CylinderGeometry(16, 16, 2.6, 72, 1, true), STD('#151823', { side: THREE.BackSide, roughness: .9 }), IX, 1.3, 0, false);
  // cielo de la función: estrellas, Vía Láctea, constelaciones y el horizonte de Medellín en el borde
  const cieloTx = lienzo(2048, 1024, (g, w, hh) => { const gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#03050c'); gr.addColorStop(.7, '#0a1226'); gr.addColorStop(1, '#1a2a52'); g.fillStyle = gr; g.fillRect(0, 0, w, hh);
    g.save(); g.filter = 'blur(26px)'; for (let i = 0; i < 90; i++) { const x = i / 90 * w, y = hh * (.35 + .25 * Math.sin(i / 90 * Math.PI * 2)) + (rnd() - .5) * 90; g.fillStyle = `rgba(${150 + rnd() * 60},${150 + rnd() * 50},${210 + rnd() * 40},.10)`; g.beginPath(); g.ellipse(x, y, 90, 50, 0, 0, 7); g.fill(); } g.restore();
    for (let i = 0; i < 4200; i++) { const x = rnd() * w, y = Math.pow(rnd(), .8) * hh * .93, r = rnd() < .97 ? .5 + rnd() * 1.1 : 1.8 + rnd() * 1.6; g.fillStyle = `rgba(${225 + rnd() * 30},${225 + rnd() * 30},255,${.35 + rnd() * .65})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.fillStyle = '#05070c'; g.beginPath(); g.moveTo(0, hh); for (let x = 0; x <= w; x += 8) g.lineTo(x, hh - 46 - 28 * Math.sin(x * .006) - 18 * Math.sin(x * .021 + 1) - 8 * Math.sin(x * .07)); g.lineTo(w, hh); g.fill();
    for (let i = 0; i < 700; i++) { const x = rnd() * w, y = hh - rnd() * 52; g.fillStyle = `rgba(255,${190 + rnd() * 50},${110 + rnd() * 60},${.5 + rnd() * .5})`; g.fillRect(x, y, 2, 2); } });
  const cup = new THREE.Group(); cup.position.set(IX, 2.6, 0); sc.add(cup);
  cup.add(new THREE.Mesh(new THREE.SphereGeometry(16, 72, 36, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: cieloTx, side: THREE.BackSide, fog: false })));
  const sph = (az, el, r = 15.6) => { const a = az * Math.PI / 180, e = el * Math.PI / 180; return new THREE.Vector3(r * Math.cos(e) * Math.sin(a), r * Math.sin(e), r * Math.cos(e) * Math.cos(a)); };
  const constel = [[[172, 38], [178, 44], [186, 41], [181, 33], [175, 27], [188, 26], [181, 33]], [[205, 52], [212, 57], [219, 55], [224, 50], [216, 46], [212, 57]], [[150, 30], [156, 34], [161, 31], [166, 35], [171, 33]]].map(L => {
    const g = new THREE.BufferGeometry().setFromPoints(L.map(([a, e]) => sph(a, e))); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: '#E7C99F', transparent: true, opacity: .9, fog: false, toneMapped: false })); cup.add(l); return l; });
  const saturno = new THREE.Sprite(new THREE.SpriteMaterial({ fog: false, transparent: true, depthWrite: false, map: lienzo(256, 128, (g) => { g.fillStyle = '#e9cf9a'; g.beginPath(); g.arc(128, 64, 34, 0, 7); g.fill();
    g.strokeStyle = '#f3e2bb'; g.lineWidth = 7; g.beginPath(); g.ellipse(128, 64, 92, 20, -.18, 0, 7); g.stroke(); g.fillStyle = 'rgba(120,80,40,.35)'; g.fillRect(94, 56, 68, 8); }) })); saturno.scale.set(2.2, 1.1, 1); cup.add(saturno);
  // proyector de estrellas en el centro
  P.M(new THREE.CylinderGeometry(.45, .7, 1.2, 20), STD('#20232c', { metalness: .6, roughness: .4 }), IX, .6, 0);
  const proy = new THREE.Group(); proy.position.set(IX, 1.75, 0); sc.add(proy);
  const pTx = lienzo(256, 128, (g, w, hh) => { g.fillStyle = '#0c0e14'; g.fillRect(0, 0, w, hh); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,240,200,${.5 + rnd() * .5})`; g.fillRect(rnd() * w, rnd() * hh, 2, 2); } });
  const eje = new THREE.Group(); eje.rotation.z = .55; proy.add(eje);
  eje.add(new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, 2.6, 12), STD('#3a3f4c', { metalness: .7, roughness: .35 })));
  for (const sy of [-1.3, 1.3]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.48, 24, 16), STD('#1a1d24', { map: pTx, emissive: '#ffffff', emissiveMap: pTx, emissiveIntensity: 1.2, metalness: .5, roughness: .3 })); b.position.y = sy; eje.add(b); }
  // texto proyectado en la cúpula (el «cartel» que anuncia Brandon)
  const proyC = document.createElement('canvas'); proyC.width = 1600; proyC.height = 256; const proyT = new THREE.CanvasTexture(proyC); proyT.colorSpace = THREE.SRGBColorSpace;
  const anuncio = new THREE.Sprite(new THREE.SpriteMaterial({ map: proyT, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); anuncio.scale.set(15, 2.4, 1); anuncio.position.set(IX + 3.1, 7.4, -7.8); sc.add(anuncio);
  let anuncioK = '';
  const ponAnuncio = (txt, col) => { const k = txt + col; if (k === anuncioK) return; anuncioK = k; const g = proyC.getContext('2d'); g.clearRect(0, 0, 1600, 256); proyT.needsUpdate = true; if (!txt) return;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 132px Poppins'; g.shadowColor = col; g.shadowBlur = 30; g.fillStyle = col; g.fillText(txt, 800, 134); g.shadowBlur = 0; g.fillText(txt, 800, 134); proyT.needsUpdate = true; };
  // sillas y público: tres sectores en arcos alrededor del proyector (todos miran al centro y a la cúpula)
  const RR = [8, 8.95, 9.9, 10.85, 11.8], DPH = .62 / 9.9, SEC = [{ n: 'A', f0: 189, k: 16 }, { n: 'B', f0: 255.6, k: 14 }, { n: 'C', f0: 315, k: 10 }];
  const VAC = { A: [[1, 6, 10, 14], [3, 7, 12, 15], [0, 5, 9, 13], [2, 8, 11, 15], [4, 6, 10, 13]], B: [[2, 7, 11], [0, 5, 10], [3, 8, 12], [1, 6, 13], [4, 9]], C: [[2, 7], [0, 5], [4, 9], [1, 6], [3, 8]] };
  const silla = []; SEC.forEach((s, si) => RR.forEach((R, r) => { for (let k = 0; k < s.k; k++) { const f = (s.f0 * Math.PI / 180) + (k + .5) * DPH;
    silla.push({ s: s.n, si, r, k, x: IX + R * Math.cos(f), z: R * Math.sin(f), rot: Math.atan2(-Math.cos(f), -Math.sin(f)), oc: !VAC[s.n][r].includes(k) }); } }));
  const nS = silla.length, base = silla.map(p => new THREE.Matrix4().compose(new THREE.Vector3(p.x, 0, p.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, p.rot, 0)), new THREE.Vector3(1, 1, 1)));
  const loc = (x, y, z, rx = 0, sx = 1, sy = 1, sz = 1, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, 0, rz)), new THREE.Vector3(sx, sy, sz));
  const inst = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = false; m.frustumCulled = false;   // sus matrices cambian: sin recorte por la esfera de la primera vez
    m.receiveShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); sc.add(m); return m; };
  const tapiz = STD('#9a1d2e', { roughness: .7 });
  const partesSilla = [[new THREE.BoxGeometry(.46, .1, .44), loc(0, .42, 0)], [new THREE.BoxGeometry(.46, .62, .07), loc(0, .72, -.25, -.38)], [new THREE.CylinderGeometry(.045, .06, .37, 8), loc(0, .19, 0)]].map(([g, l]) => {
    const m = inst(g, tapiz, nS); for (let i = 0; i < nS; i++) m.setMatrixAt(i, base[i].clone().multiply(l)); m.instanceMatrix.needsUpdate = true; return m; });
  const anillo = inst(new THREE.RingGeometry(.38, .5, 32).rotateX(-Math.PI / 2).translate(0, .025, 0), basic({ color: '#ffffff' }), nS); anillo.receiveShadow = false;
  for (let i = 0; i < nS; i++) anillo.setColorAt(i, new THREE.Color('#ffd15a'));   // el color por instancia existe desde el primer cuadro
  const gente = silla.map((p, i) => i).filter(i => silla[i].oc), nG = gente.length;   // 156
  const PIEL = ['#f1c9a5', '#d9a27a', '#c68b5e', '#9a6440', '#6b4328'], PELO = ['#1c1412', '#4a2c20', '#7a4a2c', '#d2a65a', '#1c1412', '#4a2c20'],
    CAMI = ['#3d5a80', '#7aa5c2', '#c2593f', '#2b3340', '#b98aa6', '#5e548e', '#2a9d8f', '#c9a74e', '#d08a4f', '#6d597a', '#9c5566', '#457b9d', '#8fa6a0', '#7a3b3b'];
  const blanco = STD('#ffffff', { roughness: .8 }), pelo = STD('#ffffff', { roughness: .45 });
  const partes = [[new THREE.BoxGeometry(.36, .13, .44), loc(0, .53, .13), 'pan'], [new THREE.BoxGeometry(.3, .44, .12), loc(0, .27, .37), 'pan'], [new THREE.CapsuleGeometry(.17, .36, 4, 10), loc(0, .86, -.13, -.38, 1.28, 1, .8), 'cam'], [new THREE.CapsuleGeometry(.062, .36, 4, 8), loc(-.25, .84, -.06, -.25, 1, 1, 1, -.08), 'cam'], [new THREE.CapsuleGeometry(.062, .36, 4, 8), loc(.25, .84, -.06, -.25, 1, 1, 1, .08), 'cam'], [new THREE.CylinderGeometry(.055, .06, .12, 10), loc(0, 1.15, -.24, -.4), 'piel'],
    [new THREE.SphereGeometry(.115, 16, 12), loc(0, 1.29, -.29, -.5), 'piel'], [new THREE.SphereGeometry(.128, 16, 10, 0, Math.PI * 2, 0, Math.PI * .56), loc(0, 1.3, -.31, -.95), 'pelo']].map(([g, l, k]) => {
    const m = inst(g, k === 'pelo' ? pelo : blanco, nG); m.castShadow = true;
    gente.forEach((si, j) => { const r = P3D.azar(si * 31 + 7); r(); m.setColorAt(j, new THREE.Color(k === 'pan' ? ['#23262e', '#2f3440', '#3a3026', '#1c1f26'][si % 4] : k === 'cam' ? CAMI[Math.floor(r() * CAMI.length)] : k === 'piel' ? PIEL[Math.floor(r() * 5)] : PELO[Math.floor(r() * 999) % PELO.length])); });
    m.instanceColor.needsUpdate = true; return { m, l }; });
  // orden de llegada: cada sector se llena cuando la voz dice cuántas personas se sentaron
  const llega = gente.map(si => { const p = silla[si], t0 = p.s === 'A' ? tA60 - .35 : p.s === 'B' ? tB56 - .2 : tC40 - .25, n = p.s === 'A' ? 60 : p.s === 'B' ? 56 : 40;
    const orden = gente.filter(j => silla[j].s === p.s).indexOf(si); return t0 + orden / n * .9; });
  const S = new THREE.Matrix4(), Mt = new THREE.Matrix4(), CERO = new THREE.Matrix4().makeScale(0, 0, 0);
  function publico(t) { gente.forEach((si, j) => { const a = t - llega[j], k = a <= 0 ? 0 : a >= .45 ? 1 : 1 - Math.pow(1 - a / .45, 3) * Math.cos(a / .45 * 2.2);
      for (const { m, l } of partes) m.setMatrixAt(j, k <= 0 ? CERO : Mt.copy(base[si]).multiply(S.makeScale(k, k, k)).multiply(l)); });
    for (const { m } of partes) m.instanceMatrix.needsUpdate = true; }
  // anillos de luz bajo las sillas: dorado = todo, cian = parte, rojo = vacías / error
  const ORO = new THREE.Color('#ffd15a'), CIAN = new THREE.Color('#4cf0ff'), ROJO = new THREE.Color('#ff3046'), AL = new THREE.Matrix4();
  function anillos(t) { for (let i = 0; i < nS; i++) { const p = silla[i]; let c = null;
      if (p.s === 'C') {
        if (t >= tTodo && t < tPaso2) c = (t >= t40 && p.oc) ? CIAN : ORO;
        if (t >= tDos && t < tBra && !p.oc) c = ROJO;
        if (t >= tD && t < tA && p.oc) c = ORO;
        if (t >= tVacio && t < tOut) c = p.oc ? (t >= tComp ? CIAN : null) : ROJO; }
      if (t >= tMezW && t < tInf && p.oc) c = ROJO;
      const k = c ? .85 + .15 * Math.sin(t * 6 + i) : 0; anillo.setMatrixAt(i, c ? AL.copy(base[i]).multiply(S.makeScale(k, 1, k)) : CERO); if (c) anillo.setColorAt(i, c); }
    anillo.instanceMatrix.needsUpdate = true; if (anillo.instanceColor) anillo.instanceColor.needsUpdate = true; }
  // contorno dorado del sector C (el todo), que se dibuja en «todo»
  const borde = (() => { const pts = [], a0 = 315 * Math.PI / 180 - .02, a1 = a0 + 10 * DPH + .04, r0 = 7.45, r1 = 12.35, n = 24;
    for (let i = 0; i <= n; i++) { const a = lp(a0, a1, i / n); pts.push(new THREE.Vector3(IX + r0 * Math.cos(a), .05, r0 * Math.sin(a))); }
    for (let i = 0; i <= n; i++) { const a = lp(a1, a0, i / n); pts.push(new THREE.Vector3(IX + r1 * Math.cos(a), .05, r1 * Math.sin(a))); } pts.push(pts[0].clone());
    const cp = new THREE.CurvePath(); for (let i = 1; i < pts.length; i++) cp.add(new THREE.LineCurve3(pts[i - 1], pts[i]));
    const m = new THREE.Mesh(new THREE.TubeGeometry(cp, 400, .06, 6, false), basic({ color: '#ffd15a' })); sc.add(m); return m; })();
  const bordeN = borde.geometry.index.count;
  // letreros de los sectores, luces de pasillo y luces de la sala
  const letreros = SEC.map(s => { const f = (s.f0 * Math.PI / 180) + s.k * DPH / 2, sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: P3D.texto('SECTOR ' + s.n, 512, 160, '#0f4f58', '#ffe3b0', 92), transparent: true, fog: false }));
    sp.scale.set(2.1, .66, 1); sp.position.set(IX + 13.1 * Math.cos(f), 2.35, 13.1 * Math.sin(f)); sc.add(sp); return sp; });
  for (const fa of [247.8, 307.2]) for (let R = 7.6; R < 12.6; R += .62) { const f = fa * Math.PI / 180; P.M(new THREE.BoxGeometry(.12, .04, .22), STD('#2a1a0e', { emissive: '#ffb767', emissiveIntensity: 1.4 }), IX + R * Math.cos(f), .03, R * Math.sin(f), false).rotation.y = -f; }
  for (const [x, y, z] of [[0, 12, -7], [-8, 10, 1], [8, 10, 1]]) { const l = new THREE.PointLight('#6c88dc', 150, 32, 1.5); l.position.set(...I(x, y, z)); sc.add(l); }
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, l = new THREE.PointLight(k % 2 ? '#3b5bd0' : '#2f8f9f', 34, 13, 1.6); l.position.set(IX + 14.2 * Math.cos(a), 2.3, 14.2 * Math.sin(a)); sc.add(l); }
  { const m = new THREE.Mesh(new THREE.TorusGeometry(15.85, .06, 8, 160), basic({ color: '#5f86ff' })); m.rotation.x = Math.PI / 2; m.position.set(IX, 2.58, 0); sc.add(m); }   // luz de cornisa
  const lc = new THREE.PointLight('#ffc48a', 4.2, 8, 2); lc.position.set(...I(.4, 2.3, 3.6)); sc.add(lc);   // luz de cara para Maritza y Brandon (desde el lado de las sillas)
  // consola de Maritza con su pantalla (tabla, cuentas e informe)
  P.M(new THREE.BoxGeometry(3.2, .9, .9), STD('#1b1e27', { metalness: .5, roughness: .45 }), IX, .45, 5.4);
  P.M(new THREE.BoxGeometry(3.3, .06, 1.0), STD('#2a2e3a', { metalness: .4, roughness: .5 }), IX, .93, 5.4);
  const panC = document.createElement('canvas'); panC.width = 1024; panC.height = 580; const panT = new THREE.CanvasTexture(panC); panT.colorSpace = THREE.SRGBColorSpace;
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(1.32, .75), new THREE.MeshBasicMaterial({ map: panT })); pan.position.set(IX, 1.3, 5.08); pan.rotation.x = -.28; sc.add(pan);
  P.M(new THREE.BoxGeometry(1.42, .84, .05), STD('#0d0f14', { metalness: .5 }), IX, 1.3, 5.045, false).rotation.x = -.28;
  const lp1 = new THREE.PointLight('#a8dcff', 3.2, 3.2, 2); lp1.position.set(IX, 1.45, 5.7); sc.add(lp1);
  let panK = '';
  function pantalla(t) {
    const modo = t < tPaso2 ? 'tabla' : t < tPaso3 ? 'div' : t < tBra ? 'x100' : t < tInf ? 'total' : 'informe';
    const k = [modo, t >= tA60, t >= tB56, t >= tC40, t >= tT156, t >= tPreg, t >= tTodo, t >= t40, t >= tDiv, t >= t08, t >= tX100, t >= t80, t >= tFila, t >= t156 + .9, t >= tEmp, t >= tVerd, t >= tD].join();
    if (k === panK) return; panK = k; const g = panC.getContext('2d'), W = 1024, H = 580;
    g.fillStyle = '#07101c'; g.fillRect(0, 0, W, H); g.fillStyle = '#0f2033'; g.fillRect(0, 0, W, 64); g.fillStyle = '#E7C99F'; g.font = '700 34px Poppins'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText('OCUPACIÓN · FUNCIÓN DE LA NOCHE', 28, 33); g.fillStyle = '#C8102E'; g.fillRect(0, 62, W, 4);
    const tabla = (hiTot) => { const cx = [150, 470, 800], filas = [['A', 80, 60, t >= tA60], ['B', 70, 56, t >= tB56], ['C', 50, 40, t >= tC40], ['Total', 200, 156, t >= tT156]];
      g.textAlign = 'center'; g.font = '700 30px Poppins'; g.fillStyle = '#7fdbe4'; ['Sector', 'Habilitadas', 'Ocupadas'].forEach((s, i) => g.fillText(s, cx[i], 112));
      filas.forEach(([s, hb, oc, on], r) => { const y = 180 + r * 92, esC = s === 'C', esT = s === 'Total';
        if (esC && t >= tPreg && modo === 'tabla') { g.strokeStyle = '#4cc3cf'; g.lineWidth = 4; g.strokeRect(40, y - 38, W - 80, 76); }
        if (esT && hiTot) { g.fillStyle = 'rgba(200,16,46,.35)'; g.fillRect(40, y - 38, W - 80, 76); g.strokeStyle = '#ff4256'; g.lineWidth = 5; g.strokeRect(40, y - 38, W - 80, 76); }
        g.font = '700 44px Poppins'; g.fillStyle = esT ? '#E7C99F' : '#f2ede1'; g.fillText(s, cx[0], y);
        if (!on) return; g.fillStyle = esC && modo === 'tabla' && t >= tTodo ? '#ffd15a' : '#f2ede1'; g.fillText(hb, cx[1], y); g.fillStyle = esC && modo === 'tabla' && t >= t40 ? '#4cf0ff' : '#f2ede1'; g.fillText(oc, cx[2], y); }); };
    if (modo === 'tabla') tabla(false);
    if (modo === 'total') { tabla(t >= tFila); if (t >= t156 + .9) { g.fillStyle = '#ff4256'; g.font = '700 40px Poppins'; g.textAlign = 'center'; g.fillText('156 ÷ 200 = 78 %  → ¿sector C?', W / 2, 548); } }
    if (modo === 'div' || modo === 'x100') { g.textAlign = 'center'; g.fillStyle = '#7fdbe4'; g.font = '700 40px Poppins'; g.fillText('SECTOR C', W / 2, 130);
      if (modo === 'div') { if (t >= tDiv) { g.font = '700 120px Poppins'; g.fillStyle = '#4cf0ff'; g.fillText('40', 330, 300); g.fillStyle = '#f2ede1'; g.fillText('÷', 470, 300); g.fillStyle = '#ffd15a'; g.fillText('50', 610, 300); }
        if (t >= t08) { g.fillStyle = '#f2ede1'; g.font = '700 110px Poppins'; g.fillText('= 0,8', W / 2, 450); } }
      else { g.font = '700 110px Poppins'; g.fillStyle = '#f2ede1'; if (t >= tX100) g.fillText('0,8 × 100', W / 2, 290); if (t >= t80) { g.fillStyle = '#ffd15a'; g.fillText('= 80 %', W / 2, 440); } } }
    if (modo === 'informe') { g.textAlign = 'center'; g.fillStyle = '#7fdbe4'; g.font = '700 40px Poppins'; g.fillText('INFORME DE OCUPACIÓN', W / 2, 118);
      const bien = t >= tD, cVal = bien ? 80 : 78, bars = [['A', 75, '#4cc3cf'], ['B', 80, '#4cc3cf'], ['C', cVal, bien ? '#ffd15a' : '#ff4256']], y0 = 470;
      g.setLineDash([12, 10]); g.strokeStyle = 'rgba(231,201,159,.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(120, y0 - 80 * 3.4); g.lineTo(W - 120, y0 - 80 * 3.4); g.stroke(); g.setLineDash([]);
      bars.forEach(([s, v, col], i) => { const x = 250 + i * 262; g.fillStyle = col; g.fillRect(x - 70, y0 - v * 3.4, 140, v * 3.4); g.fillStyle = '#f2ede1'; g.font = '700 44px Poppins'; g.fillText(v + ' %', x, y0 - v * 3.4 - 28); g.font = '700 36px Poppins'; g.fillText(s, x, y0 + 32); });
      if (!bien && t >= tEmp) { g.fillStyle = '#ff4256'; g.font = '700 34px Poppins'; g.fillText('C queda por debajo de B ✗', W / 2, 548); }
      if (bien) { g.fillStyle = '#ffd15a'; g.font = '700 34px Poppins'; g.fillText('C = B: empatan ✔', W / 2, 548); } }
    panT.needsUpdate = true;
  }

  /* ---------------------------- reparto (fijo en todos los planos) ---------------------------- */
  const R = await P3D.reparto({
    maritza: { piel: 'triguena', pelo: 'negro', peinado: 'cola', cuerpo: 'm', camisa: '#2d3a8c', pantalon: '#2a2d33', zapatos: '#151515', mangaLarga: true, semilla: .4 },
    brandon: { piel: 'oscura', pelo: 'negro', peinado: 'rizado', cuerpo: 'h', camisa: '#f3efe6', chaleco: '#C8102E', pantalon: '#16181d', zapatos: '#151515', semilla: 1.3 },
    e1: { piel: 'clara', pelo: 'castano', peinado: 'largo', cuerpo: 'm', camisa: '#5a6b7a', pantalon: '#2b2f36', semilla: 2.1 },
    e2: { piel: 'morena', pelo: 'negro', peinado: 'corto', camisa: '#7a4e3a', pantalon: '#33363d', semilla: 2.7 },
    e3: { piel: 'media', pelo: 'rubio', peinado: 'cola', cuerpo: 'm', camisa: '#8c2f3a', pantalon: '#24262b', semilla: 3.3 },
    e4: { piel: 'triguena', pelo: 'castanoClaro', peinado: 'corto', camisa: '#2f5d50', pantalon: '#2a2a2a', gafas: true, semilla: 3.9 },
  }, P);
  const MAR = R.maritza, BRA = R.brandon, EX = [R.e1, R.e2, R.e3, R.e4];
  const vW = P3D.medirVelocidad(MAR, 'walk') * .85;
  MAR.tramos = [['walk', -2, tHab - .05, .3, .85], ['idle', tHab - .05, t80, .3], ['agree', t80, t80 + 1.9, .3], ['idle', t80 + 1.9, tInfW, .3], ['headShake', tInfW, tInfW + 2.4, .3],
    ['idle', tInfW + 2.4, tDe80 - .2, .3], ['agree', tDe80 - .2, tDe80 + 1.8, .3], ['idle', tDe80 + 1.8, 999, .3]];
  MAR.gestos = [[tInf, tResp, 'preocupacion']];
  const tLlegaB = tBra + .1 + Math.hypot(5.2 - 1.25, 6.3 - 3.2) / vW;
  BRA.tramos = [['idle', -2, tBra + .1, .3], ['walk', tBra + .1, tLlegaB, .3, .85], ['idle', tLlegaB, tOut + 2, .35], ['agree', tOut + 2, tOut + 4, .3], ['idle', tOut + 4, 999, .3]];
  BRA.habla = [[tAnun, tMez]]; BRA.gestos = [[tErrB - .1, tA + 1, 'preocupacion']];
  EX.forEach(e => { e.tramos = [['walk', -2, 999, .3, .85]]; });
  const camino = (per, p0, p1, t0, t) => { const dx = p1[0] - p0[0], dz = p1[1] - p0[1], L = Math.hypot(dx, dz), s = cl((t - t0) * vW, 0, L);
    per.raiz.position.set(p0[0] + dx * s / L, 0, p0[1] + dz * s / L); per.raiz.rotation.y = Math.atan2(dx, dz); return s >= L - .01; };
  const IDA = [[[4.5, 7.5], [.9, -3.4], -1], [[7.5, 10], [1.8, -3.2], 1], [[-4, 9.5], [-.5, -3.3], 2.5], [[10, 4], [2.4, -3], 4]];
  const VUELTA = [[[.6, -3.2], [6.5, 9], tOut + .1], [[1.6, -3.2], [9, 6], tOut + .9], [[-.4, -3.3], [-6, 10], tOut + 1.7], [[2.2, -3], [12, 2], tOut + 2.5]];
  function actores(t) {
    const ext = t < tHab || t >= tOut;
    if (t < tHab) camino(MAR, [-8.5, 4.5], [-1.0, -3.0], tHab - 10.6 / vW, t);
    else if (t >= tOut) { MAR.raiz.position.set(-1.7, 0, -2.6); MAR.raiz.rotation.y = .15; }
    else { MAR.raiz.position.set(IX - .55, 0, 6.35); MAR.raiz.rotation.y = Math.PI; }
    if (t >= tOut) { BRA.raiz.position.set(2.9, 0, -2.5); BRA.raiz.rotation.y = -.2; }
    else if (t < tBra + .1) { BRA.raiz.position.set(IX + 5.2, 0, 3.2); BRA.raiz.rotation.y = Math.atan2(8.8 - 5.2, -4.4 - 3.2); }
    else if (t < tLlegaB) camino(BRA, [IX + 5.2, 3.2], [IX + 1.25, 6.3], tBra + .1, t);
    else { BRA.raiz.position.set(IX + 1.25, 0, 6.3); BRA.raiz.rotation.y = Math.PI + .25 * ease((t - tLlegaB) / .6); }
    BRA.raiz.visible = !(t < tHab);
    EX.forEach((e, i) => { let vis = false;
      if (t < tHab) { const [p0, p1, t0] = IDA[i]; vis = !camino(e, p0, p1, t0, t); }
      else if (t >= tOut) { const [p0, p1, t0] = VUELTA[i]; vis = t >= t0; camino(e, p0, p1, t0, t); }
      e.raiz.visible = vis && ext; e.pose(t); });
    MAR.pose(t); BRA.pose(t);
  }

  /* ---------------------------- planos (tabla del guion de rodaje) ---------------------------- */
  const PL = (A, B, u) => P.plano(A, B, u), U = (a, b, t) => ease(cl((t - a) / (b - a)));
  function camara(t) {
    if (t < tHab) { const u = U(4.6, tHab, t), k = U(tCup - .4, tHab, t);   // 1 · exterior, travelling y grúa a la cúpula
      PL({ pos: [15.5, 3.4, 17], mira: [1.5, 5.6, -11], fov: 42 }, { pos: [7.5, 2.0, 10.5], mira: [-1.5, 3.2 + 6 * k, -5 - 8 * k], fov: 42 }, u); return 'ext'; }
    if (t >= tOut) { const u = U(tOut, 118.9, t);                              // 16 · cierre: el público sale, grúa a la cúpula y a la ciudad
      PL({ pos: [-7.5, 1.7, 9.5], mira: [-1, 2.6, -4], fov: 42 }, { pos: [-3, 9.5, 27], mira: [0, 7.5, -16], fov: 42 }, u); return 'ext'; }
    if (t < tC - .25) { const u = U(tHab, tC, t);                             // 2 · sala en picado, de A hacia B
      PL({ pos: I(-10, 8.4, 7.5), mira: I(-7, 0, -5.5), fov: 44 }, { pos: I(2.5, 8.2, 9.5), mira: I(1.5, 0, -8), fov: 44 }, u); return 'int'; }
    if (t < tPreg) { const u = U(tC - .25, tTot, t), k = U(tTot - .1, tPreg - .3, t);   // 3 · sector C de lado y grúa a toda la sala
      const A0 = { pos: I(lp(13.4, 12.8, u), 1.55, lp(3.8, 2.6, u)), mira: I(8.4, .95, -4.6), fov: 38 };
      PL(A0, { pos: I(0, 11.6, 10.4), mira: I(0, 0, -5.2), fov: 50 }, k); return 'int'; }
    if (t < tOpc) { const u = U(tPreg, tOpc, t);                               // 4 · sobre el hombro de Maritza hacia el sector C
      PL({ pos: I(-1.75, 1.95, 8.5), mira: I(3.2, 3.1, -6), fov: 40 }, { pos: I(-1.45, 1.9, 8.1), mira: I(3.4, 3.4, -6), fov: 40 }, u); return 'int'; }
    if (t < tPaso1) { const a = lp(.15, 1.15, U(tOpc, tP0, t));                // 5 · órbita alrededor del proyector
      PL({ pos: I(5.2 * Math.sin(a), 1.35, 5.2 * Math.cos(a)), mira: I(0, 3.6, 0), fov: 50 }, { pos: I(5.2 * Math.sin(a), 1.35, 5.2 * Math.cos(a)), mira: I(0, 3.6, 0) }, 0); return 'int'; }
    if (t < tPaso2) { const u = U(tPaso1, tPaso2, t);                          // 6 · picado casi cenital sobre el sector C
      PL({ pos: I(7.4, 12.6, 3.4), mira: I(8.8, 0, -4.4), fov: 44 }, { pos: I(8.2, 12.2, 2.6), mira: I(8.9, 0, -4.5), fov: 44 }, u); return 'int'; }
    if (t < tPaso3) { const u = U(tPaso2, tPaso3, t);                          // 7 · inserto de la pantalla
      PL({ pos: I(.3, 1.78, 7.1), mira: I(0, 1.28, 5.08), fov: 42 }, { pos: I(.22, 1.72, 6.85), mira: I(0, 1.28, 5.08), fov: 42 }, u); return 'int'; }
    if (t < tCup2) { const u = U(tPaso3, tCup2, t);                            // 8 · Maritza con la luz de la pantalla
      PL({ pos: I(-1.55, 1.62, 4.15), mira: I(-.55, 1.48, 6.35), fov: 36 }, { pos: I(-1.35, 1.6, 4.4), mira: I(-.55, 1.48, 6.35), fov: 36 }, u); return 'int'; }
    if (t < tBra) { const u = U(tCup2, tVac, t), k = U(tVac, tBra - .2, t);   // 9 · a lo largo de una fila del sector C y grúa
      const A0 = { pos: I(lp(6.6, 6.2, u), 3.3, lp(-10.4, -9.8, u)), mira: I(10.2, .7, -3.4), fov: 44 };
      PL(A0, { pos: I(8.0, 12.4, 2.8), mira: I(8.9, 0, -4.4), fov: 44 }, k); return 'int'; }
    if (t < tFila + .2) { const b = BRA.raiz.position;                          // 10a · Brandon camina a la consola
      PL({ pos: [b.x + 2.1, 1.55, b.z + 2.9], mira: [b.x - .4, 1.2, b.z - 1.2], fov: 40 }, { pos: [b.x + 2.1, 1.55, b.z + 2.9], mira: [b.x - .4, 1.2, b.z - 1.2] }, 0); return 'int'; }
    if (t < tAnun) { const u = U(tFila + .2, tAnun, t);                       // 10b · sobre el hombro de Brandon: la fila del total
      PL({ pos: I(.45, 2.05, 7.35), mira: I(0, 1.28, 5.08), fov: 44 }, { pos: I(.4, 1.98, 7.1), mira: I(0, 1.28, 5.08), fov: 44 }, u); return 'int'; }
    if (t < tMez) { const u = (t - tAnun) / (tMez - tAnun) * .45;            // 11 · el anuncio en la cúpula, en cámara lenta
      PL({ pos: I(2.9, 1.35, 9.0), mira: I(3.0, 6.9, -8), fov: 52 }, { pos: I(2.5, 1.3, 8.4), mira: I(3.1, 7.1, -8), fov: 52 }, u); return 'int'; }
    if (t < tInf) { const u = U(tMez, tInf, t);                                // 12 · cenital: los 156 en rojo
      PL({ pos: I(0, 14, 3), mira: I(0, 0, -5.4), fov: 54 }, { pos: I(.6, 13.6, 1.8), mira: I(0, 0, -5.6), fov: 54 }, u); return 'int'; }
    if (t < tInfW + .1) { const u = U(tInf, tInfW, t);                         // 13a · inserto del informe
      PL({ pos: I(.3, 1.78, 7.1), mira: I(0, 1.28, 5.08), fov: 42 }, { pos: I(.24, 1.74, 6.9), mira: I(0, 1.28, 5.08), fov: 42 }, u); return 'int'; }
    if (t < tResp) { const u = U(tInfW, tResp, t);                             // 13b · Maritza niega
      PL({ pos: I(-1.55, 1.7, 4.2), mira: I(-.55, 1.5, 6.35), fov: 36 }, { pos: I(-1.4, 1.68, 4.4), mira: I(-.55, 1.5, 6.35), fov: 36 }, u); return 'int'; }
    if (t < tErrB - .25) { const u = U(tResp, tErrB, t);                       // 14a · la cúpula corrige: 80 %
      PL({ pos: I(3.6, 1.4, 9.0), mira: I(3.3, 6.9, -8), fov: 52 }, { pos: I(3.2, 1.45, 8.6), mira: I(3.4, 7.2, -8), fov: 52 }, u); return 'int'; }
    if (t < tA) { const u = U(tErrB - .25, tA, t);                             // 14b · Brandon baja la cabeza
      PL({ pos: I(1.9, 1.12, 4.3), mira: I(1.25, 1.4, 6.3), fov: 40 }, { pos: I(1.75, 1.1, 4.5), mira: I(1.25, 1.4, 6.3), fov: 40 }, u); return 'int'; }
    const u = U(tA, tOut, t);                                                   // 15 · picado sobre C: vacías y todo equivocado
    PL({ pos: I(7.4, 12.6, 3.4), mira: I(8.8, 0, -4.4), fov: 44 }, { pos: I(8.2, 12.2, 2.6), mira: I(8.9, 0, -4.5), fov: 44 }, u); return 'int';
  }
  let setPrev = '';
  const dibujar = tv => {
    const t = mtime(tv);
    actores(t); publico(t); anillos(t); pantalla(t);
    cup.rotation.y = t * .012; proy.rotation.y = t * .15;
    const kc = U(tOpc, tOpc + 2.4, t); constel.forEach((l, i) => { const n = l.geometry.attributes.position.count; l.geometry.setDrawRange(0, t >= tOpc ? Math.max(2, Math.round(n * cl(kc * 3 - i))) : 0); l.visible = t >= tOpc; });
    const ks = cl((t - tOpc) / 30); saturno.position.copy(sph(lp(140, 175, ks), lp(22, 30, ks), 15.2)); saturno.visible = t >= tOpc;
    const verLet = (t >= tTres && t < tC - .25) || (t >= tTot && t < tOpc) || (t >= tMez && t < tInf);   // solo en los planos donde se leen completos
    letreros.forEach((sp, i) => { sp.material.opacity = cl((t - tTres - i * .25) / .4); sp.visible = verLet; });
    borde.geometry.setDrawRange(0, Math.round(bordeN * U(tTodo, tTodo + 1.4, t))); borde.visible = t >= tTodo && t < tPaso2;
    ponAnuncio(t >= tPreg && t < tOpc ? 'SECTOR C · ¿ % ?' : t >= tAnun && t < tD ? 'SECTOR C · 78 %' : t >= tD && t < tOut ? 'SECTOR C · 80 %' : '', t >= tD ? '#ffd15a' : t >= tAnun ? '#ff3046' : '#E7C99F');
    anuncio.material.opacity = t >= tAnun && t < tAnun + .6 ? .4 + .6 * Math.abs(Math.sin((t - tAnun) * 9)) : 1;
    banM.scale.y = Math.max(.001, ease((t - tNoche + .2) / .7));
    const set = camara(t); P.enMano(t, set === 'int' ? .6 : 1);
    if (set !== setPrev) { setPrev = set; const ext = set === 'ext'; P.sol.intensity = ext ? LUZ.sol : 0; hemi.intensity = ext ? LUZ.hemi : .85; rel.intensity = ext ? LUZ.rel : .35; P.caraI = ext ? .8 : 1.1; }
    if (set === 'ext') P.enfocarSol(0, -6);
    P.render(t); return tv;
  };
  // sonido: el audio del video ya trae música y efectos; solo se suman unos pocos (paso de exterior a la sala, error y respuesta)
  [tHab, tOut].forEach(x => sfx('whoosh', x - .3, .5)); sfx('thud', tAnun, .6); sfx('ding', tD, .5);
  // portada: Brandon de frente y su «cartel» (el 78 % proyectado en la cúpula) detrás de él
  fotoPortada = P.foto(() => { const tf = dibujar(tAnun + 1.6); anuncio.position.set(IX + 1.2, 4.75, 12.6); anuncio.scale.set(9.5, 1.52, 1); P.plano({ pos: I(1.85, 1.22, 4.5), mira: I(1.2, 2.45, 9.5), fov: 48 }, { pos: I(1.85, 1.22, 4.5), mira: I(1.2, 2.45, 9.5) }, 0); return tf; });
  anuncio.position.set(IX + 3.1, 7.4, -7.8); anuncio.scale.set(15, 2.4, 1);
  peli = t => dibujar(t);
})();
window.ESPERAR.push(armado);
CUSTOM.push(t => { if (peli) peli(t); });
CUSTOM.push(P3D.pinceladas(ST, { desde: 5, hasta: tOut - .3 }));   // arcos de pincel solo en las 4 esquinas

/* ============================== zona de arriba (y 140–930) ============================== */
const CY = 'color:#4cc3cf', OR = 'color:#e8ad2e', RJ = 'color:#ff5a5e';
// gancho (bajo la portada y justo después)
pc(strip(Z, 'El error típico', 540, 170, 54, 'red'), 5.05, SN(2).t0 - .2);
pc(strip(Z, 'dividir siempre entre el total de la tabla', 540, 270, 46, ''), 5.3, SN(2).t0 - .2);
pc(strip(Z, 'Planetario de Medellín', 540, 170, 58, 'teal'), tPl + .1, tHab - .15, { from: 'left' });
pc(strip(Z, 'Maritza coordina la función de la noche', 540, 275, 44, ''), tw('maritza', tPl), tHab - .15, { from: 'right' });
// tabla del planetario: cada número entra cuando su sector se llena abajo
const COLX = [215, 525, 835], FILY = [150, 236, 320, 404, 488], fTab = tResp - .35;
['Sector', 'Habilitadas', 'Ocupadas'].forEach((s, i) => pc(strip(Z, s, COLX[i], FILY[0], 40, 'teal'), tHab + .15 + i * .12, fTab, { sfx: i === 0 }));
const celda = (txt, c, f, a, cls = '') => pc(strip(Z, txt, COLX[c], FILY[f], 56, cls), a, fTab, { from: 'flip', sfx: c > 0 });
celda('A', 0, 1, tSA + .25, 'ink'); celda('80', 1, 1, tA80); celda('60', 2, 1, tA60);
celda('B', 0, 2, tB, 'ink'); celda('70', 1, 2, tB70); celda('56', 2, 2, tB56);
celda('C', 0, 3, tC, 'ink'); celda('50', 1, 3, tC50); celda('40', 2, 3, tC40);
celda('Total', 0, 4, tTot, 'ink'); celda('200', 1, 4, tTot + .2); celda('156', 2, 4, tT156);
ring(Z, 540, FILY[3] + 40, 960, 86, tPreg + .2, tP0 - .1, '#4cc3cf');
// la pregunta y las opciones (primera ronda)
pc(strip(Z, '¿Qué % de las sillas <b>del sector C</b> se ocupó?', 540, 600, 46, ''), tw('que', tPreg + .7), tP0 - .1);
buildOptions({ Z, opts: [['A', '20 %'], ['B', '25 %'], ['C', '78 %'], ['D', '80 %']], tIn: tO, tPausa: tP0, correcta: 'D',
  tDescarte: { D: tD, C: tw('ce', tCe), A: tw('a', tA), B: tw('be', tBe) }, tFin: tOut, dos: true, y1: 698, gap1: 106, size1: 56, y2: 170, gap2: 112, size2: 54 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
// paso 1: el todo y la parte (con los mismos colores que abajo)
chip(Z, 'PASO 1 · el todo y la parte', tPaso1, tPaso2 - .1, '#E7C99F', '#0f1720', 60, 592, 38);
ring(Z, COLX[1], FILY[3] + 40, 200, 86, tTodo, tCup2 - .2, '#e8ad2e'); ring(Z, COLX[2], FILY[3] + 40, 200, 86, tParte, tCup2 - .2, '#4cc3cf');
pc(strip(Z, `todo = <span style="${OR}">50</span>`, 300, 668, 58, ''), t50, tCup2 - .2); pc(strip(Z, `parte = <span style="${CY}">40</span>`, 780, 668, 58, ''), t40, tCup2 - .2);
// pasos 2 y 3: parte ÷ todo y × 100
chip(Z, 'PASO 2 · parte ÷ todo', tPaso2, tPaso3 - .1, '#E7C99F', '#0f1720', 60, 592, 38);
chip(Z, 'PASO 3 · × 100', tPaso3, tCup2 - .2, '#E7C99F', '#0f1720', 60, 592, 38);
pc(strip(Z, `<span style="${CY}">40</span> ÷ <span style="${OR}">50</span>`, 380, 762, 62, ''), tDiv, tCup2 - .2); pc(strip(Z, '= 0,8', 720, 762, 62, ''), t08, tCup2 - .2);
pc(strip(Z, '0,8 × 100', 380, 852, 62, ''), tX100, tCup2 - .2); pc(strip(Z, '= 80 %', 720, 852, 64, 'gold'), t80, tCup2 - .2);
// en la cúpula: 8 de cada 10
pc(strip(Z, 'Sector C: de cada 10 sillas', 540, 598, 50, 'teal'), tCada, tBra - .2);
pc(strip(Z, `<span style="${CY}">8</span> ocupadas`, 330, 694, 58, ''), tOcho, tBra - .2); pc(strip(Z, `<span style="${RJ}">2</span> vacías`, 760, 694, 58, ''), tDos, tBra - .2);
pc(strip(Z, '10 vacías de 50', 540, 800, 60, 'red'), tDiez, tBra - .2);
// el error de Brandon
chip(Z, 'EL ERROR DE BRANDON', tBra, tInf - .2, '#C8102E', '#fff8ec', 60, 592, 38);
ring(Z, 540, FILY[4] + 40, 960, 86, tFila, tMez, '#ff5a5e');
pc(strip(Z, '156 ÷ 200', 380, 670, 64, 'red'), t156 + .1, tInf - .2); pc(strip(Z, '= 78 %', 720, 670, 64, 'red'), t78, tInf - .2);
pc(strip(Z, 'mezcla A + B + C', 540, 772, 50, ''), tMezW, tInf - .2);
pc(strip(Z, '¡Es TODO el planetario!', 540, 860, 56, 'ink'), tw('todo', tTodoP), tInf - .2);
// el informe: C queda debajo de B … hasta que se corrige
const inf = h('div', { class: 'abs', style: 'left:150px;top:660px;width:780px;height:270px;z-index:13' }, Z);
const barras = [['A', 75], ['B', 80], ['C', 78]].map(([s, v], i) => { const col = h('div', { class: 'abs', style: `left:${60 + i * 250}px;bottom:46px;width:150px;height:0;border-radius:10px 10px 0 0;background:#4cc3cf` }, inf);
  const et = h('div', { class: 'abs', style: `left:${30 + i * 250}px;width:210px;bottom:0;text-align:center;font:700 36px Poppins;color:#f2ede1` }, inf, s);
  const val = h('div', { class: 'abs', style: `left:${30 + i * 250}px;width:210px;text-align:center;font:700 40px Poppins;color:#f2ede1` }, inf, v + ' %'); return { col, val, v }; });
const meta = h('div', { class: 'abs', style: 'left:20px;right:20px;height:0;border-top:4px dashed rgba(231,201,159,.85)' }, inf);
pc(strip(Z, 'Informe de ocupación', 540, 596, 46, 'teal'), tInf + .1, tw('debajo', tInf) - .15);
CUSTOM.push(t => { const on = t >= tInf + .2 && t < fTab + .5, o = cl((t - tInf - .2) / .4) * (1 - cl((t - fTab) / .4)); inf.style.opacity = o; inf.style.visibility = on ? 'visible' : 'hidden';
  const ok = t >= tVerd; barras.forEach((b, i) => { const v = i === 2 && ok ? lp(78, 80, ease((t - tVerd) / .6)) : b.v, hh = v * 2.0 * ease((t - tInf - .3 - i * .2) / .6);
    b.col.style.height = hh + 'px'; b.val.style.bottom = (hh + 52) + 'px'; b.val.textContent = Math.round(v) + ' %';
    if (i === 2) { b.col.style.background = ok ? '#e8ad2e' : '#ff5a5e'; b.val.style.color = ok ? '#e8ad2e' : '#ff5a5e'; } });
  meta.style.bottom = (46 + 80 * 2.0) + 'px'; meta.style.opacity = cl((t - tEmp) / .4); });
pc(strip(Z, 'C queda debajo de B ✗', 540, 596, 46, 'red'), tw('debajo', tInf), tVerd - .1);
pc(strip(Z, 'verdadero: 80 % = B ✔', 540, 596, 46, 'gold'), tVerd, fTab);
// respuesta y descarte (las opciones vuelven arriba)
razones(Z, [[`D · <span style="color:#1f2a44">40 ÷ 50 = 80 %</span> ✔`, tDe80, tCe - .1, 'gold'], ['C · 156 ÷ 200: el total, no el sector C', tCe, tA - .1, 'red'],
  ['A · 10 ÷ 50 = 20 %: son las vacías', tA, tBe - .1, 'red'], ['B · 10 ÷ 40 = 25 %: el todo equivocado', tBe, tOut - .3, 'red']], 420, 48);
pc(strip(Z, `Sector C: <span style="${CY}">40</span> ocupadas de <span style="${OR}">50</span>`, 540, 545, 48, ''), tDe80 + .2, tOut - .3);
pc(strip(Z, '= 80 %', 540, 640, 72, 'gold'), tDe80 + .4, tOut - .3);

finish({
  EN, tOut,
  tema: 'Porcentajes: descuentos y aumentos',
  portada: { bg0: '#ECE4FC', bg1: '#FBF8FF', tema1: 'Porcentajes:', tema2: 'descuentos y aumentos', historieta: 'el cartel de Brandon', gancho1: '¿Porcentaje del sector', gancho2: 'o del total?', pregunta: 'RETO 3 · PREGUNTA 3',
    artY: 690, artH: 560, art: svg => { const im = s('image', { x: 0, y: 0, width: 1010, height: 720, preserveAspectRatio: 'xMidYMid slice' }, svg);
      armado.then(() => im.setAttribute('href', fotoPortada));
      return t => im.setAttribute('transform', `translate(505 360) scale(${(1 + t * .012).toFixed(4)}) translate(-505 -360)`); } },
});
// el audio del video anterior ya trae los sonidos de papel, lápiz y pausa: no se duplican
SFX.splice(0, SFX.length, ...SFX.filter(x => !['paper', 'pencil', 'pop', 'tick'].includes(x.k)));
