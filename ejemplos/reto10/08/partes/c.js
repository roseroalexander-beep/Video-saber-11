  /* ---------------------------- reparto: Xiomara (26, planillera), don Hermes (57, locutor), Laura (17) y Sofía (16) ---------------------------- */
  const VS = P3D.VESTUARIO3D, BQ = VS.basquetbolista;
  const R = await P3D.reparto({
    la: { cuerpo: 'm', piel: 'media', pelo: 'castano', peinado: 'cola', liga: '#ffffff', escala: .98, semilla: 17, ropa: { sup: Object.assign({}, BQ.sup, { color: '#c8102e', texto: '7' }), inf: Object.assign({}, BQ.inf, { color: '#c8102e' }), pies: BQ.pies } },
    so: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'trenza', escala: .97, semilla: 16, ropa: { sup: Object.assign({}, BQ.sup, { color: '#0b8a96', texto: '11' }), inf: Object.assign({}, BQ.inf, { color: '#0b8a96' }), pies: BQ.pies } },
    xi: { cuerpo: 'm', piel: 'triguena', pelo: 'castano', peinado: 'mono', semilla: 26, ropa: { sup: { tipo: 'polo', color: '#f4f2ec', cuello: 'polo', colorCuello: '#1f2a3a', manga: 'corta', dentro: true }, inf: { tipo: 'pantalon', color: '#1f2a3a' }, pies: { tipo: 'tenis', color: '#1f2a3a' }, extra: { carne: '#E0A526' } } },
    he: { cuerpo: 'h', piel: 'media', pelo: '#4a4038', peinado: 'corto', barba: 'pelo', arrugas: .6, grueso: 1.12, semilla: 57, ropa: VS.locutorDeportivo } }, P), { la: LA, so: SO, xi: XI, he: HE } = R; ACT.push(LA, SO, XI, HE);
  LA.gestos = [[-2, 999, 'alegria']]; SO.gestos = [[-2, 999, 'alegria']];
  XI.gestos = [[-2, 84.6, 'concentracion'], [84.6, 91.3, 'sorpresa'], [91.3, 104.2, 'concentracion'], [104.2, 109.4, 'neutro'], [109.4, 113.9, 'preocupacion'], [113.9, 999, 'alegria']];
  HE.gestos = [[-2, 104.2, 'alegria'], [104.2, 107.6, 'sorpresa'], [107.6, 109.4, 'sorpresa'], [109.4, 113.9, 'preocupacion'], [113.9, 999, 'alegria']];
  const fuera = p => { p.raiz.position.y = -60; };
  const sienta = (p, t, x, z, ry, h = .46) => { pon(p, x + .57 * Math.sin(ry), z + .57 * Math.cos(ry), ry, h - .52); act(p, t, ['sentado', 1.2]); };
  const fre2 = ry => V3(Math.sin(ry), 0, Math.cos(ry)), der2 = ry => V3(-Math.cos(ry), 0, Math.sin(ry));
  /* lanzamiento: (x, z) del tiro, t0 = arranque; ok = entra. Devuelve la posición del balón */
  const tiro = (p, t, t0, x, z, ok) => { const ry = Math.atan2(AR.x - x, AR.z - z), f = fre2(ry), r = der2(ry), u = t - t0; const flex = Math.sin(PI * cl(u / .55)) * (u < .55 ? 1 : 0), sal = u > .45 && u < 1.0 ? .09 * Math.sin(PI * (u - .45) / .55) : 0;
    pon(p, x, z, ry, -.06 * flex + sal); act(p, t, ['de_pie', 1]); const head = P3D.huesoEn(p, 'Head'), H = head.clone().addScaledVector(f, .26).add(V3(0, lp(-.42, .16, sm(.05, .5, u)), 0));
    const rel = u >= .6; let B0; if (!rel) B0 = H.clone(); else { const R0 = head.clone().addScaledVector(f, .3).add(V3(0, .2, 0)), v = cl((u - .6) / .95), C = ok ? AR.clone() : AR.clone().addScaledVector(f, -.24).add(V3(0, .04, 0)); if (v < 1) { B0 = R0.clone().lerp(C, v); B0.y += 1.25 * 4 * v * (1 - v); } else { const w = u - 1.55; if (ok) { B0 = AR.clone(); B0.y = Math.max(.12, AR.y - 2.2 * w - 4.9 * w * w); if (B0.y <= .12) B0.y = .12 + .6 * Math.abs(Math.sin(w * 6)) * Math.exp(-w * 2); } else { B0 = C.clone().addScaledVector(f, -.9 * w); B0.y = C.y + 1.3 * w - 4.9 * w * w; if (B0.y < .12) B0.y = .12; } } }
    BAL.position.copy(B0); BAL.rotation.set(-u * 8, 0, 0); const k = rel ? 1 - sm(1.2, 1.6, u) : 1, hh = rel ? head.clone().addScaledVector(f, .32).add(V3(0, .34, 0)) : H;
    man(p, 'D', hh.clone().addScaledVector(r, .05).addScaledVector(f, -.08), k, 'abierta'); man(p, 'I', hh.clone().addScaledVector(r, -.12), k * .9, 'abierta'); P3D.mirarA(p, AR, .8); return B0; };
  /* escribe en la planilla, sentada a la mesa */
  const escribe = (p, t, k = 1) => { man(p, 'D', V3(TX - .02, .81, PX[1] - .05 + .03 * Math.sin(t * 7)), k, 'agarre'); man(p, 'I', V3(TX + .02, .8, PX[1] + .22), k * .8, 'abierta'); PLA.position.set(TX, .795, PX[1]); PLA.rotation.set(-PI / 2, 0, PI / 2); };
  const mesa0 = () => { PLA.position.set(TX, .795, PX[1]); PLA.rotation.set(-PI / 2, 0, PI / 2); PLA.material = PLA0; TAZA.visible = true; TAZA.position.set(TX + .05, .79, PH[1] - .35); TAZA.rotation.set(0, 0, 0); CAL.position.set(TX + .02, .79, PX[1] - .3); };

  /* ---------------------------- C · el coliseo ---------------------------- */
  ESCENA.C = t => { [LA, SO, XI, HE].forEach(fuera); BAL.position.y = -10; TRO.visible = false; marcador('N'); mesa0(); publico(t, 0);
    /* P1 · el coliseo grita: las dos goleadoras corren con el balón */
    if (t < 7.11) { publico(t, 1); const a = camina(SO, t, -.3, [1.5, 5.5], [.6, -2.5], 'correr'), b = camina(LA, t, -.1, [-.8, 5.0], [-1.2, -1.8], 'correr'); const h = mh(SO, 'D'); BAL.position.set(h.x, .12 + Math.abs(Math.sin(t * 4.5)) * (h.y - .12), h.z + .1); void a; void b; return; }
    /* P2 · el público y el marcador */
    if (t < 10.58) { publico(t, 1); return; }
    /* P3 · Xiomara anota en la planilla; don Hermes, con los audífonos */
    if (t < 16.71) { sienta(XI, t, PX[0], PX[1], PI / 2); escribe(XI, t); P3D.mirarA(XI, V3(TX, .8, PX[1]), .85); sienta(HE, t, PH[0], PH[1], PI / 2); man(HE, 'D', V3(TX, .82, PH[1] - .1), .7, 'abierta'); P3D.mirarA(HE, V3(0, 1.6, -2), .7); return; }
    /* P4–P5 · los tiros: entran los del primer tiempo y fallan los del segundo */
    if (t < 19.0) { tiro(LA, t, 17.0, -1.1, -1.4, true); return; }
    if (t < 21.25) { tiro(SO, t, 19.25, 1.0, -1.2, true); return; }
    if (t < 23.3) { tiro(LA, t, 21.45, -1.3, -.6, false); return; }
    if (t < 25.26) { tiro(SO, t, 23.45, .9, -1.6, false); return; }
    /* P6 · don Hermes se para y grita su conclusión al aire */
    if (t < 35.95) { sienta(XI, t, PX[0], PX[1], PI / 2); escribe(XI, t, .8); P3D.mirarA(XI, t > 30 ? cab(HE) : V3(TX, .8, PX[1]), .8); pon(HE, PH[0] + .25, PH[1], PI / 2 + .25); act(HE, t, ['hablar_gestos', t - 25.2]); P3D.mirarA(HE, V3(0, 1.8, 0), .6); return; }
    /* P7 · Laura y Sofía, en la banda, recuperan el aire */
    if (t < 47.99) { pon(LA, 5.2, -.4, -PI / 2 + .5); act(LA, t, ['explicar_calma', t - 36]); P3D.mirarA(LA, cab(SO), .8); pon(SO, 5.0, .55, -PI / 2 - .6); act(SO, t, ['quieto_mujer', t]); P3D.mirarA(SO, cab(LA), .8); return; }
    /* P8 · Sofía pica el balón en la cancha; el público espera */
    if (t < 59.42) { publico(t, 0); pon(SO, .2, 1.2, PI); act(SO, t, ['de_pie', 1]); const h = mh(SO, 'D'); man(SO, 'D', V3(.32, .75 + .05 * Math.sin(t * 9), 1.0), .9, 'abierta'); BAL.position.set(.33, .12 + .6 * Math.abs(Math.sin(t * 4.5)), .95); void h; pon(LA, -1.6, 2.2, 2.6); act(LA, t, ['quieto_mujer', t]); P3D.mirarA(LA, BAL.position, .6); return; }
    /* P9 · Xiomara saca las cuentas */
    if (t < 71.92) { sienta(XI, t, PX[0], PX[1], PI / 2); if (t < 66) escribe(XI, t); else { enM(CAL, XI, 'I', { f: .04, y: .0 }); man(XI, 'I', V3(TX - .05, .92, PX[1] + .15), 1, 'agarre'); man(XI, 'D', V3(TX - .03, .95, PX[1] + .1 + .02 * Math.sin(t * 11)), 1, 'abierta'); } P3D.mirarA(XI, t < 66 ? V3(TX, .8, PX[1]) : CAL.position, .85); sienta(HE, t, PH[0], PH[1], PI / 2); P3D.mirarA(HE, V3(0, 1.6, 0), .6); return; }
    /* P10 · don Hermes celebra a Laura con una toalla roja, sin mirar la planilla */
    if (t < 84.69) { pon(HE, PH[0] + .25, PH[1], PI / 2 + .3); act(HE, t, [t > 78 ? 'celebrar' : 'hablar_gestos', t - 72]); P3D.mirarA(HE, V3(0, 1.6, 0), .6); sienta(XI, t, PX[0], PX[1], PI / 2); escribe(XI, t, .8); P3D.mirarA(XI, V3(TX, .8, PX[1]), .85); return; }
    /* P11 · Xiomara se da cuenta y mira a don Hermes */
    if (t < 91.34) { sienta(XI, t, PX[0], PX[1], PI / 2); const s = U(85.2, 85.8, t); escribe(XI, t, 1 - s); P3D.mirarA(XI, s > .5 ? cab(HE) : V3(TX, .8, PX[1]), .85); pon(HE, PH[0] + .25, PH[1], PI / 2 + .3); act(HE, t, ['hablar_gestos', t - 84]); P3D.mirarA(HE, V3(0, 1.6, 0), .6); return; }
    /* P12 · TURNO: el marcador muestra la puntería de todo el partido */
    if (t < 96.28) { marcador('P'); publico(t, 1); return; }
    /* P13 · Laura y Sofía se dan la mano en el centro de la cancha */
    if (t < 104.26) { pon(LA, -.42, 0, PI / 2); act(LA, t, [t > 97.5 && t < 100.1 ? 'apreton' : 'quieto_mujer', t - 97.5]); P3D.mirarA(LA, cab(SO), .8); pon(SO, .42, 0, -PI / 2); act(SO, t, [t > 97.5 && t < 100.1 ? 'apreton' : 'quieto_mujer', t - 97.5]); P3D.mirarA(SO, cab(LA), .8); return; }
    /* P14 · la planilla, el susto y el tinto derramado (cámara lenta); don Hermes corrige en vivo */
    if (t < 113.92) { const tt = t; sienta(XI, t, PX[0], PX[1], PI / 2); pon(HE, PH[0] + .25, PH[1], PI / 2 + .3); act(HE, t, [t > 109.6 ? 'hablar_gestos' : 'de_pie', t - 109.6]);
      const pas = U(106.2, 106.9, t), lee = t > 106.9; if (!lee) { man(XI, 'I', V3(lp(TX - .02, TX - .1, pas), lp(.8, .98, pas), lp(PX[1], PH[1] - .35, pas)), pas, 'agarre'); PLA.position.set(lp(TX, TX - .1, pas), lp(.795, 1.0, pas), lp(PX[1], PH[1] - .35, pas)); PLA.rotation.set(lp(-PI / 2, -.4, pas), PI / 2, 0); }
      else { const hp = mh(HE, 'I'); man(HE, 'I', P3D.huesoEn(HE, 'Head').addScaledVector(fre2(PI / 2 + .3), .32).add(V3(0, -.25, -.1)), 1, 'agarre'); PLA.position.copy(mh(HE, 'I')).add(V3(.04, .08, 0)); PLA.rotation.set(-.35, PI / 2 + .3, 0); if (tt > 108.3) PLA.material = PLAm; void hp; }
      /* la taza en la mano derecha: se ladea en el susto y el tinto cae sobre la hoja */
      const cop = P3D.huesoEn(HE, 'Head').addScaledVector(fre2(PI / 2 + .3), .3).add(V3(0, -.3, .18)); man(HE, 'D', cop, U(104.6, 105.4, t), 'agarre'); TAZA.position.copy(mh(HE, 'D')).add(V3(0, -.02, 0)); const ld = sm(107.75, 108.2, tt) * (1 - sm(109.0, 109.4, tt)); TAZA.rotation.set(0, 0, -1.6 * ld);
      if (tt > 107.9 && tt < 109.3) for (let i = 0; i < 26; i++) { const w = ((tt - 107.9) * 1.4 + i * .04) % .5; TIN.pon(TAZA.position.x + .05 + .03 * Math.sin(i), TAZA.position.y + .04 - w * 1.2 - 2.5 * w * w, TAZA.position.z + .03 * Math.cos(i * 2), .8 + .5 * hash(i)); }
      P3D.mirarA(HE, lee ? PLA.position : cab(XI), .85); P3D.mirarA(XI, cab(HE), .8); if (t > 109.6) man(XI, 'D', cab(XI, 0, -.02, .12), U(109.8, 110.3, t), 'abierta'); return; }
    /* P15 · el premio a la mejor puntería: Sofía levanta el trofeo y Laura aplaude */
    { publico(t, t > 121); TRO.visible = true; const up = U(116.5, 117.4, t); pon(SO, .3, .4, 0); act(SO, t, ['de_pie', 1]); const c = P3D.huesoEn(SO, 'Head').add(V3(0, lp(-.55, .32, up), .28)); TRO.position.copy(c); man(SO, 'D', c.clone().add(V3(-.07, .05, 0)), 1, 'agarre'); man(SO, 'I', c.clone().add(V3(.07, .05, 0)), 1, 'agarre'); P3D.mirarA(SO, up > .5 ? TRO.position : V3(0, 1.5, 3), .6);
      pon(LA, -.75, .6, .35); act(LA, t, [t > 117 ? 'aplaudir' : 'quieto_mujer', t - 117]); P3D.mirarA(LA, cab(SO), .8); pon(XI, .95, .9, -.9); act(XI, t, [t > 117.5 ? 'aplaudir' : 'quieto_mujer', t - 117.5]); P3D.mirarA(XI, cab(SO), .7); }
  };
  /* ---------------------------- E · afuera, al atardecer ---------------------------- */
  ESCENA.E = t => { [LA, SO, XI, HE].forEach(fuera); BAL.position.y = -10; TRO.visible = true; PLA.position.y = -10; TAZA.visible = false;
    pon(SO, -.4, 2.2, 0); act(SO, t, ['saludar', t - tOut]); TRO.position.copy(mh(SO, 'I')).add(V3(0, -.05, .05)); man(SO, 'I', P3D.huesoEn(SO, 'Spine2').add(V3(-.15, -.05, .3)), 1, 'agarre');
    pon(LA, -1.4, 2.4, .2); act(LA, t, ['saludar', t - tOut + .3]); pon(XI, .7, 2.3, -.15); act(XI, t, ['saludar', t - tOut + .6]); pon(HE, 1.7, 2.1, -.3); act(HE, t, ['saludar', t - tOut + .9]);
    for (let i = 0; i < 16; i++) { const u = ((t * .05 + i * .07) % 1); GEX.pon(OE + (i < 8 ? -11 + i * .8 : 5 + (i - 8) * .8), .0, 3 + 8 * u, 1, [0, PI * (i % 2), 0], ['#c8102e', '#0b8a96', '#e0a526', '#f2f2f2'][i % 4], ['#d8a878', '#b8865a', '#8a5a3a'][i % 3]); } };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pC = planoDe('C', 'int', { m: 8, z: 0 }), pK = planoDe('C', 'cu', { m: 3, z: 0 }), pT = planoDe('C', 'tur', { m: 6, z: -1 }), pE = planoDe('E', 'ext', { m: 14, z: 0 });
  PLANOS = [
    pC(0, [9, 7.5, 12], [0, 1.2, -1.5], 52, [5.5, 3.2, 7.5], [0, 1.2, -1.5], 48, { x: 0, z: 1, m: 12 }),
    pC(7.11, [3.5, 1.6, 2.0], [8.6, 3.2, -2.0], 52, [3.2, 1.6, 1.4], [8.6, 3.6, -3.5], 52, { x: 6, z: -2, m: 10 }),
    pK(10.58, [-4.6, 1.4, -.2], [-6.5, 1.05, .45], 44, [-4.75, 1.42, .1], [-6.5, 1.05, .55], 42, { x: -6.3, z: .5 }),
    pC(16.71, [-2.2, 1.6, 1.0], [-.3, 2.3, -4.8], 50, [-2.0, 1.65, .8], [-.3, 2.4, -4.8], 50, { x: -.5, z: -2.5 }),
    pC(19.0, [2.3, 1.6, 1.0], [.3, 2.3, -4.8], 50, [2.1, 1.65, .8], [.3, 2.4, -4.8], 50, { x: .5, z: -2.5 }),
    pC(21.25, [-2.4, 1.5, 1.6], [-.2, 2.3, -4.8], 50, [-2.2, 1.55, 1.4], [-.2, 2.4, -4.8], 50, { x: -.5, z: -2.5 }),
    pC(23.3, [2.2, 1.6, .7], [.2, 2.3, -4.8], 50, [2.0, 1.65, .5], [.2, 2.4, -4.8], 50, { x: .5, z: -2.5 }),
    pK(25.26, [-4.4, 1.55, .3], [-6.6, 1.25, .6], 46, [-4.55, 1.55, .45], [-6.6, 1.3, .8], 44, { x: -6.4, z: .6 }),
    pK(29.7, [-5.3, 1.6, 1.5], [-6.7, 1.55, 1.15], 38, [-5.4, 1.6, 1.45], [-6.7, 1.55, 1.15], 36, { x: -6.6, z: 1.1, near: .05 }),
    pK(35.95, [3.4, 1.5, -1.3], [5.1, 1.35, .1], 44, [3.55, 1.5, -1.0], [5.1, 1.35, .1], 42, { x: 5, z: 0 }),
    pC(47.99, [-3.6, 2.4, 6.5], [.5, 1.2, -3.0], 52, [-2.8, 2.3, 6.0], [.6, 1.2, -3.0], 52, { x: 0, z: 0, m: 10 }),
    pK(59.42, [-5.35, 1.35, .7], [-6.7, 1.05, .0], 40, [-5.45, 1.35, .55], [-6.7, 1.05, .0], 38, { x: -6.5, z: 0 }),
    pK(65.84, [-5.6, 1.16, .35], [-6.75, 1.05, -.08], 38, [-5.66, 1.16, .3], [-6.75, 1.05, -.08], 36, { x: -6.5, z: 0, near: .05 }),
    pK(71.92, [-4.8, 1.55, 2.4], [-6.6, 1.4, 1.1], 44, [-4.95, 1.55, 2.2], [-6.6, 1.4, 1.1], 42, { x: -6.5, z: .8 }),
    pK(84.69, [-5.5, 1.3, -.7], [-6.75, 1.12, .3], 40, [-5.6, 1.3, -.6], [-6.75, 1.12, .3], 38, { x: -6.6, z: .3 }),
    pT(91.34, [0, 5.0, 3.6], [0, 6.35, .3], 50, [0, 5.15, 3.2], [0, 6.38, .3], 48, { x: 0, z: 0 }),
    pK(96.28, [0, 1.55, 2.1], [0, 1.35, 0], 44, [.25, 1.55, 1.85], [0, 1.35, 0], 42, { x: 0, z: 0 }),
    pK(104.26, [-4.9, 1.45, -.2], [-6.65, 1.25, .6], 42, [-5.05, 1.45, -.05], [-6.65, 1.3, .7], 40, { x: -6.5, z: .5 }),
    pK(SLO[0], [-5.7, 1.4, .55], [-6.5, 1.32, 1.1], 36, [-5.75, 1.4, .6], [-6.5, 1.32, 1.1], 34, { x: -6.5, z: 1, near: .05 }),
    pK(SLO[1], [-4.95, 1.5, 1.7], [-6.65, 1.4, .8], 42, [-5.1, 1.5, 1.55], [-6.65, 1.4, .8], 40, { x: -6.5, z: .8 }),
    pK(113.92, [.3, 1.6, 3.3], [.1, 1.45, .5], 44, [.25, 1.6, 2.9], [.1, 1.5, .5], 42, { x: 0, z: .5 }),
    pC(121.3, [5.5, 4.5, 8.5], [0, 1.3, 0], 52, [4.0, 3.0, 6.8], [0, 1.4, .2], 48, { x: 0, z: 0, m: 10 }),
    pE(128.45, [.8, 1.65, 8.6], [0, 1.45, 1.8], 44, [6, 7, 25], [0, 2, -6], 54, { x: 0, z: 2, m: 20 })];
  /* portada: el tiro de Sofía hacia el aro */
  fotoPortada = P.foto(() => { dibujar(20.3); dibujar(20.3); P.cam.position.set(2.8, 1.5, .6); P.cam.lookAt(.4, 2.2, -4.2); P.cam.fov = P.fovAncho(54); P.cam.updateProjectionMatrix(); return 20.3; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
