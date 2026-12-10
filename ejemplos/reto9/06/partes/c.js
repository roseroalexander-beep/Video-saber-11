  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    ja: { cuerpo: 'm', piel: 'triguena', pelo: '#5a4030', peinado: 'cola', gafas: '#6a3a2a', arrugas: .55, semilla: 71, ropa: { sup: { tipo: 'blusa', color: '#f4f1ea', manga: 'larga' }, inf: { tipo: 'pantalon', color: '#3a3a4a' }, pies: { color: '#4a3020' }, extra: { chaleco: '#3f8a3a', carne: '#fffaf2' } } },
    mx: { cuerpo: 'h', piel: 'oscura', pelo: 'negro', peinado: 'rizado', semilla: 74, ropa: { sup: { tipo: 'camiseta', color: '#e8741a' }, inf: { tipo: 'pantalon', color: '#2a3a5a' }, pies: { tipo: 'tenis', color: '#f4f4f4' }, extra: { chaleco: '#3f8a3a' } } },
    vo: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'trenza', semilla: 77, ropa: { sup: { tipo: 'camiseta', color: '#2f6fb0' }, inf: { tipo: 'pantalon', color: '#3a3a3a' }, pies: { tipo: 'tenis', color: '#e8e8e8' }, extra: { chaleco: '#3f8a3a' } } },
    se: { cuerpo: 'm', piel: 'clara', pelo: '#e8e4dc', peinado: 'corto', arrugas: .9, semilla: 81, ropa: { sup: { tipo: 'chaqueta', color: '#8a5aa8', interior: { color: '#f4efe6' } }, inf: { tipo: 'falda', color: '#3a3a4a' }, pies: { color: '#2a2020' } } },
    sr: { cuerpo: 'h', piel: 'media', pelo: '#3a3a3a', peinado: 'corto', barba: 'pelo', arrugas: .6, semilla: 84, ropa: { sup: { tipo: 'camisa', color: '#5a7a9a', manga: 'larga', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#4a4030' }, pies: { color: '#2a2020' } } } }, P), { ja: JA, mx: MX, vo: VO, se: SN, sr: SR } = R; ACT.push(JA, MX, VO, SN, SR);
  JA.gestos = [[-2, 7.8, 'concentracion'], [7.8, 22.6, 'neutro'], [tPre, tOpc, 'concentracion'], [tOpc, 79.2, 'neutro'], [79.2, 103.8, 'neutro'], [103.8, 999, 'alegria']];
  MX.gestos = [[-2, 7.8, 'sorpresa'], [7.8, 84.6, 'alegria'], [84.6, 92.9, 'alegria'], [92.9, 98.3, 'neutro'], [98.3, 105.3, 'sorpresa'], [105.3, 999, 'alegria']];
  VO.gestos = [[-2, 999, 'alegria']]; SN.gestos = [[-2, 98, 'neutro'], [98, 999, 'alegria']]; SR.gestos = [[-2, 999, 'alegria']];
  SN.habla = [[96.76, 97.54]];
  /* ---------- atajos ---------- */
  const lleva = (p, o, f = .3, y = -.62) => { o.visible = true; o.position.copy(junto(p, f, 0, y)); o.rotation.set(0, p.raiz.rotation.y, 0); man(p, 'D', junto(p, f - .02, .2, y + .05), 1, 'agarre'); man(p, 'I', junto(p, f - .02, -.2, y + .05), 1, 'agarre'); };
  const abraza = p => { AHU.visible = true; AHU.position.copy(junto(p, .26, 0, -.62)); AHU.rotation.set(0, p.raiz.rotation.y, 0); man(p, 'D', junto(p, .3, .2, -.55), 1, 'agarre'); man(p, 'I', junto(p, .3, -.2, -.55), 1, 'agarre'); };
  const PWALL = [-1.4, 2.0, 6.92], fuera = p => { p.raiz.position.y = -60; }, emp = (p, t, t0, t1, a, b) => { const u = U(t0, t1, t); pon(p, lp(a[0], b[0], u), lp(a[1], b[1], u), Math.atan2(b[0] - a[0], b[1] - a[1]), 0); act(p, t, [u < 1 ? 'empujar' : 'de_pie', t]); };
  /* ---------------------------- la calle ---------------------------- */
  ESCENA.E = t => { [JA, MX, VO, SN, SR].forEach(fuera);
    if (t < 20) { camina(VO, t, 7.9, [-3.0, 1.0], [-3.0, -1.7], 'cargar_caminar', .9); lleva(VO, CJM[0]); camina(MX, t, 8.6, [2.0, 1.2], [-2.2, -1.2], 'cargar_caminar', .9); lleva(MX, CJM[1]); }
    else if (t < 100) { camina(SN, t, 90.6, [6.5, -.7], [-2.6, -1.5], 'andar_lento', 1.0); camina(SR, t, 90.3, [7.3, -.9], [-2.0, -1.7], 'caminar', .85); P3D.mirarA(SN, W(-1.5, 5.2, -2.1), .4); }
    else if (t < tOut - .1) { camina(MX, t, 117.0, [-2.6, -1.4], [-5.1, 1.3], 'cargar_caminar', .8); lleva(MX, CJM[0]); pon(VO, -6.1, 2.4, PI / 2, 0); act(VO, t, ['recoger', t]); pon(SN, 1.2, 3.0, -PI * .6, 0); act(SN, t, ['saludar', t]); pon(SR, 1.9, 3.4, -PI * .6, 0); act(SR, t, ['esperar_mayor', t]); }
    else { pon(JA, -2.5, -1.3, 0, .15); act(JA, t, ['saludar', t - tOut + .4]); pon(MX, -3.4, -1.2, .1, .15); act(MX, t, [t < 127 ? 'saludar' : 'pulgar', t]); pon(VO, -4.2, -1.4, -.1, .15); act(VO, t, ['aplaudir', t]); }
    CAM.position.x = O.E - 8.5 - (t > 121.0 ? 9 * sm(121.0, 128.0, t) * sm(121.0, 128.0, t) : 0); };
  /* ---------------------------- la bodega ---------------------------- */
  ESCENA.B = t0 => { const g = t0 < tLug - .05, t = g ? 99.0 + t0 * .75 : t0; [JA, MX, VO, SN, SR].forEach(fuera);
    REL.hora(660 + 60 * cl((t - 10) / 82)); PUE.forEach((m, i) => { m.material.emissiveIntensity = t > tSal + i * .25 && t < tSal + i * .25 + 1.8 ? .55 : 0; m.material.emissive.set(COL[i]); });
    const MW_ = t > tMax - .1 && t < tJcam + .7, JW = t >= tJcam + .7; CAR.M.visible = MW_; CAR.J.visible = JW || g && t > tJcam + .7; TAB.visible = !(t > 101.5 && t < 999); ATR.visible = !(t > 107 && t < 999);
    pBas(t, t > tS1 && t < tS2 ? (t < t100 ? Math.round(100 * cl((t - 57.3) / 1.3)) : t < 61.3 ? 100 : 80) : 0);
    CJ.forEach((c, i) => { c.visible = !(i >= 8 && t > 60.9 && t < 999); c.material.emissive && c.material.emissive.set(i >= 8 ? '#5a3010' : '#2a5a20'); c.material.emissiveIntensity = t > t80b && t < tS2 ? (i >= 8 ? (t > t20b ? .35 : 0) : .22) : 0; });
    ETQ.forEach(e => e.m.visible = false);
    if (!g && t > tS1 && t < tS2) { ETQ[0].pon('100 kg', -3.5, 1.65, .2, '#24301e', U(t100 - .1, t100 + .2, t) * (1 - U(t80b - .2, t80b, t)), 1.3); ETQ[1].pon('80 kg · aptos', -3.75, 1.45, .7, '#3f8a3a', U(t80b, t80b + .3, t), 1.2); ETQ[2].pon('20 kg · compostaje', -2.4, 1.85, 1.3, '#8a5a2a', U(t20b, t20b + .3, t), 1.2); }
    /* --- gancho y escena del cartel: Maxi abrazado a la ahuyama, Jacinta cambia el cartel --- */
    if (t > tAhu - .1 && t < tResp - .1) {
      if (t < tBus) { camina(MX, t, tAhu, [1.4, 3.3], [-.9, 5.15], 'cargar_caminar', .8); abraza(MX); }
      else if (t < tAbr) { pon(MX, -.95, 5.2, .15, 0); act(MX, t, ['cargar_quieto', t]); abraza(MX); P3D.mirarA(MX, W(...PWALL), .9); }
      else if (t < tAho) { pon(MX, -.95, 5.2, PI + .15, 0); act(MX, t, ['cargar_quieto', t]); abraza(MX); P3D.mirarA(MX, t < tJcam ? W(-.6, 1.4, 2.5) : W(-1.8, 1.6, 6.2), .6); }
      else { camina(MX, t, tAho, [-.95, 5.0], [2.6, .2], 'cargar_caminar', 1.0); abraza(MX); }
      if (t > tAbr - .2) { if (t < tJcam) { camina(JA, t, tAbr - .2, [-3.3, 3.9], [-1.9, 6.35], 'caminar', .9); lleva(JA, CJM[2], .28, -.5); CJM[2].visible = false; } else { pon(JA, -1.9, 6.35, t < tJcam + 1.2 ? 0 : -PI * .6, 0); act(JA, t, [t < tJcam + 1.2 ? 'senalar_tablero' : 'explicar_calma', t]); } }
      if (t > tAhu) { pon(SN, -3.6, 5.6, PI / 2 + .2, 0); act(SN, t, [t > tSen && t < tPreg + .9 ? 'senalar' : t > tAho ? 'reir' : 'esperar_mayor', t]); P3D.mirarA(SN, cab(MX), .7); pon(SR, -4.3, 6.0, PI / 2 + .1, 0); act(SR, t, [t > tAho ? 'reir' : 'esperar_mayor', t + 1]); P3D.mirarA(SR, cab(MX), .6); }
      return; }
    /* --- 108–122: Jacinta explica a los donantes y le da la mano al señor --- */
    if (t > tResp - .1) { if (t < tDc - .05) { pon(JA, -1.3, 4.7, -PI / 2 + .25, 0); act(JA, t, ['explicar_manos', t]); pon(SN, -2.55, 4.85, PI / 2 - .2, 0); act(SN, t, [t > 110.2 && t < 111.8 ? 'reir' : 'esperar_mayor', t]); pon(SR, -2.7, 4.2, PI / 2 + .35, 0); act(SR, t, ['esperar_mayor', t + 2]); P3D.mirarA(JA, cab(SN), .7); P3D.mirarA(SN, cab(JA), .7); P3D.mirarA(SR, cab(JA), .6); }
      else { pon(JA, -1.55, 4.5, -PI / 2, 0); act(JA, t, ['apreton', t - tDc]); pon(SR, -2.27, 4.5, PI / 2, 0); act(SR, t, ['apreton', t - tDc]); pon(SN, -2.4, 5.2, PI * .75, 0); act(SN, t, ['reir', t]); P3D.mirarA(JA, cab(SR), .8); P3D.mirarA(SR, cab(JA), .8); }
      pon(MX, 3.2, -1.0, -PI * .7, 0); act(MX, t, ['celebrar', t - 108]); return; }
    /* --- 10–13,7: entran cajas; 13,8–16,9: Jacinta bajo el reloj --- */
    if (t < tJac) { camina(MX, t, 10.1, [-5.0, 7.6], [-4.6, 3.0], 'cargar_caminar', .9); lleva(MX, CJM[0]); camina(VO, t, 10.9, [-5.4, 7.8], [-5.2, 4.0], 'cargar_caminar', .9); lleva(VO, CJM[1]); pon(JA, .2, -1.8, PI * .8, 0); act(JA, t, ['mirar_alrededor', t]); return; }
    if (t < tCar) { pon(JA, 0, -5.3, 0, 0); act(JA, t, [t > tMdd - .2 && t < tMdd + 1.6 ? 'mirar_alrededor' : 'explicar_calma', t]); if (t > tMdd - .2 && t < tMdd + 1.4) P3D.mirarA(JA, W(0, 2.85, -6.9), .9); pon(MX, 2.5, 2.95, PI, 0); act(MX, t, ['recoger', t]); return; }
    /* --- 17–22,6: Jacinta en el atril con el tablero en blanco --- */
    if (t < tMes) { pon(JA, -1.65, 4.75, -.35, 0); act(JA, t, [t > tTod - .1 && t < tTod + 1.0 ? 'senalar_tablero' : t > tFal ? 'senalar' : 'explicar_manos', t]); if (t > tTod - .1 && t < tTod + 1.0) man(JA, 'I', W(-2.3, 1.4, 4.5), .9, 'senalar'); P3D.mirarA(JA, t > tFal ? W(2.0, 1.4, 2.6) : W(-1.0, 1.6, 6.2), .6); pon(MX, 2.5, 2.95, PI, 0); act(MX, t, ['recoger', t]); return; }
    /* --- 22,7–28,7: selección en la mesa; la crispa podrida vuela a la caneca --- */
    if (t < tApt) { pon(MX, 2.55, 2.95, PI, 0); act(MX, t, [t > tCom - .5 && t < tCom + .6 ? 'dejar' : 'recoger', t]); pon(VO, 1.35, 2.95, PI, 0); act(VO, t, ['recoger', t + .7]); P3D.mirarA(MX, t > tCom - .5 ? W(4.3, 1.0, 1.9) : W(2.4, 1.0, 2.0), .7);
      if (t > tCom - .3 && t < tCom + .45) { const u = U(tCom - .3, tCom + .45, t); TOM.visible = true; TOM.position.copy(W(lp(2.75, 4.3, u), 1.25 + .5 * Math.sin(PI * u) - .3 * u, lp(2.55, 1.9, u))); } return; }
    /* --- 28,7–34,6: Jacinta marca las pilas frente a las puertas --- */
    if (t < tPre) { camina(JA, t, 28.8, [-6.6, -4.6], [-1.4, -4.6], 'caminar', .8); MAR.visible = true; MAR.position.copy(mh(JA, 'D')); camina(VO, t, 29.4, [4.4, -2.6], [2.1, -4.9], 'cargar_caminar', .8); lleva(VO, CJM[0]); return; }
    /* --- 34,6–39: Jacinta piensa frente al tablero --- */
    if (t < tOpc) { pon(JA, -1.65, 4.75, -.5, 0); act(JA, t, ['de_pie', t]); man(JA, 'D', cab(JA).addScaledVector(fre(JA), .12).add(V3(0, -.16, 0)), .9, 'agarre'); MAR.visible = true; MAR.position.copy(mh(JA, 'D')); P3D.mirarA(JA, W(-2.4, 1.3, 4.45), .8); return; }
    /* --- 39–46: trabajo; Maxi empuja el gato hidráulico; 46–52: Maxi dibuja su cartel; 52–55: el reloj --- */
    if (t < tO[1]) { emp(MX, t, 39.1, 45.6, [-4.4, 2.2], [-5.6, -3.0]); GAT.position.copy(junto(MX, .7, 0, -1.6)).sub(V3(O.B, 0, 0)); GAT.position.y = 0; GAT.rotation.y = MX.raiz.rotation.y; camina(VO, t, 39.4, [3.0, -1.0], [7.6, -1.2], 'cargar_caminar', .8); lleva(VO, CJM[1]); pon(JA, -.4, -5.2, PI * .1, 0); act(JA, t, ['explicar_calma', t]); return; }
    GAT.position.set(-5.6, 0, -3.7); GAT.rotation.y = PI;
    if (t < tP1) { pon(MX, 2.0, -2.45, 0, 0); act(MX, t, ['oprimir', t]); man(MX, 'D', W(2.0 + .12 * Math.sin(t * 7), 1.0, -1.85 + .06 * Math.cos(t * 5)), 1, 'agarre'); MAR.visible = true; MAR.position.copy(mh(MX, 'D')); P3D.mirarA(MX, W(2.0, .95, -1.7), .9); HOJ.visible = true; HOJ.position.copy(W(2.0, .935, -1.65)); pon(JA, .2, -5.3, PI * .05, 0); act(JA, t, ['mirar_alrededor', t]); if (t > 52) P3D.mirarA(JA, W(0, 2.85, -6.9), .9); return; }
    /* --- turno 57–62: 100 kg en la báscula; 2 cajas a compostaje --- */
    if (t < tS2) { pon(MX, -2.55, 1.1, -PI * .8, 0); act(MX, t, [t > t20b - .2 ? 'cargar_quieto' : 'de_pie', t]); if (t > 60.9) lleva(MX, CJM[0], .32, -.58); P3D.mirarA(MX, W(-3.5, .9, .2), .7); pon(JA, -2.0, 2.3, PI * .85, 0); act(JA, t, ['explicar_calma', t]); return; }
    /* --- 62–67,5: el gato con 40 kg a comedores; 67,6–73,6: hogares y albergues --- */
    if (t < t35b) { emp(MX, t, 62.3, 67.3, [-4.0, -.6], [-5.2, -3.6]); GAT.position.copy(junto(MX, .7, 0, -1.6)).sub(V3(O.B, 0, 0)); GAT.position.y = 0; GAT.rotation.y = MX.raiz.rotation.y; CJM.forEach((c, i) => { c.visible = true; const r = GAT.rotation.y, d = [-.27, .27, 0][i]; c.position.copy(GAT.position).add(V3(O.B + Math.cos(r) * d, [.3, .3, .68][i], -Math.sin(r) * d)); c.rotation.y = r; }); pon(JA, -2.2, 1.0, PI, 0); act(JA, t, ['explicar_manos', t]); return; }
    if (t < tS3) { camina(JA, t, 67.6, [-.4, -2.4], [-2.0, -5.5], 'cargar_caminar', .85); lleva(JA, CJM[0]); camina(VO, t, 70.4, [3.4, -2.4], [2.0, -5.5], 'cargar_caminar', .85); lleva(VO, CJM[1]); pon(MX, -5.0, -4.0, PI * .6, 0); act(MX, t, ['pulgar', t]); return; }
    /* --- 73,7–79,2: Jacinta dibuja en el tablero (de perfil) --- */
    if (t < tBod) { pon(JA, -2.4, 4.98, PI, 0); act(JA, t, ['escribir_tablero', t]); MAR.visible = true; MAR.position.copy(mh(JA, 'D')); pon(MX, .4, 3.6, -PI * .7, 0); act(MX, t, ['de_pie', t]); P3D.mirarA(MX, cab(JA), .5); return; }
    /* --- 79,3–84,6: la bodega entera --- */
    if (t < tMax) { camina(VO, t, 79.3, [5.6, 3.2], [5.8, -4.6], 'caminar', .9); pon(JA, -2.4, 4.98, PI, 0); act(JA, t, ['escribir_tablero', t]); camina(MX, t, 80.0, [1.0, 2.6], [-1.3, 6.2], 'caminar', .9); return; }
    /* --- 84,6–92,9: Maxi cuelga su cartel y levanta el pulgar (cámara lenta) --- */
    if (t < tAhu) { if (t < tCol) { pon(MX, -1.4, 6.25, 0, 0); act(MX, t, ['senalar_tablero', t]); man(MX, 'D', W(-1.0, 2.5, 6.85), 1, 'agarre'); man(MX, 'I', W(-1.8, 2.5, 6.85), 1, 'agarre'); } else if (t < 88.9) { camina(MX, t, tCol, [-1.35, 6.2], [-1.25, 5.25], 'caminar_atras', .8); MX.raiz.rotation.y = 0; } else { pon(MX, -1.25, 5.25, PI, 0); act(MX, t, ['pulgar', t - 88.9]); } pon(JA, -2.4, 4.98, PI, 0); act(JA, t, ['escribir_tablero', t]); return; }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pB = planoDe('B', 'bod', { m: 6, z: 0 }), pE = planoDe('E', 'dia', { m: 6, z: 0 }), pT = planoDe('B', 'tur', { m: 6, z: 0 });
  PLANOS = [
    pB(0, [-.4, 1.65, 3.0], [-1.1, 1.55, 5.8], 48, [-.7, 1.65, 3.3], [-1.2, 1.55, 5.8], 46, { x: -1, cara: 1 }),
    pE(tLug - .06, [7.0, 2.8, 11.0], [-2.5, 3.0, -2.0], 56, [5.0, 3.2, 10.5], [-3.0, 3.2, -2.0], 56, { x: 0 }),
    pB(tCaj - .06, [7.4, 4.6, 6.2], [-2.0, 1.0, -3.0], 58, [6.8, 4.3, 6.0], [-2.5, 1.0, -3.5], 58, { x: 0 }),
    pB(tJac - .06, [.8, 1.62, -3.6], [0, 2.0, -5.6], 54, [.6, 1.6, -3.75], [0, 2.05, -5.6], 54, { x: 0, cara: 1 }),
    pB(tCar - .06, [-1.0, 1.7, 6.3], [-2.1, 1.35, 4.3], 50, [-1.3, 1.65, 6.1], [-2.1, 1.35, 4.3], 48, { x: -2, cara: 1 }),
    pB(tMes - .06, [2.0, 2.0, .3], [2.0, 1.45, 2.95], 52, [1.7, 2.0, .4], [2.2, 1.45, 2.95], 52, { x: 2, cara: 1 }),
    pB(tApt - .06, [-6.6, 1.8, -1.7], [-6.0, 1.3, -5.2], 56, [-1.0, 1.8, -1.7], [-1.4, 1.3, -5.2], 56, { x: -3, cara: 1 }),
    pB(tPre - .06, [-1.1, 1.6, 6.2], [-2.1, 1.4, 4.4], 44, [-1.4, 1.6, 5.8], [-2.1, 1.45, 4.4], 40, { x: -2, cara: 1 }),
    pB(tOpc - .06, [-8.4, 3.2, 5.8], [-2.0, 1.0, -3.0], 58, [-8.0, 3.0, 5.0], [-1.5, 1.0, -3.5], 58, { x: -3 }),
    pB(tO[1] - .06, [2.3, 1.45, -.4], [2.0, 1.35, -2.4], 46, [2.0, 1.45, -.5], [2.0, 1.4, -2.4], 44, { x: 2, cara: 1 }),
    pB(tO[2] - .06, [.0, 2.6, -5.2], [0, 2.85, -6.95], 42, [.0, 2.7, -5.4], [0, 2.85, -6.95], 40, { x: 0 }),
    pB(tO[3] - .06, [.9, 1.75, -3.4], [0, 2.1, -5.6], 54, [.8, 1.75, -3.5], [0, 2.1, -5.6], 52, { x: 0, cara: 1 }),
    pB(tP0 - .02, [.8, 1.75, -3.5], [0, 2.1, -5.6], 52, [.8, 1.75, -3.5], [0, 2.1, -5.6], 52, { x: 0, cara: 1 }),
    pT(tS1 - .06, [-4.9, 2.3, -1.6], [-3.0, .95, .6], 54, [-5.1, 2.4, -1.3], [-3.0, .95, .6], 52, { x: -3 }),
    pB(tS2 - .06, [-2.4, 1.9, -2.2], [-5.2, 1.0, -3.6], 56, [-2.8, 1.9, -3.4], [-5.6, 1.0, -4.6], 56, { x: -5, cara: 1 }),
    pB(t35b - .06, [0, 2.1, -.8], [0, 1.1, -5.6], 60, [0, 2.0, -1.4], [0, 1.1, -5.6], 58, { x: 0 }),
    pB(tS3 - .06, [-4.5, 1.6, 4.2], [-2.3, 1.45, 4.7], 44, [-4.3, 1.6, 3.9], [-2.3, 1.45, 4.7], 42, { x: -2, cara: 1 }),
    pB(tBod - .06, [-6.6, 5.0, 6.2], [1.0, .8, -5.5], 60, [-5.6, 4.8, 6.2], [1.5, .8, -5.5], 60, { x: 0 }),
    pB(tMax - .06, [-.2, 1.7, 4.6], [-1.3, 1.9, 6.7], 50, [-.4, 1.7, 4.8], [-1.3, 1.9, 6.7], 48, { x: -1, cara: 1 }),
    pB(tCar2 - .06, [-1.35, 2.0, 5.2], [-1.4, 2.0, 6.9], 52, [-1.35, 2.0, 5.4], [-1.4, 2.0, 6.9], 50, { x: -1 }),
    pB(88.86, [-1.0, 1.6, 3.5], [-1.25, 1.62, 5.3], 46, [-1.1, 1.6, 3.8], [-1.25, 1.62, 5.3], 44, { x: -1, cara: 1 }),
    pE(tDon - .06, [1.0, 1.6, 4.5], [5.0, 1.45, -1.0], 52, [.6, 1.6, 4.3], [4.2, 1.45, -1.1], 52, { x: 3 }),
    pB(tAhu - .06, [1.7, 1.7, 2.4], [-2.0, 1.4, 5.6], 56, [1.3, 1.7, 2.6], [-2.0, 1.4, 5.6], 56, { x: -1, cara: 1 }),
    pB(tPreg - .06, [-2.3, 1.6, 4.5], [-3.6, 1.5, 5.6], 44, [-2.4, 1.6, 4.6], [-3.6, 1.5, 5.6], 42, { x: -3, cara: 1 }),
    pB(tBus - .06, [-.35, 1.75, 6.6], [-.95, 1.6, 5.2], 46, [-.4, 1.72, 6.55], [-.95, 1.6, 5.2], 44, { x: -1, cara: 1 }),
    pB(tNo - .06, [-1.1, 1.75, 5.45], [-1.4, 2.0, 6.9], 48, [-1.15, 1.8, 5.6], [-1.4, 2.0, 6.9], 46, { x: -1 }),
    pB(tAbr - .06, [-.5, 1.6, 2.6], [-1.3, 1.6, 5.6], 52, [-.8, 1.6, 2.9], [-1.3, 1.6, 5.6], 50, { x: -1, cara: 1 }),
    pB(tAho - .06, [-1.7, 1.9, 6.5], [.5, 1.2, 1.0], 56, [-1.5, 2.0, 6.3], [1.5, 1.2, -.5], 56, { x: 0 }),
    pB(tResp - .06, [-.9, 1.7, 6.4], [-2.0, 1.45, 4.4], 54, [-1.1, 1.7, 6.35], [-2.1, 1.45, 4.4], 52, { x: -2, cara: 1 }),
    pB(tDc - .06, [-1.9, 1.65, 6.4], [-1.9, 1.45, 4.4], 50, [-2.1, 1.65, 6.3], [-1.9, 1.45, 4.4], 48, { x: -2, cara: 1 }),
    pE(tDd - .06, [-1.0, 2.0, 6.0], [-5.0, 1.3, .3], 56, [-1.6, 2.2, 6.4], [-5.4, 1.3, .3], 56, { x: -4 }),
    pE(tOut - .06, [0, 1.8, 9.0], [-2.8, 2.0, -2.0], 52, [0, 6.5, 12.0], [-2.8, 4.5, -2.0], 56, { x: -2 }),
    pE(128.0, [4.0, 3.0, 14.0], [0, 5.0, -20.0], 58, [6.0, 5.0, 16.0], [0, 6.0, -20.0], 58, { x: 0 })];
  fotoPortada = P.foto(() => { dibujar(103.2); dibujar(103.2); P.cam.position.copy(W(-.75, 1.62, 3.6)); P.cam.lookAt(W(-1.05, 1.5, 5.4)); P.cam.fov = P.fovAncho(46); P.cam.updateProjectionMatrix(); return 103.2; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
