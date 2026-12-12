  /* ---------------------------- reparto: el pastor Rói (48) y Mayra (21, de Bucaramanga) ---------------------------- */
  const R = await P3D.reparto({
    ro: { cuerpo: 'h', piel: 'clara', pelo: '#9a7a52', peinado: 'corto', barba: 'pelo', arrugas: .45, escala: 1.0, semilla: 48, ropa: { sup: { tipo: 'saco', color: '#ece4d2', color2: '#2f3f5f', estampa: 'nordico', cuello: 'alto', manga: 'larga' }, inf: { tipo: 'pantalon', color: '#5a5a52' }, pies: { tipo: 'botas', color: '#2a3028' }, cabeza: { tipo: 'lana', color: '#2f4a7a' } } },
    ma: { cuerpo: 'm', piel: 'triguena', pelo: 'castano', peinado: 'cola', escala: .93, semilla: 21, ropa: { sup: { tipo: 'buzo', color: '#e8a818', cuello: 'capota', manga: 'larga' }, inf: { tipo: 'jean', color: '#3f5f8a' }, pies: { tipo: 'tenis', color: '#f4f2ee' } } } }, P), { ro: RO, ma: MA } = R; ACT.push(RO, MA);
  RO.gestos = [[-2, 17.9, 'concentracion'], [17.9, 74.3, 'alegria'], [74.3, 88.8, 'concentracion'], [88.8, 999, 'alegria']];
  MA.gestos = [[-2, 17.9, 'preocupacion'], [17.9, 24, 'sorpresa'], [24, 74.3, 'alegria'], [74.3, 78.4, 'concentracion'], [78.4, 83.4, 'preocupacion'], [83.4, 85.6, 'neutro'], [85.6, 88.8, 'preocupacion'], [88.8, 999, 'alegria']];
  /* el antifaz y el morral se pegan a los huesos en la pose de referencia: siguen la cabeza y la espalda */
  FO.set = 'E'; const fija = (o, p, hueso, off, e = 1) => { const b = p.huesos[hueso]; o.position.copy(b.getWorldPosition(V3())).add(V3(...off)); o.quaternion.identity(); o.scale.setScalar(e); o.visible = true; o.updateMatrixWorld(true); b.attach(o); };
  pon(MA, 0, 0, 0, 0); act(MA, 0, ['de_pie', 0]); MA.raiz.updateMatrixWorld(true); fija(ANTF, MA, 'Head', [0, .07, .045], 1.15); fija(MOR, MA, 'Spine2', [0, -.24, -.17], .85); ANTF.visible = false; MOR.visible = false;
  const sienta = (p, t, x, z, ry, hh = .46, tc = 1.2) => { pon(p, x + .57 * Math.sin(ry), z + .57 * Math.cos(ry), ry, hh - .52); act(p, t, ['sentado', tc]); };
  const giro = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
  /* rebaño de apoyo: pastan alrededor de un centro, cada una con su giro */
  const pastan = (t, n, cx, cz, esc = 1, gir = 0) => rebano(t, n, (i, [dx, dz]) => ({ x: cx + dx * esc, z: cz + dz * esc, ry: gir + i * 1.3, come: .5 + .5 * Math.sin(t * .4 + i * 2), mira: .2 * Math.sin(t * .3 + i) }));
  /* rebaño que sigue una ruta en fila: arranca en t0, velocidad v, separación d */
  const enFila = (t, n, t0, A, Bp, v = .85, d = .85, o0 = 0) => { const Lr = Math.hypot(Bp[0] - A[0], Bp[1] - A[1]), ry = giro(A, Bp), ux = (Bp[0] - A[0]) / Lr, uz = (Bp[1] - A[1]) / Lr; rebano(t, n, (i, [dx]) => { const s = cl((t - t0) * v - (i + o0) * d, -99, Lr), mov = s > -99 && s < Lr && t > t0 ? 1 : 0, lat = .35 * Math.sin(i * 2.3); return { x: A[0] + ux * s - uz * lat, z: A[1] + uz * s + ux * lat, ry, camina: mov * (s > 0 ? 1 : .0), come: mov ? 0 : .7, rit: 1.9 }; }); };
  const limpia = () => { sinOvejas(); GAV.forEach(g => g.visible = false); [ANT, TAZA, ESC].forEach(o => o.visible = false); ANTF.visible = false; MOR.visible = false; };
  const bandera = (f, i, col, k, t) => { const q = BAND[f][i]; q.b.visible = k > .01; q.b.scale.setScalar(Math.max(.001, k)); q.b.rotation.y = .35 * Math.sin(t * 3 + i * .7); q.m.color.set(col); q.m.emissive.set(col); q.m.emissiveIntensity = .35; };

  /* ---------------------------- E · la granja junto a los acantilados ---------------------------- */
  ESCENA.E = t => { limpia(); MAR.u.t.value = t; if (AG.VT) AG.VT.value = t; BAND.forEach(F => F.forEach(q => q.b.visible = false)); PORT.rotation.y = 0;
    gaviotas(t, -4, 7, -24, 10);
    /* P1 · la costa al atardecer: Rói camina hacia el corral; las ovejas pastan */
    if (t < tCtx) { pastan(t, 9, 1.2, -2.6, 1.3, .4); camina(RO, t, 3.0, [2.0, -9.6], [-2.2, -3.6], 'andar', 1); return; }
    /* P2 · Rói guía el rebaño hacia el corral, con el sol bajo detrás */
    if (t < tMay) { camina(RO, t, tCtx - .3, [1.8, -3.9], [-3.6, -1.9], 'andar', 1); P3D.mirarA(RO, W(-5, 1.0, -1.2), .5); enFila(t, 9, tCtx + .2, [2.4, -4.6], [-3.4, -1.6], 1.15, .72); return; }
    /* P8 · Rói y Mayra salen al potrero, rumbo al muro del acantilado */
    if (t < tO[0]) { const a = camina(RO, t, tPre - .6, [5.6, -4.3], [5.6, -8.6], 'andar', 1), b = camina(MA, t, tPre - .3, [4.8, -4.4], [4.6, -8.5], 'andar_mujer', 1);
      if (t > 38.6) P3D.mirarA(MA, cab(RO), .6); if (t > 39.2) P3D.mirarA(RO, cab(MA), .5); pastan(t, 6, 2.6, -9.3, .9, 1.2); return; }
    /* P9 · Mayra acaricia una oveja; Rói mira (congelado en la pausa) */
    if (t < tP1 + .01) { pon(MA, 4.5, -9.3, -PI / 2 - .2); act(MA, t, ['quieto_mujer', t]); MA.huesos.Spine1.rotateX(.35); const ov = W(3.75, 0, -9.45); REB[0].pose(t, { x: ov.x, z: ov.z, ry: PI / 2 + .3, come: .2 + .2 * Math.sin(t * .6), mira: -.4 }); man(MA, 'D', ov.clone().add(V3(.05, .86 + .02 * Math.sin(t * 3), .05 * Math.sin(t * 2))), 1, 'abierta');
      P3D.mirarA(MA, ov.clone().add(V3(0, .8, 0)), .8); pon(RO, 5.3, -8.5, -PI / 2 - .9); act(RO, t, ['esperar_mayor', t]); P3D.mirarA(RO, cab(MA), .7); rebano(t, 6, (i, [dx, dz]) => i ? { x: 1.6 + dx, z: -8.0 + dz * .6, ry: i * 1.1, come: .6 + .4 * Math.sin(t * .5 + i), mira: 0 } : { x: -99, z: 0 }); REB[0].pose(t, { x: ov.x, z: ov.z, ry: PI / 2 + .3, come: .2 + .2 * Math.sin(t * .6), mira: -.4 }); return; }
    /* P10 · Mayra sentada en el muro, frente al mar; Rói apoyado a su lado */
    if (t < tVale1 + .76) { sienta(MA, t, 2.5, MZ + .05, PI, MY); P3D.mirarA(MA, t > 49 ? cab(RO) : W(2.5, 1.2, -30), .6); pon(RO, 3.45, MZ + .62, PI + .25); act(RO, t, ['explicar_calma', t - 46.7]); P3D.mirarA(RO, t > 50 ? cab(MA) : W(0, 2, -40), .55); pastan(t, 5, 4.0, -7.9, .9, 2.0); return; }
    /* P11 · Rói camina por el corredor entre las dos cercas y las ovejas lo siguen en fila */
    if (t < t5 - 1.46) { camina(RO, t, 53.4, [-3.4, -6.4], [3.6, -6.4], 'andar', 1); enFila(t, 9, 53.4, [-5.0, -6.4], [2.6, -6.4], 1.15, .7); return; }
    /* P12 · primer plano de Rói mirando el horizonte, con el sol en la cara */
    if (t < tS3) { pon(RO, 5.6, -10.9, PI + .35); act(RO, t, ['esperar_mayor', t + 10]); P3D.mirarA(RO, W(-2, 1.8, -40), .7); pastan(t, 4, 6.8, -7.5, .8, -1); return; }
    /* P13 · los dos frente al mar, de espaldas, a contraluz */
    if (t < TUR0) { sienta(MA, t, 2.5, MZ + .05, PI, MY); P3D.mirarA(MA, W(-3, 1, -40), .5); pon(RO, 1.6, MZ + .65, PI + .2); act(RO, t, ['esperar_mayor', t]); P3D.mirarA(RO, W(-3, 1.5, -40), .5); gaviotas(t, 0, 4, -22, 7); return; }
    /* P14 · TURNO: las dos cercas de 24 postes (un poste por hora); junio se ilumina en 19, diciembre en 5 y brillan los 7 + 7 de diferencia */
    if (t < TUR1) { const j0 = 66.7, d0 = 69.6, df = 71.15;
      for (let i = 0; i < 24; i++) { const luzJ = i >= JUN[0] && i <= JUN[1], luzD = i >= DIC[0] && i <= DIC[1], dif = luzJ && !luzD;
        const kJ = luzJ ? sm(j0 + (i - JUN[0]) * .06, j0 + (i - JUN[0]) * .06 + .25, t) : sm(67.95, 68.3, t), kD = luzD ? sm(d0 + (i - DIC[0]) * .12, d0 + (i - DIC[0]) * .12 + .25, t) : sm(70.3, 70.6, t);
        const pul = dif ? sm(df + (i < 12 ? (9 - i) : (i - 15)) * .05, df + .3, t) : 0; bandera(0, i, luzJ ? (pul > .5 ? COR : ORO) : NOC, kJ * (1 + .25 * pul * (.5 + .5 * Math.sin(t * 9))), t); bandera(1, i, luzD ? ORO : NOC, kD, t); }
      EP(0, 'junio · 19 h', -2.4, 2.05, -5.5, INK, U(67.6, 68.0, t), .72); EP(1, 'diciembre · 5 h', -2.2, 2.05, -7.3, INK, U(70.2, 70.6, t), .72);
      EP(7, '7 h', CX(6), 1.5, -5.5, COR, U(71.3, 71.6, t), .75); EP(8, '7 h', CX(18), 1.5, -5.5, COR, U(71.4, 71.7, t), .75); EP(2, '14 h de diferencia', .6, 2.6, -5.5, COR, U(71.7, 72.0, t), .72);
      pon(RO, 3.75, -6.4, -PI / 2 + .3); act(RO, t, ['explicar_manos', t - 60]); P3D.mirarA(RO, W(0, .6, -6.4), .6); enFila(t, 7, 66.0, [-5.2, -6.4], [2.9, -6.4], 1.05, .75); return; }
    /* P15 · Rói abre el portón del corral y entran las ovejas */
    if (t < tPero) { PORT.rotation.y = -1.35 * sm(72.5, 73.4, t); pon(RO, -3.55, -1.75, -PI / 2 - .4); act(RO, t, ['esperar_mayor', t]); man(RO, 'D', W(-4.3, .85, -1.2), 1 - sm(72.8, 73.2, t), 'agarre'); P3D.mirarA(RO, W(-4.6, .6, -3.0), .7);
      enFila(t, 9, 72.3, [-6.0, -3.6], [-5.0, 1.0], 1.05, .7); return; }
    /* P23 · cierre: Rói y Mayra saludan frente a la casa, con el rebaño; la cámara sube y muestra la costa */
    pon(RO, 5.0, -4.8, PI - .1); act(RO, t, [t < 106.5 ? 'saludar' : 'reirse', t < 106.5 ? t - tOut : t - 106.5]); pon(MA, 6.05, -4.85, PI + .12); act(MA, t, [t < 106.8 ? 'saludar' : 'reirse2', t < 106.8 ? t - tOut - .3 : t - 106.8]);
    P3D.mirarA(RO, W(5.5, 1.6, -9), .5); P3D.mirarA(MA, W(5.5, 1.6, -9), .5); pastan(t, 9, 3.2, -6.4, 1.1, .7); gaviotas(t, 2, 6, -14, 9);
  };

  /* ---------------------------- I · el cuarto de Mayra ---------------------------- */
  ESCENA.I = t => { limpia(); reloj(t); MAPA.scale.set(1, 1, 1); cortinas(t, 0); rayo([0, 0, 0], [0, 0, 1], 0); PUI.rotation.y = 0; SIL.position.set(-1.25, 0, -1.25); SIL.rotation.y = -PI / 2; solVentana(-3.0); CORT[1].position.x = VX1 + .2;
    /* P3a · el reloj del cuarto: las nueve de la noche */
    if (t < 15.9) { acostado(MA, t, BX, .5, -1.09, 0); return; }
    /* P3b · Mayra acostada con los ojos abiertos; la cortina se mueve y entra un rayo de sol */
    if (t < tRoi) { acostado(MA, t, BX, .5, -1.09, 0); P3D.mirarA(MA, W(BX - .3, 2.5, -1.0), .8); const k = sm(16.3, 17.0, t); cortinas(t, k); rayo([VX1 - .2, 1.7, -2.0], [BX - .05, .66, -1.6], .9 * k); return; }
    /* P4 · Rói toca, abre la puerta y entra; Mayra ya se sentó en la cama */
    const MX = 1.15, MZc = -.85, RX = -.35, RZ = .25, ryM = giro([MX, MZc], [RX, RZ]), ryR = giro([RX, RZ], [MX, MZc]);
    if (t < 24.0) { PUI.rotation.y = -1.25 * sm(17.95, 18.6, t); const u = camina(RO, t, 18.2, [-3.0, 1.15], [RX, RZ], 'andar', 1); if (u >= 1) { pon(RO, RX, RZ, ryR); act(RO, t, ['explicar_manos', t - 20.2]); } P3D.mirarA(RO, cab(MA), .6);
      sienta(MA, t, MX, MZc, ryM, .5); P3D.mirarA(MA, t > 18.6 ? cab(RO) : W(-2, 1.4, 1.2), .8); cortinas(t, .3); return; }
    /* P5 · Rói explica y señala la ventana */
    if (t < tDonde) { pon(RO, RX, RZ, ryR); const se = t > 26.2 && t < 27.8; act(RO, t, se ? ['senalar', t - 26.2] : ['explicar_manos', t - 20.2]); P3D.mirarA(RO, se ? W(VXC, 1.5, -2.2) : cab(MA), .7); sienta(MA, t, MX, MZc, ryM, .5); P3D.mirarA(MA, cab(RO), .8); cortinas(t, .2); return; }
    /* P6 · por encima del hombro de Mayra: el sol sobre el mar, a las nueve de la noche */
    if (t < tQui) { sienta(MA, t, MX, MZc, ryM, .5); P3D.mirarA(MA, W(VXC - .5, 1.5, -2.5), .9); pon(RO, RX, RZ, ryR); act(RO, t, ['explicar_calma', t - 28]); solVentana(-6.6); cortinas(t, .15); return; }
    /* P7 · Mayra despliega el mapa de senderos de los acantilados */
    if (t < tPre) { pon(MA, -1.36, -1.55, -PI / 2 + .1); act(MA, t, ['quieto_mujer', t]); MA.huesos.Spine1.rotateX(.3); const k = sm(31.6, 32.4, t); MAPA.scale.set(lp(.5, 1, k), 1, 1); man(MA, 'D', W(-1.84, .83, -1.62 + .2 * k), 1, 'abierta'); man(MA, 'I', W(-1.84, .83, -1.62 - .16 * k), 1, 'abierta'); P3D.mirarA(MA, W(-1.88, .78, -1.62), .9); SIL.position.set(-1.3, 0, -.75); return; }
    /* P16 · Mayra escribe de afán en su cuaderno (de lado: no se lee) */
    if (t < tAhora) { sienta(MA, t, -1.4, -1.25, -PI / 2, .5); const p = W(-1.84 + .03 * Math.sin(t * 9), .81, -1.12 + .05 * Math.sin(t * 4.3)); man(MA, 'D', p, 1, 'agarre'); enM(ESC, MA, 'D', { f: .02, y: -.01, rx: -.5, ry: .4 }); man(MA, 'I', W(-1.86, .8, -1.36), 1, 'abierta'); P3D.mirarA(MA, W(-1.85, .78, -1.2), .9); cuaderno((t - tPero) / (tPlan - tPero)); return; }
    /* P19–P20 · humor: con su té junto a la ventana, espera la noche; el reloj salta y el sol solo se corre de lado */
    SIL.position.set(VXC, 0, -1.05); SIL.rotation.y = PI;
    const sol = -2.9 - 1.6 * sm(85.6, 88.6, t); solVentana(sol);
    const oveja = (on) => { const q = W(VXC + .62, 0, -2.55); OVF.pose(t, { x: q.x, z: q.z, ry: PI - .5 + .5 * on, come: .8 * (1 - on), mira: -.35 * on }); };
    if (t < tSolb) { sienta(MA, t, VXC, -1.05, PI, .5); const c = junto(MA, .24, 0, -.33); TAZA.visible = true; TAZA.position.copy(c); TAZA.rotation.set(0, MA.raiz.rotation.y, 0); man(MA, 'D', c.clone().add(V3(.05, .02, 0)), 1, 'agarre'); man(MA, 'I', c.clone().add(V3(-.05, -.01, 0)), 1, 'agarre'); P3D.mirarA(MA, t < 84.7 ? W(VXC - .6, 1.45, -6) : W(RLX, RLY, -2.0), .85); oveja(0); return; }
    if (t < tResp) { sienta(MA, t, VXC, -1.05, PI, .5); const c = junto(MA, .24, 0, -.35 - .05 * sm(87.4, 88.4, t)); TAZA.visible = true; TAZA.position.copy(c); TAZA.rotation.set(0, MA.raiz.rotation.y, 0); man(MA, 'D', c.clone().add(V3(.05, .02, 0)), 1, 'agarre'); man(MA, 'I', c.clone().add(V3(-.05, -.01, 0)), 1, 'agarre'); const ca = sm(87.4, 88.4, t); MA.huesos.Spine1.rotateX(.25 * ca); P3D.mirarA(MA, t < 87.2 ? W(VXC + .4, 1.0, -3.0) : W(VXC, 1.2, -2.1), .8); oveja(sm(86.2, 86.8, t)); return; }
    /* P21 · remate: Rói entra con un antifaz; Mayra se lo pone y los dos se ríen */
    if (t < tDb) { PUI.rotation.y = -1.25 * (1 - sm(93.5, 94.5, t)); const u = camina(RO, t, tResp - .8, [-2.8, 1.15], [-1.0, -.95], 'andar', 1); const ry = giro([-1.0, -.95], [VXC, -1.05]); if (u >= 1) { pon(RO, -1.0, -.95, ry); act(RO, t, [t < 91.8 ? 'quieto_mujer' : 'reirse', t < 91.8 ? t : t - 91.8]); }
      sienta(MA, t, VXC, -1.05, PI + .6 * sm(89.0, 89.6, t), .5); const kD = sm(89.6, 90.1, t), kP = sm(90.5, 91.2, t);
      if (t < 90.4) { man(RO, 'D', junto(MA, .3, .18, -.18), kD, 'agarre'); ANT.visible = t > 88.9; ANT.position.copy(mh(RO, 'D')).add(V3(0, .03, 0)); ANT.rotation.set(-.5, ry, 0); P3D.mirarA(MA, cab(RO), .8); }
      else if (t < 91.2) { man(MA, 'D', junto(MA, .14 + .1 * (1 - kP), .04, .02), 1 - .6 * kP, 'agarre'); ANT.visible = true; ANT.position.copy(mh(MA, 'D')).add(V3(0, .04, 0)); ANT.rotation.set(0, MA.raiz.rotation.y, 0); P3D.mirarA(MA, cab(RO), .5); }
      else ANTF.visible = true;
      if (t > 91.2) P3D.mirarA(MA, cab(RO), .6); P3D.mirarA(RO, cab(MA), .7); cortinas(t, .1); return; }
    /* P22 · Mayra duerme con el antifaz, sonriendo; Rói corre la cortina y sale */
    SIL.position.set(-1.25, 0, -1.25); SIL.rotation.y = -PI / 2; acostado(MA, t, BX, .5, -1.09, 0); ANTF.visible = true; cierra(MA, 1); const kc = sm(97.0, 98.6, t); CORT[1].position.x = VX1 + .2 - 1.05 * kc; rayo([VX1 - .3 - kc * .9, 1.7, -2.0], [BX - .2, .62, -.7], .7 * (1 - kc));
    const u = camina(RO, t, 95.2, [-.2, -1.55], [VX1 + .25, -1.55], 'caminar_seguro', .5); if (u >= 1 && t < 99) { pon(RO, VX1 + .25, -1.55, PI); act(RO, t, ['quieto_mujer', t]); man(RO, 'D', W(VX1 + .2 - 1.05 * kc, 1.55, -1.93), 1, 'agarre'); }
    if (t >= 99) camina(RO, t, 99, [VX1 + .25, -1.55], [-2.9, 1.15], 'caminar_seguro', .7); P3D.mirarA(RO, t < 99 ? W(VXC, 1.6, -2) : cab(MA), .5); PUI.rotation.y = -1.25 * sm(99.2, 99.8, t) * (1 - sm(101.4, 102, t));
  };

  /* ---------------------------- D · diciembre imaginado: cae la oscuridad a mitad del acantilado ---------------------------- */
  ESCENA.D = t => { limpia(); MOR.visible = true;
    if (t < SLO[0]) { camina(MA, t, 77.6, [-5.8, -1.7], [3.2, -1.7], 'andar_mujer', 1); P3D.mirarA(MA, W(4, 1.4, -1.7), .4); return; }
    const k = sm(80.7, 81.3, t); pon(MA, -2.1, -1.7, PI / 2 + .3 * k); act(MA, t, [t < 81.0 ? 'andar_mujer' : 'mirar_alrededor', t < 81.0 ? t - 77.6 : (t - 81.0) * 1.4]); P3D.mirarA(MA, W(-6, 1.2 + .4 * k, -6), .6 * k);
  };
  mezclaLuz = t => { if (FO.set !== 'D') return { [FO.l]: 1 }; const k = sm(80.65, 81.35, t); return { dic: 1 - k, osc: k }; };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pE = planoDe('E', 'ext', { m: 12, z: -6 }), pEc = planoDe('E', 'cue', { m: 5, z: -9 }), pTu = planoDe('E', 'tur', { m: 9, z: -6.4 }), pI = planoDe('I', 'int', { m: 5, z: -.5, x: 0 }), pC = planoDe('I', 'cu', { m: 3.5, z: -.8 }), pD = planoDe('D', 'dic', { m: 8, z: -1.7 });
  PLANOS = [
    pE(0, [2, 13, 16], [-6, -10, -40], 50, [0, 11.5, 12], [-7, -10, -40], 48, { x: 0, z: -4, m: 26 }),
    pE(tCtx, [3.4, 1.35, 2.4], [-1.0, .9, -3.0], 44, [2.8, 1.3, 2.0], [-2.2, .9, -2.6], 42, { x: -1, z: -2, m: 10 }),
    pC(tMay, [RLX - .3, RLY - .08, -1.15], [RLX, RLY, -1.97], 30, [RLX - .22, RLY - .06, -1.35], [RLX, RLY, -1.97], 28, { x: 1, z: -1.5 }),
    pC(15.9, [.3, 1.75, .25], [1.35, .72, -1.35], 44, [.4, 1.7, .1], [1.35, .72, -1.4], 42, { x: 1.2, z: -1 }),
    pI(tRoi, [1.95, 1.72, -1.9], [-1.9, 1.15, 1.0], 46, [1.9, 1.7, -1.8], [-1.7, 1.15, .9], 44, { x: 0, z: 0 }),
    pI(20.6, [1.2, 1.6, 1.9], [.3, 1.25, -.3], 50, [1.1, 1.58, 1.75], [.3, 1.25, -.35], 48, { x: .2, z: -.2 }),
    pC(24.0, [.6, 1.5, -.55], [-.55, 1.55, .35], 38, [.5, 1.5, -.5], [-.55, 1.55, .35], 36, { x: -.4, z: .2 }),
    pC(tDonde, [1.95, 1.35, .3], [-1.0, 1.4, -2.05], 46, [1.85, 1.33, .15], [-1.0, 1.4, -2.05], 44, { x: .6, z: -1.2 }),
    pC(tQui, [-2.05, 1.5, -.25], [-1.55, 1.25, -1.55], 48, [-2.02, 1.48, -.35], [-1.55, 1.25, -1.55], 46, { x: -1.6, z: -1.3 }),
    pE(tPre, [4.9, 1.55, -12.6], [5.1, 1.15, -6.4], 46, [4.9, 1.5, -12.0], [5.0, 1.1, -7.6], 44, { x: 5, z: -7, m: 9 }),
    pEc(tO[0], [3.6, 1.25, -11.9], [4.2, .85, -9.4], 46, [3.75, 1.2, -11.7], [4.25, .85, -9.4], 44, { x: 4, z: -9.4, m: 6 }),
    pEc(tP1, [2.5, 1.32, -13.5], [2.95, 1.15, -11.3], 44, [2.7, 1.3, -13.3], [2.95, 1.15, -11.3], 42, { x: 3, z: -11, m: 6 }),
    pE(tVale1 + .76, [-1.6, 2.2, -10.9], [-1.4, .6, -6.4], 50, [.2, 2.2, -10.9], [.3, .6, -6.4], 50, { x: 0, z: -6.5, m: 10 }),
    pEc(t5 - 1.46, [5.35, 1.72, -12.4], [5.55, 1.62, -10.9], 34, [5.3, 1.7, -12.2], [5.55, 1.62, -10.9], 32, { x: 5.5, z: -11, m: 5 }),
    pE(tS3, [3.6, 1.7, -7.4], [-4.5, 1.6, -18], 46, [3.4, 1.62, -8.4], [-4.5, 1.6, -18], 44, { x: 3, z: -11, m: 8 }),
    pTu(TUR0, [.25, 5.0, -.4], [.25, .6, -6.4], 54, [.25, 4.8, -.7], [.25, .6, -6.4], 54, { x: 0, z: -6.4 }),
    pE(TUR1, [-2.1, 1.7, -5.6], [-4.6, .8, -1.4], 48, [-2.3, 1.65, -5.3], [-4.6, .8, -1.2], 46, { x: -4, z: -2, m: 8 }),
    pC(tPero, [-.65, 1.45, -.15], [-1.7, .98, -1.3], 44, [-.7, 1.42, -.25], [-1.7, .98, -1.3], 42, { x: -1.6, z: -1.2 }),
    pD(tPlan, [-2.4, 1.5, .9], [-4.0, 1.1, -1.7], 46, [.6, 1.5, .9], [-.7, 1.1, -1.7], 46, { x: -2, z: -1.7, m: 7 }),
    pD(SLO[0], [-.5, 1.45, .3], [-2.1, 1.25, -1.7], 44, [-.7, 1.5, .05], [-2.1, 1.3, -1.7], 42, { x: -2, z: -1.7, m: 6 }),
    pI(tAhora, [.8, 1.5, .45], [.05, 1.5, -2.0], 46, [.72, 1.5, .3], [.05, 1.5, -2.0], 44, { x: 0, z: -1.2 }),
    pC(tSolb, [VXC + .7, 1.05, -4.5], [VXC + .05, 1.18, -1.4], 36, [VXC + .62, 1.05, -4.3], [VXC + .05, 1.18, -1.4], 34, { x: 0, z: -2.5, m: 5 }),
    pI(tResp, [-1.8, 1.6, .3], [-.35, 1.15, -1.1], 46, [-1.75, 1.58, .2], [-.35, 1.15, -1.1], 44, { x: -.5, z: -.9 }),
    pI(tDb, [-.15, 1.65, .95], [1.15, .75, -1.25], 48, [-.05, 1.6, .8], [1.1, .75, -1.25], 46, { x: .5, z: -.8 }),
    pE(tOut, [5.55, 1.55, -8.8], [5.55, 1.3, -4.8], 44, [2.0, 8.6, -22], [4.5, .5, -2.5], 56, { x: 4, z: -6, m: 18 })];
  /* portada: la casa feroesa y el rebaño junto al acantilado, con el sol bajo */
  fotoPortada = P.foto(() => { dibujar(9.6); dibujar(9.6); P.cam.position.set(3.4, 1.6, 2.6); P.cam.lookAt(-1.6, 1.1, -4.0); P.cam.fov = P.fovAncho(54); P.cam.updateProjectionMatrix(); return 9.6; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
