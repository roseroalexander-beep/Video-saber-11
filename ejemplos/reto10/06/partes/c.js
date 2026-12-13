  /* ---------------------------- reparto: doña Aurora (66, tejedora mayor) y su nieta Mayerly (17) ---------------------------- */
  const VS = P3D.VESTUARIO3D;
  const R = await P3D.reparto({
    au: { cuerpo: 'm', piel: 'triguena', pelo: '#5e4a3c', peinado: 'mono', arrugas: .75, gafas: '#6b4a30', aretes: true, escala: .95, grueso: 1.06, semilla: 66, ropa: Object.assign({}, VS.tejedora, { extra: { bufanda: '#c8102e', bufanda2: '#d9a21b' } }) },
    ma: { cuerpo: 'm', piel: 'triguena', pelo: 'negro', peinado: 'cola', liga: '#d9a21b', escala: .97, semilla: 73, ropa: { sup: { tipo: 'buzo', color: '#2E8B77', cuello: 'capota' }, inf: { tipo: 'jean', color: '#5b84b5', doblez: true }, pies: { tipo: 'tenis', color: '#eceff1', color2: '#c8102e' } } } }, P), { au: AU, ma: MA } = R; ACT.push(AU, MA);
  AU.gestos = [[-2, 61, 'concentracion'], [61, 81.9, 'alegria'], [81.9, 93.2, 'alegria'], [93.2, 104.7, 'concentracion'], [104.7, 107.8, 'neutro'], [107.8, 999, 'alegria']];
  MA.gestos = [[-2, 23.4, 'alegria'], [23.4, 61, 'concentracion'], [61, 81.9, 'concentracion'], [81.9, 93.2, 'alegria'], [93.2, 101.6, 'alegria'], [101.6, 105.4, 'sorpresa'], [105.4, 107.8, 'preocupacion'], [107.8, 999, 'alegria']];
  const fuera = p => { p.raiz.position.y = -60; };
  /* sentada en la banca (asiento a 0,46 m) */
  /* el clip «sentado» deja la cadera 0,59 m detrás de la raíz y 0,61 m arriba: (x, z) es el punto del asiento */
  const sienta = (p, t, x, z, ry, h = .46) => { pon(p, x + .57 * Math.sin(ry), z + .57 * Math.cos(ry), ry, h - .52); act(p, t, ['sentado', 1.2]); };
  /* el telar en marcha: la lanzadera cruza y el batán aprieta la trama; ciclo de 1,7 s */
  const teje = (t, on = 1) => { const T = 1.7, n = Math.floor((t - 14) / T), ph = ((t - 14) / T) - n, u = sm(0, .42, ph), d = n % 2 ? 1 : -1; LAN.position.z = on ? d * lp(-.56, .56, u) : -.56; BAT.rotation.z = on ? -.17 * Math.sin(PI * cl((ph - .55) / .3)) : 0; BAT.updateMatrixWorld(true); };
  const manosTelar = (t, k = 1) => { const a = BAT.localToWorld(V3(-.05, -.66, .3)), b = BAT.localToWorld(V3(-.05, -.66, -.3)); man(AU, 'D', a, k, 'agarre'); man(AU, 'I', b, k, 'agarre'); };
  /* Mayerly escribe: la mano derecha (lado −x, porque mira a +z) hace renglones; el lápiz va en la mano */
  const escribe = (t, k = 1, v = 1) => { MA.huesos.Spine1.rotateX(.2 * k); man(MA, 'D', WT(1.2 + .035 * Math.sin(t * 7 * v), .812 + .004 * Math.abs(Math.sin(t * 14 * v)), -1.47 + .015 * Math.sin(t * 2.2)), k, 'agarre'); man(MA, 'I', WT(1.42, .8, -1.5), k * .9, 'abierta'); enM(LAP, MA, 'D', { f: .01, y: .0, rx: .9, rz: .3 }); };
  const PRO = { x: OB - .3, y: 0, z: .1, giro: .8, sentado: 1, jadea: .2, mira: 0, baja: .75, ladea: 0, cola: .25 };
  const perro = (t, o = {}) => RO.pose(t, Object.assign({}, PRO, o));
  const skeins = t => { for (let i = 0; i < 40; i++) { const x = -3.95 + i * .2, s = .07 * Math.sin(t * 1.3 + i * .7); SKE.pon(x, 2.0, -.95, 1, [0, .3 * Math.sin(i * 2.1), PI / 2 + s], SEDA[(Math.floor(i / 2) * 5) % SEDA.length]); } };

  /* ---------------------------- E · por fuera ---------------------------- */
  ESCENA.E = t => { [AU, MA].forEach(fuera); skeins(t); RO.raiz.visible = false;
    /* P1 · el taller entre moreras; Mayerly llega por el camino con el cuaderno */
    if (t < 7.92) { camina(MA, t, -.2, [.1, 13.2], [.2, 5.8], 'andar_casual'); return; }
    /* P2 · el corredor con las madejas secándose; ella camina hasta la puerta */
    if (t < 14.14) { const u = camina(MA, t, 7.92, [3.4, -1.45], [-.95, -1.6], 'andar_casual'); if (u >= 1) { pon(MA, -.95, -1.6, -PI / 2 - .3, .14); act(MA, t, ['quieto_mujer', t]); } else MA.raiz.position.y = .14; return; }
    /* P19–P20 · en el corredor: cuelgan juntas una bufanda; luego se ríen */
    if (t < 124.23) { pon(AU, .15, -1.55, .55, .14); act(AU, t, [t < 117.66 ? 'conversar' : 'reirse', t - 111]); pon(MA, 1.05, -1.4, -.75, .14); act(MA, t, [t < 117.66 ? 'explicar_calma' : 'reirse2', t - 111.3]); P3D.mirarA(AU, cab(MA), .7); P3D.mirarA(MA, cab(AU), .7);
      RO.raiz.visible = true; perro(t, { x: -1.0, y: .14, z: -1.0, giro: .9, baja: .1, jadea: .5, cola: .9, mira: .3 }); return; }
    /* P21 · cierre: saludan desde el corredor */
    pon(AU, -.35, -1.55, .15, .14); act(AU, t, ['saludar', t - tOut]); pon(MA, .55, -1.45, -.15, .14); act(MA, t, ['saludar', t - tOut + .4]); RO.raiz.visible = true; perro(t, { x: .1, y: .14, z: -.95, giro: .2, baja: 0, jadea: .6, cola: 1, mira: 0 });
  };

  /* ---------------------------- T · el taller por dentro ---------------------------- */
  ESCENA.T = t => { [AU, MA].forEach(fuera); RO.raiz.visible = true; HIL.ver(0); teje(t, 0); MON.visible = true; perro(t);
    /* P3–P4 · doña Aurora teje en el telar */
    if (t < 23.45) { sienta(AU, t, -2.0, -1.3, PI / 2); teje(t); manosTelar(t); P3D.mirarA(AU, WT(-1.45, .9, -1.3 + .3 * LAN.position.z), .7); return; }
    /* P5 · Mayerly abre el cuaderno: nadie anotó; encoge los hombros */
    if (t < 30.79) { sienta(MA, t, 1.3, -1.92, 0); const sh = U(27.9, 28.5, t) * (1 - U(29.6, 30.3, t)); man(MA, 'D', WT(lp(1.2, .98, sh), lp(.81, .98, sh), lp(-1.38, -1.5, sh)), 1, sh > .3 ? 'abierta' : 'agarre'); man(MA, 'I', WT(lp(1.42, 1.62, sh), lp(.8, .98, sh), lp(-1.42, -1.5, sh)), 1, 'abierta'); P3D.mirarA(MA, sh > .2 ? WT(-1.8, 1.2, -1.2) : WT(1.3, .79, -1.4), .8);
      sienta(AU, t, -2.0, -1.3, PI / 2); teje(t); manosTelar(t); return; }
    /* P6 · las prendas colgadas: bufandas y chales */
    if (t < 34.43) { sienta(AU, t, -2.0, -1.3, PI / 2); teje(t); manosTelar(t); return; }
    /* P7 · el taller completo: Aurora teje, Mayerly piensa con el lápiz */
    if (t < 44.0) { sienta(AU, t, -2.0, -1.3, PI / 2); teje(t); manosTelar(t); sienta(MA, t, 1.3, -1.92, 0); man(MA, 'D', cab(MA, -.04, -.13, .09), .9, 'agarre'); enM(LAP, MA, 'D', { f: .01, rx: -.6 }); man(MA, 'I', WT(1.42, .8, -1.42), .9, 'abierta'); P3D.mirarA(MA, WT(1.6, 2.2, 0), .5); return; }
    /* P8 · primer plano de Mayerly pensando */
    if (t < 51.35) { sienta(MA, t, 1.3, -1.92, 0); man(MA, 'D', cab(MA, -.05, -.12, .09), .95, 'agarre'); enM(LAP, MA, 'D', { f: .01, rx: -.6 }); man(MA, 'I', WT(1.42, .8, -1.42), .9, 'abierta'); P3D.mirarA(MA, WT(1.3 + .5 * Math.sin(t * .5), 2.0, .4), .6); return; }
    /* P9 · las manos de Aurora en el telar; el perro dormita junto al canasto */
    if (t < 61.0) { sienta(AU, t, -2.0, -1.3, PI / 2); teje(t); manosTelar(t); P3D.mirarA(AU, WT(-1.45, .9, -1.3), .7); perro(t, { baja: .9, jadea: 0, cola: .1 }); return; }
    /* P10 · Aurora deja el telar y le explica: una ecuación por columna */
    if (t < 65.21) { sienta(AU, t, -2.0, -1.3, PI / 2 - .9 * U(61, 61.8, t)); const g = U(61.4, 62.0, t); man(AU, 'D', cab(AU, .1, -.28, .3), g, 'abierta'); man(AU, 'I', WT(-1.62, .62, -.95), .6, 'agarre'); P3D.mirarA(AU, WT(.2, 1.25, -.2), .8); sienta(MA, t, 1.3, -1.92, 0); man(MA, 'I', WT(1.42, .8, -1.42), .9, 'abierta'); P3D.mirarA(MA, cab(AU), .7); return; }
    /* P11 · por encima del hombro de Aurora: Mayerly anota las madejas */
    if (t < 73.41) { sienta(AU, t, -2.0, -1.3, PI / 2 - .5); P3D.mirarA(AU, cab(MA), .8); sienta(MA, t, 1.3, -1.92, 0); escribe(t, 1); P3D.mirarA(MA, WT(1.25, .79, -1.47), .85); return; }
    /* P12 · las manos de Mayerly escriben; arriba, el reloj de las horas */
    if (t < 81.98) { sienta(MA, t, 1.3, -1.92, 0); escribe(t, 1); P3D.mirarA(MA, WT(1.25, .79, -1.47), .85); sienta(AU, t, -2.0, -1.3, PI / 2); teje(t); manosTelar(t); return; }
    /* P13 · TURNO: 8 bufandas y 3 chales sobre la mesa; Aurora las señala */
    if (t < 86.65) { MON.visible = false; TUR.visible = true; sienta(MA, t, 1.3, -1.92, 0); man(MA, 'I', WT(1.55, .8, -1.5), .7, 'abierta'); man(MA, 'D', WT(1.05, .8, -1.5), .7, 'abierta'); P3D.mirarA(MA, WT(1.3, .8, -1.2), .8);
      pon(AU, .3, -1.25, PI / 2 - .15); act(AU, t, [t > t8 - .2 ? 'senalar' : 'esperar_mayor', t > t8 - .2 ? t - t8 + .2 : t]); P3D.mirarA(AU, WT(1.25, .82, -1.25), .85);
      EP(2, '8 bufandas', 1.3, 1.02, -1.38, ROJ, U(t8 - .1, t8 + .3, t), .15); EP(3, '3 chales', 1.3, .98, -.92, ORO, U(t3c - .1, t3c + .3, t), .15); return; }
    /* P14 · comprobado: Aurora le pone la mano en el hombro */
    if (t < 93.28) { sienta(MA, t, 1.3, -1.92, 0); man(MA, 'I', WT(1.42, .8, -1.42), .8, 'abierta'); P3D.mirarA(MA, cab(AU), .7); pon(AU, .62, -1.82, 1.05); act(AU, t, ['esperar_mayor', t]); const hm = U(87.2, 88.0, t); man(AU, 'D', P3D.huesoEn(MA, 'RightShoulder').add(V3(0, .06, 0)), hm, 'abierta'); P3D.mirarA(AU, cab(MA), .8); return; }
    /* P15 · Mayerly copia la tabla fila por fila, muy segura */
    if (t < tRes) { sienta(MA, t, 1.3, -1.92, 0); escribe(t, 1, 1.4); P3D.mirarA(MA, WT(1.25, .79, -1.47), .85); MA.huesos.Head.rotateX(.06 * Math.sin(t * 6) * U(94, 95, t)); sienta(AU, t, -2.0, -1.3, PI / 2); teje(t); manosTelar(t); return; }
    /* P16 · cámara lenta: el cuaderno dice algo imposible; el lápiz se le cae */
    if (t < 104.78) { sienta(MA, t, 1.3, -1.92, 0); const c = U(102.3, 103.0, t); MA.huesos.Spine1.rotateX(.2 * (1 - c)); man(MA, 'D', WT(lp(1.2, 1.16, c), lp(.812, .9, c), lp(-1.47, -1.55, c)), 1 - .4 * c, 'abierta'); man(MA, 'I', WT(1.42, .8, -1.5), .9, 'abierta'); const lv = U(102.5, 103.2, t); P3D.mirarA(MA, WT(1.28, lp(.79, 1.2, lv), lp(-1.47, -1.0, lv)), .9);
      const f = U(102.4, 103.1, t); LAP.position.set(OB + 1.2, lp(.86, .79, f), lp(-1.48, -1.36, f)); LAP.rotation.set(f * 2.6, 0, PI / 2 + f * .8); return; }
    /* P17 · doña Aurora la mira por encima de las gafas */
    if (t < 107.9) { sienta(AU, t, -2.0, -1.3, PI / 2 - .35); man(AU, 'D', WT(-1.62, .88, -1.05), .7, 'agarre'); man(AU, 'I', WT(-1.6, .86, -1.55), .7, 'agarre'); P3D.mirarA(AU, WT(.8, 1.12, -1.55), .9); return; }
    /* P18 · Mayerly se ríe apenada y el perro desteje una madeja roja por todo el piso */
    if (t < 111.57) { sienta(MA, t, 1.3, -1.92, 0); const r = U(108.0, 108.5, t); man(MA, 'D', cab(MA, -.05, -.1, .12), r, 'abierta'); man(MA, 'I', cab(MA, .06, -.1, .12), r * .8, 'abierta'); MA.huesos.Spine2.rotateX(.06 * Math.sin(t * 13) * r); P3D.mirarA(MA, t > 110.4 ? P3D.huesoEn(AU, 'Head') : cab(AU), .7);
      sienta(AU, t, -2.0, -1.3, PI / 2 - .35); man(AU, 'I', WT(-1.6, .86, -1.55), .7, 'agarre'); const hd = U(110.1, 110.5, t); P3D.mirarA(AU, hd > .5 ? V3(OB + 1.1, .3, .9) : cab(MA), .8); AU.huesos.Head.rotateY(.18 * Math.sin(t * 7) * (1 - hd));
      const u = U(108.9, 110.4, t), p = HIL.cur.getPoint(.12 + .82 * u); HIL.ver(.12 + .88 * u); perro(t, { x: p.x + .22, z: p.z + .14, giro: -2.1, sentado: u >= 1 ? 1 : 0, baja: u >= 1 ? 0 : .8, jadea: .4, ladea: U(110.4, 110.8, t), cola: 1, mira: 0 }); return; }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pE = planoDe('E', 'ext', { m: 10, z: -1.5 }), pI = planoDe('T', 'int', { m: 4, z: -1.2 }), pC = planoDe('T', 'cu', { m: 2.5, z: -1.3 }), pT = planoDe('T', 'tur', { m: 2.5, z: -1.2 });
  PLANOS = [
    pE(0, [6.5, 4.4, 17], [0, 1.6, -2], 50, [4.0, 2.7, 12.5], [0, 1.6, -1.5], 46, { x: 0, z: 2, m: 16 }),
    pE(7.92, [4.8, 1.6, 2.3], [2.4, 1.35, -1.5], 46, [2.6, 1.6, 2.4], [-.8, 1.35, -1.6], 46, { x: 1, z: -1.3, m: 8 }),
    pI(14.14, [-.55, 1.45, .95], [-1.75, 1.05, -1.3], 44, [-.4, 1.5, .62], [-1.75, 1.05, -1.3], 42, { x: -1.6, z: -1.3 }),
    pC(19.9, [-1.2, 1.25, -.5], [-1.45, .9, -1.3], 38, [-1.12, 1.25, -.66], [-1.45, .9, -1.3], 36, { x: -1.4, z: -1.3, near: .05 }),
    pI(23.45, [1.55, 1.3, .65], [1.3, 1.02, -1.6], 44, [1.25, 1.32, .42], [1.3, 1.02, -1.6], 42, { x: 1.3, z: -1.5 }),
    pC(30.79, [2.45, 1.55, .5], [3.62, 1.5, -.9], 44, [2.55, 1.55, -.2], [3.62, 1.5, -1.5], 44, { x: 3.2, z: -.8 }),
    pI(34.43, [.35, 1.7, 2.75], [-.1, 1.05, -1.4], 54, [-.1, 1.75, 2.45], [-.1, 1.05, -1.4], 52, { x: 0, z: -1.2, m: 5 }),
    pC(44.0, [1.42, 1.22, -.6], [1.3, 1.2, -1.9], 38, [1.36, 1.22, -.75], [1.3, 1.2, -1.9], 36, { x: 1.3, z: -1.8, near: .05 }),
    pC(51.35, [-1.05, 1.45, -.35], [-1.75, 1.0, -1.3], 42, [-1.2, 1.45, -.25], [-1.8, 1.0, -1.3], 42, { x: -1.6, z: -1.3 }),
    pC(61.0, [-2.3, 1.32, .9], [-1.95, 1.15, -1.25], 40, [-2.25, 1.32, .75], [-1.95, 1.15, -1.25], 38, { x: -2, z: -1.1 }),
    pI(65.21, [.55, 1.38, -.35], [1.3, 1.02, -1.75], 42, [.7, 1.38, -.42], [1.3, 1.02, -1.75], 40, { x: 1.2, z: -1.5 }),
    pC(73.41, [1.05, 1.42, -.78], [1.28, .86, -1.45], 40, [1.08, 1.18, -.85], [1.3, 1.12, -1.9], 40, { x: 1.3, z: -1.5, near: .05 }),
    pT(81.98, [1.0, 2.0, 1.0], [1.05, .95, -1.25], 46, [.98, 1.9, .82], [1.05, .95, -1.25], 46, { x: 1.1, z: -1.2 }),
    pI(86.65, [1.05, 1.52, .8], [.98, 1.22, -1.85], 44, [.96, 1.52, .66], [.98, 1.22, -1.85], 42, { x: 1, z: -1.8 }),
    pC(93.28, [2.25, 1.22, -1.15], [1.3, 1.05, -1.75], 40, [2.12, 1.24, -1.3], [1.3, 1.05, -1.75], 38, { x: 1.3, z: -1.8 }),
    pC(tRes, [1.33, 1.0, -1.12], [1.3, 1.02, -1.92], 36, [1.32, 1.0, -1.25], [1.3, 1.02, -1.92], 34, { x: 1.3, z: -1.9, near: .05 }),
    pC(104.78, [-1.12, 1.32, -.98], [-1.98, 1.22, -1.3], 38, [-1.2, 1.32, -1.02], [-1.98, 1.22, -1.3], 36, { x: -2, z: -1.3, near: .05 }),
    pI(107.9, [.7, 1.45, 2.7], [-.1, .75, -.7], 54, [.55, 1.4, 2.5], [-.1, .7, -.5], 52, { x: 0, z: -.5, m: 5 }),
    pE(111.57, [2.9, 1.6, 2.5], [.6, 1.35, -1.3], 44, [2.5, 1.6, 2.2], [.6, 1.35, -1.3], 42, { x: .6, z: -1.3, m: 7 }),
    pE(117.66, [-1.9, 1.5, 1.7], [.6, 1.3, -1.3], 44, [-1.6, 1.52, 1.5], [.6, 1.3, -1.3], 42, { x: .3, z: -1.3, m: 7 }),
    pE(124.23, [1.4, 1.7, 3.6], [.1, 1.4, -1.3], 46, [6.5, 6.2, 21], [0, 1, -8], 54, { x: 0, z: 0, m: 20 })];
  /* portada: el taller completo, con el telar, la mesa y las dos */
  fotoPortada = P.foto(() => { dibujar(39.5); dibujar(39.5); P.cam.position.set(OB + .4, 1.62, 2.35); P.cam.lookAt(OB - .25, 1.05, -1.3); P.cam.fov = P.fovAncho(52); P.cam.updateProjectionMatrix(); return 39.5; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
