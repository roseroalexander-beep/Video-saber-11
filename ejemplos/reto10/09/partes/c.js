  /* ---------------------------- reparto: el mestre Josué (68) y la aprendiz Raíssa (14) ---------------------------- */
  const R = await P3D.reparto({
    jo: { cuerpo: 'h', piel: 'morena', pelo: '#5a5048', peinado: 'corto', barba: 'pelo', arrugas: .85, escala: .97, semilla: 68, ropa: { sup: { tipo: 'camisa', color: '#e8d8b8', cuello: 'camisa', manga: 'remangada', estampa: 'cuadros', color2: '#c8803a', esc: .12, dentro: true }, inf: { tipo: 'pantalon', color: '#4a3a2c' }, pies: { tipo: 'zapato', color: '#5b3d28' }, cabeza: { tipo: 'aguadeno', color: '#8a5a2c', cinta: '#3a2214' } } },
    ra: { cuerpo: 'm', piel: 'triguena', pelo: 'negro', peinado: 'trenza', escala: .9, semilla: 14, ropa: { sup: { tipo: 'blusa', color: '#0b8a96', manga: 'corta', cuello: 'redondo' }, inf: { tipo: 'jean', color: '#5b84b5' }, pies: { tipo: 'sandalia', color: '#5b3d28' } } } }, P), { jo: JO, ra: RA } = R; ACT.push(JO, RA);
  JO.gestos = [[-2, 29.4, 'concentracion'], [29.4, 69.3, 'alegria'], [69.3, 77.2, 'alegria'], [77.2, 87.4, 'concentracion'], [87.4, 999, 'alegria']];
  RA.gestos = [[-2, 29.4, 'alegria'], [29.4, 69.3, 'concentracion'], [69.3, 81.7, 'alegria'], [81.7, 87.4, 'sorpresa'], [87.4, 90.8, 'preocupacion'], [90.8, 999, 'alegria']];
  const fuera = p => { p.raiz.position.y = -60; };
  const JX = -.3, JZ = -1.0, RX = 1.75, RZ = -1.12;
  /* el giro de la plancha (0 = boca arriba a la izquierda del papel, 1 = boca abajo sobre el papel) */
  const gira = f => { PIV.position.set(-.2, YM, -.3); PIV.rotation.set(0, 0, -PI * f); PIV.updateMatrixWorld(true); };
  const enPlancha = (x, z) => PIV.localToWorld(V3(x, .035, z));
  /* Josué se inclina sobre la mesa */
  const josue = (t, clip = 'esperar_mayor', tc) => { pon(JO, JX, JZ, 0); act(JO, t, [clip, tc ?? t]); JO.huesos.Spine1.rotateX(.22); };
  const raissa = (t, clip = 'quieto_mujer', tc) => { pon(RA, RX, RZ, 0); act(RA, t, [clip, tc ?? t]); RA.huesos.Spine1.rotateX(.18); };

  /* ---------------------------- T · el taller ---------------------------- */
  ESCENA.T = t => { [JO, RA].forEach(fuera); PAJ.visible = false; ROD.visible = false; GUB.visible = false; PAR.position.y = -10; gira(t < tVol ? 0 : t < tTal + 3.5 ? 1 : 0); pPJ(t > 19.4); papelCon(t > 72.0 ? TPOK : TP0); PRtop.map = t > 80.9 ? TPRt : TPR;
    pajaro(V3(-1.25, 1.07, -2.28), -PI / 2, 0);
    /* P3 · Josué termina de tallar la plancha (de lado: no se lee el dibujo) */
    if (t < 18.73) { josue(t); GUB.visible = true; const p = enPlancha(-.2 + .06 * Math.sin(t * 3), .05 * Math.cos(t * 2.2)); man(JO, 'D', p.clone().add(V3(0, .05, 0)), 1, 'agarre'); GUB.position.copy(mh(JO, 'D')); GUB.rotation.set(.7, 0, .3); man(JO, 'I', enPlancha(-.32, .12), .9, 'abierta'); P3D.mirarA(JO, enPlancha(-.2, 0), .9); raissa(t); P3D.mirarA(RA, enPlancha(-.2, 0), .6); return; }
    /* P4 · el rodillo entinta la plancha */
    if (t < 20.89) { josue(t); ROD.visible = true; const u = (Math.sin((t - 18.7) * 4.5) + 1) / 2, p = enPlancha(-.2, lp(-.12, .12, u)); ROD.position.copy(p).add(V3(0, .03, 0)); man(JO, 'D', p.clone().add(V3(0, .15, .04)), 1, 'agarre'); P3D.mirarA(JO, p, .9); return; }
    /* P5 · la voltea como una página y la presiona sobre el papel */
    if (t < 29.49) { josue(t); const f = sm(21.3, 22.7, t); gira(f); const a = enPlancha(-.12, .1), b = enPlancha(-.12, -.1); man(JO, 'D', a.add(V3(0, .04, 0)), 1, 'abierta'); man(JO, 'I', b.add(V3(0, .04, 0)), 1, 'abierta'); if (t > 23.9 && t < 25.2) JO.huesos.Spine1.rotateX(.08 * Math.sin((t - 23.9) * 8)); P3D.mirarA(JO, V3(0, YM, -.3), .9); raissa(t); P3D.mirarA(RA, V3(0, YM, -.3), .7); return; }
    /* P6–P7 · Raíssa mira; Josué espera con las manos sobre la plancha (pausa congelada) */
    if (t < 45.49) { josue(t); man(JO, 'D', enPlancha(-.15, .08).add(V3(0, .04, 0)), .9, 'abierta'); P3D.mirarA(JO, t > 36 ? cab(RA) : V3(0, YM, -.3), .8); raissa(t, t > 35 ? 'explicar_calma' : 'quieto_mujer', t - 35); P3D.mirarA(RA, t > 36 ? cab(JO) : V3(0, YM, -.3), .8); return; }
    /* P8 · Josué explica con las manos: voltear como una página */
    if (t < 60.47) { pon(JO, JX, JZ, .45); act(JO, t, ['explicar_manos', t - 45.5]); P3D.mirarA(JO, cab(RA), .8); raissa(t); P3D.mirarA(RA, cab(JO), .85); return; }
    /* P9 · frota el respaldo de la plancha con una cuchara de madera */
    if (t < TUR0) { josue(t); const p = enPlancha(-.2 + .07 * Math.cos(t * 5), .06 * Math.sin(t * 5)); man(JO, 'D', p.add(V3(0, .05, 0)), 1, 'agarre'); man(JO, 'I', enPlancha(-.36, -.1).add(V3(0, .03, 0)), .9, 'abierta'); P3D.mirarA(JO, V3(0, YM, -.3), .9); raissa(t); P3D.mirarA(RA, V3(0, YM, -.3), .7); return; }
    /* P10 · TURNO: levanta la plancha y aparece la lámina, con el sol arriba a la derecha */
    if (t < TUR1) { josue(t); const f = 1 - sm(71.9, 72.9, t); gira(f); man(JO, 'D', enPlancha(-.38, 0).add(V3(0, .02, 0)), 1 - .5 * U(73.2, 73.8, t), 'agarre'); P3D.mirarA(JO, V3(0, YM, -.3), .9);
      EP(2, 'plancha', -.4, YM + .24, -.3, INK, U(72.9, 73.3, t), .11); EP(3, 'lámina', .02, YM + .24, -.3, TUR, U(73.4, 73.8, t), .11); return; }
    /* P11 · Josué sonríe con su lámina */
    if (t < tPero) { josue(t, 'reirse', t - TUR1); P3D.mirarA(JO, V3(JX, 1.5, 1.5), .5); return; }
    /* P12 · Raíssa talla su propia plancha, idéntica a la lámina */
    if (t < tImp) { raissa(t); GUB.visible = true; const p = V3(1.55 + .06 * Math.sin(t * 3), .86, -.55 + .05 * Math.cos(t * 2.2)); man(RA, 'D', p.clone().add(V3(0, .05, 0)), 1, 'agarre'); GUB.position.copy(mh(RA, 'D')); GUB.rotation.set(.7, 0, .3); man(RA, 'I', V3(1.42, .85, -.45), .9, 'abierta'); P3D.mirarA(RA, V3(1.55, .84, -.55), .9); return; }
    /* P13 · levanta su hoja (vista desde atrás) y en cámara lenta el pájaro sale volando… de cola */
    if (t < 87.4) { pon(RA, RX, RZ, -.35); act(RA, t, ['quieto_mujer', t]); const k = U(82.0, 82.7, t), c = P3D.huesoEn(RA, 'Head').add(V3(-.05, lp(-.45, -.05, k), .32)); PAR.position.copy(c); PAR.rotation.set(0, -.35 + PI, 0); man(RA, 'D', c.clone().add(V3(-.2, -.1, 0)), k, 'agarre'); man(RA, 'I', c.clone().add(V3(.2, -.1, 0)), k, 'agarre'); P3D.mirarA(RA, t > SLO[0] ? V3(-1.25, 1.1, -2.3) : c, .85);
      const v = cl((t - 85.3) / .6); pajaro(V3(-1.25 + .1 * v, 1.07 + .5 * v * v + .3 * v, -2.28 - 1.2 * v), -PI / 2, t * (v > 0 ? 40 : 0)); return; }
    /* P14 · la pila de hojas impresas al revés; Josué se ríe */
    if (t < tResp) { raissa(t); man(RA, 'D', cab(RA, -.03, -.02, .1), U(88.3, 88.8, t), 'abierta'); P3D.mirarA(RA, V3(2.02, .85, -.5), .8); pon(JO, JX + .7, JZ + .05, .6); act(JO, t, ['reirse', t - 87.4]); P3D.mirarA(JO, cab(RA), .8); return; }
    /* P15 · Josué le muestra a Raíssa cómo voltearla: los dos se ríen */
    pon(JO, JX + .4, JZ, .35); act(JO, t, [t < 97 ? 'explicar_manos' : 'reirse', t - 91]); P3D.mirarA(JO, cab(RA), .8); pon(RA, JX + 1.25, JZ + .05, -.5); act(RA, t, [t < 99 ? 'quieto_mujer' : 'reirse2', t - 99]); P3D.mirarA(RA, cab(JO), .8);
  };
  /* ---------------------------- F · la calle de la feria ---------------------------- */
  ESCENA.F = t => { [JO, RA].forEach(fuera); PAJ.visible = false; ROD.visible = false; GUB.visible = false; PAR.position.y = -10; gira(0);
    /* P1–P2 · la calle con banderitas; Raíssa llega con hojas; Josué en la puerta */
    if (t < tMan) { const u = camina(RA, t, -.3, [-6.5, 1.0], [-.9, -1.9], 'andar_alegre'); if (u >= 1) { pon(RA, -.9, -1.9, .4); act(RA, t, ['quieto_mujer', t]); } if (t > tMed) { pon(JO, .3, -3.0, -.15); act(JO, t, ['saludar', t - 6.4]); P3D.mirarA(JO, cab(RA), .7); } return; }
    /* P16 · cierre: los dos saludan desde el puesto de la feria */
    pon(JO, 2.7, -1.45, .1); act(JO, t, ['saludar', t - tOut]); pon(RA, 3.6, -1.4, -.15); act(RA, t, ['saludar', t - tOut + .4]);
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pF = planoDe('F', 'ext', { m: 10, z: -1 }), pI = planoDe('T', 'int', { m: 4, z: -.5 }), pC = planoDe('T', 'cu', { m: 2.5, z: -.5 }), pT = planoDe('T', 'tur', { m: 2, z: -.3 });
  PLANOS = [
    pF(0, [5.5, 2.6, 7.5], [-1.5, 1.5, -2.0], 50, [3.6, 2.0, 6.0], [-1.0, 1.5, -2.2], 48, { x: -1, z: -1, m: 12 }),
    pF(tMed, [2.2, 1.6, 2.6], [-.2, 1.6, -2.4], 46, [1.8, 1.6, 2.2], [-.2, 1.6, -2.5], 44, { x: 0, z: -2 }),
    pC(tMan, [.15, 1.12, .4], [-.3, 1.32, -1.0], 40, [.05, 1.12, .3], [-.3, 1.32, -1.0], 38, { x: -.3, z: -.8 }),
    pC(tTin, [.25, 1.12, .1], [-.42, .9, -.32], 38, [.2, 1.12, .05], [-.42, .9, -.32], 36, { x: -.3, z: -.3, near: .05 }),
    pC(tVol, [1.25, 1.05, -.3], [-.1, .95, -.3], 42, [1.2, 1.1, -.15], [-.1, .95, -.3], 40, { x: 0, z: -.4 }),
    pI(tCual, [.9, 1.55, 1.6], [.6, 1.2, -1.0], 48, [.7, 1.55, 1.4], [.6, 1.2, -1.0], 46, { x: .6, z: -.8, m: 5 }),
    pC(38.07, [1.9, 1.35, .1], [1.75, 1.3, -1.12], 40, [1.85, 1.35, .0], [1.75, 1.3, -1.12], 38, { x: 1.7, z: -1 }),
    pI(tS1, [.55, 1.5, 1.4], [.5, 1.35, -1.1], 46, [.45, 1.5, 1.2], [.5, 1.35, -1.1], 44, { x: .6, z: -1 }),
    pC(tS3, [.1, 1.35, .45], [-.25, 1.1, -.7], 40, [.0, 1.35, .35], [-.25, 1.1, -.7], 38, { x: -.3, z: -.6 }),
    pT(TUR0, [-.2, 1.78, .5], [-.2, YM, -.32], 46, [-.2, 1.66, .38], [-.2, YM, -.32], 44, { x: -.2, z: -.3, near: .05 }),
    pC(TUR1, [-.15, 1.5, .3], [-.3, 1.5, -1.0], 38, [-.18, 1.5, .2], [-.3, 1.5, -1.0], 36, { x: -.3, z: -1 }),
    pC(tPero, [2.2, 1.38, .4], [1.7, 1.12, -1.0], 44, [2.12, 1.38, .3], [1.7, 1.12, -1.0], 42, { x: 1.7, z: -.8 }),
    pC(tImp, [1.85, 1.4, .65], [1.6, 1.3, -1.1], 42, [1.8, 1.4, .55], [1.6, 1.3, -1.1], 40, { x: 1.6, z: -1 }),
    pC(SLO[0], [.3, 1.35, .3], [-1.3, 1.25, -2.35], 44, [.25, 1.38, .2], [-1.3, 1.35, -2.6], 44, { x: -1, z: -2 }),
    pI(87.4, [1.0, 1.55, 1.6], [1.1, 1.2, -1.0], 48, [.9, 1.55, 1.4], [1.1, 1.2, -1.0], 46, { x: 1, z: -1 }),
    pI(tResp, [.5, 1.55, 1.5], [.4, 1.3, -1.0], 46, [.35, 1.55, 1.3], [.4, 1.3, -1.0], 44, { x: .4, z: -1 }),
    pF(tOut, [3.4, 1.6, 3.6], [3.1, 1.4, -1.6], 46, [7, 7, 20], [0, 2, -6], 54, { x: 3, z: -1, m: 20 })];
  /* portada: Josué voltea la plancha sobre el papel; Raíssa mira */
  fotoPortada = P.foto(() => { dibujar(22.0); dibujar(22.0); P.cam.position.set(.9, 1.35, .9); P.cam.lookAt(.2, 1.0, -.6); P.cam.fov = P.fovAncho(50); P.cam.updateProjectionMatrix(); return 22.0; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
