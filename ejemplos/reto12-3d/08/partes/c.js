  /* ---------------------------- reparto (Londres, siglo XXI) ---------------------------- */
  const R = await P3D.reparto({
    ab: { cuerpo: 'm', piel: 'oscura', pelo: 'negro', peinado: 'mono', aretes: true, arrugas: .2, semilla: 801, ropa: { sup: { tipo: 'chaqueta', color: '#1f2f5a', interior: { color: '#c8102e' } }, inf: { tipo: 'pantalon', color: '#1f2f5a' }, pies: { tipo: 'zapato', color: '#1a1a1a' } } },
    kw: { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'corto', semilla: 804, ropa: { sup: { tipo: 'chaqueta', color: '#f2a020', interior: { color: '#fbfaf6' } }, inf: { tipo: 'pantalon', color: '#2a3a4a' }, pies: { tipo: 'botas', color: '#3a2a1a' } } },
    cp: { cuerpo: 'h', piel: 'clara', pelo: '#e8e4dc', peinado: 'corto', barba: 'pelo', arrugas: .7, semilla: 807, ropa: { sup: { tipo: 'chaqueta', color: '#d8202e', interior: { color: '#1f2f5a' } }, inf: { tipo: 'pantalon', color: '#1f2f5a' }, pies: { tipo: 'botas', color: '#1a1a1a' }, cabeza: { tipo: 'gorra', color: '#1f2f5a' } } } }, P), { ab: AB, kw: KW, cp: CP } = R; ACT.push(AB, KW, CP);
  AB.gestos = [[-2, tExp, 'concentracion'], [tExp, tS1, 'duda'], [tS1, tFre, 'neutro'], [tFre, tMic, 'sorpresa'], [tMic, tResp, 'enojo'], [tResp, 999, 'alegria']];
  KW.gestos = [[-2, tPer, 'concentracion'], [tPer, tMen4, 'orgullo'], [tMen4, tResp, 'sorpresa'], [tResp, 999, 'preocupacion']]; CP.gestos = [[-2, tFre, 'concentracion'], [tFre, tResp, 'enojo'], [tResp, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const camPos = () => P.cam.position.clone();
  const AX = CX1 - 1.45, AZ = (CZ0 + CZ1) / 2 + .3, KX = CX0 + .95, KZ = (CZ0 + CZ1) / 2;
  const enCabina = (t, modo) => { pon(AB, AX, AZ, PI / 2, CY); act(AB, t, ['de_pie', t * .5]); if (modo !== 'mic') { man(AB, 'D', junto(AB, .3, .12, -.38), 1, 'agarre'); TAZA.visible = true; TAZA.position.copy(mh(AB, 'D')).add(V3(0, .03, 0)); TAZA.rotation.set(0, AB.raiz.rotation.y, 0); } };
  const escribe = (t) => { pon(KW, KX, KZ + .2, -PI / 2, CY); act(KW, t, ['de_pie', t]); man(KW, 'D', W(CX0 + .2, CY + 1.65 + .12 * Math.sin(t * 3), KZ + .3 * Math.sin(t * 1.7)), 1, 'agarre'); MARC.visible = true; MARC.position.copy(mh(KW, 'D')); MARC.rotation.set(0, 0, PI / 2); P3D.mirarA(KW, W(CX0, CY + 1.65, KZ), .9); };
  /* el velero: posición sobre el río según la historia */
  const VZ = t => { if (t < tAbi) return lp(-110, -62, U(4, tAbi, t)); if (t < tSen + .5) return lp(-62, -40, U(tAbi, tS1, t)); if (t < tFre) return lp(-40, -16, U(tSen + .5, tFre + .3, t)); if (t < tResp + 1) return -16; return lp(-16, 60, U(tResp + 4, VIDEO.dur, t)); };
  const frena = t => t > tFre - .1 && t < tFre + 1.6 ? .09 * Math.sin((t - tFre) * 7) * (1 - U(tFre, tFre + 1.6, t)) : 0;
  const velero = t => { const z = VZ(t); VELR.position.set(0, .05 * Math.sin(t * 1.3), z); VELR.rotation.set(.012 * Math.sin(t * .9) + frena(t), 0, .02 * Math.sin(t * 1.1)); VELR.updateMatrixWorld(true); const c = V3(0, 1.06, -5.0).applyMatrix4(VELR.matrixWorld); pon(CP, c.x, c.z, 0, c.y); act(CP, t, ['de_pie', t]); const w = V3(0, 2.2, -5.6).applyMatrix4(VELR.matrixWorld); man(CP, 'D', w.clone().add(V3(.25, 0, 0)), 1, 'agarre'); man(CP, 'I', w.clone().add(V3(-.25, 0, 0)), 1, 'agarre'); P3D.mirarA(CP, W(0, 14, 0), .5); return z; };
  /* ---------- la vida del Támesis ---------- */
  const vida = t => { AG.VT.value = t; AGU.u.t.value = t; ponTH(TH(t)); velero(t); tablero(U(tKwa + .5, tExp, t), U(tPer + .2, t20, t)); PALA.rotation.z = -.5 * TH(t) / 82;
    for (let i = 0; i < 18; i++) { const a = t * (.1 + .04 * hash(i)) + i * 2.1, r = 20 + 30 * hash(i * 3), w = Math.sin(t * (6 + 3 * hash(i)) + i); GAV.pon(r * Math.cos(a), 14 + 10 * hash(i * 7) + Math.sin(t + i), -20 + r * Math.sin(a), 1.2, [0, -a, w * .5], '#f8f8f8'); }
    if (t > tPit - .1 && t < tPit + 3) for (let k = 0; k < 3; k++) { const s = t - tPit - k * .6; if (s > 0 && s < 1.4) { const p = V3(0, 3.6 + s * 1.2, .8).applyMatrix4(VELR.matrixWorld); PUF.pon(p.x + .3 * s, p.y, p.z, .4 + 1.2 * s); } }
    if (t > tFre - .1 && t < tFre + 2) for (let i = 0; i < 16; i++) { const s = (t - tFre + hash(i) * .5) % 1.2; const p = V3((hash(i * 3) - .5) * 4, .2 + s * .6, 7.5 + s * 1.5).applyMatrix4(VELR.matrixWorld); ESC.pon(p.x, p.y, p.z, .5 + s); } };
  /* ---------------------------- el Támesis (S) ---------------------------- */
  ESCENA.S = t => { [AB, KW, CP].forEach(p => p.raiz.position.y = -60); vida(t);
    /* P1–P2 · Londres y el velero que pide paso */
    if (t < tAbi - .05) return;
    /* P3 · Abigail en la cabina, con su té */
    if (t < tHoj - .05) { enCabina(t); P3D.mirarA(AB, W(0, 10, 0), .6); escribe(t); return; }
    /* P4–P6 · el puente: dos hojas de 30 m; cerrado, las puntas se tocan; para abrir, cada hoja gira y sube θ */
    if (t < tKwa - .05) { if (t > tAbr - .3 && t < tAbr + 1.0) { enCabina(t); man(AB, 'I', PALA.position.clone().add(V3(0, .4, 0)), 1, 'agarre'); } return; }
    /* P7 · Kwame dibuja el puente en el tablero */
    if (t < tExp - .05) { escribe(t); enCabina(t); P3D.mirarA(AB, cab(KW), .5); return; }
    /* P8 · Abigail levanta una ceja */
    if (t < tO[0] - .05) { enCabina(t); P3D.mirarA(AB, cab(KW), .8); pon(KW, KX + .2, KZ, PI / 2 + .3, CY); act(KW, t, ['de_pie', t]); P3D.mirarA(KW, cab(AB), .7); return; }
    /* P9–P11 · el velero espera; el autobús en la rampa; las gaviotas */
    if (t < tS1 - .05) return;
    /* P12–P14 · los pasos: la hoja como triángulo rectángulo, las dos hojas y el hueco */
    if (t < tPue - .05) return;
    /* P15 · TURNO: con θ = 60° cada hoja cubre 15 m y el paso es de 30; cerrado, la separación es 0 */
    if (t < tPer - .05) { const k = U(t15 - .2, t15 + .3, t) * (1 - U(tCerr, tCerr + .4, t)); EP(7, '60°', -25, DY + 4.5, 0, '#c8102e', U(tEj + 1.6, tEj + 2.0, t) * (1 - U(tCerr, tCerr + .4, t)), 5); EP(8, '15 m', -22.5, DY - 3.5, 5.5, '#2f6fb0', k, 5); EP(9, '15 m', 22.5, DY - 3.5, 5.5, '#2f6fb0', k, 5); EP(10, '30 m', 0, DY - 3.5, 5.5, '#2f8a4a', U(tPa30 - .2, tPa30 + .3, t) * (1 - U(tCerr, tCerr + .4, t)), 6); EP(2, '0 m', 0, DY + 4, 5.5, '#c8102e', U(tToc - .3, tToc + .2, t), 5); return; }
    /* P16 · HUMOR: Kwame escribe su fórmula, seguro */
    if (t < t20 - .05) { escribe(t); enCabina(t); P3D.mirarA(AB, cab(KW), .6); return; }
    /* P17 · las hojas apenas en 20° */
    if (t < tSen - .05) return;
    /* P18 · Kwame le hace señas al velero con la bandera verde */
    if (t < tMen4 - .05) { pon(KW, CX1 - .55, KZ - 1.2, PI / 2, CY); act(KW, t, ['de_pie', t]); man(KW, 'D', cab(KW).addScaledVector(fre(KW), .5).add(V3(0, .45 + .2 * Math.sin(t * 9), .25 * Math.sin(t * 9))), 1, 'agarre'); BAND.visible = true; BAND.position.copy(mh(KW, 'D')); BAND.rotation.set(.4 * Math.sin(t * 9), 0, -.3); man(KW, 'I', cab(KW).addScaledVector(fre(KW), .4).addScaledVector(der(KW), -.3).add(V3(0, .1, 0)), 1, 'abierta'); P3D.mirarA(KW, W(0, 4, -40), .8); enCabina(t); P3D.mirarA(AB, W(0, 12, 0), .6); return; }
    /* P19–P20 · el velero avanza hacia el hueco; el capitán frena en seco y pita tres veces */
    if (t < tMic - .05) { if (t > tFre - .2) { const k = U(tFre - .2, tFre + .3, t); man(CP, 'D', cab(CP).add(V3(.15, .3, .1)), k, 'agarre'); } return; }
    /* P21 · Abigail toma el micrófono */
    if (t < tResp - .05) { enCabina(t, 'mic'); man(AB, 'D', MIC.position.clone().add(V3(0, .36, 0)), 1, 'agarre'); man(AB, 'I', junto(AB, .25, -.2, -.45), 1, 'relajada'); P3D.mirarA(AB, camPos(), .5); pon(KW, KX + .4, KZ - .4, PI / 2 + .2, CY); act(KW, t, ['de_pie', t]); P3D.mirarA(KW, cab(AB), .8); return; }
    /* P22–P24 · las hojas suben del todo; el velero pasa; en la cabina, Kwame avergonzado y Abigail con su té */
    if (t > tDc - .05 && t < tOut - .05) { enCabina(t); P3D.mirarA(AB, cab(KW), .6); pon(KW, KX + .4, KZ - .4, PI / 2 + .2, CY); act(KW, t, ['de_pie', t]); man(KW, 'D', cab(KW).addScaledVector(fre(KW), .1).add(V3(0, .02, 0)), 1, 'abierta'); P3D.mirarA(KW, W(0, 4, 0), .6); }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pN = planoDe('S', 'nub', { m: 30, z: 0 }), pC = planoDe('S', 'cab', { m: 4, x: -39, z: -12, near: .05 }), pS = planoDe('S', 'sol', { m: 30, z: 0 });
  PLANOS = [
    pN(0, [-20, 18, -60], [0, 12, 0], 46, [-14, 14, -48], [0, 12, 0], 46, { x: 0, z: -10, m: 40 }),
    pN(tLon - .05, [-20, 18, -60], [0, 12, 0], 46, [-14, 14, -48], [0, 12, 0], 46, { x: 0, z: -10, m: 40 }),
    pN(tVel - .05, [32, 8, -60], [0, 10, -84], 44, [30, 8, -58], [0, 10, -72], 44, { x: 0, z: -70, m: 20 }),
    pC(tAbi - .05, [CX1 - .3, CY + 1.6, AZ - 1.6], [AX, CY + 1.4, AZ], 40, [CX1 - .3, CY + 1.6, AZ - 1.3], [AX, CY + 1.45, AZ], 38),
    pN(tHoj - .05, [-10, 42, -42], [0, 8, 0], 44, [0, 44, -32], [0, 8, 0], 44, { x: 0, z: 0, m: 40 }),
    pN(tCer - .05, [6, 10.5, -14], [0, 8.3, 0], 42, [4, 9.8, -12], [0, 8.3, 0], 42, { x: 0, z: 0, m: 10 }),
    pN(tAbr - .05, [-22, 12, 62], [0, 13, 0], 46, [-16, 12, 58], [0, 14, 0], 46, { x: 0, z: 0, m: 40 }),
    pC(tKwa - .05, [-38.3, CY + 1.65, KZ + 1.9], [KX - .4, CY + 1.5, KZ], 40, [-38.5, CY + 1.65, KZ + 1.6], [KX - .4, CY + 1.5, KZ], 38),
    pC(tExp - .05, [CX1 - .3, CY + 1.62, AZ - .9], [AX, CY + 1.55, AZ], 32, [CX1 - .32, CY + 1.62, AZ - .8], [AX, CY + 1.55, AZ], 30),
    pN(tO[0] - .05, [30, 8, -66], [0, 9, -44], 42, [28, 8, -64], [0, 9, -44], 42, { x: 0, z: -44, m: 20 }),
    pN(tO[2] - .05, [-58, DY + 2.6, 4], [-44, DY + 2.2, -2.4], 40, [-57, DY + 2.7, 3.5], [-44, DY + 2.2, -2.4], 40, { x: -46, z: 0, m: 10 }),
    pN(tO[3] - .05, [10, 3, -24], [0, 14, 0], 50, [9, 3, -22], [0, 15, 0], 50, { x: 0, z: 0, m: 20 }),
    pN(tS1 - .05, [-15, 11, 46], [-15, 14, 0], 42, [-14, 11, 44], [-15, 14, 0], 42, { x: -15, z: 0, m: 30 }),
    pN(tS2 - .05, [0, 12, 72], [0, 14, 0], 46, [0, 13, 68], [0, 14, 0], 46, { x: 0, z: 0, m: 40 }),
    pN(tS3 - .05, [0, 9.5, -32], [0, 12, 0], 52, [0, 9.5, -28], [0, 12, 0], 52, { x: 0, z: 0, m: 36 }),
    pN(tPue - .05, [0, 15, 64], [0, 14, 0], 50, [0, 14, 60], [0, 13, 0], 50, { x: 0, z: 0, m: 40 }),
    pC(tPer - .05, [-38.3, CY + 1.65, KZ + 1.9], [KX - .4, CY + 1.5, KZ], 40, [-38.5, CY + 1.65, KZ + 1.6], [KX - .4, CY + 1.5, KZ], 38),
    pN(t20 - .05, [-6, 10, -30], [0, 12, 0], 48, [-5, 10, -27], [0, 12, 0], 48, { x: 0, z: 0, m: 30 }),
    pN(tSen - .05, [-34.0, CY + 1.9, -16.6], [-36.6, CY + 1.7, KZ - 1.2], 38, [-34.2, CY + 1.9, -16.2], [-36.6, CY + 1.7, KZ - 1.2], 36, { x: -37, z: -12, m: 6 }),
    pN(tMen4 - .05, [3, 6, -44], [0, 12, 0], 46, [2.5, 6, -38], [0, 12, 0], 46, { x: 0, z: -20, m: 24 }),
    pN(tFre - .05, [4.2, 4.4, -17.8], [0, 2.8, -21.2], 38, [3.9, 4.3, -18.2], [0, 2.8, -21.2], 36, { x: 0, z: -20, m: 8 }),
    pC(tMic - .05, [CX1 - .3, CY + 1.62, AZ - 1.1], [AX, CY + 1.55, AZ], 36, [CX1 - .32, CY + 1.62, AZ - .95], [AX, CY + 1.55, AZ], 34),
    pS(tResp - .05, [14, 9, 54], [0, 13, -6], 46, [12, 10, 50], [0, 14, -6], 46, { x: 0, z: 0, m: 40 }),
    pS(tDb - .05, [8, 2.2, 16], [0, 16, 0], 50, [7, 2.4, 14], [0, 17, 0], 50, { x: 0, z: 0, m: 30 }),
    pC(tDc - .05, [CX1 - .3, CY + 1.65, AZ - 1.8], [-39.0, CY + 1.45, KZ - .2], 42, [CX1 - .3, CY + 1.65, AZ - 1.6], [-39.0, CY + 1.45, KZ - .2], 40),
    pS(tOut - .05, [16, 10, 72], [0, 13, 0], 46, [26, 24, 96], [0, 12, 0], 48, { x: 0, z: 20, m: 50 })];
  /* portada: el velero frena frente al hueco de 20°; el capitán pita */
  fotoPortada = P.foto(() => { const tt = tPit + .5; dibujar(tt); dibujar(tt); P.cam.position.set(4, 6, -40); P.cam.lookAt(0, 11, -4); P.cam.fov = P.fovAncho(46); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
