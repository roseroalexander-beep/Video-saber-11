  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    ev: { cuerpo: 'h', piel: 'oscura', pelo: '#2a2a2a', peinado: 'corto', barba: 'pelo', gafas: '#141414', arrugas: .45, semilla: 111, ropa: { sup: { tipo: 'camisa', color: '#e8e2d4', manga: 'remangada', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#3a3a4a' }, pies: { color: '#2a2020' }, extra: { delantal: '#1e3a6a' } } },
    pr: { cuerpo: 'm', piel: 'triguena', pelo: '#3a2416', peinado: 'cola', semilla: 114, ropa: { sup: { tipo: 'blusa', color: '#e8705a', manga: 'corta' }, inf: { tipo: 'jean', color: '#3a4a64' }, pies: { tipo: 'tenis', color: '#f2efe8' }, extra: { carne: '#1e3a6a' } } },
    mi: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'trenza', semilla: 117, ropa: { sup: { tipo: 'blusa', color: '#7ab8e0', manga: 'corta' }, inf: { tipo: 'falda', color: '#2a4a8a', largo: .55 }, pies: { tipo: 'tenis', color: '#ffffff' } } },
    ma: { cuerpo: 'm', piel: 'morena', pelo: '#2a1a10', peinado: 'largo', arrugas: .3, semilla: 120, ropa: { sup: { tipo: 'chaqueta', color: '#c84a5a', interior: { color: '#f2ece0' } }, inf: { tipo: 'pantalon', color: '#2a2a3a' }, pies: { color: '#2a2020' } } } }, P), { ev: EV, pr: PR, mi: MI, ma: MA } = R; ACT.push(EV, PR, MI, MA);
  MI._e0 = .72;
  EV.gestos = [[-2, 15.1, 'neutro'], [15.1, 20.2, 'alegria'], [20.2, 105.2, 'neutro'], [105.2, 999, 'alegria']];
  PR.gestos = [[-2, 8.2, 'concentracion'], [8.2, 87.7, 'neutro'], [87.7, 94.4, 'alegria'], [94.4, 100.4, 'concentracion'], [100.4, 106.7, 'preocupacion'], [106.7, 112.5, 'sorpresa'], [112.5, 999, 'alegria']];
  MI.gestos = [[-2, 117.1, 'neutro'], [117.1, 999, 'alegria']]; MA.gestos = [[-2, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; }, TODOS = [EV, PR, MI, MA];
  const sost = (p, o, f = .32, y = -.45, l = 'D', d = .16) => { o.visible = true; o.position.copy(junto(p, f, l === 'D' ? d : -d, y)); o.rotation.set(0, p.raiz.rotation.y, 0); man(p, l, junto(p, f - .03, l === 'D' ? d : -d, y - .05), 1, 'agarre'); };
  const ciego = (p, k = .5) => P3D.mirarA(p, cab(p).addScaledVector(fre(p), 2).add(V3(0, .25, 0)), k);   // Evelio no mira lo que toca: la cabeza va al frente y un poco arriba
  /* ---------------------------- la calle ---------------------------- */
  ESCENA.E = t => { TODOS.forEach(fuera); for (let i = 0; i < 220; i++) { const u = (t * (1.6 + .4 * hT(i)) + hT(i * 3)) % 1, x = -12 + 24 * hT(i * 7), z = -1.5 + 11 * hT(i * 11); LLU.pon(O.E + x, 7 * (1 - u), z, .9 + .4 * hT(i), 0, '#dce8f4'); }
    if (t > 130) { camina(MA, t, 131.0, [-.6, -4.2], [2.2, .6], 'andar_mujer', .9); camina(MI, t, 131.2, [.2, -4.4], [3.0, .4], 'caminar', .95); MI.raiz.scale.setScalar(.72); PAR.visible = t > 132.3; PAR.position.copy(cab(MA).add(V3(0, -.35, 0))); man(MA, 'D', cab(MA).add(V3(.05, -.25, .15)), 1, 'agarre'); sost(MI, PAG, .26, -.35); PAG.rotation.set(-PI / 2 + .3, MI.raiz.rotation.y, 0); } };
  /* ---------------------------- la imprenta ---------------------------- */
  ESCENA.I = t0 => { const g = t0 < tLug - .05, t = g ? 95.0 + t0 * .62 : t0; TODOS.forEach(fuera); pVid(t); REL.hora(14 * 60 + 120 * cl((t - 10) / 104));
    const imprime = (t > 11 && t < 16.4) || (t > tS2 && t < tS3) || (t > tMaq && t < tMic2 + 1); PUN.forEach((p, k) => { let up = 0; if (imprime) up = hT(Math.floor(t * 6) * 7 + k) > .5 ? 1 : 0; if (t > tS1 && t < tS2 && !g) up = k === 0 ? (t > tCon - .1 && t < tSinp - .05 ? 1 : 0) : 0; p.position.y = 1.32 + .05 * up; p.material.emissive && p.material.emissive.set(t > tS1 && t < tS2 && k === 0 && !g ? '#ffcf70' : '#000000'); p.material.emissiveIntensity = t > tSol && t < tS2 && k === 0 && !g ? .5 : 0; });
    PZ.forEach((p, k) => p.visible = (t > tRev - .2 && k < Math.min(63, Math.floor((t - tRev + .3) * 30))) || t > 999);
    ETQ.forEach(e => e.m.visible = false);
    /* --- gancho y 94–112: la pieza 64 a contraluz, la lupa, la llamada, la risa de Evelio --- */
    if (t > tUlt - .1 && t < tMaq - .1) { const conE = t > tEst - 1.6; pon(PR, -5.15, .4, t < tRec ? -PI / 2 + .15 : PI / 2 - .35, 0);
      if (t < tRec) { act(PR, t, ['de_pie', t]); const pp = t < tLuz ? junto(PR, .32, .12, -.3) : cab(PR).addScaledVector(fre(PR), .32).add(V3(0, .12, 0)); P64.visible = true; P64.position.copy(pp); P64.rotation.set(PI / 2 * (t > tLuz ? 1 : 0), 0, 0); man(PR, 'D', pp.clone().add(V3(0, -.03, 0)), 1, 'agarre'); P3D.mirarA(PR, P64.position, .95); if (t > tLup) { LUP.visible = true; LUP.position.copy(P64.position).addScaledVector(V3().subVectors(cab(PR), P64.position).normalize(), .12); LUP.lookAt(cab(PR)); man(PR, 'I', LUP.position.clone().add(V3(0, -.09, 0)), 1, 'agarre'); } }
      else if (t < tCue2) { act(PR, t, ['telefono', t - tRec]); TEL.visible = true; TEL.position.copy(mh(PR, 'D')).add(V3(0, .05, 0)); TEL.lookAt(cab(PR)); P3D.mirarA(PR, conE ? cab(EV) : W(-4.0, 1.6, 3.0), .7); if (t < tToc + .4) { P64.visible = true; P64.position.copy(mh(PR, 'I')).add(V3(0, .04, 0)); man(PR, 'I', junto(PR, .34, -.12, -.35), 1, 'agarre'); } }
      else { act(PR, t, ['telefono', (tCue2 - tRec) + (t - tCue2) * .3]); const k = U(tCue2, 111.8, t); TEL.visible = k < .98; TEL.position.copy(mh(PR, 'D')).add(V3(0, .05 - .2 * k, 0)); P3D.mirarA(PR, cab(EV), .6); }
      if (conE) { const a = [-2.6, 1.4], b = [-4.38, .52]; if (t < tEst) { camina(EV, t, tEst - 1.6, a, b, 'andar_lento', .9); } else { pon(EV, b[0], b[1], -PI / 2 - .2, 0); act(EV, t, [t > tRis ? 'reir_fuerte' : 'de_pie', t - tRis]); if (t > tEst && t < tRis) { const q = t < tToc + .4 ? mh(PR, 'I').add(V3(0, .04, 0)) : junto(EV, .3, .15, -.35); man(EV, 'D', q, U(tEst, tToc - .3, t), 'senalar'); } if (t > tToc + .4) { P64.visible = true; P64.position.copy(mh(EV, 'D')).add(V3(0, .03, 0)); man(EV, 'D', cab(EV).addScaledVector(fre(EV), .35).add(V3(.1, -.15, 0)), U(tToc + .4, tToc + 1.0, t) * (t < tEsp2 + 2.2 ? 1 : 0), 'agarre'); } ciego(EV, .4); } }
      return; }
    /* --- 11–16,4: sale la página y Evelio la lee con los dedos; 16,5–20: su cara --- */
    if (t < tMic) { pon(EV, XM, ZM + .78, PI - .45, 0); act(EV, t, ['de_pie', t]); const u = U(11.4, 12.8, t); PAG.visible = true; if (t < 12.9) { PAG.position.copy(W(XM, 1.36, ZM + .1 + .2 * u)); PAG.rotation.set(0, 0, 0); } else { const c = junto(EV, .32, 0, -.48); PAG.position.copy(c); PAG.rotation.set(.5, EV.raiz.rotation.y, 0); const s1 = Math.sin(t * 2.2) * .06; man(EV, 'D', c.clone().add(V3(.05 + s1, .03, 0)), 1, 'senalar'); man(EV, 'I', c.clone().add(V3(-.07 + s1, .03, .02)), 1, 'senalar'); } ciego(EV, .5); pon(PR, -3.4, 1.4, -PI / 2, 0); act(PR, t, ['oprimir', t]); return; }
    /* --- 20,3–25: el reloj; Priscila mira la hora --- */
    if (t < tFal) { pon(PR, -2.4, -2.6, PI * .95, 0); act(PR, t, ['mirar_alrededor', t]); P3D.mirarA(PR, W(-2.2, 2.9, -4.58), .9); pon(EV, 2.6, -.55, PI, 0); act(EV, t, ['de_pie', t]); ciego(EV); return; }
    /* --- 25–28,8: la bandeja vacía --- */
    if (t < tBra) { pon(PR, -3.25, 1.55, -PI * .75, 0); act(PR, t, ['explicar_calma', t]); P3D.mirarA(PR, W(-3.75, .8, 1.0), .8); return; }
    /* --- 28,8–34,7: Evelio lee los lomos; 34,8–40,3: Priscila en el computador --- */
    if (t < tPre) { if (t < tNo) { pon(EV, 5.15, .3, PI / 2, 0); act(EV, t, ['de_pie', t]); man(EV, 'D', W(5.62, 1.22, .3 + .5 * Math.sin((t - tBra) * .5)), 1, 'senalar'); ciego(EV, .6); } else { pon(PR, -3.4, 1.4, -PI / 2, 0); act(PR, t, ['oprimir', t]); P3D.mirarA(PR, W(-4.2, 1.0, 1.4), .9); pon(EV, 2.6, -.55, PI, 0); act(EV, t, ['de_pie', t]); ciego(EV); } return; }
    /* --- 40,3–53,7: lluvia; Priscila hace el pedido por teléfono; taller --- */
    if (t < tS1) { pon(PR, -3.3, 1.6, -PI / 2 + .3, 0); act(PR, t, [t > tOpc - .2 ? 'telefono' : 'oprimir', t - tOpc]); if (t > tOpc - .2) { TEL.visible = true; TEL.position.copy(mh(PR, 'D')).add(V3(0, .05, 0)); TEL.lookAt(cab(PR)); } P3D.mirarA(PR, W(-1.0, 1.6, 3.0), .5); pon(EV, XM, ZM + .78, PI, 0); act(EV, t, ['de_pie', t]); ciego(EV); return; }
    /* --- turno 55,2–61,5: un punzón sube (con punto) y baja (sin punto) --- */
    if (t < tS2) { pon(EV, XM - .35, ZM + .8, PI, 0); act(EV, t, ['de_pie', t]); man(EV, 'D', W(XM - .43, 1.4 + (t > tCon - .1 && t < tSinp ? .045 : 0), ZM + .16), U(tSol - .4, tSol + .3, t), 'senalar'); ciego(EV, .5);
      const p1 = W(XM - .45, 1.5, ZM + .05); ETQ[0].pon('1 posición', p1.x, p1.y, p1.z, '#1e2a40', U(tSol, tSol + .3, t) * (1 - U(tDos - .2, tDos, t)), .3); ETQ[1].pon('con punto', p1.x, p1.y, p1.z, '#2e8a4e', U(tCon - .1, tCon + .2, t) * (1 - U(tSinp - .1, tSinp, t)), .3); ETQ[2].pon('sin punto', p1.x, p1.y, p1.z, '#c8102e', U(tSinp, tSinp + .3, t), .3); return; }
    /* --- 61,6–73,6: la máquina imprime; 73,6–81: el dedo sobre el espacio entre palabras --- */
    if (t < tImp2) { if (t < tS3) { pon(EV, XM + .9, ZM + .7, PI * .8, 0); act(EV, t, ['de_pie', t]); ciego(EV); PAG.visible = true; PAG.position.copy(W(XM, 1.36, ZM + .1 + .25 * ((t * .3) % 1))); PAG.rotation.set(0, 0, 0); pon(PR, -1.0, -1.6, PI * .8, 0); act(PR, t, ['quieto_mujer', t]); P3D.mirarA(PR, W(XM, 1.3, ZM), .7); }
      else { pon(EV, 2.6, -.55, PI, 0); act(EV, t, ['de_pie', t]); PAG.visible = true; PAG.position.copy(W(2.3, .8, -1.2)); PAG.rotation.set(0, 0, 0); man(EV, 'D', W(2.3 + .05 * Math.sin(t * 1.4), .83, -1.15), 1, 'senalar'); ciego(EV, .4); } return; }
    /* --- 81–87,7: Evelio recorre los lomos de la repisa --- */
    if (t < tPri) { camina(EV, t, 81.2, [5.1, 1.6], [5.1, -1.4], 'andar_lento', .7); man(EV, 'D', W(5.62, 1.2, EV.raiz.position.z + .1), 1, 'senalar'); ciego(EV, .6); return; }
    /* --- 87,7–94,4: Priscila presume su pedido; llega la caja; revisa pieza por pieza --- */
    if (t < tUlt) { if (t < tCaj) { pon(PR, -3.3, 1.5, -PI / 2 + .5, 0); act(PR, t, [t > tPid ? 'pulgar' : 'explicar_manos', t]); P3D.mirarA(PR, W(-1.5, 1.6, 2.8), .6); }
      else if (t < tRev - .1) { camina(PR, t, tCaj - .2, [-1.0, 3.6], [-3.25, 1.2], 'cargar_caminar', 1.0); sost(PR, CAJ, .3, -.62); man(PR, 'I', junto(PR, .27, -.2, -.6), 1, 'agarre'); }
      else { pon(PR, -3.25, 1.05, -PI / 2, 0); act(PR, t, ['recoger', t]); CAJ.visible = true; CAJ.position.copy(W(-3.9, .92, 1.75)); P3D.mirarA(PR, W(-3.75, .8, 1.0), .8); }
      pon(EV, 2.6, -.55, PI, 0); act(EV, t, ['de_pie', t]); ciego(EV); return; }
    /* --- 112,6–119: arranca la máquina; Micaela lee su nombre --- */
    PZ.forEach(p => p.visible = true); CAJ.visible = true; CAJ.position.copy(W(-3.9, .92, 1.75));
    if (t < tMic2 - .2) { pon(EV, XM + .9, ZM + .7, PI * .8, 0); act(EV, t, ['de_pie', t]); ciego(EV); pon(PR, -.6, -2.0, PI * .85, 0); act(PR, t, ['aplaudir', t]); return; }
    { const ag = t > tResp + 1.5; pon(MI, 2.35, -.5, PI, 0); act(MI, t, ['de_pie', t]); PAG.visible = true; PAG.position.copy(W(2.3, .8, -1.2)); PAG.rotation.set(0, 0, 0); const pa = W(2.3 + .05 * Math.sin(t * 1.2), .83, -1.12); man(MI, 'D', pa, U(tDed2 - .4, tDed2 + .4, t), 'senalar'); man(MI, 'I', pa.clone().add(V3(-.08, 0, .02)), U(tDed2 - .4, tDed2 + .4, t), 'senalar'); P3D.mirarA(MI, cab(MI).addScaledVector(fre(MI), 2).add(V3(0, .1, 0)), .5);
      pon(EV, 3.05, -.45, PI * 1.15, 0); act(EV, t, [ag ? 'explicar_calma' : 'de_pie', t]); ciego(EV, .4); pon(MA, 1.6, .5, PI * .8, 0); act(MA, t, [t > tNom + .3 ? 'aplaudir' : 'quieto_mujer', t]); P3D.mirarA(MA, cab(MI), .8);
      if (t < tDb - .1) { pon(PR, .6, .2, PI * .7, 0); act(PR, t, [t > tNom + .3 ? 'aplaudir' : 'quieto_mujer', t]); P3D.mirarA(PR, cab(MI), .7); } else { pon(PR, -3.25, 1.05, -PI / 2, 0); act(PR, t, ['dejar', t]); P64.visible = t < tDb + 1.4; P64.position.copy(mh(PR, 'D')).add(V3(0, .02, 0)); P3D.mirarA(PR, W(-3.75, .8, 1.0), .8); } }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pE = planoDe('E', 'calle', { m: 6, z: 0 }), pI = planoDe('I', 'taller', { m: 6, z: 0 }), pT = planoDe('I', 'tur', { m: 6, z: 0 });
  PLANOS = [
    pI(0, [-5.8, 1.6, -.25], [-5.1, 1.6, .5], 48, [-5.78, 1.6, -.2], [-5.1, 1.6, .5], 46, { x: -5, cara: 1 }),
    pE(tLug - .06, [3.0, 1.7, 6.5], [0, 2.7, -3.0], 56, [1.5, 2.2, 6.2], [0, 2.9, -3.0], 56, { x: 0 }),
    pI(tImp - .06, [1.55, 1.55, -3.2], [.35, 1.3, -2.85], 50, [1.4, 1.55, -3.1], [.35, 1.3, -2.85], 48, { x: 0, cara: 1 }),
    pI(tCie - .06, [1.05, 1.62, -3.15], [.42, 1.58, -2.9], 42, [.98, 1.62, -3.12], [.42, 1.58, -2.9], 40, { x: 0, cara: 1 }),
    pI(tMic - .06, [-2.2, 2.75, -3.5], [-2.2, 2.9, -4.58], 44, [-2.2, 2.78, -3.75], [-2.2, 2.9, -4.58], 42, { x: -2 }),
    pI(tFal - .06, [-4.6, 1.55, .0], [-3.55, 1.2, 1.2], 52, [-4.55, 1.55, .1], [-3.55, 1.2, 1.2], 50, { x: -4, cara: 1 }),
    pI(tBra - .06, [4.95, 1.55, 2.1], [5.2, 1.4, .1], 50, [4.85, 1.55, 1.9], [5.2, 1.4, .1], 48, { x: 5, cara: 1 }),
    pI(tNo - .06, [-2.5, 1.6, 2.5], [-3.9, 1.15, 1.3], 50, [-2.7, 1.6, 2.6], [-3.9, 1.15, 1.3], 48, { x: -3, cara: 1 }),
    pI(tPre - .06, [-4.5, 1.85, -.5], [-6.0, 1.9, .2], 52, [-4.7, 1.85, -.3], [-6.0, 1.9, .2], 50, { x: -5 }),
    pI(tOpc - .06, [-2.4, 1.65, 2.7], [-3.4, 1.5, 1.5], 46, [-2.5, 1.65, 2.6], [-3.4, 1.5, 1.5], 44, { x: -3, cara: 1 }),
    pI(tO[2] - .06, [4.6, 3.2, 3.8], [-1.5, 1.0, -2.0], 58, [4.2, 3.0, 3.6], [-1.8, 1.0, -2.2], 58, { x: 0 }),
    pI(tP0 - .02, [4.2, 3.0, 3.6], [-1.8, 1.0, -2.2], 58, [4.2, 3.0, 3.6], [-1.8, 1.0, -2.2], 58, { x: 0 }),
    pT(tS1 - .06, [XM - .95, 1.58, ZM + .4], [XM - .42, 1.33, ZM + .19], 40, [XM - .9, 1.55, ZM + .45], [XM - .42, 1.33, ZM + .19], 38, { x: 0 }),
    pI(tS2 - .06, [2.5, 1.6, -3.95], [.9, 1.35, -3.1], 54, [2.4, 1.6, -3.85], [.8, 1.35, -3.1], 52, { x: 1, cara: 1 }),
    pI(tS3 - .06, [2.3, 1.45, -2.05], [2.4, 1.15, -.7], 50, [2.25, 1.45, -2.0], [2.4, 1.15, -.7], 48, { x: 2, cara: 1 }),
    pI(tImp2 - .06, [3.4, 1.7, 2.4], [5.5, 1.2, -.3], 54, [3.6, 1.7, 2.0], [5.5, 1.2, -.6], 52, { x: 5, cara: 1 }),
    pI(tPri - .06, [-4.5, 1.6, 2.7], [-3.3, 1.45, 1.5], 48, [-4.4, 1.6, 2.6], [-3.3, 1.45, 1.5], 46, { x: -3, cara: 1 }),
    pI(tCaj - .06, [-4.6, 1.75, .1], [-2.5, 1.2, 2.4], 54, [-4.5, 1.75, .2], [-2.8, 1.2, 2.2], 52, { x: -3, cara: 1 }),
    pI(tUlt - .06, [-5.8, 1.6, -.25], [-5.1, 1.6, .5], 48, [-5.78, 1.6, -.2], [-5.1, 1.6, .5], 46, { x: -5, cara: 1 }),
    pI(SLO[0], [-5.66, 1.63, .02], [-5.12, 1.6, .42], 40, [-5.64, 1.63, .05], [-5.12, 1.6, .42], 38, { x: -5, cara: 1 }),
    pI(tRec - .06, [-4.7, 1.62, 2.2], [-4.6, 1.45, .45], 50, [-4.8, 1.62, 2.1], [-4.6, 1.45, .45], 48, { x: -5, cara: 1 }),
    pI(tToc - .06, [-4.75, 1.55, 1.6], [-4.75, 1.4, .45], 44, [-4.7, 1.55, 1.55], [-4.75, 1.4, .45], 42, { x: -5, cara: 1 }),
    pI(tCue2 - .06, [-4.3, 1.58, .85], [-5.1, 1.55, .4], 44, [-4.35, 1.58, .8], [-5.1, 1.55, .4], 42, { x: -5, cara: 1 }),
    pI(tMaq - .06, [1.3, 1.45, -2.5], [.4, 1.2, -3.5], 50, [1.1, 1.45, -2.6], [.4, 1.2, -3.5], 48, { x: 0 }),
    pI(tMic2 - .06, [2.5, 1.3, -2.25], [2.4, 1.0, -.4], 50, [2.3, 1.3, -2.2], [2.4, 1.0, -.4], 48, { x: 2, cara: 1 }),
    pI(tNom - .06, [2.42, 1.05, -1.8], [2.36, 1.02, -.45], 40, [2.45, 1.05, -1.75], [2.36, 1.02, -.45], 38, { x: 2, cara: 1 }),
    pI(tResp - .06, [3.3, 1.7, -2.7], [1.6, 1.25, .1], 56, [3.1, 1.7, -2.6], [1.6, 1.25, .1], 54, { x: 2, cara: 1 }),
    pI(tDb - .06, [-3.0, 1.45, .3], [-3.75, .85, 1.0], 44, [-3.05, 1.45, .35], [-3.75, .85, 1.0], 42, { x: -3, cara: 1 }),
    pE(tDd - .06, [6.0, 1.6, 6.0], [1.0, 1.1, -.6], 52, [5.5, 1.7, 5.6], [1.6, 1.1, -.2], 52, { x: 2 }),
    pE(tOut - .06, [0, 1.8, 10.0], [0, 3.0, -2.4], 54, [0, 6.0, 13.0], [0, 5.0, -2.4], 56, { x: 0 }),
    pE(141.5, [4.0, 4.0, 14.0], [0, 5.0, -4.0], 58, [6.0, 5.5, 15.0], [0, 6.0, -4.0], 58, { x: 0 })];
  fotoPortada = P.foto(() => { dibujar(98.6); dibujar(98.6); P.cam.position.copy(W(-4.7, 1.62, .8)); P.cam.lookAt(W(-5.12, 1.55, .38)); P.cam.fov = P.fovAncho(40); P.cam.updateProjectionMatrix(); return 98.6; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
