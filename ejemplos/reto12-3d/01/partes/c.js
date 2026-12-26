  /* ---------------------------- reparto (vestuario del Pacífico, siglo XXI, bajo la lluvia) ---------------------------- */
  const R = await P3D.reparto({
    da: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'trenza', aretes: true, semilla: 201, ropa: { sup: { tipo: 'chaqueta', color: '#f6c21e', interior: { color: '#f4efe4' } }, inf: { tipo: 'jean', color: '#3f6391' }, pies: { tipo: 'botas', color: '#d8302a', caucho: true }, extra: { carne: '#0b7c86' } } },
    ye: { cuerpo: 'h', piel: 'oscura', pelo: 'negro', peinado: 'rizado', semilla: 204, ropa: { sup: { tipo: 'camiseta', color: '#2fa35a', manga: 'corta', estampa: 'rayas', color2: '#f4f8ee', esc: .1 }, inf: { tipo: 'corto', color: '#c8b48a' }, pies: { tipo: 'sandalia', color: '#2f6fb0' } } },
    gu: { cuerpo: 'm', piel: 'oscura', pelo: '#d4d0c8', peinado: 'mono', aretes: true, arrugas: .9, semilla: 207, ropa: { sup: { tipo: 'blusa', color: '#8a3ab8', manga: 'corta', cuello: 'redondo', estampa: 'flores', color2: '#f6c8ec', esc: .14 }, inf: { tipo: 'falda', color: '#2f4a8a', largo: .85, vuelo: .08 }, pies: { tipo: 'sandalia', color: '#5a3a24' }, extra: { delantal: '#f6f2ea' } } },
    el: { cuerpo: 'h', piel: 'triguena', pelo: '#a49c94', peinado: 'corto', barba: 'pelo', arrugas: .55, semilla: 210, ropa: { sup: { tipo: 'chaqueta', color: '#f07818', interior: { color: '#f4efe4' } }, inf: { tipo: 'pantalon', color: '#3a4250' }, pies: { tipo: 'botas', color: '#1f2327', caucho: true }, cabeza: { tipo: 'gorra', color: '#0b7c86' } } },
    wi: { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'corto', semilla: 213, ropa: { sup: { tipo: 'chaqueta', color: '#f07818', interior: { color: '#f4efe4' } }, inf: { tipo: 'jean', color: '#2f4a6e' }, pies: { tipo: 'botas', color: '#1f2327', caucho: true }, cabeza: { tipo: 'casco', color: '#f2c22e' } } } }, P), { da: DA, ye: YE, gu: GU, el: ELE, wi: WI } = R; ACT.push(DA, YE, GU, ELE, WI); YE._e0 = .72;
  DA.gestos = [[-2, tDay, 'concentracion'], [tDay, tPlu, 'preocupacion'], [tPlu, tCon, 'concentracion'], [tCon, tS1, 'neutro'], [tS1, tS3, 'concentracion'], [tS3, tYei, 'preocupacion'], [tYei, tCar, 'neutro'], [tCar, t60, 'sorpresa'], [t60, tRis - .2, 'neutro'], [tRis - .2, 999, 'alegria']];
  YE.gestos = [[-2, tCam, 'alegria'], [tCam, tRis + .6, 'sorpresa'], [tRis + .6, tDa, 'preocupacion'], [tDa, 999, 'alegria']];
  GU.gestos = [[-2, 999, 'alegria']]; ELE.gestos = [[-2, 999, 'concentracion']]; WI.gestos = [[-2, 120.6, 'concentracion'], [120.6, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; };
  const camPos = () => P.cam.position.clone();
  const anda = (p, t, t0, a, b, clip = 'caminar', rit = 1, y = 0) => { if (t < t0) { pon(p, a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), y); act(p, t, ['de_pie', t]); return 0; } const u = camina(p, t, t0, a, b, clip, rit); p.raiz.position.y += y; return u; };
  const andaHasta = (p, t, t0, t1, a, b, clip = 'caminar', y = 0) => anda(p, t, t0, a, b, clip, Math.hypot(b[0] - a[0], b[1] - a[1]) / ((t1 - t0) * vel(p, clip)), y);
  /* ruta de varios tramos [[t, x, z], …]: camina de punto a punto sin patinar */
  const ruta = (p, t, L, clip = 'caminar', y = 0) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const [t0, x0, z0] = L[i], [t1, x1, z1] = L[i + 1]; if (t >= L[L.length - 1][0]) { const [, xa, za] = L[L.length - 2], [, xb, zb] = L[L.length - 1]; pon(p, xb, zb, Math.atan2(xb - xa, zb - za), y); act(p, t, ['de_pie', t]); return 1; } return andaHasta(p, t, t0, t1, [x0, z0], [x1, z1], clip, y); };
  const sienta = (p, t, x, z, ry, alto = .46, y = FY) => { pon(p, x + .57 * Math.sin(ry), z + .57 * Math.cos(ry), ry, y + alto - .52); act(p, t, ['sentado', 1.2]); };
  const escribe = (p, t, q) => { man(p, 'D', q.clone().add(V3(.025 * Math.sin(t * 9), 0, .015 * Math.cos(t * 7))), 1, 'agarre'); LAP.visible = true; LAP.position.copy(mh(p, 'D')); LAP.rotation.set(.5, 0, .4); };
  const tablaEn = (p, k = 1) => { man(p, 'I', junto(p, .32, -.06, -.45), k, 'agarre'); enM(TABL, p, 'I', { f: .06, y: .02, rx: -.9 }); };
  const radioOido = p => { man(p, 'D', cab(p).addScaledVector(der(p), .1).addScaledVector(fre(p), .03).add(V3(0, -.03, 0)), 1, 'agarre'); enM(RAD, p, 'D', { f: 0, y: -.07 }); };
  const linterna = (p, i, mira) => { const L = LINT[i]; man(p, 'D', junto(p, .38, .16, -.42), 1, 'agarre'); L.visible = true; L.position.copy(mh(p, 'D')); L.lookAt(mira); };
  const WY = t => (t >= 29.8 && t < 42.4) || (t >= tEst - .05 && t < tEmp - .05) || (t >= t60 - .1 && t < tRopa - .05) ? -.66 : t > tRb + .6 ? lp(-.46, -.52, sm(tRb + .6, tOut, t)) : lp(-.6, -.44, sm(20, 98, t));
  /* nivel del pluviómetro según la hora de la historia (capacidad 100 mm) */
  const nivel = t => { if (t >= tEst - .05 && t < tEmp - .05) return lp(.4, .6, sm(tEst + .8, tEmp - .6, t)); if (t >= t60 - .1 && t < tRopa - .05) return .6; if (t >= 29.8 && t < 42.4) { const K = [[29.8, 0], [tH[1], .1], [tH[2], .4], [tH[3], .6], [tH[4], .6], [tH[5], .96]]; return tramosV(K, t); } return .96; };
  /* la cartelera: dónde está y cuánto se ha tachado o dibujado */
  const cartelEn = (t) => { CART.visible = true; const tach = U(tDa + .3, tDa2 + 1.2, t), dibu = U(tDc2, tDc2 + 4.5, t); CART.dib(t >= tDa ? tach : 0, t >= tDc ? dibu : 0); };
  /* ---------- la vida de Lloró en cada cuadro: lluvia, goteras, ondas, neblina, agua, viento ---------- */
  const VOSC = new THREE.Color('#3e5a6a'), VLUZ = new THREE.Color('#ffd27a');
  const tarde = t => (t >= 29.8 && t < 39.3) || ENSOL(t) || (t >= tEst - .05 && t < tEmp - .05) ? 0 : 1;
  const vida = t => {
    AG.VT.value = t; AGU.u.t.value = t; AGU.position.y = WY(t); const k = lluvia(t), cp = P.cam.position;
    ANE.rotation.y = t * (4 + 5 * k); VELE.rotation.y = .5 * Math.sin(t * .6) + .2 * Math.sin(t * 2.1);
    const luzV = tarde(t) * (.7 + .8 * sm(tDd, tOut + 4, t)); VIDRIO.forEach(m => { m.color.copy(VOSC).lerp(VLUZ, cl(luzV)); m.emissiveIntensity = 1.5 * luzV; }); LZ.intensity = 1.2 + 2.6 * tarde(t);
    LAMP.rotation.z = .04 * Math.sin(t * 1.3); LAMP.rotation.x = .03 * Math.sin(t * 1.7);
    RELJ.hora(18 * 60 + 2 + t * .32 + (t > tRel ? 2.2 * U(tRel, tQue, t) : 0));
    LED.emissiveIntensity = (t > tO[2] && t < tO[3] + .3) || (t > tS3 && t < tEst) ? (Math.sin(t * 17) > 0 ? 2.2 : .2) : .15;
    nivelP(nivel(t));
    /* lluvia alrededor de la cámara y salpicaduras */
    const n = Math.round(1250 * k); if (n > 0) { const d = V3(0, 0, 0); P.cam.getWorldDirection(d); d.y = 0; d.normalize(); const rx = -d.z, rz = d.x;
      for (let i = 0; i < n; i++) { const di = .6 + 16 * Math.pow(hash(i * 3), 1.4), la = (hash(i * 7) - .5) * (1.6 + di * 1.25), u = (t * (2.3 + .6 * hash(i)) + hash(i * 11)) % 1, yt = Math.max(5, cp.y + 4.5), y = yt * (1 - u) + (cp.y > 5 ? cp.y - 5 : 0) * (1 - u); const x = cp.x + d.x * di + rx * la, z = cp.z + d.z * di + rz * la; if (x > HX0 - .3 && x < HX1 + .3 && z > HZ0 - .3 && z < CZ1 + .3 && y < FY + 3.0) continue; LLU.pon(x, y, z, 1, [0, 0, .12], '#e6eef2'); }
      for (let i = 0; i < Math.min(70, n / 12); i++) { const c = window.__CH[i % window.__CH.length], u = (t * 1.7 + hash(i * 13)) % 1, a = hash(i * 31) * 6.28, r = Math.sqrt(hash(i * 17)) * .8; ONDA.pon(c[0] + c[2] * r * Math.cos(a), .03, c[1] + c[3] * r * Math.sin(a), .02 + .14 * u); }
      for (let i = 0; i < 46 * k; i++) { const x = HX0 - .3 + (HX1 - HX0 + .6) * hash(i * 5), u = (t * (1.8 + .5 * hash(i)) + hash(i * 9)) % 1; ALE.pon(x, FY + 2.3 - u * (FY + 2.3), CZ1 + .42, [1, .7, 1]); }
      if (cp.distanceTo(V3(2.1, 1.5, -.3)) < 2.2) for (let i = 0; i < 24 * k; i++) { const u = (t * 2.4 + hash(i * 3)) % 1, a = hash(i * 7) * 6.28, r = .11 * Math.sqrt(hash(i * 11)); GOT.pon(2.1 + r * Math.cos(a), 1.95 - u * .42, -.3 + r * Math.sin(a), 1); } }
    for (let i = 0; i < 18; i++) { const a = i * .35 + t * .006, r = 16 + 8 * hash(i), y = 1.5 + 4 * hash(i * 3); NIE.pon(r * Math.cos(a) - 2, y, r * Math.sin(a) - 4, 3 + 2 * hash(i * 5)); }
    /* ropa al sol: tendida, con vapor; la toma del día la cuelga y la recoge */
    const vis = i => { if (t >= t60 - .1 && t < tRopa - .05) return true; if (t >= 35.9 && t < 39.35) { const a = 36.05 + i * .2, b = 39.25 - (ROPA.length - 1 - i) * .12; return t > a && t < b; } return false; };
    ROPA.forEach((m, i) => { m.visible = vis(i); if (m.visible) flamea(m, t + i, .35); if (m.visible && ENSOL(t)) for (let j = 0; j < 2; j++) { const u = (t * .4 + hash(i * 7 + j)) % 1; VAP.pon(m.position.x + .1 * Math.sin(t + j), RY - .35 + u * 1.1, RZ + .05, .12 + .25 * u); } });
    /* ramas que bajan por la quebrada y el tronco atascado bajo el puente */
    RAMA.forEach((g, i) => { const x = -34 + ((t * (1.1 + .2 * i) + i * 17) % 68); g.position.set(x, WY(t) + .03, QC - .9 + i * .6); g.rotation.y = t * .2 + i; });
    if (t < tRb + .55) { TRON.position.set(PX + 1.0, WY(t) + .08, QC - .4); TRON.rotation.set(0, .5, .05 * Math.sin(t * 2)); } else { const u = t - tRb - .55; TRON.position.set(PX + 1.0 + 1.1 * u, WY(t) + .06, QC - .4 + .3 * Math.min(1, u)); TRON.rotation.set(0, .5 + .2 * u, 0); }
    /* la canoa: escondida salvo en sus planos */
    CANOA.visible = false; FAROL.visible = t > tDd;
    /* el perro: duerme al sol en la toma del día y en el recuerdo; en el corredor el resto del tiempo */
    if (ENSOL(t)) { RO.raiz.visible = true; RO.pose(t, { x: -11.3, y: 0, z: 2.5, giro: .7, sentado: 1, jadea: .3, cola: .4 + .3 * Math.sin(t * 3), mira: .3 * Math.sin(t * .7) }); }
    else { RO.raiz.visible = true; const lev = U(tCam + .1, tCam + .5, t) * (1 - U(tRis + 2.5, tRis + 3.2, t)); RO.pose(t, { x: -6.7, y: FY, z: .45, giro: 1.4, sentado: 1, baja: lp(1, .3, lev), jadea: .0, cola: .05 + .6 * lev, mira: .4 * lev }); }
  };
  /* ---------------------------- Lloró (S) ---------------------------- */
  const DAs = [DX, DZ - .62];
  ESCENA.S = t => { [DA, YE, GU, ELE, WI].forEach(fuera); vida(t); CAMI.position.y = -50; CANA.visible = false;
    /* P1–P2 · el pueblo bajo la lluvia; la canoa de don Eleuterio pasa frente a los palafitos */
    if (t < tDay) { sienta(DA, t, ...DAs, 0); escribe(DA, t, W(DX - .16, FY + .78, DZ - .02)); P3D.mirarA(DA, W(DX - .16, FY + .78, DZ), .8);
      if (t > tLlo - .5) { const u = U(tLlo - .5, tDay + .3, t), x = lp(-11.5, -2.2, u); CANOA.visible = true; CANOA.position.set(x, WY(t) + .16, QC + .55); CANOA.rotation.set(0, PI / 2, .03 * Math.sin(t * 2.4)); pon(ELE, x - .55, QC + .55, PI / 2, WY(t) + .05); act(ELE, t, ['remar', t * 1.1]); enM(REMO, ELE, 'D', { f: .1, y: -.1, rx: .5 + .5 * Math.sin(t * 2.6), rz: .3 }); }
      return; }
    /* P3 · Dayana baja con la tabla y va a la estación */
    if (t < tPlu) { ruta(DA, t, [[tDay - .2, -3.3, 2.55], [15.2, -1.6, 3.15], [16.9, 1.0, 1.1], [18.6, 1.2, -.2], [19.8, 2.1, -1.05], [20.3, 2.1, -1.04]]); tablaEn(DA); return; }
    /* P6 · el pluviómetro: Dayana lo revisa y lo golpea suave con el dedo */
    if (t < tH[0] - .05) { pon(DA, 2.1, -1.05, 0, 0); act(DA, t, ['de_pie', t * .6]); tablaEn(DA); P3D.mirarA(DA, W(2.1, 1.35, -.3), .9); const k = U(26.6, 27.0, t) * (1 - U(28.0, 28.5, t)); man(DA, 'D', W(2.06, 1.24 + .015 * Math.sin(t * 20) * k, -.24), k, 'senalar'); return; }
    /* P7 · el día en una toma: Dayana aparece a leer a las 6, a las 8 y a las 11 */
    if (t < 35.6) { tH.slice(0, 3).forEach(a => { if (t > a - .25 && t < a + 1.25) { pon(DA, 2.1, -1.05, 0, 0); act(DA, t, ['de_pie', t]); tablaEn(DA); escribe(DA, t, junto(DA, .3, -.05, -.42)); P3D.mirarA(DA, W(2.1, 1.3, -.3), .7); } }); return; }
    /* P8 · el patio: la abuela cuelga la ropa a mediodía y la recoge a las 3; a las 6 vuelve la lluvia */
    if (t < tCon) { if (t < 39.4) { const q = ruta(GU, t, [[35.7, -8.8, 2.5], [37.0, -12.2, 2.05], [38.2, -12.2, 2.06], [39.35, -8.6, 2.6]]); CANA.visible = true; const c = junto(GU, .34, 0, -.78); CANA.position.copy(c); CANA.rotation.set(0, GU.raiz.rotation.y, 0); man(GU, 'D', c.clone().addScaledVector(der(GU), .22).add(V3(0, .2, 0)), 1, 'agarre'); man(GU, 'I', c.clone().addScaledVector(der(GU), -.22).add(V3(0, .2, 0)), 1, 'agarre'); if (t > 37.0 && t < 38.2) P3D.mirarA(GU, W(-11, RY, RZ), .8); }
      return; }
    /* P9 · Yeiner llega corriendo con la cartelera enrollada y se sacude en la escalera */
    if (t < tO[0]) { const u = ruta(YE, t, [[tCon - .1, -.9, 5.2], [43.4, -1.6, 3.2], [44.2, -3.2, 2.65]], 'correr'); if (u >= 1) { act(YE, t, ['de_pie', 1]); YE.raiz.rotation.y += .35 * Math.sin((t - 44.2) * 26) * (1 - U(44.3, 45.1, t)); P3D.inclinar(YE, .12 * Math.sin((t - 44.2) * 26)); } ROLLO.visible = true; enM(ROLLO, YE, 'I', { f: .02, y: .02, ry: PI / 2 });
      sienta(DA, t, ...DAs, 0); escribe(DA, t, W(DX - .16, FY + .78, DZ - .02)); return; }
    /* P10–P11 · corredor: Dayana anota; Yeiner revisa su cartelera (de espaldas a la cámara); el radio chisporrotea */
    if (t < tS1) { sienta(DA, t, ...DAs, 0); const reach = U(57.0, 57.6, t) * (1 - U(60.2, 60.9, t)); if (reach > .05) { man(DA, 'D', W(DX + .38, FY + .86, DZ - .04), reach, 'agarre'); P3D.mirarA(DA, W(DX + .38, FY + .86, DZ), .9); } else { escribe(DA, t, W(DX - .16, FY + .78, DZ - .02)); P3D.mirarA(DA, t > tO[1] && t < tO[1] + 2.4 ? cab(YE) : W(DX - .16, FY + .78, DZ), .8); }
      pon(YE, -4.0, .55, -PI / 2 - .6, FY); act(YE, t, ['esperar_joven', t]); CART.visible = true; const c = junto(YE, .32, 0, -.38); CART.position.copy(c); CART.rotation.set(.15, YE.raiz.rotation.y + PI, 0, 'YXZ'); man(YE, 'D', c.clone().addScaledVector(der(YE), .3), 1, 'agarre'); man(YE, 'I', c.clone().addScaledVector(der(YE), -.3), 1, 'agarre'); P3D.mirarA(YE, c, .7);
      RAD.visible = true; RAD.position.set(DX + .38, FY + .765, DZ - .04); RAD.rotation.set(0, -.3, 0); return; }
    /* P12 · Dayana escribe bajo la lámpara */
    if (t < tS2) { sienta(DA, t, ...DAs, 0); escribe(DA, t, W(DX - .16, FY + .78, DZ - .02)); P3D.mirarA(DA, W(DX - .16, FY + .78, DZ), .9); RAD.visible = true; RAD.position.set(DX + .38, FY + .765, DZ - .04); RAD.rotation.set(0, -.3, 0); return; }
    /* P13 · Wilmar, en el puente, alumbra el poste de colores */
    if (t < tS3) { pon(WI, PX + .3, QC - .6, PI / 2 + .25, .19); act(WI, t, ['de_pie', t]); linterna(WI, 0, W(1.9, WY(t) + .4, Q0 + .9)); P3D.mirarA(WI, W(1.9, WY(t) + .3, Q0 + .9), .8); return; }
    /* P14 · Dayana llama por radio; Yeiner se asoma por encima de su hombro */
    if (t < tEst - .05) { sienta(DA, t, ...DAs, 0); radioOido(DA); man(DA, 'I', W(DX - .2, FY + .79, DZ), .8, 'relajada'); P3D.mirarA(DA, W(-1.0, 1.4, 6), .6);
      pon(YE, DX + .46, DZ - .78, -.45, FY); act(YE, t, ['esperar_joven', t]); P3D.mirarA(YE, RAD.position, .9); return; }
    /* P15 · TURNO (recuerdo de 11 a 12): el aguacero y el pluviómetro que se llena rápido */
    if (t < tEmp - .05) { if (t > t20 - .3) EP(2, '20 mm en 1 hora', 2.18, 1.6, -.25, '#c8102e', U(t20 - .2, t20 + .3, t), .13); return; }
    /* P16 · la alcaldía sale con linternas hacia el puente */
    if (t < tYei) { ruta(ELE, t, [[tEmp - .2, 6.6, 4.2], [tYei + .3, .6, 4.5]], 'caminar'); ruta(WI, t, [[tEmp - .2, 7.6, 3.6], [tYei + .3, 1.6, 4.0]], 'caminar_seguro'); linterna(ELE, 0, W(-1, -.2, 7)); linterna(WI, 1, W(PX + 1.0, WY(t), QC - .4)); return; }
    /* P17–P20 · corredor: la cartelera de Yeiner, el recuerdo de la ropa, la camisa y la risa */
    if (t < tRb) {
      if (t >= t60 - .1 && t < tRopa - .05) return;   /* P18b · el patio al sol (recuerdo): solo la ropa, el vapor y el perro */
      const YP = [-4.3, .42], k0 = U(tYei + .2, tYei + 1.0, t);
      pon(YE, YP[0], YP[1], t > tCam + 1.0 && t < tRis ? .0 : 0, FY);
      const quieto = t > tCam && t < tRis; act(YE, t, [quieto ? 'de_pie' : 'esperar_joven', quieto ? 1.3 : t]);
      const quita = U(tRis + .5, tRis + 1.4, t);
      if (t < tRis + .6) { CART.visible = true; const c = YE.raiz.position.clone().add(V3(0, 0, .27)); c.y = FY + lp(.55, .7, k0); CART.position.copy(c); CART.rotation.set(0, 0, 0); man(YE, 'D', c.clone().add(V3(.33, -.05, -.03)), 1, 'agarre'); man(YE, 'I', c.clone().add(V3(-.33, -.05, -.03)), 1, 'agarre'); }
      else { CART.visible = true; CART.position.set(DX - .05, FY + .775, DZ + .02); CART.rotation.set(-PI / 2, 0, 0); }
      if (t < tCam + 1.0) P3D.mirarA(YE, t < t60 ? camPos() : W(-11, 1.6, 2), .6); else if (t < tRis) P3D.mirarA(YE, camPos(), U(tCam + 1.0, tCam + 1.8, t) * .9); else P3D.mirarA(YE, cab(DA), .7);
      /* Dayana, de pie junto al escritorio */
      const DP = [-5.15, -.2], ryD = .9; pon(DA, DP[0], DP[1], ryD, FY);
      if (t < tRis) { act(DA, t, ['esperar', t]); P3D.mirarA(DA, t > tVe && t < t60 ? W(-11, 1.6, 2) : cab(YE), .8); if (t > tVe + .3 && t < t60 + .2) { const kp = U(tVe + .3, tVe + .8, t); man(DA, 'D', junto(DA, .55, .25, -.1).add(V3(-.2, .1, 0)), kp, 'senalar'); } }
      else { act(DA, t, ['reir_fuerte', t - tRis]); }
      /* la abuela sale con la canasta de ropa seca, huele una camisa y la tira */
      if (t > tAbu - .2) { const GP0 = [-4.4, -1.0], GP1 = [-4.95, .05]; const u = andaHasta(GU, t, tAbu, tAbu + 1.2, GP0, GP1, 'andar_mujer'); GU.raiz.position.y += FY; if (u >= 1) { pon(GU, GP1[0], GP1[1], .55, FY); act(GU, t, [t < tRis ? 'de_pie' : 'reir', t < tRis ? t : t - tRis]); }
        const c = junto(GU, .32, 0, -.75); CANA.visible = true; CANA.position.copy(c); CANA.rotation.set(0, GU.raiz.rotation.y, 0); man(GU, 'I', c.clone().addScaledVector(der(GU), -.24).add(V3(0, .2, 0)), 1, 'agarre');
        const huele = U(tAbu + 1.3, tAbu + 1.7, t) * (1 - U(tCam - .6, tCam - .35, t)); if (t < tCam - .35) { man(GU, 'D', c.clone().addScaledVector(der(GU), .2).add(V3(0, .2, 0)).lerp(cab(GU).addScaledVector(fre(GU), .14).add(V3(0, -.07, 0)), huele), 1, 'agarre'); if (huele > .1) { CAMI.position.copy(mh(GU, 'D')).add(V3(0, -.12, 0)); CAMI.rotation.set(0, GU.raiz.rotation.y, 0); CAMI.dobla(.25); } }
        else if (t < tCam) { const u2 = (t - (tCam - .35)) / .35, a = cab(GU).addScaledVector(fre(GU), .2), b = cab(YE).addScaledVector(fre(YE), .09); CAMI.position.lerpVectors(a, b, u2); CAMI.position.y += .35 * 4 * u2 * (1 - u2); CAMI.rotation.set(-1.2 * (1 - u2), lp(GU.raiz.rotation.y, YE.raiz.rotation.y, u2), 2.4 * u2 * (1 - u2)); CAMI.dobla(u2); man(GU, 'D', cab(GU).addScaledVector(fre(GU), .5).addScaledVector(der(GU), .1), 1 - u2 * .5, 'abierta'); } }
      if (t >= tCam && t < tRis + 1.4) { const hd = cab(YE); if (quita <= 0) { CAMI.position.copy(hd).addScaledVector(fre(YE), .1).add(V3(0, .02, 0)); CAMI.rotation.set(0, YE.raiz.rotation.y, 0); CAMI.dobla(1); } else { const sh = junto(YE, -.02, .14, -.2); CAMI.position.lerpVectors(hd.clone().addScaledVector(fre(YE), .1), sh, quita); CAMI.rotation.set(0, YE.raiz.rotation.y, PI / 2 * quita); CAMI.dobla(1 - .6 * quita); man(YE, 'D', CAMI.position.clone().addScaledVector(fre(YE), .04), 1 - Math.abs(quita - .5) * .8, 'agarre'); } }
      else if (t >= tRis + 1.4) { const sh = junto(YE, -.02, .14, -.2); CAMI.position.copy(sh); CAMI.rotation.set(0, YE.raiz.rotation.y, PI / 2); CAMI.dobla(.4); }
      return; }
    /* P20b · la alcaldía saca el tronco atascado bajo el puente */
    if (t < tDa) { const tir = (p, x, ph) => { pon(p, x, Q0 - .35, PI - .15, 0); act(p, t, ['empujar', 1.0 + .4 * Math.sin(t * 3 + ph)]); P3D.inclinar(p, -.2 - .1 * Math.sin(t * 3 + ph)); man(p, 'D', TRON.position.clone().add(V3(x - (PX + 1.0) + .1, .05, 0)), .9, 'agarre'); man(p, 'I', TRON.position.clone().add(V3(x - (PX + 1.0) - .1, .05, 0)), .9, 'agarre'); P3D.mirarA(p, TRON.position, .8); };
      if (t < tRb + .6) { tir(ELE, PX + .55, 0); tir(WI, PX + 1.45, 1); } else { pon(ELE, PX + .55, Q0 - .35, PI - .15, 0); act(ELE, t, ['aplaudir', t - tRb - .6]); pon(WI, PX + 1.45, Q0 - .35, PI + .3, 0); act(WI, t, ['celebrar', (t - tRb) % .8]); }
      return; }
    /* P21–P22 · Yeiner tacha su frase y dibuja un pluviómetro; Dayana lo guía */
    if (t < tDd) { cartelEn(t); CART.position.set(DX - .05, FY + .775, DZ + .02); CART.rotation.set(-PI / 2, 0, 0);
      pon(YE, DX + .78, DZ + .12, -PI / 2, FY); act(YE, t, ['de_pie', t * .7]); P3D.inclinar(YE, .32); const pt = t < tDc ? W(DX - .05 + .28 * (U(tDa + .3, tDa2 + 1.2, t) * 2 - 1), FY + .79, DZ + .02 - .02) : W(DX + .2 + .02 * Math.sin(t * 5), FY + .79, DZ + .02 + .05 * Math.sin(t * 2.3)); man(YE, 'D', pt, 1, 'agarre'); MARC.visible = true; MARC.position.copy(mh(YE, 'D')); MARC.rotation.set(.6, 0, .3); P3D.mirarA(YE, W(DX, FY + .78, DZ), .9);
      const sh = junto(YE, -.02, .14, -.2); CAMI.position.copy(sh); CAMI.rotation.set(0, YE.raiz.rotation.y, PI / 2); CAMI.dobla(.4);
      pon(DA, DX - .62, DZ - .42, .75, FY); act(DA, t, ['explicar_calma', t - tDa]); P3D.mirarA(DA, W(DX, FY + .78, DZ), .8); return; }
    /* P23 · cae la noche; vuelve la canoa con su farol */
    if (t < tOut - .05) { const u = U(tDd - .2, tOut + .5, t), x = lp(8.5, -3.5, u); CANOA.visible = true; CANOA.position.set(x, WY(t) + .16, QC + .65); CANOA.rotation.set(0, -PI / 2, .03 * Math.sin(t * 2.4)); pon(ELE, x + .55, QC + .65, -PI / 2, WY(t) + .05); act(ELE, t, ['remar', t * 1.1]); enM(REMO, ELE, 'D', { f: .1, y: -.1, rx: .5 + .5 * Math.sin(t * 2.6), rz: -.3 }); return; }
    /* P24 · el corredor con tinto; Yeiner con la camisa al hombro; la cámara sube sobre el pueblo */
    pon(DA, -5.0, .55, .15, FY); act(DA, t, ['toma_taza', t - tOut + 2]); pon(GU, -3.7, .45, -.2, FY); act(GU, t, ['toma_taza', t - tOut + 6]); pon(YE, -4.35, .62, 0, FY); act(YE, t, [t > 149.2 ? 'saludar' : 'esperar_joven', t > 149.2 ? t - 149.2 : t]);
    TAZA.forEach((q, i) => { const p = [DA, GU, YE][i]; if (i < 2) enM(q, p, 'D', { f: .02, y: .02 }); else if (t < 149.2) { man(YE, 'D', junto(YE, .3, .06, -.42), 1, 'agarre'); enM(q, YE, 'D', { f: .02, y: .03 }); } });
    const sh = junto(YE, -.02, .14, -.2); CAMI.position.copy(sh); CAMI.rotation.set(0, YE.raiz.rotation.y, PI / 2); CAMI.dobla(.4);
    P3D.mirarA(YE, camPos(), .5); P3D.mirarA(DA, cab(YE), .5); P3D.mirarA(GU, cab(YE), .5);
  };
  escenas();
  mezclaLuz = t => { if (t >= tEst - .05 && t < tEmp - .05) return { agu: 1 }; if (t >= t60 - .1 && t < tRopa - .05) return { sol: 1 };
    if (t >= 29.8 && t < 42.4) { const a = sm(33.4, 34.2, t) * (1 - sm(35.3, 35.8, t)), s = sm(35.3, 35.9, t) * (1 - sm(38.9, 39.5, t)), r = sm(38.9, 39.6, t), l = Math.max(0, 1 - a - s - r); return { llu: l, agu: a, sol: s, tar: r }; }
    const n = sm(tDd, tOut + 4, t) * .7; return { tar: 1 - n, noc: n }; };

  /* ---------------------------- planos ---------------------------- */
  const pS = planoDe('S', 'tar', { m: 10, z: 1 }), pC = planoDe('S', 'tar', { m: 3, near: .03 });
  PLANOS = [
    pS(0, [-15, 13, 26], [-2, 1, 1], 46, [-6.5, 6.2, 12.5], [.5, 1.1, -1], 42, { x: -2, z: 3, m: 26 }),
    pS(tLlo - .05, [-9.0, 1.35, 3.3], [-6.4, -.05, 8.6], 40, [-7.6, 1.35, 3.4], [-4.6, -.05, 8.8], 38, { x: -6, z: 8, m: 12 }),
    pS(tDay - .05, [-4.8, 1.55, 6.6], [-2.8, 1.1, 2.4], 40, [-.6, 1.55, 6.0], [.9, 1.1, .9], 40, { x: -1, z: 2, m: 9 }),
    pC(tRel, [-3.5, FY + 1.82, .45], [-3.55, FY + 1.85, -1.1], 27, [-3.52, FY + 1.82, .3], [-3.55, FY + 1.85, -1.1], 24, { x: -3.5, z: -1 }),
    pS(tQue - .05, [3.8, 1.7, 3.0], [-.6, -.35, 7.4], 42, [3.2, 1.6, 3.3], [-.8, -.35, 7.5], 40, { x: 0, z: 6, m: 8 }),
    pC(tPlu - .05, [2.95, 1.5, .25], [2.12, 1.4, -.75], 34, [2.85, 1.48, .15], [2.12, 1.4, -.75], 31, { x: 2.1, z: -.6, m: 3 }),
    pS(tH[0] - .05, [-1.4, 2.3, 7.0], [3.0, 1.0, -1.3], 44, [-.4, 2.1, 6.5], [3.0, 1.0, -1.3], 42, { x: 2, z: -.5, m: 10 }),
    pS(35.6, [-7.9, 1.75, 7.2], [-11.0, 1.35, 1.3], 44, [-9.0, 1.65, 6.8], [-11.0, 1.35, 1.3], 42, { x: -10.5, z: 2, m: 9 }),
    pS(tCon - .05, [1.5, 1.35, 3.1], [-1.4, .95, 3.7], 42, [.5, 1.3, 2.4], [-3.1, 1.0, 2.6], 42, { x: -2, z: 3, m: 8 }),
    pS(tO[0] - .05, [-3.0, 2.75, 4.5], [-5.0, FY + .85, -.05], 38, [-3.5, 2.65, 4.2], [-5.0, FY + .85, -.05], 36, { x: -4.8, z: 0, m: 6 }),
    pS(tO[1] - .05, [-7.0, FY + 1.5, 1.75], [-5.0, FY + 1.0, .05], 36, [-6.8, FY + 1.5, 1.6], [-5.0, FY + 1.0, .05], 34, { x: -5, z: 0, m: 5 }),
    pC(tO[2] - .05, [DX + .12, FY + 1.05, DZ + .72], [DX + .38, FY + .88, DZ - .04], 28, [DX + .16, FY + 1.03, DZ + .62], [DX + .38, FY + .88, DZ - .04], 24, { x: DX, z: DZ }),
    pS(tO[3] - .05, [-5.2, 1.45, 7.2], [-5.0, 2.0, -.4], 40, [-4.8, 1.5, 6.8], [-5.0, 2.0, -.4], 38, { x: -5, z: 0, m: 8 }),
    pS(tS1 - .05, [-4.95, FY + 1.3, 1.35], [-5.4, FY + 1.12, -.4], 32, [-5.05, FY + 1.28, 1.2], [-5.4, FY + 1.12, -.4], 30, { x: DX, z: 0, m: 4 }),
    pC(tRes - .05, [-5.05, FY + 1.22, .6], [-5.55, FY + .8, -.02], 30, [-5.12, FY + 1.2, .54], [-5.55, FY + .8, -.02], 27, { x: DX, z: 0 }),
    pS(tS2 - .05, [3.4, 1.15, 3.5], [.5, .75, 6.3], 40, [3.0, 1.1, 3.7], [.3, .75, 6.35], 38, { x: .5, z: 6, m: 7 }),
    pS(tS3 - .05, [-4.85, FY + 1.25, 1.8], [-5.15, FY + 1.16, -.45], 36, [-4.95, FY + 1.25, 1.6], [-5.15, FY + 1.16, -.45], 34, { x: DX, z: 0, m: 4 }),
    pS(tEst - .05, [-.6, 2.0, 5.9], [2.6, 1.0, -1.1], 44, [-.1, 1.9, 5.5], [2.6, 1.0, -1.1], 42, { x: 2, z: -.5, m: 9 }),
    pC(93.9, [2.8, 1.48, .42], [2.15, 1.42, -.3], 32, [2.72, 1.46, .35], [2.15, 1.42, -.3], 29, { x: 2.1, z: -.5, m: 3 }),
    pS(tEmp - .05, [6.5, 1.5, 1.6], [4.4, 1.1, 4.3], 40, [2.6, 1.5, 1.9], [.4, 1.0, 4.6], 40, { x: 3, z: 3.5, m: 9 }),
    pS(tYei - .05, [-4.45, FY + 1.22, 2.45], [-4.65, FY + .95, .2], 34, [-4.45, FY + 1.18, 2.2], [-4.65, FY + .95, .2], 32, { x: -4.6, z: .2, m: 5 }),
    pS(tCar - .05, [-4.3, FY + 1.06, 1.55], [-4.3, FY + 1.02, .4], 35, [-4.3, FY + 1.06, 1.4], [-4.3, FY + 1.02, .4], 33, { x: -4.3, z: .4, m: 4 }),
    pS(tVe - .05, [-3.6, FY + 1.35, 1.9], [-4.8, FY + 1.1, .05], 38, [-3.7, FY + 1.35, 1.75], [-4.8, FY + 1.1, .05], 36, { x: -4.7, z: 0, m: 5 }),
    pS(t60 - .1, [-8.4, 1.55, 5.2], [-11.0, 1.45, 1.4], 40, [-9.7, 1.5, 4.8], [-11.0, 1.45, 1.4], 38, { x: -10.6, z: 2, m: 8 }),
    pS(tRopa - .05, [-4.45, FY + 1.5, 3.1], [-4.55, FY + 1.05, -.05], 40, [-4.45, FY + 1.45, 2.85], [-4.55, FY + 1.05, -.05], 38, { x: -4.6, z: 0, m: 6 }),
    pS(tRis - .05, [-6.55, FY + 1.4, 1.55], [-4.85, FY + 1.12, -.05], 38, [-6.4, FY + 1.4, 1.45], [-4.85, FY + 1.12, -.05], 36, { x: -4.9, z: 0, m: 5 }),
    pS(tRb - .05, [3.4, 1.6, 2.6], [.3, .3, 5.6], 42, [3.0, 1.55, 2.8], [.5, .3, 5.7], 40, { x: .5, z: 5, m: 7 }),
    pC(tDa - .05, [-5.1, FY + 1.75, 1.0], [-5.42, FY + .78, .1], 30, [-5.15, FY + 1.7, .9], [-5.42, FY + .78, .1], 28, { x: DX, z: 0, m: 3 }),
    pS(tDc - .05, [-4.15, FY + 1.62, 1.55], [-5.25, FY + .95, .0], 36, [-4.25, FY + 1.6, 1.4], [-5.25, FY + .95, .0], 34, { x: DX, z: 0, m: 4 }),
    pC(130.6, [2.9, 1.55, .35], [2.12, 1.38, -.3], 32, [2.8, 1.52, .28], [2.12, 1.38, -.3], 29, { x: 2.1, z: -.5, m: 3 }),
    pS(tDd - .05, [-2.6, 1.7, 3.6], [3.8, .5, 9.5], 46, [-2.0, 1.7, 3.8], [.4, .5, 9.6], 44, { x: 1, z: 8, m: 12 }),
    pS(tOut - .05, [-4.45, FY + 1.35, 3.0], [-4.6, FY + 1.1, .2], 40, [-4.45, FY + 1.45, 3.6], [-4.6, FY + 1.1, .2], 40, { x: -4.6, z: .4, m: 6 }),
    pS(147.2, [-4.45, FY + 1.5, 3.7], [-4.6, FY + 1.1, .2], 40, [-1.5, 13, 24], [-3, 1.2, 0], 50, { x: -3, z: 3, m: 24 })];
  /* portada: Yeiner con la camisa en la cara y su cartelera */
  fotoPortada = P.foto(() => { const tt = tCam + .6; dibujar(tt); dibujar(tt); P.cam.position.set(-4.35, FY + 1.3, 1.85); P.cam.lookAt(-4.4, FY + 1.0, .3); P.cam.fov = P.fovAncho(38); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
