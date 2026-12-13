  /* ---------------------------- reparto: la investigadora Nelcy (47) y su asistente Andrés (26) ---------------------------- */
  const VS = P3D.VESTUARIO3D;
  const R = await P3D.reparto({
    ne: { cuerpo: 'm', piel: 'morena', pelo: 'castano', peinado: 'mono', arrugas: .3, gafas: '#2b2d42', aretes: true, semilla: 47, ropa: VS.investigadora },
    an: { cuerpo: 'h', piel: 'triguena', pelo: 'negro', peinado: 'corto', barba: 'sombra', semilla: 26, ropa: VS.asistenteLab } }, P), { ne: NE, an: AN } = R; ACT.push(NE, AN);
  NE.gestos = [[-2, 25.4, 'concentracion'], [25.4, 31.3, 'neutro'], [31.3, 51.5, 'concentracion'], [51.5, 69, 'concentracion'], [69, 78, 'alegria'], [78, 84.3, 'neutro'], [84.3, 88.1, 'preocupacion'], [88.1, 999, 'alegria']];
  AN.gestos = [[-2, 25.4, 'alegria'], [25.4, 31.3, 'alegria'], [31.3, 59.9, 'concentracion'], [59.9, 72.7, 'concentracion'], [72.7, 78, 'sorpresa'], [78, 82.1, 'alegria'], [82.1, 84.3, 'alegria'], [84.3, 86.8, 'preocupacion'], [86.8, 87.6, 'sorpresa'], [87.6, 999, 'alegria']];
  const fuera = p => { p.raiz.position.y = -60; };
  /* cantidad de rastreador que queda, según el día que cuenta la voz (para el brillo, sin números) */
  const dia = t => t < 54.4 ? 0 : t < 58.0 ? 14 * U(54.6, 57.8, t) : t < 64.9 ? 14 : t < 67.3 ? lp(14, 28, U(65.0, 67.2, t)) : t < 72.7 ? 28 : t < 78.1 ? lp(28, 56, U(72.9, 75.0, t)) : 28;
  const brillo = (t, sube) => { const k = Math.pow(.5, dia(t) / 14) * sube; GR.emissiveIntensity = 2.2 * k * U(12.7, 14.4, t); GS.emissiveIntensity = 1.3 * k * U(14.0, 16.0, t); const h = k * U(15.4, 17.6, t); GL.opacity = .9 * h; GL.emissiveIntensity = 1.8 * h; };
  const pulso = t => pantalla('C', t);
  /* letrero en manos de Andrés: centro frente a su pecho; la mano derecha en el borde, la izquierda en el rollo */
  const conLetrero = (t, k, x, z, ry = 0) => { const f = V3(Math.sin(ry), 0, Math.cos(ry)), c = V3(x, 1.28, z).addScaledVector(f, .32); letrero(c, ry, k); LET.updateMatrixWorld(true); man(AN, 'D', LET.localToWorld(V3(-.36, -.02, .02)), 1, 'agarre'); man(AN, 'I', ROL.getWorldPosition(V3()).addScaledVector(f, .02), 1, 'agarre'); };

  /* ---------------------------- X · afuera ---------------------------- */
  ESCENA.X = t => { [NE, AN].forEach(fuera); GOT.visible = false; LET.visible = false; LLE.visible = false; brillo(t, 0);
    /* P1–P2 · el laboratorio entre maizales; Andrés llega por el camino */
    if (t < 10.6) { const u = camina(AN, t, -.4, [1.2, 11], [1.2, .6], 'andar_firme'); if (u >= 1) { pon(AN, 1.2, .6, PI); act(AN, t, ['esperar_joven', t]); } if (t > 7.43) { pon(NE, 1.2, -1.2, 0); act(NE, t, [t > 9.2 ? 'saludar' : 'esperar', t - 9.2]); P3D.mirarA(NE, cab(AN), .7); } return; }
    /* P18 · cierre: saludan desde la puerta */
    pon(NE, .65, -1.1, .15); act(NE, t, ['saludar', t - tOut]); pon(AN, 1.65, -1.0, -.15); act(AN, t, ['saludar', t - tOut + .4]);
  };

  /* ---------------------------- L · el laboratorio ---------------------------- */
  const NX = -.95, NZ = -1.3, AX = .62, AZ = -1.3;
  ESCENA.L = t => { [NE, AN].forEach(fuera); GOT.visible = false; LET.visible = false; LLE.visible = false; GOTA.position.y = -10; NOTA.position.y = -10; brillo(t, 1); pulso(t);
    /* P3 · Nelcy pone la gota del rastreador en el agua del frasco */
    if (t < 17.6) { pon(NE, NX + .1, NZ + .05, .55); act(NE, t, ['esperar_mayor', t]); const r = U(10.9, 11.6, t) * (1 - U(14.6, 15.4, t)); NE.huesos.Spine1.rotateX(.12 * r); man(NE, 'I', V3(FX[0] - .02, YM + .48, FX[1] - .02), r, 'agarre'); if (r > .05) { enM(GOT, NE, 'I', { f: .01, y: .02 }); } const g = cl((t - 12.35) / .4); if (g > 0 && g < 1) GOTA.position.set(GOT.position.x, GOT.position.y - .13 - g * g * .2, GOT.position.z); P3D.mirarA(NE, V3(FX[0], YM + .3 + .4 * U(14.6, 16.5, t), FX[1]), .85);
      pon(AN, AX, AZ, -.35); act(AN, t, ['esperar_joven', t]); P3D.mirarA(AN, V3(FX[0], YM + .4, FX[1]), .7); return; }
    /* P4 · el rastro sube por el tallo y las hojas */
    if (t < 22.16) return;
    /* P5 · la ventana: afuera, el campo que espera a la planta */
    if (t < 25.49) { pon(NE, NX - .25, NZ - .1, PI - .2); act(NE, t, ['esperar_mayor', t]); P3D.mirarA(NE, V3(-1.6, 1.6, -3), .7); return; }
    /* P6 · Andrés, muy seguro: «a los 28 días ya no quedará nada» */
    if (t < 31.34) { pon(AN, AX, AZ, -.4); act(AN, t, ['hablar_gestos', t - 25.4]); P3D.mirarA(AN, cab(NE), .5); pon(NE, NX, NZ, .6); act(NE, t, ['esperar_mayor', t]); P3D.mirarA(NE, cab(AN), .8); return; }
    /* P7 · los dos frente a la planta que brilla */
    if (t < 41.45) { pon(NE, NX, NZ, .3); act(NE, t, ['esperar_mayor', t]); P3D.mirarA(NE, t < 36 ? cab(AN) : V3(FX[0], YM + .6, FX[1]), .8); pon(AN, AX, AZ, -.3); act(AN, t, ['esperar_joven', t]); P3D.mirarA(AN, t < 36 ? cab(NE) : V3(FX[0], YM + .6, FX[1]), .7); return; }
    /* P8 · Nelcy revisa una hoja de cerca */
    if (t < 51.53) { pon(NE, -.75, NZ + .08, .25); act(NE, t, ['esperar_mayor', t]); NE.huesos.Spine1.rotateX(.18); man(NE, 'I', V3(FX[0] - .12, YM + .42, FX[1] - .03), U(41.8, 42.6, t), 'agarre'); P3D.mirarA(NE, V3(FX[0] - .1, YM + .6, FX[1]), .9); return; }
    /* P9 · días que pasan: el brillo baja a la mitad; Andrés anota */
    if (t < 59.96) { pon(AN, AX, AZ, -.5); act(AN, t, ['esperar_joven', t]); P3D.mirarA(AN, V3(FX[0], YM + .5, FX[1]), .75); pon(NE, NX, NZ, .2); act(NE, t, ['esperar_mayor', t]); P3D.mirarA(NE, V3(FX[0], YM + .5, FX[1]), .75); return; }
    /* P10 · Nelcy le explica: la mitad de lo que queda */
    if (t < 68.99) { pon(NE, NX, NZ, .55); act(NE, t, ['explicar_manos', t - 60]); P3D.mirarA(NE, cab(AN), .8); pon(AN, AX, AZ, -.6); act(AN, t, ['esperar_joven', t]); P3D.mirarA(AN, cab(NE), .8); return; }
    /* P11 · TURNO: la pantalla del sensor, día 28 */
    if (t < 72.72) { pantalla('L', 1); return; }
    /* P12 · el brillo sigue bajando, sin apagarse de golpe; Andrés lo mira sorprendido */
    if (t < 78.14) { pon(AN, AX, AZ, -.6); act(AN, t, ['esperar_joven', t]); P3D.mirarA(AN, V3(FX[0], YM + .55, FX[1]), .85); pon(NE, NX, NZ, .3); act(NE, t, ['esperar_mayor', t]); P3D.mirarA(NE, cab(AN), .7); return; }
    /* P13 · Andrés despliega el letrero que ya imprimió */
    if (t < 82.13) { pon(AN, AX, AZ, 0); act(AN, t, ['esperar_joven', t]); conLetrero(t, U(79.0, 79.9, t), AX, AZ); P3D.mirarA(AN, V3(AX, 1.4, 1.5), .6); pon(NE, NX, NZ, .7); act(NE, t, ['esperar_mayor', t]); P3D.mirarA(NE, cab(AN), .8); return; }
    /* P14 · cámara lenta: lo que habría pasado si se la llevaba al campo */
    if (t < 84.38) { const u = camina(AN, t, 82.13, [2.4, .2], [3.55, 1.75], 'cargar_caminar', .9); LLE.visible = true; const a = mh(AN, 'D'), b = mh(AN, 'I'); LLE.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 - .16, (a.z + b.z) / 2); LLE.rotation.y = AN.raiz.rotation.y; void u; return; }
    /* P15 · Nelcy le pide que guarde el letrero: lo enrolla… y se le vuelve a abrir */
    if (t < 88.15) { pon(NE, NX, NZ, .75); act(NE, t, [t > 85.0 && t < 86.6 ? 'senalar' : 'esperar_mayor', t - 85.0]); P3D.mirarA(NE, cab(AN), .85); const k = t < 85.6 ? 1 : t < 86.45 ? 1 - U(85.6, 86.4, t) : t < 86.9 ? 0 : t < 87.15 ? U(86.9, 87.1, t) : 1 - U(87.5, 88.1, t);
      pon(AN, AX, AZ, -.15); act(AN, t, ['esperar_joven', t]); conLetrero(t, k, AX, AZ, -.15); if (t > 86.9 && t < 87.5) AN.huesos.Head.rotateX(-.12 * Math.sin(PI * U(86.9, 87.5, t))); P3D.mirarA(AN, t > 87.2 ? cab(NE) : LET.position, .7); return; }
    /* P16 · Andrés le pega a la planta una nota: «ESPERAR» */
    if (t < 93.53) { pon(AN, -.05, AZ, -.45); act(AN, t, ['esperar_joven', t]); const r = U(88.4, 89.3, t) * (1 - U(90.6, 91.4, t)); NOTA.position.set(FX[0] + .113, YM + .14, FX[1] + .02); NOTA.rotation.set(0, PI / 2, .08); man(AN, 'D', V3(FX[0] + .14, YM + .16, FX[1] + .02), r, 'abierta'); P3D.mirarA(AN, V3(FX[0], YM + .15, FX[1]), .85); pon(NE, NX - .3, NZ, .3); act(NE, t, ['esperar_mayor', t]); P3D.mirarA(NE, V3(FX[0], YM + .2, FX[1]), .7); return; }
    /* P17 · los dos miran la planta: hay que esperar */
    NOTA.position.set(FX[0] + .113, YM + .14, FX[1] + .02); NOTA.rotation.set(0, PI / 2, .08); pon(NE, NX - .2, NZ, .35); act(NE, t, [t > 96.5 ? 'reirse' : 'esperar_mayor', t - 96.5]); P3D.mirarA(NE, cab(AN), .7); pon(AN, AX - .3, AZ, -.35); act(AN, t, [t > 94.2 && t < 96 ? 'pulgar' : 'esperar_joven', t - 94.2]); P3D.mirarA(AN, cab(NE), .7);
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pX = planoDe('X', 'ext', { m: 12, z: -2 }), pI = planoDe('L', 'int', { m: 4, z: -1 }), pC = planoDe('L', 'cu', { m: 2.5, z: -.8 }), pT = planoDe('L', 'tur', { m: 2, z: -.8 });
  PLANOS = [
    pX(0, [3.5, 6.5, 24], [.5, 1.4, -3], 50, [2.0, 2.0, 12.5], [1.0, 1.6, -2.5], 46, { x: 1, z: 3, m: 18 }),
    pX(7.43, [3.4, 1.6, 4.6], [1.0, 1.9, -1.6], 48, [2.8, 1.6, 4.0], [.9, 1.8, -1.6], 46, { x: 1, z: -1, m: 8 }),
    pI(10.6, [-.95, 1.5, 1.35], [-.7, 1.25, -1.0], 44, [-.9, 1.48, 1.1], [-.7, 1.25, -1.0], 42, { x: -.6, z: -1 }),
    pC(17.6, [-.12, 1.42, -.12], [-.45, 1.38, -.6], 40, [-.25, 1.5, -.08], [-.45, 1.45, -.6], 40, { x: -.45, z: -.6, near: .05 }),
    pC(22.16, [.1, 1.32, -.15], [-.9, 1.4, -2.2], 46, [.0, 1.35, -.2], [-1.1, 1.45, -2.4], 46, { x: -.7, z: -1.4 }),
    pC(25.49, [1.05, 1.52, .6], [.62, 1.48, -1.3], 40, [1.0, 1.52, .45], [.62, 1.48, -1.3], 38, { x: .6, z: -1.2 }),
    pI(31.34, [-.1, 1.55, 1.8], [-.1, 1.3, -1.0], 46, [-.05, 1.52, 1.5], [-.1, 1.3, -1.0], 44, { x: 0, z: -.9 }),
    pC(41.45, [-1.0, 1.48, .1], [-.68, 1.42, -1.05], 40, [-.98, 1.48, -.05], [-.68, 1.42, -1.05], 38, { x: -.6, z: -1 }),
    pI(51.53, [.35, 1.48, 1.0], [-.15, 1.25, -1.0], 46, [.22, 1.48, .82], [-.15, 1.25, -1.0], 44, { x: 0, z: -1 }),
    pI(59.96, [-.25, 1.55, 1.7], [.05, 1.42, -1.3], 42, [-.15, 1.55, 1.45], [.05, 1.42, -1.3], 40, { x: 0, z: -1.2 }),
    pT(68.99, [.4, 1.09, -.42], [.3, 1.01, -.8], 34, [.37, 1.07, -.5], [.3, 1.01, -.8], 32, { x: .3, z: -.8, near: .03 }),
    pC(72.72, [.05, 1.4, .25], [-.2, 1.3, -.9], 44, [-.05, 1.42, .15], [-.15, 1.32, -.9], 42, { x: 0, z: -1 }),
    pC(78.14, [.62, 1.42, .85], [.62, 1.32, -1.1], 42, [.6, 1.4, .7], [.62, 1.32, -1.1], 40, { x: .6, z: -1.1 }),
    pI(82.13, [3.75, 1.5, 3.0], [2.8, 1.2, .7], 46, [3.7, 1.45, 2.85], [3.1, 1.2, 1.1], 46, { x: 3, z: 1.2 }),
    pI(84.38, [.05, 1.48, 1.4], [.0, 1.34, -1.1], 46, [.05, 1.47, 1.22], [.0, 1.34, -1.1], 44, { x: 0, z: -1.1 }),
    pC(88.15, [.12, 1.14, -.22], [-.34, 1.07, -.6], 38, [.08, 1.15, -.3], [-.34, 1.08, -.6], 36, { x: -.3, z: -.8, near: .05 }),
    pI(93.53, [1.5, 1.65, 2.4], [-.1, 1.25, -1.0], 46, [1.2, 1.62, 2.1], [-.1, 1.25, -1.0], 44, { x: 0, z: -1 }),
    pX(101.06, [2.2, 1.7, 4.2], [1.1, 1.6, -1.2], 46, [6, 7.5, 22], [0, 1, -6], 54, { x: 1, z: 0, m: 20 })];
  /* portada: la planta que brilla entre Nelcy y Andrés */
  fotoPortada = P.foto(() => { dibujar(38); dibujar(38); P.cam.position.set(.1, 1.5, 1.35); P.cam.lookAt(-.05, 1.3, -1.0); P.cam.fov = P.fovAncho(50); P.cam.updateProjectionMatrix(); return 38; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
