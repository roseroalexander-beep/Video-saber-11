  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    eu: { cuerpo: 'm', piel: 'triguena', pelo: '#d8d0c6', peinado: 'trenza', arrugas: .85, semilla: 121, ropa: { sup: { tipo: 'camisa', color: '#e8d8b0', manga: 'remangada', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#4a5a3a' }, pies: { tipo: 'botas', color: '#3a2a1a' }, cabeza: { tipo: 'aguadeno', color: '#e6dcc0', cinta: '#3a2a1a' } } },
    no: { cuerpo: 'h', piel: 'clara', pelo: '#5a3a22', peinado: 'corto', gafas: '#2a2a2a', semilla: 124, ropa: { sup: { tipo: 'camisa', color: '#7ab0d8', manga: 'larga', cuello: 'camisa', dentro: true }, inf: { tipo: 'pantalon', color: '#3a3a4a' }, pies: { color: '#2a2020' } } },
    co: { cuerpo: 'h', piel: 'media', pelo: '#2a2a2a', peinado: 'corto', barba: 'pelo', arrugas: .5, semilla: 127, ropa: { sup: { tipo: 'chaqueta', color: '#3a4a6a', interior: { color: '#f2ece0' } }, inf: { tipo: 'jean', color: '#3a4a64' }, pies: { color: '#3a2418' } } } }, P), { eu: EU, no: NO, co: CO } = R; ACT.push(EU, NO, CO);
  EU.gestos = [[-2, 13.2, 'neutro'], [13.2, 21.8, 'concentracion'], [21.8, 94.3, 'neutro'], [94.3, 108.9, 'preocupacion'], [108.9, 999, 'alegria']];
  NO.gestos = [[-2, 6.2, 'neutro'], [6.2, 97.2, 'alegria'], [97.2, 116.4, 'neutro'], [116.4, 999, 'alegria']];
  CO.gestos = [[-2, 6.2, 'sorpresa'], [6.2, 102.9, 'neutro'], [102.9, 108.9, 'sorpresa'], [108.9, 999, 'alegria']];
  NO.habla = [[0, 6.2], [84.1, 90.2], [100.15, 107.84]];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; }, TODOS = [EU, NO, CO];
  const sost = (p, o, f = .32, y = -.45, l = 'D', d = .16) => { o.visible = true; o.position.copy(junto(p, f, l === 'D' ? d : -d, y)); o.rotation.set(0, p.raiz.rotation.y, 0); man(p, l, junto(p, f - .03, l === 'D' ? d : -d, y - .05), 1, 'agarre'); };
  const PN = [1.35, .4], PC = [-.95, .4], PE = [.15, -.35], PN2 = [.75, 1.2], PC2 = [-.15, 1.2];   // Norberto, comprador y Eulalia en la mesa
  const nariz = p => cab(p).addScaledVector(fre(p), .17).add(V3(0, -.005, 0)), ojoCO = () => cab(CO).add(V3(0, .3, 0));
  const abejas = (t, cx, cz, n = 140, r = 6) => { for (let i = 0; i < n; i++) { const a = t * (1.5 + hT(i)) + hT(i * 3) * 6.28, c = Math.floor(hT(i * 5) * 3), [x0, z0] = i < 40 ? [MESA[0], MESA[1]] : CEN[c], rr = (i < 40 ? 1.6 : 2.4) * (.5 + .5 * hT(i * 7)); ABP.pon(O.A + x0 + rr * Math.cos(a) + .3 * Math.sin(t * 9 + i), .7 + 1.2 * hT(i * 11) + .25 * Math.sin(t * 3 + i), z0 + rr * Math.sin(a * 1.3) + .3 * Math.cos(t * 8 + i), 1, 0, '#f2b020'); } };
  /* ---------------------------- la montaña ---------------------------- */
  ESCENA.A = t0 => { const g = t0 < tLug - .05, t = g ? 103.4 + t0 * .9 : t0; TODOS.forEach(fuera); abejas(t);
    CON.visible = true; CON.position.copy(W(MESA[0] - .05, .815, MESA[1] + .15)); CON.rotation.set(0, .1, 0); ESF.visible = true; ESF.position.copy(W(MESA[0] + .17, .82, MESA[1] + .2)); ESF.rotation.set(0, .6, 0);
    /* --- 0–6,2 y 100–116: la abeja en la nariz; Eulalia tacha y el comprador firma --- */
    if (t > tExp - .2 && t < tResp - .1) { pon(NO, ...PN2, -PI / 2, 0); act(NO, t, [t < tSig ? 'hablar_gestos' : 'explicar_calma', t]); P3D.mirarA(NO, ojoCO(), .8); pon(CO, ...PC2, PI / 2, 0); act(CO, t, [t > tFir - .6 && t < tFir + 1.4 ? 'recoger' : 'de_pie', t]); P3D.mirarA(CO, t > tAbj ? nariz(NO) : cab(NO), .9);
      if (t > tAbj - .8) { ABN.visible = true; ABN.scale.setScalar(3.0); const u = U(tAbj - .8, tNar, t), p0 = W(MESA[0] + .9, 1.9, MESA[1] - .6), p1 = nariz(NO); ABN.position.copy(p0.lerp(p1, u)).add(V3(.03 * Math.sin(t * 30) * (1 - u), .02 * Math.sin(t * 23) * (1 - u), 0)); ABN.rotation.set(0, -PI / 2 + .3 * Math.sin(t * 2), 0); }
      if (t > tTac - 1.2) { pon(EU, ...PE, 0, 0); act(EU, t, [t > tTac - .2 && t < tFir ? 'recoger' : 'quieto_mujer', t]); P3D.mirarA(EU, W(MESA[0] - .1, .82, MESA[1]), .8); if (t > tTac - .2 && t < tEsc + 1) { ESF.position.copy(mh(EU, 'D')).add(V3(0, -.02, 0)); man(EU, 'D', W(MESA[0] - .01 + .05 * Math.sin(t * 9), .86, MESA[1] + .12), 1, 'agarre'); } if (t > tTac) { TAC.visible = true; TAC.position.copy(W(MESA[0] - .05, .818, MESA[1] + .12)); } }
      if (t > tFir - .6 && t < tFir + 1.4) { ESF.position.copy(mh(CO, 'D')).add(V3(0, -.02, 0)); man(CO, 'D', W(MESA[0] - .1 + .06 * Math.sin(t * 7), .86, MESA[1] + .25), 1, 'agarre'); }
      return; }
    /* --- 6,2–8,4: la montaña; 8,4–13,2: el comprador sube por el camino --- */
    if (t < tEul) { camina(CO, t, 7.0, [10.8, 16.9], [3.2, 2.9], 'caminar', 1.0); sost(CO, CON, .1, -.5, 'I', .22); CON.rotation.set(PI / 2, CO.raiz.rotation.y, 0); pon(NO, ...PN, -PI / 2 + .6, 0); act(NO, t, ['de_pie', t]); P3D.mirarA(NO, cab(CO), .5); pon(EU, -4.2, -3.0, PI * .9, 0); act(EU, t, ['recoger', t]); return; }
    /* --- 13,3–21,8: Eulalia entre sus colmenas con el ahumador --- */
    if (t < tAso) { pon(EU, -3.3, -3.5, PI * .85, 0); act(EU, t, [t > tEnt ? 'mirar_alrededor' : 'recoger', t]); sost(EU, AHU, .3, -.75, 'I', .2); P3D.mirarA(EU, t > tEnt ? W(1.2, 1.6, 1.0) : W(-3.8, .7, -4.6), .7); pon(CO, 3.0, 2.6, -PI * .7, 0); act(CO, t, ['esperar_mayor', t]); pon(NO, ...PN, -PI / 2 + .3, 0); act(NO, t, ['explicar_manos', t]); P3D.mirarA(NO, cab(CO), .6); return; }
    /* --- 21,8–35,9: los tres apiarios (Eulalia los recorre) --- */
    if (t < tPre) { const k = t < tLom ? 0 : t < tRio ? 1 : 2, [cx, cz] = CEN[k]; pon(EU, cx + 1.6, cz + 2.0, PI * .8, 0); act(EU, t, ['recoger', t]); sost(EU, AHU, .3, -.75, 'I', .2); P3D.mirarA(EU, W(cx, .7, cz), .6); return; }
    /* --- 36–49: Norberto en la mesa con la calculadora; llega el comprador --- */
    if (t < tP1) { if (t < 44) { pon(NO, ...PN, -PI / 2 + .2, 0); act(NO, t, ['oprimir', t]); P3D.mirarA(NO, W(MESA[0] + .3, .8, MESA[1]), .7); camina(CO, t, 38.5, [3.2, 2.9], [.0, 1.9], 'caminar', .9); } else { pon(NO, ...PN2, -PI / 2, 0); act(NO, t, ['apreton', t - 44]); P3D.mirarA(NO, ojoCO(), .7); pon(CO, ...PC2, PI / 2, 0); act(CO, t, ['apreton', t - 44]); } return; }
    /* --- turno 62,5–67,6: vista aérea de los tres apiarios (en otra parte del código: rótulos) --- */
    if (t > tS2 - .1 && t < tS3) { ETQ.forEach(e => e.m.visible = false); const L = [['10 colmenas', 0, tC1], ['20 colmenas', 1, tC2], ['30 colmenas', 2, tC3]]; L.forEach(([tx, k, a], i) => { const p = W(CEN[k][0], 2.4, CEN[k][1]); ETQ[i].pon(tx, p.x, p.y + 1.6, p.z, '#c88a10', U(a - .2, a + .2, t) * (1 - U(t60 - .1, t60 + .2, t)), 9); }); const p = W(-4, 5.0, -8.5); ETQ[3].pon('60 colmenas', p.x, p.y, p.z, '#23301c', U(t60 - .1, t60 + .2, t), 11); pon(EU, -.4, -2.0, PI, 0); act(EU, t, ['mirar_alrededor', t]); return; }
    ETQ.forEach(e => e.m.visible = false);
    /* --- 74,9–80,4: El Río (muchas colmenas, poca miel por colmena) --- */
    if (t > tMon - .1 && t < tNor) { pon(EU, CEN[2][0] - 2.5, CEN[2][1] + 3.0, PI * .7, 0); act(EU, t, ['senalar', t]); P3D.mirarA(EU, W(CEN[2][0], .7, CEN[2][1]), .7); return; }
    /* --- 80,5–100: Norberto ya cerró el trato; explica su cuenta (cámara lenta) --- */
    if (t > tNor - .1 && t < tExp) { pon(NO, ...PN2, -PI / 2, 0); act(NO, t, [t < tSum ? 'apreton' : t < 91 ? 'hablar_gestos' : 'explicar_manos', t - tNor]); P3D.mirarA(NO, ojoCO(), .8); pon(CO, ...PC2, PI / 2, 0); act(CO, t, [t < tSum ? 'apreton' : 'de_pie', t - tNor]); P3D.mirarA(CO, cab(NO), .8); if (t > tFal) { ESF.position.copy(mh(CO, 'D')).add(V3(0, -.02, 0)); man(CO, 'D', W(MESA[0] - .1, .84, MESA[1] + .25), U(tFal, tEsf, t), 'agarre'); } return; }
    /* --- resto: la respuesta (los tres en la mesa, el comprador y Eulalia se dan la mano) --- */
    if (t >= tResp - .1) { pon(NO, 1.6, .9, -PI / 2 - .3, 0); act(NO, t, [t > 121 ? 'reir' : 'explicar_calma', t]); pon(CO, ...PC2, PI / 2, 0); act(CO, t, [t < 121.5 ? 'apreton' : 'conversar', t - tResp]); pon(EU, ...PN2, -PI / 2, 0); act(EU, t, [t < 121.5 ? 'apreton' : 'reir', t - tResp]); P3D.mirarA(CO, cab(EU), .7); P3D.mirarA(EU, cab(CO), .7); P3D.mirarA(NO, t > 121 ? cab(EU) : W(-1, 2.2, 0), .6); if (t < 121.0) { ABN.visible = true; const u = U(119.6, 121.0, t); ABN.position.copy(nariz(NO).lerp(W(MESA[0] + 1.8, 2.4, MESA[1] - 1.5), u)); } TAC.visible = true; TAC.position.copy(W(MESA[0] - .1, .818, MESA[1] - .03)); return; }
    /* paso 3 (68–75): Norberto le muestra el contrato al comprador */
    pon(NO, ...PN, -PI / 2, 0); act(NO, t, ['explicar_manos', t]); pon(CO, ...PC, PI / 2, 0); act(CO, t, ['de_pie', t]); P3D.mirarA(NO, cab(CO), .6); };
  /* ---------------------------- la bodega por dentro ---------------------------- */
  ESCENA.B = t => { TODOS.forEach(fuera); pon(EU, -.4, .2, PI, 0); act(EU, t, [t > tBod ? 'senalar' : 'recoger', t]); P3D.mirarA(EU, W(-.4, 1.0, -2.3), .7); if (t < tS2) { pon(NO, 1.0, .6, PI * .9, 0); act(NO, t, ['cargar_quieto', t]); } };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pA = planoDe('A', 'dia', { m: 6, z: 0 }), pB = planoDe('B', 'bod', { m: 6, z: 0 }), pT = planoDe('A', 'tur', { m: 6, z: 0 });
  PLANOS = [
    pA(0, [.0, 1.53, 1.8], [.75, 1.5, 1.2], 34, [.02, 1.53, 1.77], [.75, 1.5, 1.2], 32, { x: 1, cara: 1 }),
    pA(tLug - .06, [10, 4.5, 10], [-4, 1.0, -8], 58, [7, 6.0, 9], [-4, 1.0, -9], 58, { x: 0 }),
    pA(tAbe - .06, [3.4, 1.8, 6.5], [7.5, 1.4, 12.0], 52, [2.8, 1.7, 5.6], [5.0, 1.4, 7.0], 52, { x: 4, cara: 1 }),
    pA(tEul - .06, [-2.0, 1.5, -2.2], [-3.6, 1.35, -3.7], 48, [-2.2, 1.5, -2.0], [-3.6, 1.4, -3.7], 46, { x: -3, cara: 1 }),
    pA(tEnt - .06, [-2.4, 1.55, -1.6], [-3.5, 1.5, -3.6], 44, [-2.5, 1.55, -1.7], [-3.5, 1.5, -3.6], 42, { x: -3, cara: 1 }),
    pA(tAso - .06, [-1.0, 2.6, 1.8], [-3.8, .6, -4.8], 56, [-1.6, 2.4, 1.2], [-3.8, .6, -4.8], 54, { x: -3 }),
    pA(tLom - .06, [-8.5, 2.8, -4.0], [-12.5, .5, -9.5], 56, [-9.0, 2.6, -4.6], [-12.5, .5, -9.5], 56, { x: -12 }),
    pA(tRio - .06, [8.5, 2.6, -6.0], [4.0, .5, -11.6], 58, [7.6, 2.4, -6.6], [4.0, .5, -11.6], 58, { x: 4 }),
    pA(tPre - .06, [-.2, 1.6, 1.7], [1.2, 1.3, .4], 50, [-.1, 1.6, 1.6], [1.2, 1.3, .4], 48, { x: 1, cara: 1 }),
    pA(tOpc - .06, [-2.5, 1.7, 2.5], [.4, 1.2, .4], 54, [-2.2, 1.7, 2.2], [.4, 1.2, .4], 52, { x: 0, cara: 1 }),
    pA(tO[2] - .06, [.1, 1.25, -.75], [.15, .85, .45], 46, [.2, 1.25, -.7], [.15, .85, .45], 44, { x: 0 }),
    pA(tP0 - .02, [.2, 1.25, -.7], [.15, .85, .45], 44, [.2, 1.25, -.7], [.15, .85, .45], 44, { x: 0 }),
    pB(tS1 - .06, [1.8, 1.6, 2.2], [-.6, 1.0, -2.0], 54, [1.4, 1.6, 2.0], [-.8, 1.0, -2.0], 52, { x: 0, cara: 1 }),
    pT(tS2 - .06, [3, 16, 7], [-4, 0, -9], 58, [1, 18, 5], [-4, 0, -9], 58, { x: -4 }),
    pA(tS3 - .06, [-.6, 1.6, 2.2], [.6, 1.25, .4], 50, [-.4, 1.6, 2.0], [.6, 1.25, .4], 48, { x: 0, cara: 1 }),
    pA(tMon - .06, [-1.0, 2.2, -4.0], [4.0, .6, -11.6], 54, [-.4, 2.0, -4.6], [4.0, .6, -11.6], 52, { x: 3, cara: 1 }),
    pA(tNor - .06, [.3, 1.7, 3.4], [.3, 1.4, 1.1], 52, [.45, 1.7, 3.2], [.3, 1.4, 1.1], 50, { x: 0, cara: 1 }),
    pA(SLO[0], [-.05, 1.55, 1.85], [.75, 1.52, 1.2], 40, [-.02, 1.55, 1.82], [.75, 1.52, 1.2], 38, { x: 1, cara: 1 }),
    pA(t1440, [1.9, 1.65, 2.4], [.3, 1.4, 1.1], 50, [2.0, 1.65, 2.2], [.3, 1.4, 1.1], 48, { x: 0, cara: 1 }),
    pB(tBod - .06, [1.6, 1.55, 1.9], [-.6, 1.2, -2.0], 52, [1.4, 1.55, 1.7], [-.6, 1.2, -2.0], 50, { x: 0, cara: 1 }),
    pA(tFal - .06, [-.35, 1.2, .95], [.05, .82, .42], 44, [-.3, 1.15, .9], [.05, .82, .42], 42, { x: 0 }),
    pA(tExp - .06, [-.7, 1.65, 2.3], [.4, 1.45, 1.15], 50, [-.8, 1.65, 2.2], [.4, 1.45, 1.15], 48, { x: 0, cara: 1 }),
    pA(tNar - .3, [.0, 1.53, 1.8], [.75, 1.5, 1.2], 34, [.02, 1.53, 1.77], [.75, 1.5, 1.2], 32, { x: 1, cara: 1 }),
    pA(tTac - .06, [.3, 1.5, 2.1], [.15, 1.0, .1], 50, [.4, 1.5, 2.0], [.15, 1.0, .1], 48, { x: 0, cara: 1 }),
    pA(tAfa - .06, [.0, 1.53, 1.85], [.75, 1.5, 1.2], 34, [.03, 1.53, 1.82], [.75, 1.5, 1.2], 32, { x: 1, cara: 1 }),
    pA(tResp - .06, [.3, 1.75, 3.4], [.4, 1.35, 1.1], 54, [.1, 1.75, 3.2], [.4, 1.35, 1.1], 52, { x: 0, cara: 1 }),
    pA(tDc - .06, [3.0, 2.2, 3.0], [.0, 1.2, .0], 54, [2.6, 2.4, 3.2], [.0, 1.2, .0], 54, { x: 0 }),
    pA(tDd - .06, [-1.6, 1.6, -1.6], [.6, 1.4, .8], 52, [-1.8, 1.6, -1.4], [.6, 1.4, .8], 50, { x: 0, cara: 1 }),
    pA(tOut - .06, [6, 3, 8], [-2, 1, -4], 56, [10, 9, 14], [-4, 1, -8], 58, { x: 0 }),
    pA(138.0, [12, 10, 14], [-4, 1, -10], 58, [14, 12, 16], [-6, 2, -12], 58, { x: 0 })];
  fotoPortada = P.foto(() => { dibujar(105.0); dibujar(105.0); P.cam.position.copy(W(.0, 1.53, 1.8)); P.cam.lookAt(W(.75, 1.5, 1.2)); P.cam.fov = P.fovAncho(34); P.cam.updateProjectionMatrix(); return 105.0; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
