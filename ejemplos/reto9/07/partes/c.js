  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    ci: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'largo', arrugas: .3, semilla: 91, ropa: { sup: { tipo: 'blusa', color: '#efe4d0', manga: 'larga', cuello: 'redondo', ribete: '#c8102e' }, inf: { tipo: 'falda', color: '#5a3a2a', largo: .8 }, pies: { color: '#3a2418' }, extra: { carne: '#7a4a24' } } },
    sa: { cuerpo: 'h', piel: 'triguena', pelo: '#2a1a10', peinado: 'corto', semilla: 94, ropa: { sup: { tipo: 'camiseta', color: '#3a6a7a' }, inf: { tipo: 'jean', color: '#3a4a64' }, pies: { tipo: 'tenis', color: '#e8e2d8' }, extra: { delantal: '#7a5a3a' } } },
    ni: { cuerpo: 'h', piel: 'media', pelo: '#e8e4dc', peinado: 'corto', arrugas: 1.0, semilla: 97, ropa: { sup: { tipo: 'traje', color: '#5a4a3c', interior: { color: '#f2ead8' } }, inf: { tipo: 'pantalon', color: '#5a4a3c' }, pies: { color: '#2a1a10' }, cabeza: { tipo: 'aguadeno', color: '#e2d2a6', cinta: '#3a2a1a' } } },
    v1: { cuerpo: 'm', piel: 'clara', pelo: '#6a4428', peinado: 'corto', semilla: 101, ropa: { sup: { tipo: 'blusa', color: '#c84a5a' }, inf: { tipo: 'pantalon', color: '#2a2a3a' }, pies: { color: '#2a2020' } } },
    v2: { cuerpo: 'h', piel: 'oscura', pelo: '#2a2a2a', peinado: 'rizado', barba: 'pelo', arrugas: .4, semilla: 104, ropa: { sup: { tipo: 'camisa', color: '#3a6a8a', manga: 'larga', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#4a4036' }, pies: { color: '#2a2020' } } } }, P), { ci: CI, sa: SA, ni: NI, v1: V1, v2: V2 } = R; ACT.push(CI, SA, NI, V1, V2);
  CI.gestos = [[-2, 6.8, 'alegria'], [6.8, 22.2, 'neutro'], [22.2, 39.1, 'preocupacion'], [39.1, 52.9, 'concentracion'], [52.9, 86.3, 'neutro'], [86.3, 95.4, 'preocupacion'], [95.4, 999, 'alegria']];
  SA.gestos = [[-2, 6.8, 'alegria'], [6.8, 78.9, 'neutro'], [78.9, 90.7, 'alegria'], [90.7, 99.0, 'sorpresa'], [99.0, 999, 'alegria']];
  NI.gestos = [[-2, 999, 'neutro']]; V1.gestos = [[-2, 999, 'alegria']]; V2.gestos = [[-2, 999, 'alegria']];
  V1.habla = [[100.4, 101.9]];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; }, TODOS = [CI, SA, NI, V1, V2];
  const sost = (p, o, f = .32, y = -.45, l = 'D', d = .16) => { o.visible = true; o.position.copy(junto(p, f, l === 'D' ? d : -d, y)); o.rotation.set(0, p.raiz.rotation.y, 0); man(p, l, junto(p, f - .03, l === 'D' ? d : -d, y - .05), 1, 'agarre'); };
  const AW = (x, y, z) => W(x, y, z);
  /* ---------------------------- la calle ---------------------------- */
  ESCENA.E = t => { TODOS.forEach(fuera); FAR.forEach(l => l.intensity = t > 120 ? 3 : 1.2);
    if (t < 15) { camina(V1, t, 6.0, [9.5, -.8], [.6, -2.6], 'andar_mujer', .9); camina(V2, t, 6.3, [10.4, -1.2], [1.4, -2.8], 'caminar', .85); }
    else if (t < 40) { camina(NI, t, 16.8, [-11.0, -1.2], [-4.5, -1.4], 'andar_lento', .8); sost(NI, SOB, .3, -.5); P3D.mirarA(NI, W(0, 5.6, -3.0), .3); }
    else { camina(V1, t, 123.5, [9.0, -.8], [.4, -2.7], 'andar_mujer', .9); camina(V2, t, 123.9, [10.0, -1.2], [1.2, -2.9], 'caminar', .85); camina(SA, t, 124.4, [-9.0, -1.0], [-.8, -2.8], 'caminar', .9); } };
  /* ---------------------------- la sala ---------------------------- */
  ESCENA.G = t0 => { const g = t0 < tLug - .05, t = g ? 100.4 + t0 * .95 : t0; TODOS.forEach(fuera);
    REL.hora(18 * 60 + 30 * cl((t - 8) / 112)); PUE.rotation.y = -1.45 * U(tPue - .1, tPue + .8, t) * (t < 130 ? 1 : 0);
    const enVit = t > 99.5; if (enVit && !(t > tTod - .2 && t < tResp + .2 && false)) { MC.visible = true; MC.position.copy(W(2.6, 1.36, -3.62)); MC.rotation.set(-.18, 0, 0); FOT.visible = true; FOT.position.copy(W(2.6, 1.36, -3.6)); FOT.rotation.set(-.18, 0, 0); }
    /* --- 100–107 y gancho: sesión de fotos junto al retrato --- */
    if (t > tTod - .1 && t < tResp - .1) { pon(NI, .75, -4.35, -.1, 0); act(NI, t, [t > tDer2 - .3 ? 'de_pie' : 'esperar_mayor', t]); P3D.mirarA(NI, W(.6, 1.55, -1.0), .9);
      for (const [p, x, z, ry, k] of [[V1, .2, -1.6, PI + .25, 0], [V2, 1.6, -1.4, PI - .35, 1], [CI, -1.0, -2.0, PI + .5, 2], [SA, 2.6, -2.1, PI - .6, 3]]) { pon(p, x, z, ry, 0); act(p, t, [k < 2 || t > tSon ? 'foto' : k === 2 ? 'aplaudir' : 'reir', t + k]); P3D.mirarA(p, cab(NI), .8); }
      return; }
    /* --- 10–12,4: Citlali mira el reloj; Saúl lleva una caja de marcos --- */
    if (t < tAmp) { pon(CI, -2.0, -3.6, PI, 0); act(CI, t, ['mirar_alrededor', t]); P3D.mirarA(CI, W(-2.0, 2.75, -4.97), .9); camina(SA, t, 10.0, [4.6, 2.6], [-2.4, 2.4], 'cargar_caminar', .9); sost(SA, MS, .3, -.62); return; }
    /* --- 12,5–17,8: la ampliación y la vitrina vacía --- */
    if (t < tNic) { pon(CI, t < tJoy ? -1.0 : 1.7, t < tJoy ? -3.9 : -3.0, t < tJoy ? -.5 : PI * .82, 0); act(CI, t, [t < tJoy ? 'de_pie' : t > tOri - .2 && t < tOri + 1.6 ? 'senalar' : 'quieto_mujer', t]); P3D.mirarA(CI, t < tJoy ? W(0, 1.95, -4.96) : W(2.6, 1.15, -3.6), .8); pon(SA, -3.4, .5, 0, 0); act(SA, t, ['recoger', t]); return; }
    /* --- 22,2–27,4: Citlali en la mesa con los marcos vacíos, mira el reloj --- */
    if (t < tMg) { pon(CI, -3.4, 2.35, PI, 0); act(CI, t, [t > tMar - .2 ? 'de_pie' : 'quieto_mujer', t]); if (t > tMar - .2) sost(CI, MC, .34, -.4); P3D.mirarA(CI, t > tSin && t < tSin + 1.6 ? W(-2.0, 2.75, -4.97) : W(-3.4, .95, 1.4), .8); pon(SA, -5.0, 1.2, PI / 2, 0); act(SA, t, ['recoger', t + 1]); return; }
    /* --- 27,5–38,2: frente a la ampliación; Citlali explica, Saúl escucha --- */
    if (t < tPre) { pon(CI, -.7, -3.85, PI * .82, 0); act(CI, t, ['explicar_manos', t]); pon(SA, .8, -3.75, -PI * .8, 0); act(SA, t, [t > tDes ? 'cambia_peso' : 'de_pie', t]); P3D.mirarA(CI, t > t3 && t < tDes ? W(0, 1.95, -4.96) : cab(SA), .7); P3D.mirarA(SA, t > tTri ? W(0, 1.95, -4.96) : cab(CI), .7); return; }
    /* --- 39–43,4: Citlali piensa con un marco en la mano --- */
    if (t < tOpc) { pon(CI, -3.4, 2.35, PI, 0); act(CI, t, ['de_pie', t]); sost(CI, MC, .34, -.4); man(CI, 'I', cab(CI).addScaledVector(fre(CI), .12).add(V3(0, -.17, 0)), .9, 'agarre'); pon(SA, -5.0, 1.2, PI / 2, 0); act(SA, t, ['recoger', t]); return; }
    /* --- 43,5–50,8: Saúl corta su marco; el reloj marca la media --- */
    if (t < tP1) { pon(SA, -3.6, 2.35, PI, 0); act(SA, t, ['oprimir', t]); man(SA, 'D', W(-3.6 + .14 * Math.sin(t * 3), .98, 1.5), 1, 'agarre'); MS.visible = true; MS.position.copy(W(-3.1, .955, 1.45)); MS.rotation.set(-PI / 2, 0, 0); pon(CI, -1.6, -3.7, PI * .9, 0); act(CI, t, ['mirar_alrededor', t]); P3D.mirarA(CI, W(-2.0, 2.75, -4.97), .8); return; }
    /* --- turno 52,9–58,8: la tira de 72 se dobla en tres --- */
    if (t < tS2) { pon(CI, -.1, -4.32, 0, 0); act(CI, t, [t < t72b ? 'de_pie' : 'recoge_normal', t]); const u = U(t72b + .1, t72b + 1.0, t), y = AMPy - .6; TIR.forEach((s, i) => { s.visible = t > tUlt - .3; s.position.copy(W(lp((i - 1) * .24, 0, u), y + (i - 1) * .006 * u, -4.9 + .004 * i)); s.rotation.set(0, 0, 0); }); man(CI, 'D', W(lp(.36, .12, u), y + .02, -4.88), 1, 'agarre'); man(CI, 'I', W(lp(-.36, -.12, u), y + .02, -4.88), 1, 'agarre'); P3D.mirarA(CI, W(0, y, -4.9), .8);
      ETQ.forEach(e => e.m.visible = false); const pE_ = W(0, y - .16, -4.8); ETQ[0].pon('72 cm', pE_.x, pE_.y, pE_.z, '#2e2218', U(tUlt, tUlt + .3, t) * (1 - U(t72b + .1, t72b + .4, t)), 1.1); ETQ[1].pon('÷ 3', pE_.x, pE_.y, pE_.z, '#c8102e', U(t72b + .1, t72b + .4, t) * (1 - U(t24 - .2, t24, t)), 1.1); ETQ[2].pon('24 cm', pE_.x, pE_.y, pE_.z, '#4e7a3a', U(t24, t24 + .3, t), 1.2);
      pon(SA, -1.5, -3.5, PI * .78, 0); act(SA, t, ['de_pie', t]); P3D.mirarA(SA, W(0, y, -4.9), .7); return; }
    ETQ.forEach(e => e.m.visible = false);
    /* --- 59,4–73,5: Citlali corta su marco; Saúl ya tiene el suyo --- */
    if (t < tArc) { pon(CI, -3.4, 2.35, PI, 0); if (t < tS3) { act(CI, t, ['oprimir', t]); man(CI, 'D', W(-3.4 + .12 * Math.sin(t * 2.6), .98, 1.45), 1, 'agarre'); MC.visible = true; MC.position.copy(W(-3.0, .955, 1.4)); MC.rotation.set(-PI / 2, 0, 0); P3D.mirarA(CI, W(-3.2, .95, 1.4), .9); } else { act(CI, t, ['de_pie', t]); MC.visible = true; MC.position.copy(cab(CI).addScaledVector(fre(CI), .34).add(V3(0, -.3, 0))); MC.rotation.set(0, CI.raiz.rotation.y, 0); man(CI, 'D', MC.position.clone().add(V3(.11, -.1, 0)), 1, 'agarre'); man(CI, 'I', MC.position.clone().add(V3(-.11, -.1, 0)), 1, 'agarre'); P3D.mirarA(CI, MC.position, .8); } pon(SA, -1.6, 1.4, -PI / 2, 0); act(SA, t, ['de_pie', t]); sost(SA, MS, .34, -.4); P3D.mirarA(SA, cab(CI), .5); return; }
    /* --- 73,6–78,9: medias y zapatos: Citlali le explica a Saúl --- */
    if (t < tSau) { pon(CI, -2.9, 2.2, -PI * .6, 0); act(CI, t, ['explicar_manos', t]); pon(SA, -1.7, 1.6, PI * .45, 0); act(SA, t, ['mirar_alrededor', t]); sost(SA, MS, .3, -.55, 'I'); P3D.mirarA(CI, cab(SA), .8); return; }
    /* --- 79–86,3: Saúl presume su marco de 22 --- */
    if (t < tPue) { pon(SA, -1.7, 1.6, PI * .3, 0); act(SA, t, [t > t22 - .3 ? 'pulgar' : 'de_pie', t]); if (t < t22 - .3) { MS.visible = true; MS.position.copy(cab(SA).addScaledVector(fre(SA), .35).add(V3(0, -.12, 0))); MS.rotation.set(0, SA.raiz.rotation.y, 0); man(SA, 'D', MS.position.clone().add(V3(.12, -.1, 0)), 1, 'agarre'); man(SA, 'I', MS.position.clone().add(V3(-.12, -.1, 0)), 1, 'agarre'); } else sost(SA, MS, .3, -.55, 'I'); pon(CI, -2.9, 2.2, -PI * .6, 0); act(CI, t, ['quieto_mujer', t]); P3D.mirarA(CI, cab(SA), .6); return; }
    /* --- 86,3–107: entra Nicanor; el marco de Saúl baila; el de Citlali encaja --- */
    if (t < tTod - .1) { const ni = t < 89.6; if (ni) { camina(NI, t, tEnt - .3, [7.6, 1.5], [4.6, 1.2], 'andar_lento', .85); sost(NI, SOB, .3, -.5); } else { pon(NI, 4.6, 1.2, -PI / 2, 0); act(NI, t, [t > tEnc + .2 ? 'aplaudir' : 'esperar_mayor', t]); P3D.mirarA(NI, t < tPon ? cab(SA) : W(3.6, 1.0, 1.4), .7); }
      pon(CI, t < tCit2 ? 2.4 : 3.3, t < tCit2 ? 2.4 : 2.0, t < tCit2 ? PI * .75 : PI * .9, 0); act(CI, t, [t > tCit2 && t < 97.0 ? 'recoger' : 'quieto_mujer', t]); P3D.mirarA(CI, t < tPon ? cab(NI) : W(3.6, 1.0, 1.4), .7);
      pon(SA, 3.3, .3, PI * .1, 0); act(SA, t, [t < tPon ? 'de_pie' : 'cargar_quieto', t]); P3D.mirarA(SA, t < tPon ? cab(NI) : W(3.6, 1.0, 1.4), .7);
      const c = W(3.6, 1.0, 1.4); if (t > tPon && t < tCit2 + .6) { const ojo = W(3.25, 1.45, .75); MS.visible = true; MS.position.copy(c); MS.lookAt(ojo); FOT.visible = true; const w = t > tBai - .2 ? .02 * Math.sin(mtime(t) * 26) * (1 - U(94.6, tCit2, t)) : 0; FOT.position.copy(c).add(V3(w, .0, 0)).addScaledVector(V3().subVectors(ojo, c).normalize(), .008); FOT.lookAt(ojo); FOT.rotateZ(w * 4); man(SA, 'D', c.clone().add(V3(.15, -.06, 0)), 1, 'agarre'); man(SA, 'I', c.clone().add(V3(-.15, -.06, 0)), 1, 'agarre'); }
      if (t > tCit2 + .6) { const ojo = W(3.25, 1.45, .75); MC.visible = true; MC.position.copy(c); MC.lookAt(ojo); FOT.visible = true; FOT.position.copy(c).addScaledVector(V3().subVectors(ojo, c).normalize(), .008); FOT.lookAt(ojo); man(CI, 'D', c.clone().add(V3(.15, -.06, 0)), 1, 'agarre'); man(CI, 'I', c.clone().add(V3(-.15, -.06, 0)), 1, 'agarre'); MS.visible = true; MS.position.copy(junto(SA, .2, -.25, -.85)); MS.rotation.set(0, SA.raiz.rotation.y, .3); }
      if (t > tEnt && t < tPon) { SOB.visible = true; } return; }
    /* --- 107,6–124: la original ya en la vitrina; Nicanor conversa; Saúl mira por su marco --- */
    if (t < 140) { pon(NI, 1.9, -2.7, PI * .7, 0); act(NI, t, [t < 113 ? 'conversar' : 'esperar_mayor', t]); pon(CI, 1.2, -2.0, PI * .78, 0); act(CI, t, ['explicar_calma', t]); P3D.mirarA(NI, t < 113 ? cab(CI) : W(2.6, 1.3, -3.6), .7); P3D.mirarA(CI, cab(NI), .7);
      pon(V1, -.6, -3.3, PI * .9, 0); act(V1, t, ['foto', t]); pon(V2, .5, -3.0, PI * 1.1, 0); act(V2, t, ['de_pie', t]); P3D.mirarA(V2, W(0, 1.95, -4.96), .6);
      pon(SA, -2.6, .2, PI * .25, 0); act(SA, t, ['de_pie', t]); MS.visible = true; if (t > tDd - .2) { MS.position.copy(cab(SA).addScaledVector(fre(SA), .2).add(V3(0, .0, 0))); MS.rotation.set(0, SA.raiz.rotation.y, 0); man(SA, 'D', MS.position.clone().add(V3(.11, -.08, 0)), 1, 'agarre'); man(SA, 'I', MS.position.clone().add(V3(-.11, -.08, 0)), 1, 'agarre'); } else sost(SA, MS, .3, -.55, 'I'); return; }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pE = planoDe('E', 'calle', { m: 6, z: 0 }), pG = planoDe('G', 'sala', { m: 6, z: 0 }), pT = planoDe('G', 'tur', { m: 6, z: 0 });
  PLANOS = [
    pG(0, [.9, 1.55, -2.2], [.45, 1.6, -4.6], 46, [1.1, 1.55, -2.0], [.45, 1.6, -4.6], 44, { x: 0, cara: 1 }),
    pE(tLug - .06, [9.0, 1.8, 9.5], [-.5, 3.2, -3.0], 54, [6.5, 3.4, 9.0], [-.5, 3.6, -3.0], 54, { x: 0 }),
    pG(tMed - .06, [-.6, 1.65, -1.6], [-2.0, 2.1, -4.8], 52, [-.9, 1.65, -1.8], [-2.0, 2.2, -4.8], 50, { x: -2, cara: 1 }),
    pG(tAmp - .06, [.0, 1.75, -1.6], [0, 1.95, -4.9], 50, [.0, 1.8, -2.6], [0, 1.95, -4.9], 46, { x: 0 }),
    pG(tJoy - .06, [4.2, 1.6, -1.2], [2.4, 1.2, -3.4], 50, [4.0, 1.55, -1.6], [2.4, 1.2, -3.4], 46, { x: 2, cara: 1 }),
    pE(tNic - .06, [-3.0, 1.55, 2.0], [-8.5, 1.4, -1.3], 46, [-2.4, 1.55, 1.8], [-6.5, 1.45, -1.4], 44, { x: -7, cara: 1 }),
    pG(tCit - .06, [-3.2, 1.6, .2], [-3.4, 1.35, 2.3], 50, [-3.6, 1.6, .3], [-3.4, 1.4, 2.3], 48, { x: -3, cara: 1 }),
    pG(tMg - .06, [.1, 1.65, -1.6], [0, 1.55, -4.3], 54, [-.3, 1.65, -1.8], [0, 1.6, -4.3], 52, { x: 0, cara: 1 }),
    pG(tDes - .06, [-.5, 1.6, -2.4], [.8, 1.6, -3.8], 44, [-.4, 1.6, -2.5], [.8, 1.6, -3.8], 42, { x: 1, cara: 1 }),
    pG(t72 - .06, [.0, 1.95, -3.7], [0, 1.95, -4.96], 46, [.0, 1.95, -3.95], [0, 1.95, -4.96], 44, { x: 0 }),
    pG(tPre - .06, [-3.1, 1.6, .2], [-3.4, 1.45, 2.3], 46, [-3.3, 1.6, .4], [-3.4, 1.5, 2.3], 44, { x: -3, cara: 1 }),
    pG(tOpc - .06, [-2.9, 1.9, .3], [-3.4, 1.1, 1.9], 50, [-3.3, 1.85, .4], [-3.5, 1.1, 1.9], 48, { x: -3, cara: 1 }),
    pG(tO[2] - .06, [-2.0, 2.65, -4.2], [-2.0, 2.75, -4.97], 44, [-2.0, 2.7, -4.35], [-2.0, 2.75, -4.97], 42, { x: -2 }),
    pG(tP0 - .02, [-2.0, 2.7, -4.35], [-2.0, 2.75, -4.97], 42, [-2.0, 2.7, -4.35], [-2.0, 2.75, -4.97], 42, { x: -2 }),
    pT(tS1 - .06, [1.5, 1.65, -2.5], [0, 1.45, -4.9], 52, [1.3, 1.6, -2.8], [0, 1.45, -4.9], 50, { x: 0 }),
    pG(tS2 - .06, [-3.1, 1.75, .1], [-3.2, 1.2, 2.0], 50, [-3.5, 1.75, .2], [-3.2, 1.2, 2.0], 48, { x: -3, cara: 1 }),
    pG(tS3 - .06, [-3.4, 1.55, .0], [-3.4, 1.35, 2.2], 50, [-3.6, 1.55, .1], [-3.4, 1.35, 2.2], 48, { x: -3, cara: 1 }),
    pG(tArc - .06, [-2.1, 1.65, 4.0], [-2.3, 1.5, 1.9], 50, [-2.5, 1.65, 3.8], [-2.3, 1.5, 1.9], 48, { x: -2, cara: 1 }),
    pG(tSau - .06, [-.6, 1.6, 2.6], [-1.7, 1.55, 1.6], 46, [-.8, 1.6, 2.8], [-1.7, 1.55, 1.6], 44, { x: -2, cara: 1 }),
    pG(tPue - .06, [1.6, 1.7, 3.6], [6.6, 1.5, 1.3], 54, [2.0, 1.7, 3.5], [5.4, 1.5, 1.2], 52, { x: 5 }),
    pG(tPon - .06, [2.4, 1.7, -.6], [3.6, 1.1, 1.3], 50, [2.6, 1.7, -.4], [3.6, 1.1, 1.3], 48, { x: 3, cara: 1 }),
    pG(SLO[0], [3.25, 1.45, .75], [3.6, 1.0, 1.4], 40, [3.3, 1.45, .8], [3.6, 1.0, 1.4], 38, { x: 3 }),
    pG(tNad, [2.0, 1.65, 3.6], [3.6, 1.5, 1.4], 52, [2.2, 1.65, 3.5], [3.6, 1.5, 1.4], 50, { x: 3, cara: 1 }),
    pG(tEnc - .5, [3.25, 1.45, .75], [3.6, 1.0, 1.4], 40, [3.28, 1.47, .8], [3.6, 1.0, 1.4], 38, { x: 3 }),
    pG(tTod - .06, [.6, 1.6, -1.0], [.5, 1.6, -4.5], 52, [.9, 1.6, -1.3], [.5, 1.6, -4.5], 50, { x: 0, cara: 1 }),
    pG(tDer2 - .06, [.4, 1.55, -2.6], [.45, 1.6, -4.6], 46, [.6, 1.55, -2.4], [.45, 1.6, -4.6], 44, { x: 0, cara: 1 }),
    pG(tResp - .06, [2.6, 1.55, -2.3], [2.6, 1.32, -3.6], 40, [2.5, 1.55, -2.5], [2.6, 1.32, -3.6], 38, { x: 3 }),
    pG(tDc - .06, [3.2, 1.65, -.6], [1.5, 1.55, -2.4], 48, [3.0, 1.65, -.4], [1.5, 1.55, -2.4], 46, { x: 2, cara: 1 }),
    pG(tDd - .06, [-1.7, 1.65, 1.6], [-2.6, 1.6, .2], 46, [-1.8, 1.65, 1.8], [-2.6, 1.6, .2], 44, { x: -3, cara: 1 }),
    pE(tOut - .06, [7.0, 1.8, 7.5], [0, 2.2, -3.0], 54, [7.5, 5.0, 10.5], [0, 3.6, -3.0], 56, { x: 0 }),
    pE(131.0, [0, 4.2, 11.0], [0, 4.2, -3.0], 56, [0, 6.0, 12.0], [0, 6.5, -6.0], 56, { x: 0 })];
  fotoPortada = P.foto(() => { dibujar(104.5); dibujar(104.5); P.cam.position.copy(W(.95, 1.55, -2.3)); P.cam.lookAt(W(.42, 1.62, -4.6)); P.cam.fov = P.fovAncho(48); P.cam.updateProjectionMatrix(); return 104.5; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
