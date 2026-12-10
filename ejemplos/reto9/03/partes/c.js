  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    vi: { cuerpo: 'm', piel: 'clara', pelo: '#5a3a24', peinado: 'trenza', arrugas: .25, semilla: 31, ropa: { sup: { tipo: 'chaqueta', color: '#c8102e', interior: { color: '#f4f1ea' } }, inf: { tipo: 'pantalon', color: '#33507e' }, pies: { tipo: 'botas', color: '#4a3424' }, extra: { carne: '#0E7C86' } } },
    to: { cuerpo: 'h', piel: 'oscura', pelo: 'negro', peinado: 'rizado', semilla: 34, ropa: { sup: { tipo: 'camiseta', color: '#f2b02c' }, inf: { tipo: 'pantalon', color: '#4a5058' }, pies: { tipo: 'botas', color: '#2a2420', alto: 1.5 }, extra: { chaleco: '#f28a1c' } } },
    ba: { cuerpo: 'h', piel: 'triguena', pelo: '#bcb8b0', peinado: 'corto', barba: 'pelo', arrugas: .85, semilla: 21, ropa: { sup: { tipo: 'chaqueta', color: '#1f2d52', interior: { color: '#9cc4e8' } }, inf: { tipo: 'pantalon', color: '#4a4e58' }, pies: { tipo: 'botas', color: '#2a2420', alto: 1.5 }, extra: { carne: '#0E7C86' } } } }, P), { vi: VI, to: TO, ba: BA } = R; ACT.push(VI, TO, BA);
  VI.gestos = [[-2, tVic, 'concentracion'], [tVic, tMod, 'preocupacion'], [tMod, tPre, 'concentracion'], [tPre, tTur, 'concentracion'], [tTur, tDet, 'neutro'], [tDet, 999, 'alegria']];
  TO.gestos = [[-2, 2.6, 'sorpresa'], [2.6, 7, 'preocupacion'], [tMod, tTur, 'concentracion'], [tTob, tLle, 'alegria'], [tLle, tVie, 'sorpresa'], [tVie, tQui, 'sorpresa'], [tQui, tCam, 'preocupacion'], [tCam, 106, 'neutro'], [106, 999, 'alegria']];
  BA.gestos = [[-2, 999, 'alegria']]; TO.habla = [[72.2, 74.2]]; VI.habla = [[110.2, 111.6]];
  /* ---------- atajos ---------- */
  const xTurInv = x => { let a = tTur - .3, b = tTur1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (xTur(m) < x) a = m; else b = m; } return a; };
  const tramo = (L, t) => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t <= L[i][0]) return lp(L[i - 1][1], L[i][1], (t - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[L.length - 1][1]; };
  const s2 = t => tramo([[81.93, 0], [83.1, 8.43], [84.7, 11], [86.68, 14], [88.0, 17], [89.3, 28.8]], t), s1 = t => tramo([[27.9, 0], [30.3, 14.4]], t);
  const xTur = t => { const tb = 64.4; if (t < tb) return XF - 80 / 3.6 * (tb - t) * 4; return XF + frena(80, (t - tb) * 6.0).x; };
  const xN = t => { if (t < 5.4) return XF + frena(80, 9 + t * 1.2).x; if (t < 27.4) return XF - 262; if (t < 30.4) return t < 27.9 ? XF - 40 / 3.6 * (27.9 - t) * 6 : XF + frena(40, s1(t)).x; if (t < 80.5) return XF - 262; if (t < tFre) return XF - 80 / 3.6 * (tFre - t); if (t < 89.3) return XF + frena(80, s2(t)).x; return XFL; };
  const vN = t => t < 5.4 ? frena(80, 9 + t * 1.2).v : (t >= 27.4 && t < 30.4) ? (t < 27.9 ? 40 : frena(40, s1(t)).v) : (t >= 80.5 && t < 89.3) ? (t < tFre ? 80 : frena(80, s2(t)).v) : 0;
  window.xN3 = xN;
  const xT = t => (t >= tTur - .3 && t < tTur1) ? xTur(t) : xN(t);
  const PM = V3(XM, .76, 3.1), en3 = (o, x, y, z, ry = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); };
  const mesa = (t, k = 1) => { en3(MESA, XM, -.16, 3.1, 0); MESA.scale.set(1, Math.max(.02, k), 1); };
  const servido = (t, a) => { if (t > a) en3(TERc, XM - .3, PM.y, 2.95); if (t > a + .35) { en3(TAZc[0], XM - .12, PM.y, 3.25); en3(TAZc[1], XM + .02, PM.y, 3.3); } if (t > a + .7) en3(EMP, XM + .25, PM.y, 3.05); };
  const bandera = (t, h = 1) => { en3(BAN, XFL, -.16 - .45 * (1 - h), -3.0, -.3); ondea(BAN.f, t, .8 + .4 * Math.sin(t * .7)); };
  /* ---------------------------- la escena ---------------------------- */
  ESCENA.E = t => { SE.position.x = 0; TREN.visible = true; const pl = PLANOS[FO.i], q = pl[9]; if (q.sig) { const dx = (xT(t) - xT(pl[0])) * q.sig; P.cam.position.x += dx; FO.x += dx; }
    const xn = xT(t), tur = t >= tTur - .3 && t < tTur1; TREN.pon(xn); TREN.luces(1); TREN.panto(1);
    /* frenos, franjas del turno y vacas */
    const fr = t < 5.4 || (t > 27.9 && t < 30.3) || (t > tFre && t < 89.2) || (tur && t > 64.4 && xn < XFL - 1); lChi.intensity = fr ? 5 + 3 * Math.sin(t * 40) : 0; if (fr) { lChi.position.set(xn - 3.0, .4, -.8); for (let i = 0; i < 60; i++) { const w = [-2.15, -3.85, -11.55, -13.25][i % 4], s = i % 2 ? .74 : -.74, u = (hash(i * 3) + t * (2.5 + hash(i))) % 1; CHI.pon(xn + w - u * 1.6, .03 + .5 * u * (1 - u) * (1 + hash(i * 7)), s * (1 + .5 * u * hash(i * 5)), 1, [0, -s * .5 * hash(i), .3 + hash(i * 11)], '#ffffff'); } }
    FRA.forEach((m, k) => { const on = tur && xn >= XF + D1 * k + 1; m.opacity = on ? .85 : 0; m.emissiveIntensity = on ? .35 : 0; const e = ETQ[k]; if (on) { const tp = xTurInv(XF + D1 * k + 1), pz = V3(XF + D1 * (k + 1) - 6, 4.2, 3.7); e.pon(`${k + 1}`, pz.x, pz.y, pz.z, k % 2 ? '#2456c0' : '#c8102e', U(tp, tp + .3, t), Math.max(.45, P.cam.position.distanceTo(pz) / 115)); } else e.m.visible = false; }); { const e = ETQ[4]; if (tur && xn >= XFL - 1) { const tp = xTurInv(XFL - 1), pz = V3(XFL - 6, 7.5, 3.7); e.pon('2 × 2 = 4', pz.x, pz.y, pz.z, '#178a4e', U(tp, tp + .4, t), Math.max(.8, P.cam.position.distanceTo(pz) / 80)); } else e.m.visible = false; }
    VAC[0].pon(XM + 20, 7.2, -PI / 2 - .3, t, { gira: t > 103 && t < 107 ? -.5 : .2 * Math.sin(t * .3), pit: t > 103 && t < 107 ? -.1 : .5, come: 1 }); VAC[1].pon(XF - 40, 10, .8, t + 2, { pit: .9, come: 1 }); VAC[2].pon(XFL + 12, 8.5, PI + .3, t + 4, { gira: t > 88 && t < 96 ? -.6 : .1, pit: t > 88 && t < 96 ? -.1 : .7, come: 1 });
    /* el cono de la primera prueba y la bandera */
    en3(CON, XC, -.16, -2.6); if (t < 56.9) { if (t > tVic - .2) { BAN.visible = true; if (t < tPre - .1) enM(BAN, VI, 'D', { f: .02, d: .0, y: -.8 }); else { BAN.position.copy(cab(VI).addScaledVector(fre(VI), -.2).addScaledVector(der(VI), .1).add(V3(0, -1.25, 0))); BAN.rotation.set(0, VI.raiz.rotation.y, .22); } ondea(BAN.f, t, .4); } } else bandera(t, U(57.0, 58.0, t));
    if (t < 5.4) bandera(t);
    /* ---- Victoria ---- */
    if (t < 5.4) { pon(VI, XFL + 1.2, -3.7, -PI / 2 + .4, 0); act(VI, t, ['esperar', t]); P3D.mirarA(VI, W(xn, 2, 0), .6); }
    else if (t < tVic - .2) { const u = camina(VI, t, 7.5, [XFL - 60, -3.3], [XFL - 52, -3.3], 'andar_mujer', 1); void u; }
    else if (t < tMod - .1) { camina(VI, t, tVic - .2, [XFL - 10, -3.3], [XFL - 1.5, -3.3], 'andar_firme', 1); P3D.mirarA(VI, W(XFL + 30, 1.5, -3), .5); }
    else if (t < tPre - .1) { pon(VI, XFL - 1.2, -3.4, PI / 2 + .4, 0); act(VI, t, ['quieto_mujer', t]); man(VI, 'I', junto(VI, .32, -.05, -.42), 1, 'agarre'); enM(TAB, VI, 'I', { f: .05, d: .04, y: .02, rx: -.9 }); man(VI, 'D', junto(VI, .34, .08, -.38 + .02 * Math.sin(t * 5)), 1, 'senalar'); P3D.mirarA(VI, TAB.position, .8); if (t > 30.3) { act(VI, t, ['saludar', t - 30.3]); } }
    else if (t < tS2) { const k = cl((t - tPre) / (tS2 - tPre)), x = lp(XFL - 34, XFL - 14, k); pon(VI, x, -3.3, PI / 2, 0); act(VI, t, ['andar_mujer', frz(t) * .9]); const rw = W(x + .75, -.16, -2.95); en3(RUE, rw.x, rw.y, rw.z, PI); RUE.w.forEach(w => w.rotation.x = -x / .15); man(VI, 'D', W(x + .27, .95, -3.05), 1, 'agarre'); man(VI, 'I', W(x + .27, .95, -3.2), 1, 'agarre'); P3D.mirarA(VI, rw, .6); }
    else if (t < tTur) { const k = U(tS2, tS3 - .4, t), x = lp(XFL - 14, XFL - 1.2, k); if (t < tS3) { pon(VI, x, -3.3, PI / 2, 0); act(VI, t, ['andar_mujer', t * .9]); const rw = W(x + .75, -.16, -2.95); en3(RUE, rw.x, rw.y, rw.z, PI); RUE.w.forEach(w => w.rotation.x = -x / .15); man(VI, 'D', W(x + .27, .95, -3.05), 1, 'agarre'); man(VI, 'I', W(x + .27, .95, -3.2), 1, 'agarre'); } else { pon(VI, XFL - .55, -3.55, PI * .15, 0); act(VI, t, ['de_pie', t]); const h = U(57.0, 58.0, t); man(VI, 'D', W(XFL, 1.2 - .45 * h, -3.0), 1 - U(58.6, 59.3, t), 'agarre'); man(VI, 'I', W(XFL, .95 - .45 * h, -3.0), 1 - U(58.6, 59.3, t), 'agarre'); P3D.mirarA(VI, t < 59 ? W(XFL, .9, -3.0) : W(XFL - 200, 3, 0), .8); en3(RUE, XFL - 2.2, -.16, -3.4, PI * .8); } }
    else { pon(VI, XFL + .9, -3.8, -PI / 2 + .6, 0); act(VI, t, [t > tDet + .5 && t < tDet + 2.4 ? 'celebrar' : t > 109.5 ? 'reirse' : 'quieto_mujer', t > tDet + .5 && t < tDet + 2.4 ? t - tDet - .5 : t - 109.5]); P3D.mirarA(VI, t < tDet ? W(XF, 2, 0) : t < 106.5 ? W(xn - 5, 2.4, 0) : cab(TO), .7); en3(RUE, XFL - 2.2, -.16, -3.4, PI * .8); if (t > 101.5 && t < 106.5) { man(VI, 'I', junto(VI, .32, -.05, -.42), 1, 'agarre'); enM(TAB, VI, 'I', { f: .05, d: .04, y: .02, rx: -.9 }); } if (t > 107.5) { pon(VI, XFL - 8.6, 2.9, -PI / 2 - .5, 0); } }
    /* ---- Tobías ---- */
    const cb = () => cab(TO);
    if (t < 5.4) { pon(TO, XM + .95, 3.7, -PI / 2 - .5, 0); act(TO, t, ['de_pie', t]); mesa(t); servido(t, -1); P3D.mirarA(TO, W(xn - 8, 2, 0), .8); MAN.pon(PM, cb(), U(.3, 3.2, t), t); }
    else if (t < 50.9) { pon(TO, XM - 6.2, 1.25, PI * .85, 0); act(TO, t, ['agachado', t * .6]); P3D.mirarA(TO, W(XM - 6.2, -.05, .74), .8); man(TO, 'D', W(XM - 6.1 + .03 * Math.sin(t * 9), .0, .78), 1, 'agarre'); enM(LLA, TO, 'D', { f: .02, d: .0, y: .0, rx: .4 * Math.sin(t * 9) }); }
    else if (t < tTob - .1) { camina(TO, t, tS2, [XM - 9, 3.6], [XM - .2, 3.6], 'cargar_caminar', 1); man(TO, 'D', junto(TO, .1, .28, -.15), 1, 'agarre'); en3(MESA, 0, 0, 0); MESA.scale.set(1, .02, 1); MESA.position.copy(junto(TO, .05, .3, -.35)); MESA.rotation.set(0, TO.raiz.rotation.y, PI / 2); if (t > 58) { pon(TO, XM + .95, 3.75, -PI / 2 - .5, 0); act(TO, t, ['esperar_joven', t]); P3D.mirarA(TO, W(XFL, 1.6, -3), .7); MESA.visible = false; } }
    else if (t < tSeg - .1) { pon(TO, XM + .95, 3.75, -PI / 2 - .45, 0); act(TO, t, [t < 72.3 ? 'explicar_manos' : 'pulgar', t < 72.3 ? t - tTob : t - 72.3]); P3D.mirarA(TO, W(XFL, 1.6, -3).lerp(P.cam.position, U(70.5, 71.2, t) * (1 - U(73.4, 74.2, t))), .85); }
    else if (t < tApa) { pon(TO, XM + .55, 3.75, PI * .9, 0); act(TO, t, ['de_pie', t]); mesa(t, U(tMesa - .2, tMesa + .5, t)); if (t > tMan - .3) MAN.pon(PM, cb(), 0, t); servido(t, tMan + .35); const ob = t < tMan ? W(XM, .8, 3.1) : t < 78.9 ? W(XM - .1, .8, 3.2) : W(XM + .25, .8, 3.05); man(TO, 'D', ob.clone().add(V3(.05, .08, .05)), U(74.9, 75.4, t), 'abierta'); man(TO, 'I', ob.clone().add(V3(-.15, .08, .12)), U(74.9, 75.4, t), 'abierta'); P3D.mirarA(TO, ob, .85); P3D.inclinar(TO, .25); }
    else if (t < tQui) { pon(TO, XM + .95, 3.75, -PI / 2 - .45, 0); act(TO, t, [t < tLle ? 'pulgar' : 'de_pie', t - tApa]); mesa(t); servido(t, 0); P3D.mirarA(TO, t < tVie ? W(xn - 6, 2, 0) : W(XFL, 2, 0), .8); const k = t < tVie ? 0 : U(tVie + .2, 86.0, t); MAN.pon(PM, cb(), k, t); if (k >= 1) { man(TO, 'D', junto(TO, .25, .25, -.05), U(86.3, 86.8, t), 'abierta'); man(TO, 'I', junto(TO, .25, -.25, -.05), U(86.3, 86.8, t), 'abierta'); } }
    else if (t < tCam) { pon(TO, XM + .95, 3.75, -PI / 2 - .45, 0); act(TO, t, ['de_pie', t]); mesa(t, 1 - U(tHom - .1, tHom + .4, t) * .98); servido(t < tHom ? 0 : 999, 0); if (t < 92.9) { MAN.pon(PM, cb(), 1, t); man(TO, 'D', cb().add(V3(.1, .12, .08)), 1, 'agarre'); man(TO, 'I', cb().add(V3(-.1, .12, .08)), 1, 'agarre'); } if (t > tHom) { MESA.visible = true; MESA.scale.set(1, .02, 1); MESA.position.copy(junto(TO, -.05, .24, -.08)); MESA.rotation.set(0, TO.raiz.rotation.y + PI / 2, 1.2); man(TO, 'D', junto(TO, .05, .26, .02), 1, 'agarre'); } }
    else if (t < 106.5) { camina(TO, t, tCam, [XM + 1, 3.7], [XM + 9, 3.6], 'caminar_cansado', .8); MESA.visible = true; MESA.scale.set(1, .02, 1); MESA.position.copy(junto(TO, -.05, .24, -.08)); MESA.rotation.set(0, TO.raiz.rotation.y + PI / 2, 1.2); man(TO, 'D', junto(TO, .05, .26, .02), 1, 'agarre'); }
    else { pon(TO, XFL - 10.0, 2.7, -PI / 2 + .2, 0); act(TO, t, [t < 110 ? 'de_pie' : 'reirse', t - 110]); man(TO, 'D', W(XFL - 10.4, 1.25, 2.2), U(107.2, 107.8, t) * (1 - U(109.0, 109.6, t)), 'agarre'); if (t < 109.2) { EMP.visible = true; EMP.position.copy(mh(TO, 'D')).add(V3(0, .02, 0)); EMP.rotation.set(0, 0, 0); } P3D.mirarA(TO, cab(BA), .8); }
    /* ---- Baldomero (el maquinista) ---- */
    if (t > 106.5) { pon(BA, XFL - 10.75, 1.95, PI / 2 + .3, -.1); act(BA, t, [t > 109.5 ? 'reirse' : 'de_pie', t - 109.5]); if (t > 108.6) { EMP.visible = true; man(BA, 'D', junto(BA, .3, .1, -.3), 1, 'agarre'); EMP.position.copy(mh(BA, 'D')).add(V3(0, .02, 0)); } P3D.mirarA(BA, cab(TO), .8); } else BA.raiz.position.y = -50;
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pE = planoDe('E', 'ext', { m: 30, z: 0 }), pT = planoDe('E', 'tur', { m: 260, z: 0 });
  PLANOS = [
    pE(0, [XM - 4.2, 1.75, 1.7], [XM + 1.2, 1.5, 3.6], 42, [XM - 4.0, 1.75, 1.75], [XM + 1.2, 1.5, 3.6], 41, { x: XM, cara: 1 }),
    pE(tLug - .08, [XF + 60, 5, 26], [XF - 200, 9, -30], 44, [XF + 52, 9, 30], [XF - 200, 9, -30], 44, { x: XF - 60 }),
    pE(tLuz - .06, [XF + 30, .65, -1.05], [XF - 300, 2.2, 0], 34, [XF + 24, .7, -1.0], [XF - 300, 2.2, 0], 34, { x: XF - 30 }),
    pE(tVic - .06, [XFL - 2.5, 1.7, -7.8], [XFL - 7, 1.4, -3.3], 40, [XFL - 2.2, 1.7, -7.6], [XFL - 4, 1.4, -3.3], 40, { x: XFL - 4, cara: 1 }),
    pE(16.4, [XFL + .6, 1.65, -4.9], [XFL - 2.5, 1.55, -3.3], 36, [XFL + .5, 1.65, -4.8], [XFL - 1.8, 1.55, -3.3], 35, { x: XFL - 2, cara: 1 }),
    pE(tMod - .06, [XM - 3.2, 1.3, 3.9], [XM - 6.2, .5, .9], 40, [XM - 3.4, 1.3, 3.8], [XM - 6.2, .5, .9], 39, { x: XM - 6 }),
    pE(22.9, [XFL + 1.2, 1.6, -5.6], [XFL - 1.3, 1.45, -3.3], 38, [XFL + 1.1, 1.6, -5.5], [XFL - 1.3, 1.45, -3.3], 37, { x: XFL - 1, cara: 1 }),
    pE(tVel - .06, [XF - 228, 2.2, 9.5], [XF - 262, 2.3, 0], 40, [XF - 231, 2.2, 9.0], [XF - 262, 2.3, 0], 40, { x: XF - 250 }),
    pE(tPr1 - .06, [XC + 9, .95, -5.8], [XC - 26, 1.6, -1], 40, [XC + 8.6, .95, -5.7], [XC - 26, 1.6, -1], 40, { x: XC - 5 }),
    pE(tPr2 - .06, [XFL - .5, 1.7, -6.5], [XFL - 1.2, 1.6, -3.4], 40, [XFL - .6, 1.7, -6.4], [XFL - 1.2, 1.6, -3.4], 39, { x: XFL - 1, cara: 1 }),
    pE(tPre - .06, [XFL - 29, 1.25, -6.6], [XFL - 32.5, .8, -3.0], 40, [XFL - 26, 1.25, -6.5], [XFL - 29, .8, -3.0], 40, { x: XFL - 30 }),
    pE(tOpc - .06, [XFL - 8, 4, -15], [XFL - 30, 1, -2.5], 40, [XFL - 9, 4.4, -15.5], [XFL - 30, 1, -2.5], 40, { x: XFL - 25 }),
    pE(tP0 - .02, [XFL - 23.4, .45, -4.5], [XFL - 24.6, .2, -2.95], 34, [XFL - 23.5, .45, -4.45], [XFL - 24.6, .2, -2.95], 33, { x: XFL - 24 }),
    pE(tS1, [XFL - 12.5, 1.5, -6.4], [XFL - 19.5, 1.0, -3.2], 40, [XFL - 11.5, 1.5, -6.3], [XFL - 16.5, 1.0, -3.2], 40, { x: XFL - 17, cara: 1 }),
    pE(tS2 - .06, [XM + 2.5, 1.6, 4.7], [XM - 7, 1.2, 3.5], 40, [XM + 2.6, 1.6, 4.6], [XM - 3, 1.2, 3.5], 40, { x: XM - 4, cara: 1 }),
    pE(tS3 - .06, [XFL + 2.4, 1.45, -5.6], [XFL - .2, 1.1, -3.1], 38, [XFL + 2.3, 1.45, -5.5], [XFL - .2, 1.0, -3.1], 37, { x: XFL, cara: 1 }),
    pE(60.5, [XFL + 6, .55, -4.2], [XFL - 40, 2.6, -1], 36, [XFL + 5.5, .6, -4.1], [XFL - 40, 2.6, -1], 35, { x: XFL - 10 }),
    pT(tTur - .04, [XF - 57.8 - 8, 7.5, 32], [XF - 57.8 - 10, 2.0, 0], 42, [XF - 57.8 - 6, 7, 30], [XF - 57.8 - 10, 2.0, 0], 42, { x: XF - 57.8, sig: 1 }),
    pE(tTur1, [XM - 1.3, 1.7, 2.55], [XM + .95, 1.6, 3.75], 38, [XM - 1.25, 1.7, 2.6], [XM + .95, 1.6, 3.75], 37, { x: XM + 1, cara: 1 }),
    pE(tDob - .06, [XM - 2.6, 1.5, 1.3], [XM + .9, 1.3, 3.7], 44, [XM - 2.5, 1.5, 1.35], [XM + .9, 1.3, 3.7], 43, { x: XM, cara: 1 }),
    pE(tSeg - .06, [XM + .3, 1.55, 1.3], [XM + .4, 1.0, 3.4], 44, [XM + .2, 1.55, 1.35], [XM + .4, 1.0, 3.4], 43, { x: XM, cara: 1 }),
    pE(tMan - .1, [XM - .2, 1.35, 2.05], [XM, .78, 3.1], 40, [XM - .15, 1.33, 2.1], [XM, .78, 3.1], 39, { x: XM }),
    pE(tApa - .06, [XM + 3.0, .9, 2.45], [XM - 40, 2.2, 0], 38, [XM + 2.9, .9, 2.45], [XM - 40, 2.2, 0], 38, { x: XM - 10 }),
    pE(tSig - .06, [XM - 6.5, 1.45, 4.6], [XM + 30, 1.9, 0], 42, [XM - 6.3, 1.45, 4.6], [XM + 30, 1.9, 0], 42, { x: XM + 10 }),
    pE(SLO[0], [XM - 3.0, 1.6, 4.0], [XM + .8, 1.45, 3.5], 42, [XM - 2.8, 1.6, 4.0], [XM + .8, 1.5, 3.55], 41, { x: XM, cara: 1 }),
    pE(SLO[1], [XFL + 6.5, 1.5, -7.2], [XFL - 8, 1.9, -1], 42, [XFL + 6.3, 1.5, -7.0], [XFL - 8, 1.9, -1], 42, { x: XFL - 3 }),
    pE(tBan - .06, [XFL - 4.5, 1.6, -6.5], [XFL - .5, 1.5, -1.8], 44, [XFL - 4.4, 1.6, -6.4], [XFL - .5, 1.5, -1.8], 43, { x: XFL, cara: 1 }),
    pE(tQui - .06, [XM - 1.3, 1.7, 2.55], [XM + .95, 1.55, 3.75], 40, [XM - 1.25, 1.7, 2.6], [XM + .95, 1.55, 3.75], 39, { x: XM + 1, cara: 1 }),
    pE(tHom - .06, [XM - 3.5, 1.9, 5.6], [XM + 30, 1.4, 2], 40, [XM - 3.3, 1.9, 5.5], [XM + 30, 1.4, 2], 40, { x: XM + 5 }),
    pE(tResp - .06, [XFL - 22, 14, 32], [XFL - 4, 1.5, 0], 42, [XFL - 26, 15, 34], [XFL - 4, 1.5, 0], 42, { x: XFL - 10 }),
    pE(tDb - .06, [XM + 12, 1.6, 9.2], [XM + 8, 1.3, 3.5], 40, [XM + 12.5, 1.6, 9.0], [XM + 8.8, 1.3, 3.5], 40, { x: XM + 8 }),
    pE(tDc - .06, [XFL - 2.6, 1.6, -5.4], [XFL + .9, 1.5, -3.8], 38, [XFL - 2.5, 1.6, -5.35], [XFL + .9, 1.5, -3.8], 37, { x: XFL + 1, cara: 1 }),
    pE(104.3, [XM + 24.5, 1.3, 11.5], [XM + 20, 1.3, 7.2], 38, [XM + 24.2, 1.32, 11.3], [XM + 20, 1.3, 7.2], 37, { x: XM + 20 }),
    pE(tOut - .3, [XFL - 7.2, 1.8, 6.8], [XFL - 10.5, 1.45, 2.4], 42, [XFL - 7.4, 1.8, 6.7], [XFL - 10.5, 1.45, 2.4], 41, { x: XFL - 10, cara: 1 }),
    pE(110.0, [XFL - 5.5, 2.1, 7.8], [XFL - 9.6, 1.4, 2.4], 46, [XFL - 5.8, 2.1, 7.6], [XFL - 9.6, 1.4, 2.4], 45, { x: XFL - 9, cara: 1 }),
    pE(113.6, [XFL - 40, 3, 25], [XFL - 18, 2, 0], 44, [XFL - 50, 18, 45], [XFL - 18, 2, 0], 44, { x: XFL - 20 })];
  fotoPortada = P.foto(() => { dibujar(4.2); dibujar(4.2); P.cam.position.set(XM - 3.4, 1.6, 1.75); P.cam.lookAt(XM + 1.0, 1.4, 3.6); P.cam.fov = P.fovAncho(44); P.cam.updateProjectionMatrix(); return 4.2; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
