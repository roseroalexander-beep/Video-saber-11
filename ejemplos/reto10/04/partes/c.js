  /* ---------------------------- reparto: Pak Slamet (61, dalang) y Dewi (15, aprendiz) ---------------------------- */
  const VS = P3D.VESTUARIO3D;
  const R = await P3D.reparto({
    ps: { cuerpo: 'h', piel: 'triguena', pelo: 'negro', peinado: 'corto', barba: 'sombra', semilla: 31, ropa: VS.titiriteroJava },
    de: { cuerpo: 'm', piel: 'triguena', pelo: 'negro', peinado: 'trenza', semilla: 17, ropa: { sup: { tipo: 'blusa', color: '#f2e4cc', manga: 'larga', cuello: 'redondo' }, inf: { tipo: 'pantalon', color: '#4a2a2a', estampa: 'batik', color2: '#c9a24a', esc: .12 }, pies: { tipo: 'sandalia', color: '#5b3d28' } } } }, P), { ps: PS, de: DE } = R; ACT.push(PS, DE);
  PS.gestos = [[-2, 31, 'concentracion'], [31, 44.2, 'preocupacion'], [44.2, 78.1, 'concentracion'], [78.1, 87.9, 'preocupacion'], [87.9, 93, 'sorpresa'], [93, 999, 'alegria']];
  DE.gestos = [[-2, 31, 'alegria'], [31, 44.2, 'concentracion'], [44.2, 78.1, 'alegria'], [78.1, 87.9, 'concentracion'], [87.9, 96.4, 'sorpresa'], [96.4, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; };
  const PSP = [.55, -.32], DEP = [-.58, -.32];
  const camPos = () => P.cam.position.clone();
  /* títere a distancia d (m) de la lámpara, sostenido por la mano derecha de quien se diga */
  const tit = (p, d, t, o = {}) => { const y = YL + (o.dy || 0) + .012 * Math.sin(t * 2.1), z = -d, rz = (o.rz || 0) + .04 * Math.sin(t * 1.4); const S = ponTitere(o.x || 0, y, z, rz); if (p) { man(p, o.l || 'D', V3(o.x || 0, y - .27, z + .01), 1, 'agarre'); P3D.mirarA(p, PUP.position, o.mira ?? .8); } return S; };
  const vida = t => { const f = .85 + .1 * Math.sin(t * 13) + .06 * Math.sin(t * 7.3 + 1); LUZL.intensity = 2.0 * f; LLA.scale.set(1, .9 + .25 * Math.sin(t * 11), 1); LLA2.scale.setScalar(.9 + .2 * f); MTE.emissiveIntensity = .5 * (.9 + .1 * f); AG.VT.value = t;
    const ri = t > tRie - .1 && t < 93.0 ? 1 : 0; SPUB.forEach(([x, z, e, c, k], i) => { const b = ri ? .04 * Math.abs(Math.sin(t * 9 + i)) : .006 * Math.sin(t * 1.3 + i); PUB.pon(x, -.5 * e + b, z, e, [ri ? -.15 * Math.abs(Math.sin(t * 9 + i)) : 0, .1 * Math.sin(i * 7), 0], c, k); }); };
  /* ---------------------------- T · el teatro ---------------------------- */
  ESCENA.T = t => { [PS, DE].forEach(fuera); vida(t);
    /* P1 · el error típico: Dewi acerca el títere a la pantalla y la sombra se encoge */
    if (t < 7.87) { pon(DE, DEP[0], DEP[1] - .15, PI / 2, 0); act(DE, t, ['de_pie', t]); const d = lp(.6, .82, U(5.2, 6.6, t)); tit(DE, d, t, { l: 'I' }); pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); P3D.mirarA(PS, PUP.position, .7); return; }
    /* P2 · afuera: el pendopo encendido en la noche */
    if (t < 13.22) { pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, .6, t); pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); return; }
    /* P3 · Pak Slamet y su gigante */
    if (t < 17.46) { pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t * .6]); tit(PS, .6, t, { dy: .05 * U(13.4, 14.4, t), mira: .9 }); pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); P3D.mirarA(DE, PUP.position, .7); return; }
    /* P4 · el montaje: lámpara, títere, pantalla */
    if (t < 24.56) { pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, .6, t); pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); P3D.mirarA(DE, V3(0, 1.1, ZP), .7); return; }
    /* P5 · del lado del público: la sombra del gigante */
    if (t < 27.33) { pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, .6, t, { rz: .08 * Math.sin(t * 2) }); return; }
    /* P6 · la lámpara no se mueve: Pak Slamet la protege con la mano */
    if (t < 30.94) { pon(PS, PSP[0] - .05, PSP[1] + .25, -PI / 2 - .3, 0); act(PS, t, ['de_pie', t]); man(PS, 'I', V3(.08, YL + .1, .1), U(27.5, 28.1, t) * .8, 'abierta'); P3D.mirarA(PS, LAMP, .9); ponTitere(0, YL, -.6, 0); pon(DE, 1.9, .3, -PI / 2, 0); act(DE, t, ['de_pie', t]); return; }
    /* P7 · la pregunta: los dos miran el títere */
    if (t < 34.14) { pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, .6, t, { mira: .9 }); pon(DE, DEP[0], DEP[1], PI / 2 - .2, 0); act(DE, t, ['de_pie', t]); P3D.mirarA(DE, cab(PS), .8); return; }
    /* P8 · el público espera; Dewi toma el títere (congelado en la pausa) */
    if (t < 39.9) { pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, .6, t); return; }
    if (t < 44.2) { pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); tit(DE, .6, t, { l: 'I', mira: .9 }); pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); P3D.mirarA(PS, cab(DE), .8); return; }
    /* P9 · paso 1: Pak Slamet aviva la mecha; la luz se ve en la tela */
    if (t < 53.77) { pon(PS, .3, .02, -PI / 2 - .5, 0); act(PS, t, ['de_pie', t]); man(PS, 'D', V3(.05 + .02 * Math.sin(t * 4), YL + .06, .04), U(45.4, 46.2, t) * (1 - U(51, 51.6, t)) * .9, 'agarre'); P3D.mirarA(PS, LAMP, .9); pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); tit(DE, .6, t, { l: 'I', mira: .6 }); return; }
    /* P10 · comprobamos: Dewi mide el títere con la cinta */
    if (t < 59.37) { pon(DE, DEP[0], DEP[1] + .2, PI / 2, 0); act(DE, t, ['de_pie', t]); const q = V3(-.2, YL, -.35); man(DE, 'I', q.clone().add(V3(0, .16, 0)), .9, 'agarre'); man(DE, 'D', q.clone().add(V3(0, -.16, 0)), .9, 'agarre'); CIN.visible = true; CIN.position.copy(q); P3D.mirarA(DE, q, .9); pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, .6, t, { mira: .5 }); P3D.mirarA(PS, cab(DE), .6); return; }
    /* P11 · paso 2: el gigante se prepara junto al gamelán */
    if (t < 64.85) { pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, .6, t, { rz: .12 * Math.sin(t * 1.6) }); pon(DE, 1.9, .3, -PI / 2 + .6, 0); act(DE, t, ['de_pie', t]); P3D.mirarA(DE, PUP.position, .7); return; }
    /* P12 · paso 3: el gigante, quieto junto a la llama */
    if (t < 74.22) { pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t * .5]); tit(PS, .6, t, { mira: .95 }); pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); P3D.mirarA(DE, PUP.position, .7); return; }
    /* P13 · TURNO: el títere se acerca a la llama y la sombra crece */
    if (t < 78.07) { const d = lp(.6, .45, U(75.3, 76.9, t)); pon(PS, PSP[0], PSP[1] + (.6 - d) * .8, -PI / 2, 0); act(PS, t, ['de_pie', t]); const S = tit(PS, d, t, { mira: .7 }); pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); P3D.mirarA(DE, V3(0, 1.1, ZP), .8);
      const cm = Math.round(S * 100); EP(2, `sombra: ${cm} cm`, 0, YL + S / 2 + .12, ZP + .05, cm >= 120 ? VER : AZU, U(74.4, 74.8, t), .28); EP(3, `títere a ${Math.round(d * 100)} cm de la llama`, 0, YL - .42, -d + .02, ROJ, U(74.6, 75.0, t), .3); return; }
    /* P14 · Dewi piensa al revés */
    if (t < 80.86) { pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); P3D.mirarA(DE, V3(0, 1.1, ZP), .8); pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, .6, t); return; }
    /* P15 · cámara lenta: Dewi lleva el títere hacia la pantalla */
    if (t < 83.44) { pon(DE, DEP[0], DEP[1] - .12 * U(81.0, 82.0, t), PI / 2, 0); act(DE, t, ['de_pie', t]); tit(DE, lp(.6, .75, U(81.0, 82.2, t)), t, { l: 'I', mira: .9 }); pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); man(PS, 'I', junto(PS, .4, -.2, -.25), U(81.2, 81.8, t) * .8, 'abierta'); P3D.mirarA(PS, PUP.position, .8); return; }
    /* P16–P17 · del lado del público: la sombra baja; el gigante sale enanito y el público se ríe */
    if (t < 92.98) { pon(DE, DEP[0], DEP[1] - .12, PI / 2, 0); act(DE, t, ['de_pie', t]); const sal = t > tGigE ? .55 * Math.sin(Math.min(1, (t - tGigE) / .6) * PI / 2) : 0; tit(DE, .75, t, { l: 'I', dy: sal * .0 - .02 * Math.abs(Math.sin(t * 3)), rz: .1 * Math.sin(t * 5) * (t > tGigE ? 1 : 0), x: t > tGigE ? lp(-.35, 0, U(tGigE, tGigE + .8, t)) : 0 }); pon(PS, PSP[0], PSP[1], -PI / 2, 0); act(PS, t, ['de_pie', t]); return; }
    /* P18 · la respuesta: Pak Slamet lo acerca a la lámpara y el gigante crece */
    if (t < 96.42) { const d = lp(.75, .45, U(93.3, 94.8, t)); pon(PS, PSP[0], PSP[1] + (.6 - d) * .8, -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, d, t, { rz: .06 * Math.sin(t * 2) }); pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); return; }
    /* P19 · Dewi se ríe de su error; Pak Slamet le da una palmada en el hombro */
    if (t < 99.44) { pon(DE, DEP[0], DEP[1], PI / 2 + .3, 0); act(DE, t, ['reir', t - 96.4]); pon(PS, PSP[0] - .2, PSP[1] + .25, -PI / 2 - .2, 0); act(PS, t, ['de_pie', t]); man(PS, 'I', cab(DE, 0, -.25, 0).addScaledVector(der(DE), -.18), U(97.0, 97.6, t) * .85, 'abierta'); P3D.mirarA(PS, cab(DE), .8); P3D.mirarA(DE, cab(PS), .6); ponTitere(0, YL, -.45, 0); return; }
    /* P20 · Dewi practica con el maestro guiándole la mano */
    if (t < 107.21) { pon(DE, DEP[0] + .1, DEP[1], PI / 2, 0); act(DE, t, ['de_pie', t]); const d = .45 + .03 * Math.sin(t * 1.2); tit(DE, d, t, { l: 'I', rz: .1 * Math.sin(t * 2.4), mira: .9 }); pon(PS, DEP[0] + .05, DEP[1] + .5, PI / 2 - .4, 0); act(PS, t, ['de_pie', t]); man(PS, 'D', mh(DE, 'I').add(V3(.02, .05, .04)), .8, 'abierta'); P3D.mirarA(PS, PUP.position, .8); return; }
    /* P21 · el gigante baila en la pantalla; el público aplaude */
    if (t < 112.08) { pon(PS, PSP[0], PSP[1] + .12, -PI / 2, 0); act(PS, t, ['de_pie', t]); tit(PS, .45 + .02 * Math.sin(t * 3), t, { rz: .14 * Math.sin(t * 2.6), dy: .03 * Math.sin(t * 5.2), x: .06 * Math.sin(t * 1.3) }); pon(DE, DEP[0], DEP[1], PI / 2, 0); act(DE, t, ['aplaudir', t - 107.2]); return; }
    /* P22–P23 · reverencia final al público */
    ponTitere(0, YL, -.45, 0); pon(PS, -.25, -2.25, PI, 0); act(PS, t, [t < 116 ? 'venia' : 'saludar', t < 116 ? t - tOut : t - 116]); pon(DE, .35, -2.25, PI, 0); act(DE, t, [t < 116.4 ? 'venia' : 'saludar', t < 116.4 ? t - tOut - .2 : t - 116.4]);
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pD = planoDe('T', 'noc', { m: 3.5, z: -.6 }), pP = planoDe('T', 'pub', { m: 4.5, z: -2.6 }), pX = planoDe('T', 'ext', { m: 14, z: -2.4 }), pT = planoDe('T', 'tur', { m: 3, z: -.8 });
  PLANOS = [
    pD(0, [0, 1.62, 1.65], [0, 1.35, -1.5], 46, [0, 1.6, 1.5], [0, 1.35, -1.5], 44, { x: 0, z: -.6 }),
    pX(7.87, [6.5, 3.6, -13.5], [0, 1.4, -2.2], 46, [3.6, 1.7, -9.6], [0, 1.4, -2.2], 42, { x: 0, z: -3 }),
    pD(13.22, [-.3, 1.5, .72], [.42, 1.48, -.4], 42, [-.34, 1.5, .64], [.44, 1.48, -.4], 40, { x: .2, z: -.4 }),
    pD(17.46, [0, 1.75, 1.8], [0, 1.3, -1.4], 48, [0, 1.72, 1.6], [0, 1.3, -1.4], 48, { x: 0, z: -.8 }),
    pP(24.56, [.5, 1.6, -6.2], [0, 1.4, -1.8], 40, [.3, 1.6, -6.0], [0, 1.4, -1.8], 40, { x: 0, z: -3 }),
    pD(27.33, [.38, 1.37, .48], [0, 1.27, 0], 34, [.34, 1.37, .44], [0, 1.27, 0], 32, { x: 0, z: 0, m: 1.5, near: .03 }),
    pD(30.94, [0, 1.55, -1.3], [0, 1.45, .1], 50, [0, 1.55, -1.18], [0, 1.45, .1], 48, { x: 0, z: -.4 }),
    pP(34.14, [-1.3, 1.5, -7.0], [.2, 1.3, -2.0], 46, [-1.0, 1.5, -6.8], [.2, 1.3, -2.0], 46, { x: 0, z: -4 }),
    pD(39.9, [.45, 1.5, .35], [-.45, 1.4, -.4], 42, [.4, 1.5, .3], [-.45, 1.4, -.4], 40, { x: -.2, z: -.4 }),
    pD(44.2, [-.35, 1.5, -.55], [.3, 1.4, 0], 40, [-.32, 1.5, -.5], [.3, 1.4, 0], 38, { x: .1, z: -.1 }),
    pD(53.77, [.4, 1.5, .5], [-.35, 1.35, -.35], 40, [.36, 1.5, .45], [-.35, 1.35, -.35], 38, { x: -.2, z: -.4 }),
    pD(59.37, [.9, 1.55, 1.7], [2.2, 1.1, -.3], 48, [1.0, 1.55, 1.6], [2.3, 1.1, -.3], 48, { x: 1.5, z: 0, m: 4 }),
    pD(64.85, [-.32, 1.45, .2], [.1, 1.3, -.55], 34, [-.35, 1.45, .14], [.1, 1.3, -.55], 32, { x: 0, z: -.5, m: 2, near: .03 }),
    pT(74.22, [1.55, 1.7, .55], [-.05, 1.35, -1.2], 50, [1.5, 1.7, .45], [-.05, 1.35, -1.2], 50, { x: 0, z: -.8 }),
    pD(78.07, [-.05, 1.52, -.85], [-.58, 1.47, -.32], 34, [-.08, 1.52, -.78], [-.58, 1.47, -.32], 32, { x: -.4, z: -.4 }),
    pD(80.86, [0, 1.62, 1.55], [0, 1.35, -1.3], 46, [0, 1.6, 1.42], [0, 1.35, -1.3], 46, { x: 0, z: -.7 }),
    pP(83.44, [.2, 1.6, -5.2], [0, 1.35, -1.8], 40, [.1, 1.6, -5.0], [0, 1.35, -1.8], 40, { x: 0, z: -3 }),
    pP(87.88, [-.4, 1.7, -7.2], [0, 1.15, -2.6], 48, [-.2, 1.7, -7.0], [0, 1.15, -2.6], 48, { x: 0, z: -4 }),
    pP(92.98, [.4, 1.65, -5.8], [0, 1.4, -1.8], 42, [.3, 1.65, -5.6], [0, 1.45, -1.8], 42, { x: 0, z: -3 }),
    pD(96.42, [0, 1.6, .95], [0, 1.45, -.3], 46, [0, 1.6, .85], [0, 1.45, -.3], 44, { x: 0, z: -.3 }),
    pD(99.44, [.5, 1.55, .55], [-.4, 1.35, -.35], 44, [.45, 1.55, .5], [-.4, 1.35, -.35], 42, { x: -.2, z: -.3 }),
    pP(107.21, [-.6, 1.7, -6.6], [0, 1.4, -1.8], 46, [-.3, 1.7, -6.4], [0, 1.4, -1.8], 46, { x: 0, z: -3.5 }),
    pP(112.08, [0, 1.55, -6.0], [0, 1.3, -2.0], 46, [0, 1.6, -5.6], [0, 1.3, -2.0], 46, { x: 0, z: -3 }),
    pX(117.5, [0, 1.6, -9.0], [0, 1.4, -2.2], 46, [5, 8, -16], [0, 1.6, -2.2], 52, { x: 0, z: -3, m: 18 })];
  /* portada: la sombra gigante en la pantalla y Pak Slamet con el títere junto a la llama */
  fotoPortada = P.foto(() => { dibujar(95.5); dibujar(95.5); P.cam.position.set(.9, 1.6, 1.0); P.cam.lookAt(-.1, 1.4, -1.3); P.cam.fov = P.fovAncho(50); P.cam.updateProjectionMatrix(); return 95.5; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
