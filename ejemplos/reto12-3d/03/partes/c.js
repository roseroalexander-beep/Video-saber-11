  /* ---------------------------- reparto ---------------------------- */
  const VS = P3D.VESTUARIO3D;
  const R = await P3D.reparto({
    ag: { cuerpo: 'm', piel: 'clara', pelo: '#3a2416', peinado: 'largo', semilla: 241, ropa: { sup: { tipo: 'chaqueta', color: '#f2c230', interior: { color: '#1f2a44' } }, inf: { tipo: 'pantalon', color: '#2f4a8a' }, pies: { tipo: 'tenis', color: '#f4f4f0' }, extra: { audifonos: true, carne: '#c8102e' } } },
    wa: { cuerpo: 'h', piel: 'clara', pelo: '#d8d4cc', peinado: 'corto', barba: 'sombra', arrugas: .7, gafas: '#2a2a2a', semilla: 244, ropa: { sup: { tipo: 'chaqueta', color: '#7a4a2a', interior: { color: '#e8e2d4' } }, inf: { tipo: 'pantalon', color: '#3a3a44' }, pies: { tipo: 'zapato', color: '#2a1a10' }, extra: { carne: '#f2c230' } } },
    mt: { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'rizado', semilla: 247, ropa: { sup: { tipo: 'esqueleto', color: '#6ec0f0', manga: 'corta', cuello: 'v', ribete: '#ffffff', vivo: '#ffffff', texto: '10' }, inf: { tipo: 'corto', color: '#1a1a24', vivo: '#6ec0f0' }, pies: { tipo: 'tenis', color: '#1a1a1a', color2: '#f2c230', media: '#6ec0f0' } } } }, P), { ag: AG, wa: WA, mt: MT } = R; ACT.push(AG, WA, MT);
  AG.gestos = [[-2, tWas, 'concentracion'], [tWas, tMch, 'preocupacion'], [tMch, tCor, 'sorpresa'], [tCor, tNit, 'concentracion'], [tNit, 999, 'alegria']];
  WA.gestos = [[-2, tWas, 'neutro'], [tWas, tMch, 'alegria'], [tMch, tSil, 'sorpresa'], [tSil, tNit, 'preocupacion'], [tNit, 999, 'alegria']];
  MT.gestos = [[-2, tGol, 'concentracion'], [tGol, 999, 'alegria']];
  const fuera = p => { p.raiz.position.y = -60; };
  const camPos = () => P.cam.position.clone();
  const M3 = a => V3(...MUN(...a)), A0 = M3(PA), B1 = M3(PB), C2 = M3(PC), B0 = M3(BALP), SH = V3(C2.x, 0, C2.z);
  /* dónde está la cámara araña en cada momento de la historia */
  const tRu = tDes - .2, arana = t => { let p; if (t < tRu) p = A0.clone(); else if (t < tRu + 6) p = A0.clone().lerp(B1, (t - tRu) / 6); else if (t < tBal) p = B1.clone(); else if (t >= tS1 && t < tWas) p = C2.clone(); else if (t < tGir) p = A0.clone(); else p = A0.clone().lerp(C2, cl((t - tGir) / 2)); p.y += .12 * Math.sin(t * 1.3); return p; };
  /* balón: quieto hasta el tiro; luego vuela con efecto al ángulo y se queda en la red */
  const tK = tNit + .75, GOAL = V3(-52.3, 2.0, -2.6), bola = t => { if (t < tK) return B0.clone().setY(.11); const u = cl((t - tK) / 1.35); if (u >= 1) { const v = Math.min(1, (t - tK - 1.35) / .5); return GOAL.clone().add(V3(-.9 * v, -1.6 * v * v, 0)); } const p = B0.clone().setY(.11).lerp(GOAL, u); p.y += 7.5 * 4 * u * (1 - u) * .5; p.z += 3.2 * Math.sin(u * PI); return p; };
  const PER0 = -2.2, ang = t => { const a13 = 2.1, a5 = -.9; if (t < t13 - .3) return PER0; if (t < tGir) return lp(PER0, a13, U(t13 - .3, t13 + .2, t)); if (t < tCor) return lp(a13, a5, U(tGir + .1, tGir + 1.1, t)); return lp(a5, a13, U(tCor + 1.4, tCor + 2.3, t)); };
  const nitidoEn = t => !(t >= tMch - .2 && t < tNit - .1);
  /* jugadores en el tiro libre: barrera roja, arquero, atacantes, árbitro */
  const JP = (() => { const L = [], CEL = '#6ec0f0', RJ = '#d8302a', PK = ['#d8a878', '#b8865a', '#8a5a3a', '#6a4430', '#c99870']; for (let i = 0; i < 5; i++) L.push([-24.6, 5.0 + i * .58, PI / 2, RJ, PK[i % 5], 'barrera']); L.push([-51.6, .8, PI / 2, '#2fa35a', PK[1], 'arquero']);
    [[-31, 2.5], [-33, 8.8], [-29.5, 12.5], [-35, -2]].forEach(([x, z], i) => L.push([x, z, -PI / 2, CEL, PK[(i + 2) % 5], 'ataca'])); [[-37, 1.5], [-38.5, 9], [-36, -5], [-40, 4.5]].forEach(([x, z], i) => L.push([x, z, PI / 2, RJ, PK[(i + 1) % 5], 'marca']));
    [[-4, -6], [3, 10], [-8, 18], [8, -14]].forEach(([x, z], i) => L.push([x, z, -PI / 2, i % 2 ? CEL : RJ, PK[i % 5], 'lejos'])); L.push([-19.5, 12.5, -2.6, '#1a1a1a', PK[3], 'arbitro']); return L; })();
  const jugadores = t => { const gol = t > tK + 1.3; JP.forEach(([x, z, ry, c, k, rol], i) => { let m = 'quieto', X = x, Z = z, R2 = ry, f = t * 2 + i;
      if (rol === 'barrera' && t > tK - .2 && t < tK + .6) m = 'aire'; if (rol === 'arquero' && t > tK + .2) { const u = cl((t - tK - .2) / .7); X = x - .2 * u; Z = z - 2.6 * u; m = u < 1 ? 'aire' : 'quieto'; }
      if (gol && c === '#6ec0f0') { m = 'festeja'; X = x + 2.5 * Math.sin((t - tK) * .7 + i); f = t * 9 + i; } if (gol && rol === 'arquero') { m = 'quieto'; }
      JUG.pon(X, 0, Z, R2, 1, { m, f, inc: rol === 'arquero' && t > tK + .2 ? -.2 : 0 }, c, k); }); };
  /* ---------- la vida del estadio en cada cuadro ---------- */
  const vida = t => { const p = arana(t); ponArana(p); ARA.pan.lookAt(B0); ARA.pan.rotateY(0); RUTA.visible = t >= tJug && t < tBal;
    const b = bola(t); BOLA.position.copy(b); BOLA.rotation.set(t * (t > tK ? 14 : 0), t * (t > tK ? 6 : 0), 0);
    const md = t >= tOut + 3 ? 'was' : t > tK + 1.5 ? 'gol' : t >= tMch - .2 && t < tNit - .1 ? 'borroso' : t >= tPan - .3 ? 'nitido' : 'logo'; pantalla(md);
    monitor(t >= t13 - .3 && t < tGir + 1.1 ? 'nitido' : t >= tGir + 1.1 && t < tNit - .1 ? 'borroso' : t >= tNit - .1 ? 'nitido' : 'campo');
    PERI.rotation.y = ang(t);
    jugadores(t); const ola = t > tK + 1.3 && t < tDd ? 1 : t >= tSil && t < tCor ? .7 : t >= tOut + 3 ? .5 : 0; publico(t, ola);
    if (t > tK + 1.3 && t < tDd + 2) for (let i = 0; i < 260; i++) { const u = (t * (.18 + .1 * hash(i)) + hash(i * 3)) % 1, x = -60 + 120 * hash(i * 7), z = (hash(i * 11) < .5 ? 38 + 10 * hash(i * 13) : -38 - 10 * hash(i * 13)), y = 22 - 22 * u; PAP.pon(x + Math.sin(t + i), y, z, 1, [t * 3 + i, t * 2, i], ['#6ec0f0', '#ffffff', '#f2c230', '#3fa7e0'][i % 4]); }
    /* la red se infla con el gol */ const r0 = ARCO[0].red, rb = r0.base, ps = r0.geometry.attributes.position, kb = t > tK + 1.3 ? Math.exp(-(t - tK - 1.3) * 3) * Math.sin((t - tK - 1.3) * 20) : 0; for (let i = 0; i < ps.count; i++) { const x = rb[i * 3], y = rb[i * 3 + 1]; ps.setZ(i, rb[i * 3 + 2] + kb * .5 * Math.exp(-((x + 2.6) ** 2 + (y - .8) ** 2) * .5)); } ps.needsUpdate = true;
    /* turno: las líneas de la cámara a su sombra, de la sombra al balón y la recta */
    if (t >= tCan - .05 && t < tWas) { LV.tira(C2.clone().add(V3(0, -.7, 0)), SH, U(tLen - .2, tLen + .5, t)); LH.tira(SH.clone().setY(.08), B0.clone().setY(.08), U(tSom - .2, tSom + .5, t)); LD.tira(C2.clone().add(V3(0, -.7, 0)), B0.clone().setY(.15), U(tRec - .2, tRec + .7, t)); EP(2, '12 m', C2.x + 1.6, 6.5, C2.z, '#e8a818', U(tLen, tLen + .4, t), 1.1); EP(3, '5 m', (SH.x + B0.x) / 2, .9, (SH.z + B0.z) / 2 + .8, '#0b7c86', U(tSom, tSom + .4, t), 1.0); EP(4, '13 m', (C2.x + B0.x) / 2 - 1.8, 6.6, (C2.z + B0.z) / 2, '#c8102e', U(tRec + .3, tRec + .7, t), 1.1); }
    else { LV.position.y = LH.position.y = LD.position.y = -50; } };
  /* ---------------------------- el estadio (S) ---------------------------- */
  const AGs = [0, BZ0 + 1.45], WAp = [1.05, BZ0 + 1.65];
  const sentAG = t => { pon(AG, AGs[0], AGs[1] - .57, PI, BY - .06); act(AG, t, ['sentado', 1.2]); };
  ESCENA.S = t => { [AG, WA, MT].forEach(fuera); vida(t);
    /* palco: Agustina sentada en la consola; don Washington de pie */
    sentAG(t); const kAG = t >= tAgu && t < tCab ? 1 : 0; man(AG, 'I', W(-.35, BY + .95, BZ0 + .62), .9, 'agarre'); if (t >= tFij - .4 && t < tWas || t >= tCor) man(AG, 'D', W(.25, BY + .86, BZ0 + .62), U(tFij - .4, tFij + .2, t) || 1, 'agarre'); else man(AG, 'D', W(.3, BY + .8, BZ0 + .8), .8, 'relajada'); void kAG;
    P3D.mirarA(AG, t >= tSilA && t < tSil ? W(0, 20, 0) : t >= tWas && t < tGir ? cab(WA) : W(-.75, BY + 1.06, BZ0 + .72), .7);
    pon(WA, WAp[0], WAp[1], PI + .35, BY - .06); if (t >= tWas && t < tGir) { act(WA, t, ['telefono', t - tWas]); man(WA, 'D', cab(WA).addScaledVector(der(WA), .1).addScaledVector(fre(WA), .1).add(V3(0, -.04, 0)), 1, 'agarre'); enM(RADIO, WA, 'D', { f: 0, y: -.06 }); if (t > tGri) P3D.inclinar(WA, .15 * Math.abs(Math.sin(t * 6))); }
    else if (t >= tGir && t < tSil) { act(WA, t, ['de_pie', 1]); P3D.inclinar(WA, .38); const k = U(tGir, tGir + .3, t); man(WA, 'D', W(.25, BY + .87, BZ0 + .62), k, 'agarre'); if (t >= tSilA) P3D.mirarA(WA, camPos(), U(tSilA, tSilA + .6, t)); else P3D.mirarA(WA, W(-50, 15, 0), .8); }
    else { act(WA, t, [t >= tNit ? 'aplaudir' : 'esperar', t]); P3D.mirarA(WA, W(0, 12, 0), .6); }
    /* el cobrador del tiro libre */
    const dirG = Math.atan2(-52.5 - B0.x, 0 - B0.z); if (t < tK - .6) { pon(MT, B0.x - 1.8 * Math.sin(dirG), B0.z - 1.8 * Math.cos(dirG), dirG, 0); act(MT, t, [t >= tBal && t < tBal + 2.8 ? 'recoger' : 'esperar_joven', t >= tBal && t < tBal + 2.8 ? t - tBal + .6 : t]); P3D.mirarA(MT, t >= tBal && t < tBal + 2.8 ? B0 : W(-52, 1.5, 0), .7); }
    else if (t < tK + .5) { const u = cl((t - tK + .6) / .6); pon(MT, B0.x - lp(1.8, .5, u) * Math.sin(dirG), B0.z - lp(1.8, .5, u) * Math.cos(dirG), dirG, 0); act(MT, t, ['patear', (t - tK + .6) * .9]); }
    else { pon(MT, B0.x - .3 * Math.sin(dirG) - (t - tK - .5) * 2.2, B0.z - .3, dirG + .4 * Math.min(1, t - tK - .5), 0); act(MT, t, [t > tK + 1.4 ? 'celebrar' : 'correr', (t - tK) % .8]); }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pS = planoDe('S', 'noc', { m: 40, z: 0 }), pB = planoDe('S', 'cab', { m: 4, z: BZ0 + 1, near: .03 }), pF = planoDe('S', 'noc', { m: 16, z: 6 });
  const AGc = [0, BY + 1.15, BZ0 + 1.45];
  PLANOS = [
    pS(0, [-62, 46, 78], [0, 2, 0], 50, [-36, 28, 52], [-8, 6, 4], 46, { x: 0, z: 0, m: 70 }),
    pS(tMon - .05, [40, 2.6, 28], [10, 9, -40], 48, [36, 2.6, 26], [4, 9, -40], 46, { x: 10, z: -10, m: 50 }),
    pS(tTri - .05, [-30, 3.2, 33.5], [-36, 4.8, 43], 44, [-34, 3.2, 33.5], [-40, 4.8, 43], 44, { x: -36, z: 40, m: 14 }),
    pB(tAgu - .05, [.5, BY + 1.42, BZ0 - 1.4], [.1, BY + 1.12, BZ0 + 1.2], 36, [.3, BY + 1.4, BZ0 - 1.2], [.1, BY + 1.12, BZ0 + 1.2], 33, { x: 0, z: BZ0 + 1 }),
    pS(tCab - .05, [-17, 12.6, 21], [A0.x, A0.y, A0.z], 34, [-18.5, 12.2, 20], [A0.x, A0.y - .3, A0.z], 30, { x: A0.x, z: A0.z, m: 20 }),
    pS(tPos - .05, [-30, 1.4, 24], [A0.x, 7, A0.z], 46, [-31, 1.4, 21], [A0.x, 7.5, A0.z], 44, { x: A0.x, z: A0.z, m: 30 }),
    pS(tJug - .05, [-12, 9, 48], [-8, 8, 0], 54, [0, 9, 46], [-4, 8, -2], 52, { x: -6, z: 0, m: 50 }),
    pF(tBal - .05, [-13.2, .7, 10.8], [B0.x, .3, B0.z], 34, [-13.6, .6, 10.5], [B0.x, .3, B0.z], 31, { x: B0.x, z: B0.z, m: 8 }),
    pS(tDos - .05, [40, 9, 16], [70, 21, 0], 40, [44, 10, 14], [70, 21, 0], 38, { x: 50, z: 0, m: 30 }),
    pB(tFij - .35, [.45, BY + 1.18, BZ0 + .1], [.25, BY + .82, BZ0 + .62], 32, [.42, BY + 1.14, BZ0 + .16], [.25, BY + .82, BZ0 + .62], 28, { x: 0, z: BZ0 + .6 }),
    pS(tPre - .05, [-2, 5, 28], [-15, 5, 6], 46, [-3, 5.5, 27], [-15, 5, 6], 44, { x: -14, z: 6, m: 30 }),
    pF(tO[0] - .05, [-7, 2.0, 14.5], [-22, 1.2, 6], 42, [-8, 2.0, 14.0], [-24, 1.2, 6], 40, { x: -22, z: 6, m: 18 }),
    pB(tS1 - .05, [1.3, BY + 1.55, BZ0 - 1.4], [.2, BY + 1.15, BZ0 + 1.2], 38, [1.0, BY + 1.52, BZ0 - 1.2], [.2, BY + 1.15, BZ0 + 1.2], 36, { x: 0, z: BZ0 + 1 }),
    pF(tS2 - .05, [-4, 2.6, 21], [-14, 6.5, 6], 46, [-5, 2.6, 20.5], [-14, 6.5, 6], 44, { x: -14, z: 6, m: 24 }),
    pB(tS3 - .05, [.45, BY + 1.18, BZ0 + .1], [.25, BY + .82, BZ0 + .62], 32, [.42, BY + 1.14, BZ0 + .16], [.25, BY + .82, BZ0 + .62], 28, { x: 0, z: BZ0 + .6 }),
    pB(tPit - .05, [-.35, BY + 1.5, BZ0 + 2.1], [-1.0, BY + 1.0, BZ0 + .78], 36, [-.4, BY + 1.48, BZ0 + 2.0], [-1.0, BY + 1.0, BZ0 + .78], 33, { x: 0, z: BZ0 + 1 }),
    pS(tCan - .05, [-1, 5, 23], [-14, 6, 6], 48, [0, 6, 24], [-14, 6, 6], 48, { x: -14, z: 6, m: 30 }),
    pB(tWas - .05, [1.1, BY + 1.55, BZ0 - 1.3], [.5, BY + 1.35, BZ0 + 1.4], 38, [.95, BY + 1.55, BZ0 - 1.1], [.5, BY + 1.35, BZ0 + 1.4], 36, { x: .5, z: BZ0 + 1 }),
    pB(tGir - .05, [.5, BY + 1.18, BZ0 + .08], [.25, BY + .82, BZ0 + .62], 30, [.47, BY + 1.14, BZ0 + .14], [.25, BY + .82, BZ0 + .62], 27, { x: 0, z: BZ0 + .6 }),
    pS(tMan - .05, [28, 6, 12], [70, 21, 0], 44, [32, 7, 11], [70, 21, 0], 42, { x: 50, z: 0, m: 30 }),
    pB(tSilA, [.9, BY + 1.55, BZ0 - 1.2], [.7, BY + 1.45, BZ0 + 1.4], 34, [.85, BY + 1.55, BZ0 - 1.05], [.7, BY + 1.45, BZ0 + 1.4], 33, { x: .6, z: BZ0 + 1 }),
    pS(tSil - .05, [-30, 3.4, 33.6], [-36, 5.2, 43], 44, [-33, 3.4, 33.6], [-39, 5.2, 43], 44, { x: -36, z: 40, m: 14 }),
    pS(tCor - .05, [40, 9, 14], [70, 21, 0], 40, [44, 10, 13], [70, 21, 0], 38, { x: 50, z: 0, m: 30 }),
    pF(tNit + .55, [-8, 1.6, 16], [-30, 2.2, 2], 44, [-12, 1.8, 15], [-46, 2.0, -1], 42, { x: -30, z: 2, m: 30 }),
    pF(tResp - .05, [-42, 1.8, 10], [-50, 1.6, 0], 44, [-40, 2.0, 9], [-48, 1.6, 0], 42, { x: -46, z: 2, m: 16 }),
    pF(tDa - .05, [-1.5, 4.5, 19], [-14, 6, 6], 46, [-2.5, 6.5, 21], [-14, 6, 6], 46, { x: -14, z: 6, m: 30 }),
    pF(tDc - .05, [-22, 18, 16], [-14, 4, 4], 44, [-24, 16, 18], [-14, 4, 4], 44, { x: -14, z: 6, m: 30 }),
    pF(tDd - .05, [-8.6, .5, 9.5], [-12.5, 8, 4], 46, [-9.2, .5, 9.2], [-12.5, 8.5, 4], 44, { x: -13, z: 6, m: 14 }),
    pB(tOut - .05, [1.0, BY + 1.5, BZ0 - 1.3], [.4, BY + 1.3, BZ0 + 1.4], 38, [.8, BY + 1.5, BZ0 - 1.15], [.4, BY + 1.3, BZ0 + 1.4], 36, { x: .4, z: BZ0 + 1 }),
    pS(tOut + 3.0, [36, 9, 18], [70, 21, 0], 42, [-30, 52, 80], [0, 4, 0], 52, { x: 10, z: 0, m: 70 })];
  /* portada: la pantalla gigante con la mancha borrosa y la cámara araña */
  fotoPortada = P.foto(() => { const tt = tMch + .4; dibujar(tt); dibujar(tt); P.cam.position.set(30, 7, 12); P.cam.lookAt(70, 20, 0); P.cam.fov = P.fovAncho(44); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
