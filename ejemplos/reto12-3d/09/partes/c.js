  /* ---------------------------- reparto (Viena, siglo XXI) ---------------------------- */
  const R = await P3D.reparto({
    fr: { cuerpo: 'm', piel: 'clara', pelo: 'rubio', peinado: 'trenza', arrugas: .2, semilla: 901, ropa: { sup: { tipo: 'chaqueta', color: '#3a9a8a', interior: { color: '#fbfaf6' } }, inf: { tipo: 'pantalon', color: '#2a3040' }, pies: { tipo: 'botas', color: '#3a2a1a' } } },
    ed: { cuerpo: 'h', piel: 'triguena', pelo: '#ece7dd', peinado: 'corto', barba: 'pelo', arrugas: .75, semilla: 905, ropa: { sup: { tipo: 'camisa', color: '#fbf1dc', manga: 'larga', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#4a3b2e' }, pies: { tipo: 'zapato', color: '#2a1a10' }, extra: { ruana: '#d8402a', ruana2: '#fffaf0' }, cabeza: { tipo: 'aguadeno', color: '#efe4c8', color2: '#2a1a10' } } } }, P), { fr: FR, ed: ED } = R; ACT.push(FR, ED);
  FR.gestos = [[-2, tAno, 'concentracion'], [tAno, tPre, 'neutro'], [tPre, tEdi, 'concentracion'], [tEdi, tInv, 'sorpresa'], [tInv, 999, 'alegria']];
  ED.gestos = [[-2, t32, 'alegria'], [t32, tPasa - .2, 'orgullo'], [tPasa - .2, tInv - .2, 'sorpresa'], [tInv - .2, tResp, 'risa'], [tResp, 999, 'alegria']];
  const camPos = () => P.cam.position.clone();
  /* ---------- la rueda: gira a velocidad constante; la cabina 0 (la del sensor) pasa por abajo cuando Franziska la mira y cuando don Edilson se agacha ---------- */
  const tB = tFra + 2.5, TV = tPasa - tB, OM = 2 * PI / TV, TC = TV / NC, fi = t => -PI / 2 + (t - tPasa) * OM;
  const aK = (k, t) => fi(t) + k * 2 * PI / NC, sen = (k, t) => V3(RR * Math.cos(aK(k, t)), HC + RR * Math.sin(aK(k, t)), 0), piso = (k, t) => sen(k, t).add(V3(0, .26, 0));
  /* ---------- don Edilson: llega, cuenta, se agacha, sube la escalera y aborda la primera cabina que pasa ---------- */
  const EA = [7.6, 9.4], EB = [2.8, 1.0], EF = [10.0, ZPM], ET = [4.5, ZPM], EG = [.3, ZP1 - .35];
  const vE = vel(ED, 'caminar'), tEB = tEdi + .2 + Math.hypot(EB[0] - EA[0], EB[1] - EA[1]) / vE, tLev = tInv + .3, tSal = tInv + 1.0, tPie = tSal + Math.hypot(EF[0] - EB[0], EF[1] - EB[1]) / (vE * 1.15), tCim = tPie + 3.1, tOri = tCim + Math.hypot(EG[0] - ET[0], EG[1] - ET[1]) / vE;
  const jB = Math.ceil((tOri + .6 - tPasa) / TC), tBo = tPasa + jB * TC, kE = ((-jB % NC) + NC) % NC;
  const enCab = (p, k, t, ry = 0) => { const q = piso(k, t); pon(p, q.x, .25, ry, q.y); };
  const vida = t => { const f = fi(t); cabinas(t, f); CABS[0].led.material.emissiveIntensity = (Math.sin(t * 9) > 0 ? 2.4 : .3);
    for (let i = 0; i < 70; i++) { const c = (t * (.5 + .4 * hash(i)) + hash(i * 3)) % 1, x = -14 + 30 * hash(i * 7) + 1.2 * Math.sin(t * 1.3 + i), z = -8 + 26 * hash(i * 11) + .8 * Math.cos(t + i), y = 11 * (1 - c); HOJ.pon(x, y + .05, z, 1, [t * 2 + i, t * 1.4 + i * 2, t + i], ['#e8782a', '#f2c230', '#c8402a', '#d86a20'][i % 4]); }
    for (let i = 0; i < 12; i++) { const L = 46, u = (t * (1.1 + .3 * hash(i)) / L + hash(i * 5)) % 1, ida = i % 2, z = 15 + (ida ? u : 1 - u) * L, x = (i % 4 < 2 ? -1 : 1) * (1.6 + .8 * hash(i * 9)); GEN.pon(x, 0, z, 1, [0, ida ? 0 : PI, 0], ['#c8102e', '#2f6fb0', '#f2c230', '#2f8a4a', '#7a3ab0', '#f07818'][i % 6], ['#f2d2b6', '#c98f6a', '#8a5a3a'][i % 3]); }
    const kL = U(tResp, tResp + 2, t); if (kL > 0) for (let i = 0; i < 90; i++) { const a = f + i / 90 * 2 * PI, z = i % 2 ? 1.6 : -1.6; LUCES.pon((RR + 1.2) * Math.cos(a), HC + (RR + 1.2) * Math.sin(a), z, kL * (1 + .2 * Math.sin(t * 6 + i)), [0, 0, 0], i % 3 ? '#ffe8a0' : '#ff9a60'); } };
  /* ---------- la tableta de Franziska ---------- */
  const tableta = (t, sube = 0) => { man(FR, 'D', junto(FR, .3, .11, -.46 + sube), 1, 'agarre'); man(FR, 'I', junto(FR, .3, -.11, -.46 + sube), 1, 'agarre'); TAB.visible = true; TAB.position.copy(mh(FR, 'D')).lerp(mh(FR, 'I'), .5).add(V3(0, .04, 0)); TAB.lookAt(cab(FR)); };
  const FRp = [-1.0, ZPM + .4];
  /* ---------- las cotas del turno: 34 desde el suelo, 30 del eje a la cabina, 4 de abajo ---------- */
  const COT = sue(g => { const mk = (c, x, y0, y1, z) => { const m = en(g, B(1.1, 1, 1.1), STD(c, { emissive: c, emissiveIntensity: .5, roughness: .4 }), x, (y0 + y1) / 2, z, { s: false }); m.scale.y = y1 - y0; m.y0 = y0; m.y1 = y1; return m; };
    g.r34 = mk('#c8102e', -35, 0, HC, 0); g.h34 = en(g, B(35, .6, .6), STD('#c8102e', { emissive: '#c8102e', emissiveIntensity: .5 }), -17.5, HC, 0, { s: false }); g.r30 = mk('#2f6fb0', 0, HMN, HC, 2.4); g.r4 = mk('#2f8a4a', 0, 0, HMN, 2.4);
    g.ani = en(g, new THREE.TorusGeometry(RR, .22, 8, 120), STD('#ffe070', { emissive: '#ffd040', emissiveIntensity: 1.2, transparent: true, opacity: .9 }), 0, HC, 2.4, { s: false }); g.cen = en(g, new THREE.SphereGeometry(.9, 18, 12), STD('#c8102e', { emissive: '#c8102e', emissiveIntensity: .8 }), 0, HC, 2.6, { s: false }); });
  const crece = (m, k) => { m.visible = k > .01; m.scale.y = Math.max(.01, (m.y1 - m.y0) * k); m.position.y = m.y0 + (m.y1 - m.y0) * k / 2; };
  const t34 = palabra('treinta', tEje), t30r = palabra('treinta', t34 + 1.2), t4b = palabra('cuatro', tBaj + .6);
  /* ---------------------------- el Prater (S) ---------------------------- */
  ESCENA.S = t => { [FR, ED].forEach(p => p.raiz.position.y = -60); vida(t);
    /* P1–P3 · el Prater, la rueda en prueba; Franziska ya está en la plataforma */
    if (t < tFra - .05) { pon(FR, ...FRp, 0, YP); act(FR, t, ['de_pie', t]); tableta(t); P3D.mirarA(FR, sen(0, t), .6); return; }
    /* P4–P5 · Franziska vigila la cabina del sensor; la cabina sube */
    if (t < tGra - .05) { pon(FR, ...FRp, .25, YP); act(FR, t, ['de_pie', t]); tableta(t); P3D.mirarA(FR, sen(0, t), .85); return; }
    /* P6 · la rueda completa; Franziska mira la tableta */
    if (t < tAno - .05) { pon(FR, ...FRp, .25, YP); act(FR, t, ['de_pie', t]); tableta(t, .06); P3D.mirarA(FR, TAB.position, .7); return; }
    /* P7 · el informe de seguridad, junto a la caseta */
    if (t < tPre - .05) { pon(FR, -1.75, ZP0 + 1.6, -PI / 2 + .55, YP); act(FR, t, ['de_pie', t]); tableta(t, .04); man(FR, 'D', TAB.position.clone().add(V3(.05 * Math.sin(t * 11), .02, .04)), 1, 'senalar'); P3D.mirarA(FR, TAB.position, .8); return; }
    /* P8–P13 · el eje; las opciones; los pasos: Franziska mira hacia arriba */
    if (t < tEdi - .05) { pon(FR, ...FRp, .1, YP); act(FR, t, ['de_pie', t]); tableta(t, -.02); P3D.mirarA(FR, W(0, HC, 0), .75);
      /* P14 · TURNO: 34 m del suelo al eje, 30 m del eje a la cabina, 4 m abajo */
      if (t > tRue2 - .05) { COT.visible = true; crece(COT.r34, U(t34 - .2, t34 + .5, t)); COT.h34.visible = t > t34; COT.h34.scale.x = U(t34 - .2, t34 + .3, t); COT.h34.position.x = -17.5 * COT.h34.scale.x; crece(COT.r30, U(t30r - .2, t30r + .5, t)); crece(COT.r4, U(t4b - .2, t4b + .4, t));
        COT.ani.visible = t > t30r; COT.ani.material.opacity = .9 * U(t30r, t30r + .5, t); COT.cen.visible = t > t34;
        const kA = U(t34, t34 + .4, t), kB = U(t30r, t30r + .4, t), kC = U(t4b, t4b + .4, t); EP(6, '34 m', -41, 22, 0, '#c8102e', kA, 5); EP(0, '30 m', 6.5, 22, 2.4, '#2f6fb0', kB, 5); EP(2, '4 m', 5.2, 2.4, 2.4, '#2f8a4a', kC, 4.4); }
      return; }
    /* P15–P16 · don Edilson llega contando con los dedos, se planta debajo de la rueda y señala el suelo */
    if (t < tAga - .05) { pon(FR, ...FRp, .1, YP); act(FR, t, ['de_pie', t]); tableta(t); P3D.mirarA(FR, cab(ED), .6);
      if (t < tEB) { camina(ED, t, tEdi + .2, EA, EB, 'caminar'); man(ED, 'D', junto(ED, .3, .1, -.32 + .03 * Math.sin(t * 7)), U(t32 - .3, t32, t), 'senalar'); P3D.mirarA(ED, W(0, 40, 0), .5 * U(t32, t32 + .5, t)); }
      else { pon(ED, ...EB, .1, 0); act(ED, t, ['de_pie', t]); const k = U(tSeg - .1, tSeg + .4, t); man(ED, 'D', t < tSeg ? junto(ED, .3, .1, -.32 + .03 * Math.sin(t * 7)) : W(EB[0] + .5, .5, EB[1] + .7), 1, 'senalar'); P3D.mirarA(ED, t < tSeg + 1 ? W(EB[0] + .4, 0, EB[1] + 1) : camPos(), .8); }
      return; }
    /* P17 · se agacha a esperar la cabina… y la cabina pasa por encima de su sombrero (cámara lenta) */
    if (t < tInv - .05) { pon(FR, ...FRp, .1, YP); act(FR, t, ['de_pie', t]); tableta(t); P3D.mirarA(FR, cab(ED), .7); pon(ED, ...EB, .1, 0); act(ED, t, ['agachado', Math.min(1.1, (t - tAga) * 1.6)]); man(ED, 'I', cab(ED).add(V3(0, .2, .02)), U(tAga + .3, tAga + .8, t), 'abierta'); P3D.mirarA(ED, t < tPasa + .6 ? sen(0, t) : camPos(), .9); return; }
    /* P18 · Franziska lo invita a subir por la escalera */
    if (t < tResp - .05) { pon(FR, ET[0] - .35, ZPM, PI / 2, YP); act(FR, t, ['saludar', t - tInv]); P3D.mirarA(FR, cab(ED), .8);
      if (t < tSal) { pon(ED, ...EB, .1, 0); act(ED, t, ['agachado', Math.max(0, 1.1 - (t - tLev) * 1.6)]); P3D.mirarA(ED, cab(FR), .8); } else camina(ED, t, tSal, EB, EF, 'caminar', 1.15); return; }
    /* P19–P23 · sube, aborda la cabina y se va rueda arriba; Franziska lo despide */
    if (t < tPie) camina(ED, t, tSal, EB, EF, 'caminar', 1.15);
    else if (t < tCim) { const u = U(tPie, tCim, t), x = lp(EF[0], ET[0], (t - tPie) / (tCim - tPie)); pon(ED, x, ZPM, -PI / 2, YP * cl((EF[0] - .3 - x) / (EF[0] - .3 - ET[0] - .2))); act(ED, t, ['caminar', t]); man(ED, 'I', cab(ED).add(V3(0, .2, 0)), 1, 'abierta'); }
    else if (t < tOri) { camina(ED, t, tCim, ET, EG, 'caminar'); ED.raiz.position.y += YP; }
    else if (t < tBo - .4) { pon(ED, ...EG, PI, YP); act(ED, t, ['de_pie', t]); P3D.mirarA(ED, sen(kE, t), .7); }
    else if (t < tBo + .2) { const u = U(tBo - .4, tBo + .2, t), q = piso(kE, t); pon(ED, lp(EG[0], q.x, u), lp(EG[1], .25, u), PI * (1 - u), lp(YP, q.y, u)); act(ED, t, ['caminar', t]); }
    else { enCab(ED, kE, t, 0); act(ED, t, ['de_pie', t]); man(ED, 'D', cab(ED).add(V3(.15, .35 + .1 * Math.sin(t * 8), .1)), U(tBo + .6, tBo + 1, t), 'abierta'); P3D.mirarA(ED, W(0, 4, 20), .6); }
    if (t < tCim + .4) { pon(FR, ET[0] - .35, ZPM, PI / 2, YP); act(FR, t, ['saludar', t - tInv]); P3D.mirarA(FR, cab(ED), .8); }
    else { pon(FR, -.6, ZP1 - .6, 0, YP); act(FR, t, [t > tBo ? 'saludar' : 'de_pie', t - tBo]); if (t < tBo) tableta(t); P3D.mirarA(FR, cab(ED), .8); }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pO = planoDe('S', 'oto', { m: 40, z: 0 }), pA = planoDe('S', 'ate', { m: 40, z: 0 });
  const s0a = sen(0, tGir), s0b = sen(0, tGra), cE1 = piso(kE, tDd), cE2 = piso(kE, tOut);
  PLANOS = [
    pO(0, [-62, 72, 124], [0, 28, 0], 50, [-44, 56, 98], [0, 30, 0], 50, { x: 0, z: 0, m: 70 }),
    pO(tVie - .05, [9, 1.7, 31], [0, 22, 0], 54, [6.5, 1.8, 27], [0, 24, 0], 54, { x: 0, z: 20, m: 40 }),
    pO(tRue - .05, [-15, 2.6, 23], [0, 26, 0], 56, [-11, 3.0, 19], [0, 28, 0], 56, { x: 0, z: 4, m: 40 }),
    pO(tFra - .05, [1.4, YP + 1.95, -1.98], [-1, YP + 1.5, ZPM + .4], 44, [1.1, YP + 1.9, -1.98], [-1, YP + 1.55, ZPM + .4], 42, { x: 0, z: -2, m: 9 }),
    pO(tGir - .05, [s0a.x + 1.2, s0a.y - 1.0, 9], [s0a.x, s0a.y + .8, 0], 36, [s0b.x + 1.2, s0b.y - 1.0, 9.4], [s0b.x, s0b.y + .8, 0], 36, { x: 10, z: 0, m: 16 }),
    pO(tGra - .05, [30, 5, 72], [0, 36, 0], 50, [23, 7, 65], [0, 37, 0], 50, { x: 0, z: 0, m: 60 }),
    pO(tAno - .05, [.7, YP + 1.8, ZP1 - .05], [-2.0, YP + 1.35, ZP0 + 1.5], 42, [.4, YP + 1.75, ZP1 - .05], [-2.0, YP + 1.4, ZP0 + 1.5], 40, { x: -1, z: -3, m: 7 }),
    pO(tPre - .05, [8, 28.5, 13], [0, 34, 0], 42, [6, 29.5, 10.5], [0, 34, 0], 42, { x: 0, z: 0, m: 20 }),
    pO(tO[0] - .05, [-5.5, YP + 1.5, ZP0 - 1.2], [0, 24, 0], 60, [-5.2, YP + 1.7, ZP0 - 1.0], [0, 26, 0], 60, { x: 0, z: -2, m: 34 }),
    pO(tO[2] - .05, [-62, 6, 34], [0, 30, 0], 48, [-57, 7, 29], [0, 30, 0], 48, { x: -20, z: -6, m: 60 }),
    pO(tS1 - .05, [12, 5, 34], [0, 6, 0], 46, [12, 60, 34], [0, 60, 0], 46, { x: 0, z: 0, m: 60 }),
    pO(tS2 - .05, [-1.5, 68, 8.5], [-3, 4, -3], 54, [-5.5, 67.5, 9.5], [-2, 4, -3], 54, { x: 0, z: 0, m: 50 }),
    pO(tS3 - .05, [13, 41, 27], [0, 34, 0], 46, [10.5, 39, 24], [0, 34, 0], 46, { x: 0, z: 0, m: 34 }),
    pO(tRue2 - .05, [2, 39, 86], [-4, 30, 0], 54, [3, 38, 80], [-4, 30, 0], 54, { x: 0, z: 0, m: 70 }),
    pO(tEdi - .05, [-1.6, 1.7, 5.5], [5.6, 1.5, 6.5], 46, [-1.4, 1.7, 5.3], [3.2, 1.5, 2.4], 46, { x: 3, z: 5, m: 12 }),
    pO(tSeg - .05, [3.9, 1.25, 6.4], [2.8, 1.5, 1.0], 46, [3.7, 1.2, 5.8], [2.8, 1.55, 1.0], 46, { x: 3, z: 2, m: 10 }),
    pO(tAga - .05, [8.8, 1.35, 1.7], [2.8, 2.2, .9], 54, [8.2, 1.35, 1.7], [2.8, 2.4, .9], 54, { x: 4, z: 1, m: 12 }),
    pO(tInv - .05, [11, 5.4, -9.5], [3.6, 4.0, -1.6], 50, [10.4, 5.3, -9.0], [3.4, 4.0, -1.4], 50, { x: 5, z: -3, m: 14 }),
    pA(tResp - .05, [-28, 25, 62], [3, 24, 0], 52, [-22, 23, 56], [3, 24, 0], 52, { x: 0, z: 0, m: 60 }),
    pA(tDa - .05, [12.8, 2.6, -9.0], [8.4, 1.8, ZPM], 48, [12.0, 3.6, -8.6], [6.2, 3.6, ZPM], 48, { x: 7, z: -4, m: 12 }),
    pA(tDc - .05, [42, 76, 72], [0, 30, 0], 48, [32, 70, 62], [0, 30, 0], 48, { x: 0, z: 0, m: 70 }),
    pA(tDd - .05, [cE1.x + 1.5, cE1.y + .8, 9.5], [cE1.x - 1.5, cE1.y + 1.0, -1.5], 50, [cE2.x - 1.0, cE2.y + .5, 10.5], [cE2.x - 3.0, cE2.y + .4, -1.5], 50, { x: 6, z: 0, m: 20 }),
    pA(tOut - .05, [30, 20, 70], [0, 30, 0], 48, [52, 42, 112], [0, 30, 0], 48, { x: 0, z: 0, m: 70 })];
  /* portada: don Edilson agachado, la cabina pasa sobre su sombrero */
  fotoPortada = P.foto(() => { const tt = tPasa + .5; dibujar(tt); dibujar(tt); P.cam.position.set(8.4, 1.35, 1.7); P.cam.lookAt(2.8, 2.7, .9); P.cam.fov = P.fovAncho(54); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
