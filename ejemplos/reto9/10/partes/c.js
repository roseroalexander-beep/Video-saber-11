  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    eu: { cuerpo: 'h', piel: 'morena', pelo: '#e2ded6', peinado: 'corto', barba: 'sombra', arrugas: .92, semilla: 131, ropa: { sup: { tipo: 'camisa', color: '#f4f0e4', manga: 'larga', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#8a7a58' }, pies: { tipo: 'botas', color: '#3a2a1a' }, cabeza: { tipo: 'vueltiao', color: '#f2ead6', cinta: '#1a1a1a' } } },
    li: { cuerpo: 'm', piel: 'triguena', pelo: '#1e1410', peinado: 'cola', semilla: 134, ropa: { sup: { tipo: 'camisa', color: '#2a5a8a', manga: 'remangada', cuello: 'camisa' }, inf: { tipo: 'jean', color: '#2e3e5a' }, pies: { tipo: 'botas', color: '#4a3020' }, extra: { delantal: '#7a4a28' } } } }, P), { eu: EU, li: LI } = R; ACT.push(EU, LI);
  EU.gestos = [[-2, 12.5, 'preocupacion'], [12.5, 28.7, 'neutro'], [28.7, 35.2, 'alegria'], [35.2, 85.5, 'neutro'], [85.5, 93.1, 'alegria'], [93.1, 97.0, 'sorpresa'], [97.0, 102.6, 'preocupacion'], [102.6, 106.6, 'sorpresa'], [106.6, 108.5, 'concentracion'], [108.5, 110.0, 'sorpresa'], [110.0, 999, 'alegria']];
  LI.gestos = [[-2, 16.0, 'concentracion'], [16.0, 30.7, 'neutro'], [30.7, 38.3, 'concentracion'], [38.3, 85.5, 'neutro'], [85.5, 97.0, 'preocupacion'], [97.0, 102.6, 'concentracion'], [102.6, 999, 'alegria']];
  EU.habla = [[28.7, 34.4], [85.5, 89.0]];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; }, TODOS = [EU, LI];
  const ojo = p => cab(p).add(V3(0, .05, 0)), dirT = y => [Math.sin(y), Math.cos(y)], perT = y => [-Math.cos(y), Math.sin(y)];
  const sold = [SIL[0][0] + R1 * Math.sin(.35), SIL[0][1] + R1 * Math.cos(.35)], LIW = [SIL[0][0] + 1.5 * Math.sin(.35), SIL[0][1] + 1.5 * Math.cos(.35)], LIWr = Math.atan2(-Math.sin(.35), -Math.cos(.35));
  const cos2 = [SIL[1][0] + R2 * Math.sin(-.55), SIL[1][1] + R2 * Math.cos(-.55)], LIC = [SIL[1][0] + .95 * Math.sin(-.55), SIL[1][1] + .95 * Math.cos(-.55)];
  const EUP = [1.25, 7.25], EUC = [3.2, 2.5], LIM = [2.15, 3.65], EP2 = [3.8, 5.6], SH = [[6.6, 3.4], [7.3, 4.2]], FIN = SH, OPS = [2.2, 4.6];
  const opera = () => [OPS[0], OPS[1], -PI / 2], empuja = (y, s) => { const [dx, dz] = dirT(y), [px, pz] = perT(y); return [TB[0] + dx * .55 + s * px * .55, TB[1] + dz * .55 + s * pz * .55, Math.atan2(-s * px, -s * pz)]; };
  const ruta = (p, t, t0, pts, clip = 'caminar', rit = 1) => { const v = vel(p, clip) * rit; let a = t0; for (let i = 0; i < pts.length - 1; i++) { const L = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]), b = a + L / v; if (t < b || i === pts.length - 2) return camina(p, t, a, pts[i], pts[i + 1], clip, rit) + i; a = b; } };
  const llega = (p, t, t0, t1, pts, clip = 'caminar') => { let L = 0; for (let i = 0; i < pts.length - 1; i++) L += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); return ruta(p, t, t0, pts, clip, L / (vel(p, clip) * (t1 - t0))); };
  /* estado del patio en el tiempo t: tubo, silos, montón, granos, nubes */
  const yawT = t => t < 88.9 ? YAW.med : t < 89.7 ? lp(YAW.med, YAW.s2, U(88.9, 89.7, t)) : t < 97.1 ? YAW.s2 : t < 98.6 ? lp(YAW.s2, YAW.s1, U(97.1, 98.6, t)) : YAW.s1;
  const h2 = t => 6 * cl((t - 90.15) / 2.4), m2 = t => cl((t - 92.4) / .4), h1 = t => 1.5 * cl((t - 99.45) / 2.3), m1 = t => .6 * cl((t - 101.4) / .5);
  const vMon = t => t < 99 ? 1 - .5 * cl((t - 90.1) / 2.5) : .5 - .5 * cl((t - 99.3) / 2.4), fluye = t => (t > 89.95 && t < 92.85) ? 1 : (t > 99.25 && t < 101.95) ? 0 : -1;
  const lluK = t => t < 94.6 ? 0 : t < 102.6 ? .04 * cl((t - 96.4) / 3) : t < 127 ? .04 + .96 * cl((t - 102.6) / .9) : .55;
  const estado = t => { TUB.rotation.y = yawT(t); LLE[1](h2(t), m2(t)); LLE[0](h1(t), m1(t)); const v = vMon(t); MON.scale.setScalar(Math.max(.001, Math.cbrt(Math.max(0, v)))); MON.visible = v > .005;
    COST[0].count = t < 15.4 ? Math.floor(lp(39, 51, cl((t - 6.8) / 8.6))) : HS[0] * 40;
    /* granos cayendo del tubo al silo */
    const f = fluye(t); if (f >= 0) { const e = finTubo(), k = f, top = k ? .17 + h2(t) + R2 * .275 * m2(t) : .17 + h1(t); for (let i = 0; i < 220; i++) { const u = (t * (1.5 + .4 * hT(i)) + hT(i * 3)) % 1, y = e.y - u * u * (e.y - top), a = hT(i * 7) * 6.28, rr = .045 * Math.sqrt(hT(i * 11)) * (1 + u * 1.5); if (y < top) continue; GRA.pon(e.x + rr * Math.cos(a), y, e.z + rr * Math.sin(a), 1, [hT(i) * 6, u * 9, 0], ['#f6c84a', '#eab030', '#f8d860'][i % 3]); }
      for (let i = 0; i < 26; i++) { const a = hT(i * 5) * 6.28, u = (t * 2 + hT(i * 13)) % 1, rr = .18 * u, c = SIL[k ? 1 : 0]; GRA.pon(c[0] + rr * Math.cos(a), top + .02 + .12 * Math.sin(u * PI), c[1] + rr * Math.sin(a), 1, [0, a, 0], '#f2c040'); } }
    /* nubarrones que se acercan y bajan */
    const zc = -58 + 30 * sm(6, 104, t), yc = 19 - 5 * sm(40, 104, t); for (let i = 0; i < 46; i++) NUBE.pon(-46 + 92 * hT(i * 3) + 3 * Math.sin(t * .05 + i), yc + 6 * hT(i * 5), zc - 14 * hT(i * 7), 5 + 4 * hT(i * 11), 0, i % 3 ? '#7a8494' : '#5e6878');
    /* lluvia alrededor de la cámara, con salpicaduras en el piso */
    const n = Math.round(1300 * lluK(t)); if (n > 0) { const cp = P.cam.position, d = new THREE.Vector3(); P.cam.getWorldDirection(d); d.y = 0; d.normalize(); const rx = -d.z, rz = d.x;
      for (let i = 0; i < n; i++) { const di = .8 + 15 * Math.pow(hT(i * 3), 1.4), la = (hT(i * 7) - .5) * (1.6 + di * 1.25), u = (t * (2.2 + .6 * hT(i)) + hT(i * 11)) % 1, yt = cp.y + 4.5, y = yt * (1 - u); LLU.pon(cp.x + d.x * di + rx * la, y, cp.z + d.z * di + rz * la, 1, [0, 0, .1], '#d4dde8'); }
      for (let i = 0; i < Math.min(240, n / 4); i++) { const di = .8 + 11 * hT(i * 17), la = (hT(i * 19) - .5) * (1.6 + di * 1.2), u = (t * 2.6 + hT(i * 23)) % 1; SAL.pon(cp.x + d.x * di + rx * la, .03, cp.z + d.z * di + rz * la, .3 + u * 1.2, [0, 0, 0], '#e8eef4'); } } };
  /* la gallina: picar · camina · sentada · brava */
  const gallina = (t, x, z, ry, modo = 'picar', y = 0) => { GAL.visible = true; GAL.position.copy(W(x, y, z)); GAL.rotation.set(0, ry, 0); GAL.scale.setScalar(1.15); let pk = 0, fl = 0, bob = 0, sit = 0, lg = 0;
    if (modo === 'picar') { const q = (t * 1.1) % 1; pk = q < .28 ? Math.sin(q / .28 * PI) : 0; } if (modo === 'camina') { lg = Math.sin(t * 15); bob = Math.abs(Math.sin(t * 15)) * .018; pk = .2 + .2 * Math.sin(t * 15); } if (modo === 'sentada') { sit = 1; pk = .1 * Math.sin(t * 1.3); } if (modo === 'brava') { fl = Math.abs(Math.sin(t * 21)); pk = .45 + .45 * Math.sin(t * 11); sit = .4; }
    GAL.cu.position.y = .2 + bob - .075 * sit; GAL.cu.rotation.x = .12 * pk; GAL.ca.rotation.x = .95 * pk; GAL.ca.position.z = .14 + .03 * pk; GAL.ala.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * fl * 1.15); GAL.pa.forEach((p, i) => { p.rotation.x = (i ? 1 : -1) * lg * .55; p.visible = sit < .5; }); };
  /* careta de soldar: abajo (soldando) o arriba */
  const careta = (p, k) => { CAR.visible = true; const c = cab(p), f = fre(p); CAR.position.copy(c).addScaledVector(f, lp(.13, .02, k)).add(V3(0, lp(.0, .16, k), 0)); CAR.rotation.set(-k * 1.3, p.raiz.rotation.y, 0, 'YXZ'); };
  /* ---------------------------- el patio ---------------------------- */
  ESCENA.Y = t0 => { const g = t0 < tLug - .05, t = g ? 91.6 + t0 * .55 : t0; TODOS.forEach(fuera); estado(t);
    /* gallina por defecto: picando cerca del montón o escampando bajo la enramada */
    if (t < 102.6) gallina(t, 2.6 + .3 * Math.sin(t * .1), 6.9, -2.2 + .4 * Math.sin(t * .2), 'picar'); else if (t < 106.63) gallina(t, 2.75, 6.8, -2.0, 'picar');
    else if (t < 107.25) { const u = U(106.63, 107.25, t), x = lp(2.75, PUN[0] + .15, u), z = lp(6.8, PUN[1], u); gallina(t, x, z, -1.65, u > .7 ? 'brava' : 'camina', .22 * Math.sin(cl((u - .7) / .3) * PI) + .08 * cl((u - .85) / .15)); }
    else gallina(t, PUN[0] + .03, PUN[1], -1.65 + (t > 108 && t < 108.9 ? .4 : 0), t > 108.05 && t < 108.95 ? 'brava' : 'sentada', .08);
    /* --- gancho y 89,8–96,5: el silo alto se llena, la mitad sigue en el suelo, la primera gota --- */
    if (t > 89.7 && t < 97.0) { pon(EU, 1.0, 6.0, Math.atan2(SIL[1][0] - 1.0, SIL[1][1] - 6.0), 0); act(EU, t, [t > 96.2 ? 'mirar_alrededor' : t > 93.1 ? 'de_pie' : 'esperar_mayor', t]); P3D.mirarA(EU, t > 96.2 ? W(1.0, 6, 3) : t > 93.1 ? W(.2, .4, 4.6) : W(SIL[1][0], 5.5, SIL[1][1]), .8);
      if (t < 91.2 && !g) { llega(LI, t, 89.7, 91.2, [empuja(YAW.s2, -1), OPS], 'caminar'); } else if (t > 95.8) { const e = empuja(YAW.s2, 1); llega(LI, t, 95.8, 97.0, [OPS, e], 'caminar'); } else { pon(LI, ...OPS, -PI / 2, 0); act(LI, t, ['oprimir', t]); P3D.mirarA(LI, W(SIL[1][0], 5.0, SIL[1][1]), .6); }
      if (t > 94.9 && t < 96.5) { const hc = cab(EU).add(V3(.06, .2, .1)); if (t < 96.2) { GOT.visible = true; const u = (t - 94.9) / 1.3; GOT.position.copy(hc).add(V3(0, 3.2 * (1 - u * u), 0)); } else { GSA.visible = true; GSA.position.copy(hc); const u = (t - 96.2) / .3; GSA.children.forEach(m => { const a = m.userData.a; m.position.set(Math.cos(a) * .08 * u, .05 * Math.sin(u * PI), Math.sin(a) * .08 * u); }); } }
      return; }
    /* --- 6,8–16: Libia suelda la costura del silo bajito; don Eustaquio mira las nubes junto a su maíz --- */
    if (t < tEsc) { const sol = t < 15.4; pon(LI, ...LIW, LIWr, 0); act(LI, t, [sol ? 'oprimir' : 'de_pie', t]); careta(LI, sol ? 0 : U(15.4, 15.9, t));
      if (sol) { const yS = 1.15 + .3 * cl((t - 6.8) / 8.6), pS = W(sold[0], yS, sold[1]); man(LI, 'D', pS.clone().add(V3(Math.sin(.35) * .08, 0, Math.cos(.35) * .08)), 1, 'agarre'); ANT.visible = true; ANT.position.copy(mh(LI, 'D')); ANT.lookAt(pS); const fl = .5 + .5 * Math.sin(t * 53) * Math.sin(t * 31); lSol.intensity = 4 + 6 * fl; lSol.position.copy(pS).add(V3(Math.sin(.35) * .3, 0, Math.cos(.35) * .3)); lSol.position.x -= O.Y;
        for (let i = 0; i < 70; i++) { const u = (t * 2.4 + hT(i * 3)) % 1, a = (hT(i * 7) - .5) * 2.2 + .35, v = .6 + .9 * hT(i * 11); CHS.pon(pS.x + Math.sin(a) * v * u * .6, pS.y + .5 * v * u - 1.3 * u * u, pS.z + Math.cos(a) * v * u * .6, 1, [hT(i) * 3, a, hT(i * 2) * 3], '#ffd070'); } } else { lSol.intensity = 0; P3D.mirarA(LI, t > 16.0 ? cab(EU) : W(sold[0], 1.4, sold[1]), .6); }
      pon(EU, ...EUP, PI * .85, 0); act(EU, t, [t > tNub - .2 && t < tTal ? 'mirar_alrededor' : 'esperar_mayor', t]); P3D.mirarA(EU, t < tTal ? W(-3, 9, -30) : W(LIW[0], 1.4, LIW[1]), .7); return; }
    lSol.intensity = 0;
    /* --- 16–19,5: hay que escoger uno: don Eustaquio camina hasta los silos --- */
    if (t < tPar) { ruta(EU, t, 16.1, [EUP, [2.9, 5.0], EUC], 'caminar', 1.0); P3D.mirarA(EU, W(0, 3.2, 0), .6); pon(LI, ...LIW, LIWr + .9, 0); act(LI, t, ['de_pie', t]); careta(LI, 1); P3D.mirarA(LI, cab(EU), .7); return; }
    /* --- 19,5–25: la costura del silo alto (los dos lados opuestos de la lámina, unidos) --- */
    if (t < tS1) { pon(LI, ...LIC, Math.atan2(-Math.sin(-.55), -Math.cos(-.55)), 0); act(LI, t, ['de_pie', t]); const yh = t < tUni ? 1.35 : lp(1.35, 1.75, U(tUni, tUni + 1.5, t)); man(LI, 'D', W(cos2[0] - Math.sin(-.55) * .02, yh, cos2[1] - Math.cos(-.55) * .02 + .04), 1, 'abierta'); P3D.mirarA(LI, W(cos2[0], yh + .3, cos2[1]), .7); pon(EU, ...EUC, Math.atan2(SIL[1][0] - EUC[0], SIL[1][1] - EUC[1]) - .3, 0); act(EU, t, ['esperar_mayor', t]); P3D.mirarA(EU, W(SIL[1][0], 4, SIL[1][1]), .5); return; }
    /* --- 25–28,7: el silo 1 de 3 m al lado de don Eustaquio; el silo 2 de 6 m --- */
    if (t < tAfi) { pon(EU, -3.6, 1.4, Math.atan2(SIL[0][0] + 3.6, SIL[0][1] - 1.4), 0); act(EU, t, ['esperar_mayor', t]); P3D.mirarA(EU, t < tS2s ? W(SIL[0][0], 3.2, SIL[0][1]) : W(SIL[1][0], 6, SIL[1][1]), .8); pon(LI, ...LIC, 2.2, 0); act(LI, t, ['quieto_mujer', t]); return; }
    /* --- 28,7–38,3: don Eustaquio afirma; Libia no se convence --- */
    if (t < tOpc) { pon(EU, ...EUC, Math.atan2(LIM[0] - EUC[0], LIM[1] - EUC[1]) + .25, 0); act(EU, t, [t < 34.6 ? 'hablar_gestos' : 'esperar_mayor', t]); P3D.mirarA(EU, t < 32.4 ? cab(LI) : W(0, 3.5, 0), .7); pon(LI, ...LIM, Math.atan2(EUC[0] - LIM[0], EUC[1] - LIM[1]), 0); act(LI, t, ['quieto_mujer', t]); P3D.mirarA(LI, t > tPre ? W(0, 3.2, 0) : cab(EU), .7); return; }
    /* --- 38,3–58,9: las opciones; Libia alista el sinfín y don Eustaquio mira el cielo --- */
    if (t < tP1) { const [ox, oz, ory] = opera(), u = camina(LI, t, 39.0, LIM, [ox, oz], 'caminar', .7); if (u >= 1) { pon(LI, ox, oz, ory, 0); act(LI, t, ['oprimir', t]); P3D.mirarA(LI, W(.5, .4, 3.0), .6); } pon(EU, ...EUC, Math.atan2(SIL[1][0] - EUC[0], SIL[1][1] - EUC[1]), 0); act(EU, t, [t > tO[3] ? 'mirar_alrededor' : 'esperar_mayor', t]); P3D.mirarA(EU, t > tO[3] ? W(SIL[1][0], 6, SIL[1][1]) : W(-1, 3, -8), .6); return; }
    /* --- 60,8–81,7: los pasos (en 61–65,6 el turno: la cinta de medir en los dos contornos) --- */
    if (t < tPat) { const [ox, oz, ory] = opera(); pon(LI, ox, oz, ory, 0); act(LI, t, [t > tPa2 && t < 74 ? 'oprimir' : 'quieto_mujer', t]); P3D.mirarA(LI, t > 74 ? cab(EU) : W(.5, .4, 3.0), .6);
      if (t < tPa2) { pon(EU, ...EUC, PI * .95, 0); act(EU, t, ['esperar_mayor', t]); P3D.mirarA(EU, W(0, 2, 6), .5); cinta(t); }
      else if (t < tPa3) { pon(EU, ...EP2, PI * .9, 0); act(EU, t, ['mirar_alrededor', t]); P3D.mirarA(EU, W(-3, 9, -30), .7); }
      else { const u = llega(EU, t, 76.85, 79.4, [EP2, [3.1, 1.1]], 'caminar'); if (u >= 1) { pon(EU, 3.1, 1.1, Math.atan2(SIL[1][0] - 3.1, SIL[1][1] - 1.1), 0); act(EU, t, ['senalar', t - 79.4]); man(EU, 'D', W(SIL[1][0] + .38, 1.6, SIL[1][1] + .3), U(79.6, 80.3, t), 'abierta'); } P3D.mirarA(EU, W(SIL[1][0], 5.5, SIL[1][1]), .8); }
      return; }
    /* --- 81,7–89,8: en el patio; don Eustaquio escoge el alto (cámara lenta) --- */
    if (t < 89.7) { const E2 = [3.0, 2.0]; if (t < 84.6) { pon(EU, 3.1, 1.1, Math.atan2(SIL[1][0] - 3.1, SIL[1][1] - 1.1), 0); act(EU, t, ['esperar_mayor', t]); P3D.mirarA(EU, W(SIL[1][0], 5.8, SIL[1][1]), .8); } else if (t < tEus) { camina(EU, t, 84.6, [3.1, 1.1], E2, 'caminar', .8); P3D.mirarA(EU, cab(LI), .6); }
      else { pon(EU, ...E2, -.3, 0); act(EU, t, [t < 88.9 ? 'hablar_gestos' : 'esperar_mayor', t - tEus]); P3D.mirarA(EU, t < 87.0 ? W(3.3, 1.75, 4.2) : W(2.75, 1.62, 3.4), .8); man(EU, 'D', W(SIL[1][0] + .3, 2.2, SIL[1][1] + .4), .55 * U(tEus, tEus + .5, t), 'senalar'); }
      if (t < 88.9) { const [ox, oz, ory] = opera(); pon(LI, ox, oz, ory, 0); act(LI, t, [t > tEus ? 'quieto_mujer' : 'oprimir', t]); P3D.mirarA(LI, cab(EU), .7); } else { const y = yawT(t), [dx, dz] = dirT(y), e = empuja(y, -1); pon(LI, ...e, 0); act(LI, t, ['empujar', t]); man(LI, 'D', W(TB[0] + dx * .55, .45 + .55 * Math.tan(PIT), TB[1] + dz * .55), .7, 'agarre'); }
      return; }
    /* --- 97–102,6: Libia gira el tubo hacia el silo bajito; entra todo y sobra espacio --- */
    if (t < tAgua) { const y = yawT(t), [dx, dz] = dirT(y), [px, pz] = perT(y);
      if (t < 98.65) { void px; void pz; pon(LI, ...empuja(y, 1), 0); act(LI, t, ['empujar', t]); man(LI, 'D', W(TB[0] + dx * .55, .45 + .55 * Math.tan(PIT), TB[1] + dz * .55), .7, 'agarre'); }
      else if (t < 99.5) { llega(LI, t, 98.65, 99.5, [empuja(YAW.s1, 1), OPS], 'caminar'); } else { pon(LI, ...OPS, -PI / 2, 0); act(LI, t, ['oprimir', t]); P3D.mirarA(LI, W(SIL[0][0], 3.5, SIL[0][1]), .6); }
      pon(EU, 1.0, 6.0, Math.atan2(SIL[0][0] - 1.0, SIL[0][1] - 6.0), 0); act(EU, t, [t > tSob ? 'celebrar' : 'esperar_mayor', t - tSob]); P3D.mirarA(EU, W(SIL[0][0], 3, SIL[0][1]), .7); return; }
    /* --- 102,6–106,6: el aguacero: corren a la enramada --- */
    if (t < 105.9) { const [ox, oz] = OPS; camina(EU, t, 102.75, [1.0, 6.0], SH[0], 'correr', .9); camina(LI, t, 102.7, [ox, oz], SH[1], 'correr', .95); if (t > 104.8) { pon(EU, ...SH[0], -1.7, 0); act(EU, t, ['de_pie', t]); P3D.mirarA(EU, W(0, 1.5, 0), .5); pon(LI, ...SH[1], -1.9, 0); act(LI, t, ['quieto_mujer', t]); P3D.mirarA(LI, W(-1, 2, 0), .5); } return; }
    /* --- 106,2–110: el puñado y la gallina brava --- */
    if (t < tResp) { pon(LI, ...SH[1], -1.9, 0); act(LI, t, [t > 108.7 ? 'reir' : 'quieto_mujer', t]); P3D.mirarA(LI, cab(EU), .6);
      const Bp = [PUN[0] + .62, PUN[1] - .05]; if (t < 107.75) { llega(EU, t, 105.75, 107.75, [SH[0], Bp], 'correr'); P3D.mirarA(EU, W(PUN[0], .2, PUN[1]), .7); }
      else if (t < 108.55) { pon(EU, ...Bp, -PI / 2 - .05, 0); act(EU, t, ['agachado', (t - 107.75) * 1.0]); man(EU, 'D', W(PUN[0] + .14, .16, PUN[1]), U(107.9, 108.25, t) * (1 - U(108.35, 108.55, t)), 'abierta'); P3D.mirarA(EU, W(PUN[0], .2, PUN[1]), .9); }
      else { const u = U(108.55, 109.1, t); pon(EU, Bp[0] + .35 * u, Bp[1], -PI / 2, 0); act(EU, t, [t < 109.4 ? 'de_pie' : 'reir', t]); P3D.mirarA(EU, t < 109.3 ? W(PUN[0], .3, PUN[1]) : cab(LI), .8); }
      return; }
    /* --- resto: bajo la enramada se ríen; la gallina sigue sentada en el maíz --- */
    pon(EU, ...FIN[0], Math.atan2(FIN[1][0] - FIN[0][0], FIN[1][1] - FIN[0][1]) - .5, 0); act(EU, t, [t < 113.5 ? 'reir' : t < 118 ? 'conversar' : 'reir', t - tResp]); P3D.mirarA(EU, t < 116 ? cab(LI) : W(PUN[0], .3, PUN[1]), .7);
    pon(LI, ...FIN[1], Math.atan2(FIN[0][0] - FIN[1][0], FIN[0][1] - FIN[1][1]) + .5, 0); act(LI, t, [t < 114 ? 'reir' : 'quieto_mujer', t - tResp]); P3D.mirarA(LI, cab(EU), .7); };
  /* la cinta de medir que rodea los dos contornos (el turno de la película) */
  const CIN = pool(B(.06, .084, .03), STD('#ffd84a', { emissive: '#ffb020', emissiveIntensity: .55, roughness: .4 }), 300); CIN.m.castShadow = false; POOLS.push(CIN);
  const cinta = t => { [[SIL[0], R1, tC6 - .4], [SIL[1], R2, tC3 - .5]].forEach(([c, r, a], k) => { const u = U(a, a + 1.0, t) * (1 - U(65.5, 65.9, t)), n = Math.floor((k ? 70 : 130) * u); for (let i = 0; i < n; i++) { const th = i / (k ? 70 : 130) * 2 * PI + (k ? -.55 : .35); CIN.pon(O.Y + c[0] + (r + .03) * Math.sin(th), 1.1, c[1] + (r + .03) * Math.cos(th), 1, [0, th, 0], i % 10 ? '#ffd84a' : '#3a2a10'); } if (u > .9) EP(2 + k, k ? 'contorno 3 m' : 'contorno 6 m', c[0] + (k ? 1.35 : -1.1), k ? 2.0 : 1.9, c[1] + 1.3, k ? '#0b7c86' : '#c88a10', cl((u - .9) / .1), 1.25); }); };
  escenas();
  mezclaLuz = tv => { const t = tv < tLug - .05 ? 91.6 + tv * .55 : tv, k = Math.min(1, .12 + .38 * sm(8, 60, t) + .3 * sm(80, 95, t) + .2 * sm(100, 103, t)); return { tarde: 1 - k, nubla: k }; };

  /* ---------------------------- planos ---------------------------- */
  const pY = planoDe('Y', 'tarde', { m: 9, z: 0 });
  PLANOS = [
    pY(0, [-1.6, 1.3, 11.0], [1.2, 3.0, 1.6], 58, [-1.3, 1.25, 10.6], [1.2, 3.0, 1.6], 56, { x: 1, z: 3, m: 9 }),
    pY(tLug - .06, [-7, 7.5, 15], [.5, 1.8, 1], 60, [-5.5, 8.5, 13.5], [.5, 1.8, 0], 60, { x: 0, z: 2, m: 12 }),
    pY(tNub - .06, [2.1, 1.35, 6.0], [1.25, 1.62, 7.25], 38, [2.05, 1.33, 6.05], [1.25, 1.68, 7.25], 36, { x: 1.5, z: 6.8, m: 4, cara: 1 }),
    pY(tTal - .06, [-.35, 1.5, .55], [-1.55, 1.42, 1.35], 46, [-.4, 1.48, .6], [-1.55, 1.42, 1.35], 44, { x: -1.5, z: 1.2, m: 5, cara: 1 }),
    pY(tEsc - .06, [2.0, 3.0, 12.5], [-.3, 2.4, 1.5], 58, [1.8, 2.9, 12.0], [-.3, 2.4, 1.5], 58, { x: 0, z: 3, m: 10 }),
    pY(tPar - .06, [3.1, 1.35, 2.3], [1.75, 1.55, .41], 46, [3.0, 1.35, 2.2], [1.75, 1.65, .41], 44, { x: 1.7, z: .8, m: 5, cara: 1 }),
    pY(tUni - .06, [3.0, 1.2, 2.2], [1.75, 2.4, .4], 48, [2.9, 1.4, 2.1], [1.75, 5.0, .4], 52, { x: 1.7, z: .4, m: 6 }),
    pY(tS1 - .06, [-3.9, 1.3, 6.2], [-2.8, 1.7, .5], 52, [-3.9, 1.3, 5.9], [-2.8, 1.7, .5], 52, { x: -2.5, z: 1, m: 6, cara: 1 }),
    pY(tS2s - .06, [2.6, .5, 5.0], [2.0, 2.6, 0], 56, [2.6, .6, 5.0], [2.0, 4.4, 0], 58, { x: 2, z: 0, m: 7 }),
    pY(tAfi - .06, [3.4, 1.6, 6.3], [2.7, 1.5, 3.1], 46, [3.35, 1.6, 6.1], [2.7, 1.5, 3.1], 44, { x: 2.7, z: 3, m: 5, cara: 1 }),
    pY(tCom - .06, [2.75, 1.6, 4.1], [3.2, 1.6, 2.5], 38, [2.78, 1.6, 4.0], [3.2, 1.6, 2.5], 36, { x: 3, z: 2.8, m: 4, cara: 1 }),
    pY(tPre - .06, [2.4, 2.2, 9.0], [1.4, 2.2, 1.8], 54, [2.3, 2.2, 8.7], [1.4, 2.2, 1.8], 54, { x: 2, z: 2.5, m: 8 }),
    pY(tOpc - .06, [-7, 9, 12], [.2, 1.6, 1.5], 56, [-6, 10, 11], [.2, 1.6, 1.5], 56, { x: 0, z: 2, m: 11 }),
    pY(tO[1] - .06, [2.9, .5, 3.8], [2.0, 3.2, 0], 58, [3.0, .5, 3.7], [2.0, 3.6, 0], 60, { x: 2, z: 0, m: 7 }),
    pY(tO[2] - .06, [-.8, 1.4, 7.6], [-.4, 1.4, 3.0], 46, [-.6, 1.4, 7.3], [-.4, 1.4, 3.0], 44, { x: -.5, z: 3, m: 5, cara: 1 }),
    pY(tO[3] - .06, [1.2, 1.5, 4.2], [2.7, 2.4, 1.6], 56, [1.25, 1.5, 4.1], [2.7, 2.6, 1.6], 54, { x: 3, z: 2, m: 4, cara: 1 }),
    pY(tP0 - .02, [1.25, 1.5, 4.1], [2.7, 2.6, 1.6], 54, [1.25, 1.5, 4.1], [2.7, 2.6, 1.6], 54, { x: 3, z: 2, m: 4, cara: 1 }),
    pY(60.9, [0, 4.0, 9.6], [0, 1.6, 0], 56, [0, 4.4, 9.2], [0, 1.6, 0], 56, { x: 0, z: 1, m: 9 }),
    pY(tPa2 - .06, [1.6, 1.5, 6.0], [2.05, 1.3, 4.6], 44, [1.62, 1.5, 5.9], [2.05, 1.3, 4.6], 42, { x: 2, z: 4.2, m: 4, cara: 1 }),
    pY(tR2 - .06, [4.6, 1.5, 8.2], [2.6, 3.0, 1.0], 52, [4.55, 1.47, 8.1], [2.6, 3.3, 1.0], 52, { x: 3, z: 3.5, m: 6 }),
    pY(tMit - .06, [-5, 2.8, 11], [.4, 2.2, 1.5], 58, [-4.4, 2.6, 10.4], [.4, 2.2, 1.5], 58, { x: 0, z: 2, m: 10 }),
    pY(tPa3 - .06, [1.6, 1.45, 1.9], [3.4, 1.5, 3.6], 50, [1.65, 1.45, 1.85], [3.1, 1.5, 1.3], 50, { x: 3, z: 2.5, m: 6, cara: 1 }),
    pY(tCab - .06, [3.6, 1.6, .0], [3.1, 1.62, 1.1], 44, [3.62, 1.6, .05], [3.1, 1.62, 1.1], 42, { x: 3, z: .8, m: 4, cara: 1 }),
    pY(tPat - .06, [-2.0, .45, 10.5], [-.6, 2.8, 0], 60, [-1.6, .5, 10.0], [-.6, 2.8, 0], 60, { x: 0, z: 1, m: 10 }),
    pY(tEus - .06, [3.4, 1.55, 4.4], [2.8, 1.9, 1.0], 50, [3.38, 1.55, 4.25], [2.8, 1.9, 1.0], 48, { x: 2.7, z: 1.6, m: 5, cara: 1 }),
    pY(SLO[0], [2.75, 1.64, 3.4], [3.0, 1.66, 2.0], 36, [2.76, 1.64, 3.3], [3.0, 1.66, 2.0], 34, { x: 3, z: 2, m: 4, cara: 1 }),
    pY(tTub - .06, [4.3, 7.9, 3.4], [2.0, 5.0, 0], 50, [4.0, 8.2, 3.0], [2.0, 5.2, 0], 48, { x: 2, z: 0, m: 6 }),
    pY(tMit2 - .06, [-1.6, 1.35, 9.2], [.3, 1.2, 5.0], 54, [-1.4, 1.3, 8.9], [.3, 1.3, 5.0], 52, { x: .5, z: 5, m: 7, cara: 1 }),
    pY(tGot - .06, [1.35, 1.5, 4.75], [1.0, 1.85, 6.0], 44, [1.36, 1.48, 4.8], [1.0, 1.9, 6.0], 42, { x: 1, z: 5.6, m: 4, cara: 1 }),
    pY(tGir - .06, [1.8, 3.4, 9.8], [-.4, 2.6, 1.4], 60, [1.6, 3.6, 9.6], [-.6, 2.6, 1.2], 60, { x: 0, z: 2, m: 10 }),
    pY(tEnt - .06, [-.6, 6.4, 2.8], [-2.1, 1.4, 0], 52, [-.7, 6.6, 2.6], [-2.1, 1.3, 0], 50, { x: -2, z: 0, m: 6 }),
    pY(tAgua - .06, [-3.5, 2.4, 13], [.8, 2.4, 2.5], 60, [-3.0, 2.6, 12.4], [.8, 2.4, 2.5], 60, { x: 1, z: 3, m: 11 }),
    pY(tPun - .06, [1.1, .72, 7.55], [1.62, .05, 6.2], 40, [1.15, .68, 7.45], [1.62, .05, 6.2], 38, { x: 1.6, z: 6.2, m: 3 }),
    pY(tGal - .06, [.6, .9, 8.3], [2.1, .55, 6.1], 48, [.65, .9, 8.2], [2.1, .55, 6.1], 46, { x: 2, z: 6, m: 4, cara: 1 }),
    pY(tResp - .06, [3.8, 1.55, 4.6], [6.9, 1.45, 3.75], 46, [3.95, 1.55, 4.55], [6.9, 1.45, 3.75], 44, { x: 6.9, z: 3.8, m: 5, cara: 1 }),
    pY(tDb - .06, [3.4, .5, 4.2], [2.0, 3.6, 0], 60, [3.6, .5, 4.0], [2.0 , 3.8, 0], 60, { x: 2, z: 0, m: 7 }),
    pY(tDc - .06, [-1.2, 1.3, 5.6], [-2.6, 1.8, 0], 52, [-1.3, 1.35, 5.4], [-2.6, 1.8, 0], 52, { x: -2, z: 0, m: 6 }),
    pY(tDd - .06, [.95, .4, 7.4], [1.62, .3, 6.25], 40, [1.0, .42, 7.3], [1.62, .3, 6.25], 38, { x: 1.6, z: 6.2, m: 3 }),
    pY(tNoc - .06, [4.1, 1.55, 4.4], [6.9, 1.45, 3.75], 42, [4.2, 1.55, 4.35], [6.9, 1.45, 3.75], 40, { x: 6.9, z: 3.8, m: 5, cara: 1 }),
    pY(tOut - .06, [2, 4, 13], [0, 2, 1], 58, [4, 11, 17], [0, 1.5, 0], 60, { x: 0, z: 2, m: 12 }),
    pY(128.0, [4, 11, 17], [0, 1.5, 0], 60, [6, 14, 19], [0, 1.5, -1], 60, { x: 0, z: 2, m: 12 })];
  fotoPortada = P.foto(() => { dibujar(tPat + 1.0); dibujar(tPat + 1.0); P.cam.position.copy(W(-1.6, .5, 10.0)); P.cam.lookAt(W(-.6, 2.8, 0)); P.cam.fov = P.fovAncho(60); P.cam.updateProjectionMatrix(); return tPat + 1.0; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
