  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    sa: { cuerpo: 'm', piel: 'media', pelo: '#4a3a32', peinado: 'mono', aretes: true, arrugas: .6, semilla: 41, ropa: { sup: { tipo: 'bata', color: '#1f7f86', interior: { color: '#f0d8a0' } }, inf: { tipo: 'falda', color: '#7a2a3a' }, pies: { tipo: 'sandalia', color: '#8a5a3a' } } },
    id: { cuerpo: 'h', piel: 'triguena', pelo: 'negro', peinado: 'corto', semilla: 44, ropa: { sup: { tipo: 'camiseta', color: '#f4ece0' }, inf: { tipo: 'pantalon', color: '#b89a72' }, pies: { tipo: 'tenis', color: '#f4f4f0' } } } }, P), { sa: SA, id: ID } = R; ACT.push(SA, ID);
  SA.gestos = [[-2, tCen, 'concentracion'], [tCen, tDat, 'preocupacion'], [tDat, tPre, 'neutro'], [tPre, tTur, 'concentracion'], [tIdr, tVue, 'preocupacion'], [tVue, tTej, 'sorpresa'], [tTej, tMon, 'concentracion'], [tMon, 999, 'alegria']];
  ID.gestos = [[-2, 6.9, 'sorpresa'], [6.9, tPre, 'neutro'], [tPre, tTur, 'preocupacion'], [tIdr, tVue, 'alegria'], [tVue, tTej, 'sorpresa'], [tTej, tDia, 'alegria'], [tDia, 106, 'preocupacion'], [106, 999, 'alegria']];
  SA.habla = [[30.0, 31.6], [36.9, 38.4]]; ID.habla = [[42.0, 43.0]];
  /* ---------- atajos ---------- */
  const en3 = (o, x, y, z, ry = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); }, KT = t => t < tTej ? .8 : .8 + .2 * U(tTej + .2, 89.2, t), YL = t => Y0 + AH * KT(t);
  const teje = (t, r = 1) => { pon(SA, XL + .1 * Math.sin(t * .4), ZL + .55, PI, 0); act(SA, t, ['de_pie', t]); const y = YL(t) - .02, u = Math.sin(t * 3.1 * r); man(SA, 'D', W(XL + .25 + .35 * u, y + .03, ZL + .1), 1, 'agarre'); man(SA, 'I', W(XL - .3 + .2 * Math.sin(t * 2.3 * r), y, ZL + .1), 1, 'agarre'); P3D.mirarA(SA, W(XL + .2 * u, y, ZL), .8); };
  const pila = (t, k = 1, wz = 2.2) => monton(junto(ID, .32, 0, -.62), k, 'brazos', wz);
  const verano = (t, on) => { if (!on) return; BUF.visible = GOR.visible = true; const q = new THREE.Quaternion(); ID.huesos.Head.getWorldQuaternion(q); const up = V3(0, 1, 0).applyQuaternion(q); BUF.position.copy(P3D.huesoEn(ID, 'Neck')).add(V3(0, -.02, 0)); BUF.rotation.set(0, ID.raiz.rotation.y, 0); GOR.position.copy(cab(ID)).addScaledVector(up, .15); GOR.quaternion.copy(q); GUA.forEach((g, i) => { g.visible = true; g.position.copy(mh(ID, i ? 'I' : 'D')); }); };
  /* ---------------------------- la escena ---------------------------- */
  ESCENA.T = t => { OVR.forEach(m => m.visible = false); tejido(KT(t)); LAN.position.y = YL(t); LAN.visible = KT(t) < .999;
    const noc = t > 89.3 && t < tDia, cal = t >= tDia; FAR.forEach(f => { f.m.emissiveIntensity = noc ? 2.2 : .2; f.l.intensity = noc ? 4 : 0; }); REL.hora(t < tDia ? 180 + (t - 6) / 20 : 720 + (t - tDia) / 30);
    /* el chorro de la fuente */ for (let i = 0; i < 16; i++) { const u = (t * .9 + i / 16) % 1, a = i * 2.4; AGU.pon(1.6 + .18 * u * Math.cos(a), .95 + .5 * u - .9 * u * u, 1.4 + .18 * u * Math.sin(a), .05, 0, '#d8f4ff'); }
    /* turno: las cuatro franjas y las esquinas contadas dos veces */
    const tur = t >= tTur - .1 && t < tTur1; FRJ.forEach((p, i) => { p.visible = tur && t > tTur + .3 + i * .55; p.material.opacity = .5; }); ESQ.forEach((p, i) => { p.visible = tur && t > tEsq + i * .18; p.material.opacity = .55 + .3 * Math.sin(t * 8); }); ETQ.forEach((e, i) => { if (!tur) { e.m.visible = false; return; } if (i < 4) { const q = ESQ[i]; const w = q.getWorldPosition(V3()); e.pon('×2', w.x, w.y + .02, w.z + .12, '#c8102e', U(tEsq + i * .18, tEsq + i * .18 + .3, t), 1); } else e.pon('+4 m²', XL, Y0 + AH + .55, ZL + .15, '#c8102e', U(t4m, t4m + .4, t), 1.4); });
    /* cesta roja: vacía; la montaña después de que Idris vuelve */
    if (t >= 86.6 && t < tDia) monton(W(2.4, 0, -1.3), t < tMon ? .7 : 1, 'monte'); else if (t >= tDia) monton(W(2.4, 0, -1.3), .55, 'monte');
    /* ---- Samira ---- */
    if (t < tDat - .1) { teje(t, t > tTel ? 1.3 : 1); if (t > 15.0 && t < 17.6) { P3D.mirarA(SA, W(.95, .3, -2.1), .85 * U(15.0, 15.6, t)); } }
    else if (t < tPro) { pon(SA, -2.0, .7, PI * .75, 0); act(SA, t, ['de_pie', t]); const q = U(21.2, 22.0, t) * (1 - U(25.6, 26.3, t)); man(SA, 'D', W(-2.15, .95 + .65 * q, .85), 1, 'agarre'); TET.visible = true; TET.position.copy(mh(SA, 'D')).add(V3(0, -.12, 0)); TET.rotation.set(0, 0, -1.0 * q); en3(VAS[0], -2.4, .52, 1.12); en3(VAS[1], -2.25, .52, .9); if (q > .9) { CHT.visible = true; const a = TET.position.clone().add(V3(.16, .02, 0)), b = W(-2.4, .62, 1.12); CHT.position.copy(a); CHT.scale.set(1, a.distanceTo(b) / .3, 1); CHT.lookAt(b); CHT.rotateX(PI / 2); } P3D.mirarA(SA, W(-2.4, .55, 1.12), .8); }
    else if (t < tPre - .1) { pon(SA, XL + 1.1, ZL + 1.2, PI * .8, 0); act(SA, t, [t < tP2x ? 'explicar_manos' : 'explicar_calma', t]); man(SA, 'D', W(XL + .6, 1.4, ZL + .2), t > tP1x && t < tP1x + 2 ? 1 : 0, 'senalar'); P3D.mirarA(SA, t < tP2x ? W(XL, 1.3, ZL) : cab(ID), .8); }
    else if (t < tIdr) { teje(t); }
    else if (t < 89.3) { if (t < tTej - .2) { teje(t, .8); P3D.mirarA(SA, t > tVue ? W(5, 1.4, 0) : W(XL, 1.5, ZL), .7); } else teje(t, 3.2); }
    else if (t < tMon) { pon(SA, 6.3, 1.2, PI / 2 + .2, 0); act(SA, t, ['cargar_caminar', t]); }
    else if (t < tDia) { pon(SA, 1.2, -.2, -PI * .65, 0); act(SA, t, ['reirse', t - tMon]); P3D.mirarA(SA, W(2.4, .5, -1.3), .7); }
    else { pon(SA, -2.0, .7, PI * .55, 0); act(SA, t, [t > 100.0 && t < 103 ? 'reir' : t > 114.6 ? 'toma_taza' : 'quieto_mujer', t > 114.6 ? t - 114.6 : t - 100]); if (t > 114.6) { VAS[0].visible = true; VAS[0].position.copy(mh(SA, 'D')).add(V3(0, .02, 0)); } P3D.mirarA(SA, cab(ID), .7); }
    /* ---- Idris ---- */
    if (t < 6.9) { const k = U(1.0, 5.0, t), x = lp(6.6, 4.4, k), atasco = t > 2.6 && t < 4.4; pon(ID, atasco ? 5.75 + .04 * Math.sin(t * 14) : x, .05 * Math.sin(t * 9), -PI / 2, 0); act(ID, t, ['cargar_caminar', t]); pila(t, 1, t > 2.4 && t < 4.4 ? 5.2 : t < 5.2 ? lp(5.2, 3.2, U(4.4, 5.2, t)) : 3.2); P3D.mirarA(ID, W(0, 1.5, 0), .6); }
    else if (t < tDat - .1) { pon(ID, -2.2, -1.0, PI * .2, 0); act(ID, t, [t < 17 ? 'recoger' : 'de_pie', t]); if (t > 17.6) { pon(ID, 4.6, .4, PI / 2, 0); act(ID, t, ['esperar_joven', t]); P3D.mirarA(ID, t < 18.9 ? REL.g.position : W(8, 1.4, 1), .8); } }
    else if (t < tPro) { pon(ID, -2.8, 1.45, PI * .6, 0); act(ID, t, ['de_pie', t]); man(ID, 'D', W(-2.62, .62 + .25 * U(25.8, 26.5, t), 1.3), U(24.8, 25.4, t), 'agarre'); P3D.mirarA(ID, t < 24 ? TET.position : cab(SA), .8); }
    else if (t < tPre - .1) { pon(ID, XL + 1.9, ZL + 1.9, PI * 1.1, 0); act(ID, t, [t < tP2x ? 'de_pie' : 'hablar_gestos', t]); P3D.mirarA(ID, t < tP2x ? W(XL, 1.3, ZL) : cab(SA), .8); }
    else if (t < tP0) { pon(ID, 4.3, .5, PI / 2 + .3, 0); act(ID, t, ['esperar_joven', t]); P3D.mirarA(ID, t < 42 ? REL.g.position : W(8, 1.5, 0), .8); if (t > 46.5) { BOL.visible = true; const u = cl((t - 47.6) / 1.2), p0 = W(XL + .4, 1.5, ZL + .7), p1 = mh(ID, 'D'); BOL.position.copy(t < 47.6 ? p0 : p0.lerp(p1, u)).add(V3(0, 1.4 * u * (1 - u), 0)); BOL.rotation.set(t * 6, t * 4, 0); } }
    else if (t < tTur) { const p = t < tS2 ? [4.6, .3, PI / 2 + .4] : t < tS3 ? [4.9, -.4, PI / 2 + .2] : [4.8, .1, PI / 2]; pon(ID, ...p.slice(0, 2), p[2], 0); act(ID, t, [t < tS3 ? 'esperar' : 'paso_izq', t < tS3 ? t : (t - tS3) * 1.4]); P3D.mirarA(ID, t < tS3 ? W(XL, 1.5, ZL) : W(9, 1.5, 0), .7); BOL.visible = true; BOL.position.copy(mh(ID, 'D')); }
    else if (t < tTur1) { pon(ID, XL + 1.6, ZL + 2.2, PI * 1.05, 0); act(ID, t, ['de_pie', t]); P3D.mirarA(ID, W(XL, 1.3, ZL), .8); }
    else if (t < tVue - .1) { if (t < 82.05) { camina(ID, t, tIdr, [-.6, 1.3], [5.6, .0], 'correr', 1.0); } else { camina(ID, t, 82.05, [5.6, .0], [8.4, -6.5], 'correr', 1.0); } P3D.mirarA(ID, W(9, 1.5, -6), .6); }
    else if (t < tTej + .4) { const k = U(tVue, 85.5, t), st = t > 85.5 && t < tPue + .2, x = st ? 5.95 + .05 * Math.sin(t * 16) : t < 85.5 ? lp(7.6, 5.95, k) : lp(5.95, 4.1, U(tPue + .2, tPue + 1.1, t)); pon(ID, x, .05 * Math.sin(t * 11), -PI / 2, 0); act(ID, t, [st ? 'empujar' : 'cargar_caminar', t]); pila(t, 1, t < tPue + .2 ? 5.2 : lp(5.2, 3.2, U(tPue + .2, tPue + .9, t))); P3D.mirarA(ID, W(0, 1.5, 0), .5); }
    else if (t < 89.3) { pon(ID, 3.2, -.9, PI * 1.2, 0); act(ID, t, ['celebrar', t - tTej]); }
    else if (t < tMon) { pon(ID, 5.9, 1.25, PI / 2 + .2, 0); act(ID, t, ['cargar_caminar', t]); ROL.visible = true; const a = mh(ID, 'D'), b = mh(SA, 'D'); ROL.position.copy(a).lerp(b, .5); ROL.lookAt(b); ROL.rotateY(PI / 2); }
    else if (t < tDia) { pon(ID, 2.55, -.75, -PI * .8, .55); act(ID, t, ['sentado', t]); P3D.mirarA(ID, cab(SA), .7); }
    else { const bar = t >= 96.7 && t < 114.6; pon(ID, bar ? 1.0 + .5 * Math.sin(t * .35) : -1.4, bar ? 2.6 : 1.6, bar ? -PI * .35 : PI * .3, 0); act(ID, t, [bar ? 'barrer' : t >= 114.6 ? 'toma_taza' : 'esperar', bar ? t : t - 114.6]); verano(t, !(t > 119.5)); if (bar) { ESC.visible = true; ESC.position.copy(mh(ID, 'D')).add(V3(0, -.75, 0)); ESC.rotation.set(.25 * Math.sin(t * 3.2), ID.raiz.rotation.y, .35 + .2 * Math.sin(t * 3.2)); } if (t >= 114.6) { VAS[1].visible = true; VAS[1].position.copy(mh(ID, 'D')).add(V3(0, .02, 0)); } if (t > 119.5) { GOR.visible = true; GOR.position.copy(mh(ID, 'I')).add(V3(0, .05, 0)); } }
    if (t > 89.3 && t < tMon) { ROL.visible = true; }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pT = planoDe('T', 'tarde', { m: 7, z: 0 }), pN = planoDe('T', 'noche', { m: 9, z: 0 }), pC = planoDe('T', 'calor', { m: 7, z: 0 }), pU = planoDe('T', 'tur', { m: 5, z: 0 });
  PLANOS = [
    pT(0, [2.8, 1.6, .05], [6.5, 1.4, 0], 46, [2.9, 1.6, .05], [6.5, 1.4, 0], 45, { x: 4, cara: 1 }),
    pT(tLug - .06, [.5, 11.5, 2.5], [-.4, 1.2, -2.0], 48, [1.6, 4.6, 3.8], [-.6, 1.5, -2.4], 46, { x: 0 }),
    pT(tTel - .06, [-.1, 1.95, -1.55], [XL, 1.8, ZL + .05], 40, [-.15, 1.9, -1.6], [XL + .1, 1.8, ZL + .05], 39, { x: XL }),
    pT(tSam - .06, [.55, 1.75, -1.85], [XL + .05, 1.6, ZL + .45], 38, [.5, 1.75, -1.8], [XL, 1.6, ZL + .45], 37, { x: XL, cara: 1 }),
    pT(tCen - .06, [XL + 1.6, 1.6, .2], [XL, 1.4, ZL], 44, [XL + 1.2, 1.7, .0], [XL, 1.5, ZL], 44, { x: XL }),
    pT(tLan - .06, [2.0, 1.1, -.9], [.95, .35, -2.1], 40, [1.9, 1.2, -.95], [.95, .35, -2.1], 39, { x: 1 }),
    pT(tTie - .06, [.9, 2.7, -1.6], [1.3, 3.25, -3.5], 38, [.8, 2.6, -1.5], [3.6, 1.8, -.4], 44, { x: 2 }),
    pT(tCam - .06, [3.1, 1.7, -1.4], [7.6, 1.4, 2.0], 42, [3.3, 1.7, -1.3], [7.6, 1.4, 2.4], 42, { x: 5, cara: 1 }),
    pT(tDat - .06, [-.6, 1.6, 2.6], [-2.3, .9, 1.0], 42, [-.8, 1.55, 2.5], [-2.3, .9, 1.0], 41, { x: -2, cara: 1 }),
    pT(23.8, [-.3, 1.55, 3.0], [-2.3, 1.1, 1.0], 40, [-.4, 1.55, 2.95], [-2.3, 1.1, 1.0], 39, { x: -2.3, cara: 1 }),
    pT(tPro - .06, [3.6, 3.4, 4.4], [-1.2, 1.0, -1.6], 48, [3.2, 3.2, 4.2], [-1.2, 1.0, -1.6], 47, { x: 0 }),
    pT(tP1x - .06, [.9, 1.75, -.1], [XL + .6, 1.5, ZL + .8], 44, [.85, 1.75, -.15], [XL + .6, 1.5, ZL + .8], 43, { x: XL + 1, cara: 1 }),
    pT(tP2x - .06, [XL + .9, 1.7, ZL + 2.8], [XL + 1.9, 1.6, ZL + 1.9], 36, [XL + .95, 1.7, ZL + 2.75], [XL + 1.9, 1.6, ZL + 1.9], 35, { x: XL + 1.8, cara: 1 }),
    pT(tP3x - .06, [3.8, 1.3, 4.0], [1.6, .8, 1.4], 40, [3.7, 1.35, 3.9], [1.6, .8, 1.4], 39, { x: 1.6 }),
    pT(tPre - .06, [2.6, 1.75, 1.6], [4.3, 1.55, .5], 38, [2.65, 1.75, 1.55], [4.3, 1.55, .5], 37, { x: 4.3, cara: 1 }),
    pT(tOpc - .06, [2.0, 2.2, 2.4], [2.2, 1.2, -1.4], 52, [2.1, 2.3, 2.5], [2.2, 1.2, -1.4], 52, { x: 1.5 }),
    pT(tP0 - .02, [3.0, 2.0, 1.6], [2.4, 2.0, -.4], 40, [3.02, 2.0, 1.58], [2.4, 2.0, -.4], 40, { x: 2.4 }),
    pT(tS1, [XL - .2, 1.8, -1.45], [XL, 1.75, ZL + .05], 38, [XL - .25, 1.8, -1.5], [XL, 1.75, ZL + .05], 37, { x: XL }),
    pT(56.8, [2.9, 1.7, 1.9], [4.6, 1.5, .3], 40, [3.0, 1.7, 1.85], [4.6, 1.5, .3], 39, { x: 4.6, cara: 1 }),
    pT(tS2 - .06, [.4, 1.75, -1.7], [XL + .05, 1.6, ZL + .45], 38, [.35, 1.75, -1.65], [XL, 1.6, ZL + .45], 37, { x: XL, cara: 1 }),
    pT(65.6, [4.0, 1.4, 3.4], [1.6, .8, 1.4], 40, [3.9, 1.45, 3.3], [1.6, .8, 1.4], 39, { x: 1.6 }),
    pT(tS3 - .06, [3.0, 1.6, 2.0], [4.8, 1.3, .1], 42, [3.1, 1.6, 2.0], [4.8, 1.3, .1], 41, { x: 4.8, cara: 1 }),
    pU(tTur - .06, [XL, 1.3, ZL + 3.6], [XL, 1.25, ZL], 46, [XL, 1.3, ZL + 3.4], [XL, 1.25, ZL], 46, { x: XL }),
    pT(tIdr - .06, [2.0, 1.6, 2.4], [5.5, 1.4, -.2], 44, [2.4, 1.6, 2.2], [5.8, 1.4, -.6], 44, { x: 4.5 }),
    pT(82.2, [9.0, 1.7, -7.2], [6.0, 1.2, -.2], 46, [9.0, 1.7, -7.0], [6.6, 1.2, -1.8], 46, { x: 7.5 }),
    pT(SLO[1], [2.8, 1.6, .05], [6.5, 1.4, 0], 46, [2.9, 1.6, .05], [6.5, 1.4, 0], 45, { x: 5, cara: 1 }),
    pT(tTej - .06, [.3, 1.9, -1.0], [XL, 1.9, ZL], 46, [.2, 2.0, -1.1], [XL, 2.05, ZL], 46, { x: XL }),
    pN(89.3, [8.6, 1.8, -2.4], [6.8, 1.2, 1.8], 46, [8.8, 1.9, -2.6], [6.8, 1.2, 2.0], 46, { x: 7 }),
    pN(tMon - .06, [.0, 1.8, 1.8], [2.4, .6, -1.3], 44, [-.2, 1.9, 1.9], [2.4, .6, -1.3], 44, { x: 2 }),
    pC(tDia - .06, [.0, 10.5, 3.5], [.0, .5, -.5], 50, [.0, 8.5, 4.0], [.6, .8, .5], 50, { x: 0 }),
    pC(tBar - .06, [-.4, 1.6, 4.4], [1.0, 1.3, 2.6], 42, [-.3, 1.6, 4.3], [1.1, 1.3, 2.6], 41, { x: 1, cara: 1 }),
    pC(tBuf - .06, [1.3, 1.75, 3.8], [1.1, 1.55, 2.6], 34, [1.25, 1.75, 3.75], [1.1, 1.55, 2.6], 33, { x: 1, cara: 1 }),
    pC(tNad - .06, [-1.2, 1.55, 2.2], [-2.0, 1.45, .7], 38, [-1.25, 1.55, 2.15], [-2.0, 1.45, .7], 37, { x: -2, cara: 1 }),
    pC(tResp - .06, [4.4, 3.2, 4.6], [.0, 1.0, .5], 48, [4.2, 3.0, 4.4], [.0, 1.0, .5], 47, { x: 0 }),
    pC(tDa - .06, [2.4, 2.4, 1.0], [2.4, .5, -1.3], 42, [2.3, 2.3, 1.05], [2.4, .5, -1.3], 41, { x: 2.4 }),
    pC(tDc - .06, [1.6, 1.4, 4.6], [1.0, 1.2, 2.6], 40, [1.7, 1.45, 4.5], [1.0, 1.2, 2.6], 39, { x: 1, cara: 1 }),
    pC(tDd - .06, [-.6, 1.2, 3.4], [1.6, 1.0, 1.4], 40, [-.5, 1.25, 3.3], [1.6, 1.0, 1.4], 40, { x: 1.4 }),
    pC(tOut - .06, [-.2, 1.7, 2.6], [-1.7, 1.3, 1.1], 46, [-.3, 1.7, 2.5], [-1.7, 1.3, 1.1], 45, { x: -1.6, cara: 1 }),
    pC(119.4, [-.9, 1.6, 2.8], [-1.4, 1.5, 1.6], 36, [-.95, 1.6, 2.75], [-1.4, 1.5, 1.6], 35, { x: -1.4, cara: 1 }),
    pC(121.6, [.0, 3.0, 4.6], [-.5, 1.4, -1.0], 50, [.0, 12, 4.0], [.0, 1.2, -.5], 52, { x: 0 })];
  fotoPortada = P.foto(() => { dibujar(5.0); dibujar(5.0); P.cam.position.set(2.5, 1.75, 1.7); P.cam.lookAt(5.4, 1.35, 0); P.cam.fov = P.fovAncho(48); P.cam.updateProjectionMatrix(); return 5.0; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
