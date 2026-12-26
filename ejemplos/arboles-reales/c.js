  /* ---------------------------- reparto (Illinois, siglo XXI) ---------------------------- */
  const R = await P3D.reparto({
    ha: { cuerpo: 'm', piel: 'clara', pelo: 'castano', peinado: 'cola', arrugas: .25, semilla: 1001, ropa: { sup: { tipo: 'camisa', color: '#3a6ab0', manga: 'remangada', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#6a5a40' }, pies: { tipo: 'botas', color: '#5a3a1a' }, extra: { chaleco: '#b8a070' }, cabeza: { tipo: 'paja', color: '#d8c8a0', color2: '#2a3a2a' } } },
    lu: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'rizado', semilla: 1004, ropa: { sup: { tipo: 'blusa', color: '#f2c230' }, inf: { tipo: 'jean', color: '#3a5a9a' }, pies: { tipo: 'tenis', color: '#d8202e' }, extra: { mochila: '#7a3ab0' } } } }, P), { ha: HA, lu: LU } = R; ACT.push(HA, LU);
  HA.gestos = [[-2, tPre, 'concentracion'], [tPre, tLu, 'alegria'], [tLu, tRev, 'neutro'], [tRev, tResp, 'duda'], [tResp, tDc + 1, 'alegria'], [tDc + 1, tTru, 'risa'], [tTru, 999, 'alegria']];
  LU.gestos = [[-2, tJun, 'sorpresa'], [tJun, tLu, 'alegria'], [tLu, tRev, 'orgullo'], [tRev, tSil, 'sorpresa'], [tSil, tResp, 'tristeza'], [tResp, tDc + .3, 'risa'], [tDc + .3, tDc + 1.8, 'sorpresa'], [tDc + 1.8, 999, 'risa']];
  const camPos = () => P.cam.position.clone(), xS = z => 1.6 * Math.sin(z * .08), rT = h => .62 - .2 * h / 9 + .045;
  /* el tronco caído: asiento s a lo largo del eje; quien se sienta mira hacia la normal (+z) */
  const LA = [.88, -.48], LN = .5, asi = s => [-1.0 + LA[0] * s, -3.4 + LA[1] * s], sienta = (p, t, s) => { const [x, z] = asi(s); pon(p, x + .57 * Math.sin(LN), z + .57 * Math.cos(LN), LN, .78 - .52); act(p, t, ['sentado', 1.2]); };
  /* ---------- las estaciones (solo en el paso 1: los años pasan) ---------- */
  const EST = [new THREE.Color('#8ac850'), new THREE.Color('#3a8a2a'), new THREE.Color('#e07a20'), new THREE.Color('#8a7a6a')];
  const HEZ = ['#ffffff', '#b4d49c', '#ffa04a', '#a08060'].map(c => new THREE.Color(c));
  const DY = .26, anio = t => Math.max(0, (t - tS1 - .3) / DY), copas = t => { const enLapso = t > tS1 - .05 && t < tS2 - .05; LEJOS.forEach(I => I.userData.estado(enLapso ? [0, 1, 2, 3][Math.floor((anio(t) % 1) * 4 + (sm(.6, 1, (anio(t) % 1) * 4 % 1) > .5 ? 1 : 0)) % 4] : 0)); HOJ_EZ.forEach(m => { m.color.set('#ffffff'); m.visible = true; if (!enLapso) return; const f = anio(t) % 1, k = Math.floor(f * 4), u = f * 4 - k; m.color.copy(HEZ[k]).lerp(HEZ[(k + 1) % 4], sm(.6, 1, u)); m.visible = !(k === 3 && u > .12 && u < .9); }); CO.forEach((m, i) => { m.color.copy(CO0[i]); if (!enLapso) return; const f = anio(t) % 1, k = Math.floor(f * 4), u = f * 4 - k, c = EST[k].clone().lerp(EST[(k + 1) % 4], sm(.6, 1, u)); m.color.lerp(c, .85); }); };
  /* ---------- las cigarras ---------- */
  const enRonda = (t, i, c, x0, z0, ala, k = 1) => { const r = 1.4 + 3.4 * hash(i * 3), w = (.5 + .5 * hash(i * 5)) * (i % 2 ? 1 : -1), a = t * w + i * 2.3, y = 1.0 + 8 * hash(i * 7) + .5 * Math.sin(t * 1.7 + i); cig(x0 + r * Math.cos(a), y, z0 + r * Math.sin(a), a + (w > 0 ? 0 : PI), ala, t, 1, k); };
  const enTronco = (t, i, k, ala) => { const a = i * 2.4, h = (.6 + 7 * hash(i * 13) + .05 * t * hash(i)) % 8 + .5, q = enCorteza(k, h, a, .045); cig(q[0], h, q[2], a + PI / 2, ala, t, 0, 1, -PI / 2); };
  const silencio = t => t > tSil - .05 && t < tResp - .05;
  const vida = t => { P3D.arb.viento(t, .1); copas(t); if (silencio(t)) return; const lap = t > tS1 - .05 && t < tS2 - .05;
    if (lap) { const y = Math.floor(anio(t)), f = anio(t) % 1, o13 = y > 0 && y % 13 === 0 && f > .1 && f < .55, o17 = y > 0 && y % 17 === 0 && f > .1 && f < .55;
      for (let i = 0; i < 70; i++) { if (o13) enRonda(t, i, 0, ...RO, NAR, 1.3); if (o17) enRonda(t, i + 99, 0, ...AR, ROS, 1.3); } return; }
    const N = t < tZum ? 12 : 60; for (let i = 0; i < N; i++) { enTronco(t, i, 'ro', NAR); enTronco(t, i + 50, 'ar', ROS); }
    const vol = t < tZum ? 6 : t < tJun ? 26 : 50; for (let i = 0; i < vol; i++) { enRonda(t, i, 0, ...RO, NAR); enRonda(t, i + 300, 0, ...AR, ROS); }
    if (t > tZum - .5 && t < tHan + 2) for (let i = 0; i < 40; i++) { const [x0, z0] = i % 2 ? RO : AR, a = hash(i * 9) * 6.28, d = .9 + 2.6 * hash(i * 11), u = cl((t - tZum - hash(i) * 2.4) / 1.4); if (u <= 0) continue; NIN.pon(x0 + Math.cos(a) * d, -.05 + .14 * u, z0 + Math.sin(a) * d, 1.2, [-PI / 2 + .6 * u, a, 0], '#a07a40'); }
    /* la pareja del gancho: una naranja y una rosa se miran en la corteza */
    if (t < tIll) { const h = 1.95, b = Math.atan2(-.49, .87); for (const [q, c] of [[-1, NAR], [1, ROS]]) { const a = b + q * .17, e = enCorteza('ro', h, a, .065); cig(e[0], h + .01 * Math.sin(t * 3 + q), e[2], a + (q < 0 ? PI / 2 : -PI / 2), c, t, 0, 1.15); } } };
  /* ---------- las filas del turno: 17 saltos de 13 (naranja) y 13 saltos de 17 (rosa); llegan juntas a 221 ---------- */
  const SAL = sue(g => { const X0 = -11.05, sc = .1; g.arcos = []; for (const [n, d, c, z] of [[17, C13, NAR, 9.6], [13, C17, ROS, 11.6]]) { for (let k = 0; k <= n; k++) en(g, Cy(.08, .08, .6, 8), mt(c, { roughness: .5 }), X0 + k * d * sc, .3, z); for (let k = 0; k < n; k++) { const R0 = d * sc / 2, m = en(g, new THREE.TorusGeometry(R0, .075, 8, 24, PI), STD(c, { emissive: c, emissiveIntensity: .6 }), X0 + (k + .5) * d * sc, .5, z, { s: false }); m.n = n; m.k = k; g.arcos.push(m); } }
    en(g, Cy(.12, .12, 2.4, 10), mt('#e8a818', { metalness: .5, roughness: .3 }), -X0, 1.2, 10.6); g.faro = en(g, new THREE.SphereGeometry(.32, 16, 12), STD('#ffe070', { emissive: '#ffd040', emissiveIntensity: 1.6 }), -X0, 2.55, 10.6, { s: false }); });
  /* ---------------------------- el bosque (S) ---------------------------- */
  const pie = (p, t, x, z, ry) => { pon(p, x, z, ry, 0); act(p, t, ['de_pie', t]); };
  ESCENA.S = t => { [HA, LU].forEach(p => p.raiz.position.y = -60); vida(t);
    /* P1–P3 · Illinois: el bosque zumba y las cigarras salen de la tierra */
    if (t < tHan - .05) return;
    /* P4 · Hannah cuenta con su contador; Luisa la acompaña por el sendero */
    if (t < tGru - .05) { camina(HA, t, tHan - .4, [xS(6.5) + .4, 6.5], [xS(.5) + .4, .5], 'caminar', .8); man(HA, 'D', junto(HA, .32, .12, -.42), 1, 'agarre'); CON.visible = true; CON.position.copy(mh(HA, 'D')); CON.lookAt(cab(HA)); P3D.mirarA(HA, W(...RO.slice(0, 1), 4, RO[1]), .4);
      camina(LU, t, tHan - .2, [xS(7.5) - .8, 7.5], [xS(1.5) - .8, 1.5], 'andar_alegre', .8); P3D.mirarA(LU, W(RO[0], 5, RO[1]), .6); return; }
    /* P5 · los dos grupos: el roble (13 años) y el arce (17 años) */
    if (t < tJun - .05) { pie(HA, t, .7, -1.2, -.6); const q = t < t17 - .2 ? W(RO[0], 3, RO[1]) : W(AR[0], 3, AR[1]); man(HA, 'D', cab(HA).lerp(q, .18).add(V3(0, -.1, 0)), U(t13 - .4, t13, t), 'senalar'); P3D.mirarA(HA, q, .8); pie(LU, t, -.8, .2, -.2); P3D.mirarA(LU, q, .9); return; }
    /* P6 · ¡salida doble!: Luisa gira feliz entre las cigarras */
    if (t < tLui - .05) { pon(LU, -.3, -.4, t * 2.2, 0); act(LU, t, ['bailar', t - tJun]); pie(HA, t, 1.2, -.8, -1.2); act(HA, t, ['reirse', t - tJun]); P3D.mirarA(HA, cab(LU), .7); return; }
    /* P7 · Luisa quiere volver: abraza su agenda */
    if (t < tPre - .05) { pie(LU, t, -.3, -.4, .3); man(LU, 'D', junto(LU, .22, .07, -.5), 1, 'agarre'); man(LU, 'I', junto(LU, .22, -.07, -.5), 1, 'agarre'); AGE.visible = true; AGE.position.copy(mh(LU, 'D')).lerp(mh(LU, 'I'), .5); AGE.lookAt(cab(LU).addScaledVector(fre(LU), 3)); P3D.mirarA(LU, W(0, 9, -8), .5); pie(HA, t, 1.2, -.8, -1.2); return; }
    /* P8 · la pregunta: Hannah, agachada, con una cigarra en el dedo */
    if (t < tO[0] - .05) { pon(HA, 1.4, -.9, -.9, 0); act(HA, t, ['agachado', Math.min(1.1, (t - tPre) * 1.5)]); const d = junto(HA, .42, .05, -.35); man(HA, 'D', d, 1, 'senalar'); const p = mh(HA, 'D'); cig(p.x, p.y + .05, p.z, -.9 + PI, NAR, t, 0, 1.4); P3D.mirarA(HA, p, .9); pie(LU, t, .2, -.1, -1.0); P3D.mirarA(LU, p, .8); return; }
    /* P9–P10 · opciones: el sendero; la muda de una ninfa en la corteza */
    if (t < tS1 - .05) { pie(HA, t, 1.0, -1.0, -.8); CON.visible = true; man(HA, 'D', junto(HA, .32, .12, -.42), 1, 'agarre'); CON.position.copy(mh(HA, 'D')); pie(LU, t, -.4, -.2, -.3); for (let i = 0; i < 6; i++) { const a = -.55 + i * .2, h = 1.7 + (i % 3) * .2, e = enCorteza('ro', h, a, .055); NIN.pon(e[0], h, e[2], .7, [-PI / 2, a + PI, 0], '#c09a58'); } return; }
    /* P11–P13 · los pasos: los años pasan (estaciones); Hannah explica sentada en el tronco */
    if (t < tBos - .05) { if (t < tS2 - .05) return; sienta(HA, t, -1.2); man(HA, 'D', junto(HA, .35, .15, -.38 + .05 * Math.sin(t * 3)), 1, 'abierta'); P3D.mirarA(HA, cab(LU), .7);
      sienta(LU, t, .6); P3D.mirarA(LU, cab(HA), .7);
      if (t < tS3 - .05) { const u = U(tAmb, t221, t), A1 = asi(lp(-.85, -.36, u)), A2 = asi(lp(.3, -.24, u)); cig(A1[0], .81, A1[1], 2.07, NAR, t, 0, 1.3); cig(A2[0], .81, A2[1], 2.07 - PI, ROS, t, 0, 1.3); } return; }
    /* P14 · TURNO: 17 saltos de 13 y 13 saltos de 17 llegan juntos a 221 */
    if (t < tLu - .05) { SAL.visible = true; const k = U(tCic - .1, tSig - .2, t); SAL.arcos.forEach(m => { const u = cl(k * m.n - m.k); m.visible = u > .02; m.scale.set(1, Math.max(.02, u), 1); }); SAL.faro.material.emissiveIntensity = 1.6 * U(tSig - .4, tSig, t) * (1 + .3 * Math.sin(t * 8));
      EP(7, '17 × 13', -6.5, 1.4, 8.2, NAR, U(tCic, tCic + .4, t), 1.6); EP(8, '13 × 17', -6.5, 2.2, 13.0, ROS, U(tCic + 1.4, tCic + 1.8, t), 1.6); EP(6, '221 años', 10.2, 3.5, 10.6, '#c8102e', U(tSig - .3, tSig + .1, t), 1.05); pie(LU, t, -11.8, 7.8, .5); pie(HA, t, -12.8, 8.2, .6); P3D.mirarA(LU, W(11, 1, 10.6), .6); return; }
    /* P15–P16 · Luisa hace su cuenta y anota en la agenda, muy segura */
    if (t < tRev - .05) { sienta(LU, t, 0); man(LU, 'I', junto(LU, .3, -.05, -.62), 1, 'agarre'); AGE.visible = true; AGE.position.copy(mh(LU, 'I')).add(V3(0, .02, 0)); AGE.lookAt(cab(LU)); AGE.rotateX(-.5);
      const k = t > tAge ? 1 : 0; man(LU, 'D', AGE.position.clone().add(V3(.04 * Math.sin(t * 13), .03, .03 * Math.cos(t * 9))), k, 'agarre'); LAP.visible = k > 0; LAP.position.copy(mh(LU, 'D')); if (t < tAge) man(LU, 'D', cab(LU).addScaledVector(fre(LU), .3).add(V3(.1, -.2, 0)), 1, 'senalar'); P3D.mirarA(LU, t < tAge ? W(0, 8, -2) : AGE.position, .8);
      pie(HA, t, RO[0] - .9, RO[1] + .5, -2.6); CON.visible = true; man(HA, 'D', junto(HA, .32, .12, -.38), 1, 'agarre'); CON.position.copy(mh(HA, 'D')); P3D.mirarA(HA, W(RO[0], 3, RO[1]), .8); return; }
    /* P17 · Hannah revisa la agenda: 30 no es múltiplo de 13 ni de 17 */
    if (t < tSil - .05) { pie(HA, t, -.4, -2.2, -2.8); man(HA, 'D', junto(HA, .3, .1, -.48), 1, 'agarre'); man(HA, 'I', junto(HA, .3, -.1, -.48), 1, 'agarre'); AGE.visible = true; AGE.position.copy(mh(HA, 'D')).lerp(mh(HA, 'I'), .5); AGE.lookAt(cab(HA)); P3D.mirarA(HA, t < tNo + .8 ? AGE.position : cab(LU), .8);
      sienta(LU, t, 0); P3D.mirarA(LU, cab(HA), .8); return; }
    /* P18 · CÁMARA LENTA: el bosque en silencio en 2054; Luisa sola, con su morral */
    if (t < tResp - .05) { pon(LU, xS(-12), -12, PI * .9 + .6 * Math.sin((t - tSil) * .9), 0); act(LU, t, ['de_pie', t]); P3D.mirarA(LU, W(xS(-12) + 3 * Math.sin((t - tSil) * .9), 6, -18), .7); man(LU, 'D', cab(LU).add(V3(.2, .1, .1)), U(tSil + 2.2, tSil + 2.8, t), 'abierta'); return; }
    /* P19–P23 · la respuesta: otra vez 2024; Luisa tacha su agenda; una cigarra se le posa en la nariz; se van por el sendero */
    if (t < tDb - .05) { sienta(LU, t, 0); man(LU, 'I', junto(LU, .3, -.05, -.6), 1, 'agarre'); AGE.visible = true; AGE.position.copy(mh(LU, 'I')).add(V3(0, .02, 0)); AGE.lookAt(cab(LU)); AGE.rotateX(-.5);
      man(LU, 'D', AGE.position.clone().add(V3(.06 * Math.sin(t * 7), .03, 0)), U(tDa, tDa + .4, t), 'agarre'); LAP.visible = t > tDa; LAP.position.copy(mh(LU, 'D')); P3D.mirarA(LU, t < tDa ? cab(HA) : AGE.position, .8); pie(HA, t, .95, -3.3, -PI / 2 - .2); P3D.mirarA(HA, cab(LU), .8); return; }
    if (t < tTru - .05) { pie(LU, t, xS(2) - .5, 2, PI - .3); pie(HA, t, xS(2) + .7, 2.3, PI + .4); P3D.mirarA(HA, cab(LU), .7);
      if (t > tDc - .05) { const p = cab(LU).addScaledVector(fre(LU), .118).add(V3(0, .03, 0)), u = U(tDc - .05, tDc + .6, t), q = p.clone().add(V3(1.6 * (1 - u), 1.2 * (1 - u), 1.0 * (1 - u))); cig(q.x, q.y, q.z, Math.atan2(fre(LU).x, fre(LU).z) + PI, NAR, t, u < 1 ? 1 : 0, .5, u < 1 ? 0 : -1.1); P3D.mirarA(LU, q, .95); if (t > tDc + 1.8) { man(LU, 'D', cab(LU).addScaledVector(fre(LU), .2), U(tDc + 1.8, tDc + 2.2, t), 'abierta'); act(HA, t, ['reirse', t - tDc]); } }
      return; }
    camina(LU, t, tTru, [xS(2) - .5, 2], [xS(-30) - .5, -30], 'andar_alegre', .9); camina(HA, t, tTru + .2, [xS(2) + .7, 2.3], [xS(-30) + .6, -30], 'caminar', .85);
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pP = planoDe('S', 'pri', { m: 30, z: 0 }), pB = planoDe('S', 'bos', { m: 12, z: 0 }), pS = planoDe('S', 'sil', { m: 20, z: -12 });
  const E1 = enCorteza('ro', 1.95, Math.atan2(-.49, .87), .06);
  PLANOS = [
    pB(0, [E1[0] - .49 * 1.1, 2.05, E1[2] + .87 * 1.1], [E1[0], 1.95, E1[2]], 38, [E1[0] - .49 * .9, 2.03, E1[2] + .87 * .9], [E1[0], 1.95, E1[2]], 36, { x: RO[0], z: RO[1], m: 6 }),
    pP(tIll - .05, [-6, 2.2, 13], [-2, 5, -10], 52, [-5, 2.6, 10.5], [-1, 6, -10], 52, { x: 0, z: 0, m: 30 }),
    pB(tZum - .05, [RO[0] - 3.4, .38, RO[1] + 3.0], [RO[0] - 1.0, .15, RO[1] + .8], 46, [RO[0] - 3.1, .42, RO[1] + 2.7], [RO[0] - .8, .6, RO[1] + .6], 46, { x: RO[0], z: RO[1], m: 8 }),
    pP(tHan - .05, [1.7, 1.55, -2.4], [.4, 1.45, 6], 44, [1.6, 1.55, -2.1], [.4, 1.45, 3], 44, { x: 0, z: 2, m: 12 }),
    pB(tGru - .05, [-.2, 1.7, 5.2], [0, 2.6, -4], 50, [.4, 1.8, 4.4], [0, 2.8, -4], 50, { x: 0, z: -3, m: 12 }),
    pP(tJun - .05, [1.8, 1.3, 3.0], [-.3, 1.6, -.4], 48, [1.4, 1.5, 2.6], [-.3, 1.7, -.4], 48, { x: 0, z: -1, m: 10 }),
    pB(tLui - .05, [-.9, 1.62, 1.2], [-.3, 1.5, -.4], 36, [-.8, 1.6, 1.0], [-.3, 1.52, -.4], 34, { x: 0, z: -1, m: 6 }),
    pB(tPre - .05, [2.8, 1.0, .4], [1.1, .9, -1.3], 40, [2.6, 1.0, .2], [1.1, .95, -1.3], 38, { x: 1, z: -1, m: 6 }),
    pP(tO[0] - .05, [xS(16), 2.4, 16], [0, 2, -6], 50, [xS(14), 2.3, 14], [0, 2.2, -6], 50, { x: 0, z: 4, m: 24 }),
    pB(tO[2] - .05, [RO[0] - .35, 1.95, RO[1] + 1.55], [RO[0] - .15, 1.9, RO[1] + .5], 34, [RO[0] - .3, 2.05, RO[1] + 1.4], [RO[0] - .15, 2.0, RO[1] + .5], 32, { x: RO[0], z: RO[1], m: 6 }),
    pP(tS1 - .05, [0, 6, 14], [0, 5, -4], 54, [0, 6.4, 12.5], [0, 5.2, -4], 54, { x: 0, z: -3, m: 24 }),
    pB(tS2 - .05, [.1, 1.3, -.8], [-1.26, .95, -3.26], 46, [0, 1.3, -1.0], [-1.26, .95, -3.26], 44, { x: -1, z: -3, m: 8 }),
    pB(tS3 - .05, [-1.2, .4, -1.6], [-1.6, 14, -3], 60, [-1.2, .45, -1.4], [-1.0, 14, -3], 60, { x: 0, z: -3, m: 20 }),
    pP(tBos - .05, [-9.5, 2.6, 17.5], [-7, .5, 10.6], 56, [6.2, 3.4, 15.6], [9.3, 1.2, 10.6], 56, { x: 0, z: 10, m: 18 }),
    pB(tLu - .05, [-.15, 1.2, -1.85], [-1.0, 1.05, -3.4], 40, [-.25, 1.2, -2.0], [-1.0, 1.05, -3.4], 38, { x: -1, z: -3, m: 6 }),
    pB(tRev - .05, [1.5, 1.6, -3.8], [-.6, 1.3, -2.8], 44, [1.4, 1.6, -3.6], [-.6, 1.3, -2.8], 42, { x: -1, z: -3, m: 6 }),
    pS(tSil - .05, [xS(-17) + 1.0, 1.7, -17], [xS(-12), 1.35, -12], 44, [xS(-16.2) + .9, 1.7, -16.2], [xS(-12), 1.35, -12], 44, { x: 0, z: -12, m: 14 }),
    pP(tResp - .05, [.3, 1.3, -1.5], [-.9, 1.0, -3.2], 44, [.2, 1.3, -1.7], [-.9, 1.0, -3.2], 42, { x: -1, z: -3, m: 8 }),
    pP(tDb - .05, [xS(7) + 1.0, 1.6, 7.2], [xS(2), 1.5, 2], 42, [xS(6.4) + .8, 1.6, 6.4], [xS(2), 1.55, 2], 40, { x: 0, z: 3, m: 10 }),
    pP(tDc - .05, [xS(2) - .2, 1.62, 1.05], [xS(2) - .5, 1.6, 2], 32, [xS(2) - .22, 1.62, 1.12], [xS(2) - .5, 1.6, 2], 30, { x: 0, z: 2, m: 6 }),
    pP(tTru - .05, [xS(6) + .5, 2.0, 6], [0, 1.6, -6], 48, [xS(5) + .5, 2.4, 5], [0, 1.8, -12], 48, { x: 0, z: -4, m: 20 }),
    pP(tOut - .05, [4, 6, 12], [0, 3, -10], 52, [8, 26, 30], [0, 4, -16], 52, { x: 0, z: -6, m: 40 })];
  /* portada: la salida doble; Luisa gira entre las cigarras naranja y rosa */
  fotoPortada = P.foto(() => { const tt = tJun + 1.2; dibujar(tt); dibujar(tt); P.cam.position.set(1.6, 1.4, 2.8); P.cam.lookAt(-.3, 1.65, -.4); P.cam.fov = P.fovAncho(50); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
