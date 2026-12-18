  /* ---------------------------- reparto (Bitaco, siglo XXI, mañana fresca) ---------------------------- */
  const R = await P3D.reparto({
    es: { cuerpo: 'm', piel: 'triguena', pelo: '#2c2622', peinado: 'mono', aretes: true, arrugas: .45, semilla: 401, ropa: { sup: { tipo: 'blusa', color: '#2f3f9a', manga: 'corta', cuello: 'redondo', estampa: 'flores', color2: '#f6e2f0', esc: .12 }, inf: { tipo: 'falda', color: '#4a3428', largo: .86, vuelo: .08 }, pies: { tipo: 'zapato', color: '#5a3a24' }, extra: { delantal: '#fbfaf6' } } },
    ha: { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'corto', semilla: 404, ropa: { sup: { tipo: 'camisa', color: '#6abf4a', manga: 'remangada', estampa: 'rayas', color2: '#f4f8ee', esc: .1 }, inf: { tipo: 'jean', color: '#2f4a6e' }, pies: { tipo: 'tenis', color: '#f4f4f0' } } },
    r1: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'trenza', semilla: 407, ropa: { sup: { tipo: 'camiseta', color: '#e0408a' }, inf: { tipo: 'jean', color: '#3f6391' }, pies: { tipo: 'botas', color: '#1f2327', caucho: true }, cabeza: { tipo: 'paja', color: '#e8d090' } } },
    r2: { cuerpo: 'm', piel: 'triguena', pelo: '#3a2618', peinado: 'cola', semilla: 410, ropa: { sup: { tipo: 'camiseta', color: '#f2c230' }, inf: { tipo: 'jean', color: '#2f4a6e' }, pies: { tipo: 'botas', color: '#1f2327', caucho: true }, cabeza: { tipo: 'panuelo', color: '#0b7c86', estampa: 'flores', color2: '#f6f0e0' } } },
    gi: { cuerpo: 'h', piel: 'triguena', pelo: '#a8a29a', peinado: 'corto', barba: 'sombra', arrugas: .6, semilla: 413, ropa: { sup: { tipo: 'camisa', color: '#c8102e', estampa: 'cuadros', color2: '#f4efe4', manga: 'remangada' }, inf: { tipo: 'pantalon', color: '#3a4250' }, pies: { tipo: 'botas', color: '#5a3a24' }, cabeza: { tipo: 'aguadeno', color: '#f0e8d8' } } } }, P), { es: ES, ha: HA, r1: R1, r2: R2, gi: GI } = R; ACT.push(ES, HA, R1, R2, GI);
  ES.gestos = [[-2, tTie, 'concentracion'], [tTie, tO[0], 'duda'], [tO[0], tS1, 'concentracion'], [tS1, tPer, 'neutro'], [tPer, tVas, 'duda'], [tVas, tClaro - .2, 'neutro'], [tClaro - .2, 999, 'alegria']];
  HA.gestos = [[-2, tSorb + .15, 'orgullo'], [tSorb + .15, tVas + 1.2, 'sorpresa'], [tVas + 1.2, tResp, 'preocupacion'], [tResp, 999, 'alegria']];
  R1.gestos = R2.gestos = [[-2, 999, 'alegria']]; GI.gestos = [[-2, 999, 'concentracion']];
  /* ---------- atajos ---------- */
  const camPos = () => P.cam.position.clone();
  const anda = (p, t, t0, a, b, clip = 'caminar', rit = 1, y = 0) => { if (t < t0) { pon(p, a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), y); act(p, t, ['de_pie', t]); return 0; } const u = camina(p, t, t0, a, b, clip, rit); p.raiz.position.y += y; return u; };
  const andaHasta = (p, t, t0, t1, a, b, clip = 'caminar', y = 0) => anda(p, t, t0, a, b, clip, Math.hypot(b[0] - a[0], b[1] - a[1]) / ((t1 - t0) * vel(p, clip)), y);
  const ruta = (p, t, L, clip = 'caminar', y = 0, ryF) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const [t0, x0, z0] = L[i], [t1, x1, z1] = L[i + 1]; if (t >= L[L.length - 1][0]) { const [, xa, za] = L[L.length - 2], [, xb, zb] = L[L.length - 1]; pon(p, xb, zb, ryF ?? Math.atan2(xb - xa, zb - za), y); act(p, t, ['de_pie', t]); return 1; } return andaHasta(p, t, t0, t1, [x0, z0], [x1, z1], clip, y); };
  const EX = -2.65, HX = -1.65, PZ = .24;   /* doña Esmeralda y Hamilton, de espaldas a la ventana, mirando hacia el cuarto */
  const tz = i => TAZON[i].casa;
  const zS = (j, x) => -44 + j * 1.65 + .35 * Math.sin(x * .06 + j * .7), zC = (j, x) => (zS(j, x) + zS(j + 1, x)) / 2;   /* surco j y el camino entre j y j + 1 */
  /* la tetera en la mano derecha, con el pico hacia +x (sirve en el tazón que tiene a su derecha) */
  const sirve = (p, t, i, k, t0) => { const b = tz(i), mano = b.clone().add(V3(-.27, .3 - .06 * k, -.02)); man(p, 'D', mano, 1, 'agarre'); TETE.visible = true; TETE.position.copy(mh(p, 'D')).add(V3(0, -.07, 0)); TETE.rotation.set(.15 + .75 * k, PI / 2, 0, 'YXZ'); TETE.updateMatrixWorld(true);
    if (k > .55) { const a = TETE.pico.clone().applyMatrix4(TETE.matrixWorld), c = b.clone().add(V3(0, .05, 0)), d = c.clone().sub(a); CHORRO.position.copy(a).addScaledVector(d, .5); CHORRO.scale.set(1, d.length(), 1); CHORRO.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); } P3D.mirarA(p, b, .9); };
  const lleno = [0, 0, 0], vap = [0, 0, 0], enMano = [null, null, null];
  const nivel = (i, f) => { const l = TAZON[i].liq; l.visible = f > .02; l.position.y = lp(.02, .07, f); l.scale.setScalar(lp(.55, 1, f)); };
  const sostiene = (i, p, l, q = {}) => { const g = TAZON[i]; g.position.copy(mh(p, l)).add(V3(0, q.y ?? -.04, 0)).addScaledVector(fre(p), q.f ?? .05); enMano[i] = g; };
  /* ---------- la vida de Bitaco en cada cuadro ---------- */
  const vida = t => {
    lleno[0] = t < tS1 + .3 ? 0 : U(tS1 + .6, tS1 + 2.8, t); lleno[1] = t < tEsm + .4 ? 0 : t > tSorb + .4 ? .55 : U(tEsm + 1.0, tEsm + 3.0, t); lleno[2] = t < tS1 - .1 ? 0 : 1;
    vap[0] = lleno[0] > .1 ? lp(1, .85, sm(tS1, tCat, t)) : 0; vap[1] = lleno[1] > .1 ? lp(1, .55, sm(tEsm, tO[3], t)) : 0; vap[2] = lleno[2] ? lp(.32, .08, sm(tAce, tAce + 3.5, t)) : 0;
    TAZON.forEach((g, i) => { g.position.copy(g.casa); g.rotation.set(0, 0, 0); nivel(i, lleno[i]); enMano[i] = null; });
    CHORRO.position.y = -50; TETE.visible = true; TETE.position.copy(ESTUFA.position).add(V3(0, .15, 0)); TETE.rotation.set(0, -.6, 0);
    RELJ.hora(7 * 60 + 2 + t * .1 + 10 * U(24.0, 27.6, t) + 10 * U(tS2 + .3, tS2 + 3.0, t) + 9 * U(tS3, tCat, t));
    SELLO.visible = t > tResp + .55; SELLO.scale.setScalar(t < tResp + .7 ? lp(1.6, 1, U(tResp + .55, tResp + .7, t)) : 1);
    /* pájaros que cruzan el valle y neblina que se levanta con la mañana */
    for (let i = 0; i < 26; i++) { const u = (t * (.035 + .01 * hash(i)) + hash(i * 3)) % 1, x = -40 + 80 * u, z = 6 + 30 * hash(i * 7) + 3 * Math.sin(t * .4 + i), y = 5 + 7 * hash(i * 11) + .6 * Math.sin(t * 1.3 + i), a = 1.1 * Math.sin(t * (9 + 3 * hash(i)) + i); PAJ.pon(x, y, z, 1.4, [0, PI / 2, a * .5], '#2a2a2a'); }
    const nb = lp(1, .45, sm(0, tCat, t)); for (let i = 0; i < 26; i++) { const x = -40 + 80 * hash(i * 5) + t * .15, z = 14 + 30 * hash(i * 9), y = HT(x, z) + 1.0 + 2.2 * hash(i * 3); NIE.pon(x, y, z, (5 + 4 * hash(i * 13)) * nb); }
    /* el perro del corredor */ RO.raiz.visible = true; RO.pose(t, { x: .45, y: FY, z: 2.45, giro: .2, sentado: 1, jadea: .2, cola: .3 + .35 * Math.sin(t * 3), mira: .3 * Math.sin(t * .6) });
    RUED.forEach(w => w.rotation.x = 0);
  };
  const vapor = (p, k, e = 1) => { for (let j = 0; j < Math.round(6 * k); j++) { const u = (vapT * (.45 + .2 * hash(j)) + hash(j * 7)) % 1; VAP.pon(p.x + .025 * Math.sin(vapT * 1.6 + j * 2) * (1 + u * 2), p.y + .12 + u * .3 * e, p.z + .02 * Math.cos(vapT * 1.3 + j), (.06 + .07 * u) * Math.sin(PI * u) * e, 0, '#ffffff'); } };
  let vapT = 0;
  const vaporTazas = t => { vapT = t; TAZON.forEach((g, i) => { if (vap[i] > .02) vapor(g.position, vap[i]); }); };
  /* ---------- la yipao en el camino ---------- */
  const YP0 = [7.2, 5.4, .67], yipRuta = u => { const q = RUTA.getPointAt(cl(u)), d = RUTA.getTangentAt(cl(u)); return [q.x, q.z, Math.atan2(d.x, d.z)]; };
  const yipao = (t, u, quieto) => { let x, z, ry; if (u <= 0) [x, z, ry] = YP0; else { const a = YP0, b = yipRuta(u * 1.0), k = U(0, .05, u); x = lp(a[0], b[0], k); z = lp(a[1], b[1], k); ry = lp(a[2], b[2], k); } yipEn(x, z, ry); RUED.forEach(w => w.rotation.x = u * 140); YIP.updateMatrixWorld(true);
    if (!quieto) { const s = V3(-.34, .66, -.08).applyMatrix4(YIP.matrixWorld); pon(GI, s.x, s.z, ry, s.y); act(GI, t, ['conducir', t]); P3D.mirarA(GI, V3(0, 0, 3).applyMatrix4(YIP.matrixWorld), .6);
      for (let i = 0; i < 10; i++) { const k = (t * 1.3 + hash(i)) % 1, p = V3(.5 * Math.sin(i * 2.1), .2 + k * .9, -1.8 - k * 1.2).applyMatrix4(YIP.matrixWorld); POL.pon(p.x, p.y, p.z, .5 + 1.4 * k); } } };
  /* ---------------------------- Bitaco (S) ---------------------------- */
  const recolecta = (p, t, x0, j, ph, cn) => { const x = x0 + .25 * Math.sin(t * .2 + ph), z = zC(j, x); pon(p, x, z, PI + .3 * Math.sin(t * .3 + ph), HT(x, z)); act(p, t, ['recoger', t * .8 + ph]); const c = junto(p, .14, -.22, -.9); CAN[cn].visible = true; CAN[cn].position.copy(c); CAN[cn].rotation.set(0, p.raiz.rotation.y, .1); man(p, 'I', c.clone().add(V3(0, .2, 0)), .8, 'agarre'); };
  ESCENA.S = t => { [ES, HA, R1, R2, GI].forEach(p => p.raiz.position.y = -60); vida(t); yipao(t, 0, true);
    const enCasa = () => { pon(ES, EX, PZ, PI, FY); };
    /* P1 · vuelo sobre los surcos: recolectoras y la casa */
    if (t < tEsm - .05) { recolecta(R1, t, -3.4, 33, 0, 0); recolecta(R2, t, -1.2, 34, 1.7, 1); vaporTazas(t); return; }
    /* P2 · doña Esmeralda sirve la taza de muestra */
    if (t < tExp - .05) { enCasa(); act(ES, t, ['de_pie', t * .5]); const k = U(tEsm + .3, tEsm + 1.0, t) * (1 - U(tEsm + 3.0, tEsm + 3.6, t)); if (k > .02) sirve(ES, t, 1, k, tEsm); else { man(ES, 'I', junto(ES, .3, -.1, -.6), .5, 'relajada'); P3D.mirarA(ES, tz(1), .8); } vaporTazas(t); return; }
    /* P3 · las cajas del lote; don Gildardo las sube al yipao */
    if (t < tSal - .05) { const u = ruta(GI, t, [[tExp - .1, 1.7, 3.7], [tExp + 3.7, 5.55, 4.15]], 'cargar_caminar'); const c = junto(GI, .34, 0, -.62); CAJ.visible = true; CAJ.position.copy(c); CAJ.rotation.set(0, GI.raiz.rotation.y, 0); man(GI, 'D', c.clone().addScaledVector(der(GI), .26), 1, 'agarre'); man(GI, 'I', c.clone().addScaledVector(der(GI), -.26), 1, 'agarre'); recolecta(R1, t, -3.4, 33, 0, 0); return; }
    /* P4 · el termómetro de la sala */
    if (t < tMod - .05) { enCasa(); act(ES, t, ['de_pie', t * .5]); return; }
    /* P5 · la taza humea; el reloj avanza mientras ella anota */
    if (t < tHam - .05) { enCasa(); act(ES, t, ['de_pie', t * .5]); if (t > 23.7) { man(ES, 'D', W(-2.82 + .02 * Math.sin(t * 9), TY + .02, -.18 + .01 * Math.cos(t * 7)), 1, 'agarre'); LAP.visible = true; LAP.position.copy(mh(ES, 'D')); LAP.rotation.set(.5, 0, .4); P3D.mirarA(ES, W(-2.85, TY, -.2), .9); P3D.inclinar(ES, .18); } else P3D.mirarA(ES, tz(1), .8); vaporTazas(t); return; }
    /* P6 · Hamilton entra seguro y levanta el dedo */
    if (t < tTie - .05) { enCasa(); act(ES, t, ['de_pie', t * .5]); const u = ruta(HA, t, [[tHam - .3, 1.55, 3.1], [tHam + 1.5, 1.4, .55], [tHam + 3.4, HX, PZ]], 'caminar_seguro', FY, PI); P3D.mirarA(ES, cab(HA), .6 * U(tHam + 1.5, tHam + 2.2, t)); if (u >= 1) { act(HA, t, ['de_pie', t]); const k = U(tMit - .2, tMit + .2, t); man(HA, 'D', junto(HA, .3, .12, .08), k, 'senalar'); P3D.mirarA(HA, cab(ES), .7); } vaporTazas(t); return; }
    /* P7 · doña Esmeralda levanta una ceja */
    if (t < tO[0] - .05) { enCasa(); act(ES, t, ['de_pie', t * .5]); pon(HA, HX, PZ, PI, FY); act(HA, t, ['de_pie', t]); man(HA, 'D', junto(HA, .3, .12, .08), 1, 'senalar'); P3D.mirarA(ES, cab(HA), .9); P3D.mirarA(HA, cab(ES), .7); vaporTazas(t); return; }
    /* P8 · los surcos: las recolectoras cosechan el cogollo */
    if (t < 43.6) { recolecta(R1, t, -3.4, 33, 0, 0); recolecta(R2, t, -1.4, 34, 1.7, 1); return; }
    /* P9 · Hamilton espera tamborileando los dedos */
    if (t < 48.1) { enCasa(); act(ES, t, ['de_pie', t * .5]); P3D.mirarA(ES, tz(1), .7); pon(HA, HX, PZ, PI, FY); act(HA, t, ['esperar', t]); const d = W(HX - .05 + .02 * Math.sin(t * 25), TY + .03 + .015 * Math.abs(Math.sin(t * 13)), -.18); man(HA, 'I', d, 1, 'abierta'); P3D.mirarA(HA, RELJ.g.position, .6); vaporTazas(t); return; }
    /* P10 · don Gildardo amarra las cajas en el yipao */
    if (t < tO[3] - .05) { const s = V3(-1.05, 0, -.9).applyMatrix4(YIP.matrixWorld); pon(GI, s.x, s.z, YP0[2] + PI / 2, 0); act(GI, t, ['de_pie', t]); const b = V3(-.4, 1.6, -.8).applyMatrix4(YIP.matrixWorld); man(GI, 'D', b.clone().add(V3(.05 * Math.sin(t * 6), .04 * Math.sin(t * 8), 0)), 1, 'agarre'); man(GI, 'I', b.clone().add(V3(0, -.15, .25)), 1, 'agarre'); P3D.mirarA(GI, b, .8); P3D.inclinar(GI, .1); return; }
    /* P11 · la cata: huele el té con los ojos cerrados */
    if (t < tS1 - .05) { enCasa(); const k = U(tO[3] + .4, tO[3] + 1.4, t); act(ES, t, ['de_pie', t * .5]); if (k > .02) { const m = tz(1).clone().lerp(cab(ES).addScaledVector(fre(ES), .2).add(V3(0, -.24, 0)), k); man(ES, 'D', m.clone().add(V3(.04, -.02, 0)), 1, 'agarre'); man(ES, 'I', m.clone().add(V3(-.05, -.03, 0)), 1, 'agarre'); TAZON[1].position.copy(m).add(V3(0, -.03, 0)); } P3D.mirarA(ES, TAZON[1].position, .9); P3D.inclinar(ES, .2 * k); vapor(TAZON[1].position, vap[1]); return; }
    /* P12 · PASO 1: sirve el té recién hecho (minuto 0) */
    if (t < tS2 - .05) { pon(ES, -1.85, PZ, PI, FY); act(ES, t, ['de_pie', t * .5]); const k = U(tS1 + .3, tS1 + .9, t) * (1 - U(tS1 + 3.0, tS1 + 3.6, t)); if (k > .02) sirve(ES, t, 0, k, tS1); else P3D.mirarA(ES, tz(0), .8); pon(HA, -.82, PZ, PI, FY); act(HA, t, ['de_pie', t]); P3D.mirarA(HA, tz(0), .8); vaporTazas(t); return; }
    /* P13 · PASO 2: el reloj gira; Hamilton se agacha a mirar la taza */
    if (t < tS3 - .05) { enCasa(); act(ES, t, ['de_pie', t * .5]); pon(HA, -.95, PZ - .02, PI + .3, FY); act(HA, t, ['de_pie', t]); P3D.inclinar(HA, .32 * U(tS2 + 3.4, tS2 + 4.4, t)); P3D.mirarA(HA, tz(0), .9); P3D.mirarA(ES, cab(HA), .7); man(HA, 'D', W(-1.0, TY + .02, -.1), .8 * U(tS2 + 3.4, tS2 + 4.4, t), 'abierta'); vaporTazas(t); return; }
    /* P14 · PASO 3: la casa al sol; travelling por las tres tazas */
    if (t < tCat - .05) { if (t > 82.9) { enCasa(); act(ES, t, ['de_pie', t * .5]); pon(HA, HX, PZ, PI, FY); act(HA, t, ['de_pie', t]); P3D.mirarA(ES, tz(2), .6); P3D.mirarA(HA, tz(0), .6); } else { recolecta(R1, t, -3.4, 33, 0, 0); recolecta(R2, t, -1.4, 34, 1.7, 1); } vaporTazas(t); return; }
    /* P15 · TURNO: papelitos con la temperatura de cada taza y la de la sala */
    if (t < tAce - .05) { enCasa(); act(ES, t, ['explicar_calma', t - tCat]); pon(HA, HX, PZ, PI, FY); act(HA, t, ['de_pie', t]); P3D.mirarA(ES, camPos(), .5); P3D.mirarA(HA, tz(1), .7);
      [['84 °C', 0], ['52 °C', 1], ['36 °C', 2]].forEach(([s, i]) => EP(7 + i, s, tz(i).x, TY + .24, tz(i).z, ['#c8501e', '#e8a818', '#2f8a4a'][i], U(tSer2[i] - .15, tSer2[i] + .2, t), .2));
      EP(10, 'sala 20 °C', -2.0, 1.98, .7, '#5a6a74', U(tCat + .3, tCat + .7, t), .3); vaporTazas(t); return; }
    /* P16 · el vapor de la última taza casi se apaga */
    if (t < tPer - .05) { enCasa(); act(ES, t, ['de_pie', t * .5]); pon(HA, HX, PZ, PI, FY); act(HA, t, ['de_pie', t]); P3D.mirarA(ES, tz(2), .6); vaporTazas(t); return; }
    /* P17–P19 · Hamilton toma su taza, sopla… sorbe… ¡se quema! */
    if (t < tVas - .05) { enCasa(); act(ES, t, ['de_pie', t * .5]); P3D.mirarA(ES, cab(HA), .8); pon(HA, HX, PZ, PI, FY);
      const lev = U(tPer + .3, tPer + 1.2, t), boca = cab(HA).addScaledVector(fre(HA), .13).add(V3(0, -.09, 0)), sube = U(tSor + .1, tSor + .8, t);
      if (t < tEst) { act(HA, t, ['de_pie', t]); const m0 = tz(1).clone().lerp(junto(HA, .32, -.1, -.38), lev).lerp(boca, sube * (t > tSorb - .3 ? 1 : .8)); man(HA, 'I', m0, lev > .02 ? 1 : 0, 'agarre'); man(HA, 'D', m0.clone().add(V3(.09, -.02, 0)), sube, 'agarre'); TAZON[1].position.copy(m0).add(V3(-.02, -.05, 0)); P3D.mirarA(HA, t < tSor ? cab(ES) : TAZON[1].position, .8); if (t > tSor + .9 && t < tSorb) for (let j = 0; j < 5; j++) { const u = (t * 2 + j * .2) % 1; VAP.pon(boca.x + .01, boca.y + .02 + .08 * u, boca.z - .02 - .25 * u, (.04 + .04 * u) * Math.sin(PI * u), 0, '#ffffff'); } vapor(TAZON[1].position, vap[1]); }
      else { const q = t - tEst; act(HA, t, [q < 1.2 ? 'saltar' : 'de_pie', q < 1.2 ? .25 + q * .7 : t]); const m0 = junto(HA, .4, -.15, -.45); man(HA, 'I', m0, 1, 'agarre'); TAZON[1].position.copy(m0).add(V3(0, -.05, 0)); TAZON[1].rotation.z = .25 * Math.sin(q * 14) * (1 - U(.2, 1.2, q)); man(HA, 'D', boca.clone().addScaledVector(fre(HA), .1 + .06 * Math.sin(q * 26)).add(V3(.04 * Math.sin(q * 26), 0, 0)), U(tQuem - .3, tQuem, t), 'abierta'); P3D.inclinar(HA, -.18 * U(0, .3, q)); P3D.mirarA(HA, camPos(), .5);
        for (let j = 0; j < 8; j++) { const u = ((t - tEst) * 1.5 + j * .13) % 1; VAP.pon(boca.x + .1 * Math.sin(j * 3), boca.y + .1 + .3 * u, boca.z - .1 * u, (.06 + .06 * u) * Math.sin(PI * u), 0, '#ffffff'); } }
      return; }
    /* P20 · doña Esmeralda le pasa el vaso de agua (a la temperatura de la sala) */
    if (t < tResp - .05) { enCasa(); pon(HA, HX, PZ, PI - .35, FY); const ent = U(tVas + .2, tVas + 1.2, t), toma = U(tVas + 1.3, tVas + 1.8, t), bebe = U(tVas + 1.9, tVas + 2.5, t) * (1 - U(tClaro - .2, tClaro + .4, t));
      act(ES, t, ['de_pie', t * .5]); const p0 = W(-3.25, TY + .07, -.4), mid = V3((EX + HX) / 2 + .05, 1.28, .0); const vp = p0.clone().lerp(mid, ent); if (toma < .5) { man(ES, 'D', vp, 1, 'agarre'); } VASO.visible = true;
      if (toma < .5) VASO.position.copy(vp); else { const b = cab(HA).addScaledVector(fre(HA), .12).add(V3(0, -.1, 0)), m = mid.clone().lerp(b, bebe); man(HA, 'D', m, 1, 'agarre'); VASO.position.copy(m); VASO.rotation.set(0, 0, -.9 * bebe); man(ES, 'D', junto(ES, .25, .1, -.65), 1 - toma, 'relajada'); }
      act(HA, t, ['de_pie', t]); man(HA, 'I', junto(HA, .32, -.18, -.5), 1, 'agarre'); TAZON[1].position.copy(mh(HA, 'I')).add(V3(0, -.05, 0)); P3D.mirarA(HA, t < tClaro ? VASO.position : TERM.position, .8); P3D.mirarA(ES, cab(HA), .8); return; }
    /* P21 · el sello rojo «VIAJA» */
    if (t < tDa - .05) { pon(ES, 2.15, 2.45, PI / 2, FY); act(ES, t, ['de_pie', t * .5]); const k = U(tResp + .1, tResp + .45, t), up = U(tResp + .7, tResp + 1.1, t); const p = W(2.62 - .06 * (1 - k) - .06 * up, FY + .64, 2.45); man(ES, 'D', p, 1, 'agarre'); TIMB.visible = true; TIMB.position.copy(p).add(V3(.02, 0, 0)); TIMB.rotation.set(0, 0, PI / 2); P3D.mirarA(ES, W(2.66, FY + .64, 2.45), .9); return; }
    /* P22 · el yipao arranca y baja entre los surcos */
    if (t < tDc - .05) { yipao(t, U(tDa + .6, tDc + 2.5, t) * .34, false); if (t < 119.5) { pon(HA, 1.4, 2.6, .7, FY); act(HA, t, ['saludar', t - tDa]); } else { recolecta(R1, t, 6.6, 40, 0, 0); recolecta(R2, t, 13.2, 39, 1.7, 1); } return; }
    /* P23 · corredor: Hamilton se abanica la lengua con una hoja; doña Esmeralda saborea tranquila */
    if (t < tOut - .05) { pon(HA, -3.0, 1.72 + .57, 0, FY + .45 - .52); act(HA, t, ['sentado', 1.2]); const ab = cab(HA).addScaledVector(fre(HA), .16).add(V3(0, -.06, 0)); man(HA, 'D', ab.clone().add(V3(.06 * Math.sin(t * 16), 0, 0)), 1, 'agarre'); HOJA.visible = true; HOJA.position.copy(mh(HA, 'D')); HOJA.rotation.set(0, .3 * Math.sin(t * 16), 0); P3D.mirarA(HA, camPos(), .4);
      pon(ES, -3.95, 2.35, .9, FY); act(ES, t, ['toma_taza', t - tDc + 2]); TAZA2.visible = true; enM(TAZA2, ES, 'D', { f: .02, y: .02 }); P3D.mirarA(ES, cab(HA), .6); return; }
    /* P24 · despedida desde el corredor y la grúa sobre el valle */
    pon(ES, -.6, 2.55, .15, FY); act(ES, t, [t > 136 && t < 141 ? 'saludar' : 'de_pie', t]); pon(HA, .4, 2.6, -.1, FY); act(HA, t, ['saludar', t - tOut]); P3D.mirarA(ES, W(10, 0, 20), .5); P3D.mirarA(HA, W(10, 0, 20), .5); yipao(t, .34 + .5 * U(tOut, VIDEO.dur, t), false); recolecta(R1, t, 6.6, 40, 0, 0); recolecta(R2, t, 13.2, 39, 1.7, 1);
  };
  /* utilería extra: la caja que carga don Gildardo y la taza del corredor */
  var CAJ = sue(g => en(g, B(.56, .42, .42), MCA, 0, 0, 0)), TAZA2 = sue(g => { en(g, Cy(.035, .03, .075, 16), mt('#f6f2ea', { roughness: .3 }), 0, 0, 0); en(g, new THREE.TorusGeometry(.022, .006, 6, 12), mt('#f6f2ea'), .04, 0, 0).rotation.y = PI / 2; en(g, Cy(.03, .03, .005, 14), mt('#7a3a10'), 0, .032, 0); });
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pE = planoDe('S', 'man', { m: 14, z: 6 }), pI = planoDe('S', 'sal', { m: 4, x: -1.8, z: -.5, near: .03 }), yH = (x, z) => HT(x, z);
  const PH = [-6.6, yH(-6.6, 13.1) + 1.55, 13.1];
  PLANOS = [
    pE(0, [-16, 14, 34], [-2, -1, 8], 44, [-9, 6.5, 22], [0, 1, 2], 42, { x: -2, z: 8, m: 26 }),
    pE(tBit - .05, [-16, 14, 34], [-2, -1, 8], 44, [-9, 6.5, 22], [0, 1, 2], 42, { x: -2, z: 8, m: 26 }),
    pI(tEsm - .05, [-1.75, 1.62, -2.35], [-2.35, 1.32, -.1], 34, [-1.85, 1.58, -2.1], [-2.35, 1.3, -.1], 31),
    pE(tExp - .05, [2.0, 1.8, 9.0], [4.4, 1.0, 3.6], 42, [2.6, 1.7, 8.6], [4.6, 1.0, 3.8], 40, { x: 5, z: 4, m: 8 }),
    pI(tSal - .05, [-.08, 1.68, .2], [-.05, 1.66, 1.08], 34, [-.07, 1.68, .35], [-.05, 1.66, 1.08], 30, { x: 0, z: .8, m: 2 }),
    pI(tMod - .05, [-1.75, 1.34, -1.1], [-2.12, 1.1, -.35], 30, [-2.35, 1.32, -1.05], [-2.12, 1.1, -.35], 28, { x: -2.1, z: -.3, m: 2 }),
    pI(23.6, [-2.4, 1.75, -2.3], [-2.4, 2.05, 1.0], 42, [-2.0, 1.75, -2.05], [-2.3, 2.05, 1.0], 40),
    pI(tHam - .05, [-.6, 1.6, -1.9], [1.3, 1.35, .9], 40, [-.6, 1.6, -1.8], [-.4, 1.4, .3], 40),
    pI(tTie - .05, [-2.62, 1.68, -.62], [EX, 1.64, PZ], 28, [-2.6, 1.68, -.55], [EX, 1.64, PZ], 26, { x: EX, z: 0, m: 2 }),
    pE(tO[0] - .05, PH, [-2.6, yH(-2.6, 11.3) + .9, 11.3], 40, [PH[0] + 1.4, PH[1] + .1, PH[2] - .3], [-1.6, yH(-1.6, 11.6) + .9, 11.6], 38, { x: -3, z: 11.3, m: 7 }),
    pI(43.6, [-1.05, 1.55, -1.6], [HX, 1.35, .05], 34, [-1.15, 1.55, -1.5], [HX, 1.35, .05], 32, { x: -1.7, z: 0, m: 2 }),
    pE(48.1, [4.4, 1.7, 7.8], [6.3, 1.3, 5.1], 38, [4.7, 1.7, 7.5], [6.3, 1.3, 5.1], 36, { x: 6.5, z: 5.5, m: 6 }),
    pI(tO[3] - .05, [-2.4, 1.6, -.82], [EX, 1.58, PZ], 30, [-2.5, 1.6, -.74], [EX, 1.58, PZ], 28, { x: EX, z: 0, m: 2 }),
    pI(tS1 - .05, [-1.2, 1.7, -2.15], [-1.55, 1.2, -.2], 36, [-1.45, 1.66, -1.95], [-1.55, 1.2, -.2], 34),
    pI(tS2 - .05, [TX, 2.95, .4], [TX, 2.95, 1.06], 30, [TX, 2.95, .5], [TX, 2.95, 1.06], 26, { x: TX, z: .8, m: 2 }),
    pI(72.0, [.2, 1.55, -1.45], [-1.6, 1.3, -.05], 38, [.05, 1.52, -1.3], [-1.6, 1.3, -.05], 36),
    pE(tS3 - .05, [-9, 4.5, 14.5], [-1, 1.8, 0], 42, [-8.2, 6.0, 14.5], [-1, 1.6, 0], 42, { x: -2, z: 4, m: 14 }),
    pI(82.9, [-4.2, 1.3, -.8], [-2.1, 1.12, -.3], 30, [-4.0, 1.32, -.98], [-2.1, 1.12, -.3], 28, { x: -2.1, z: -.3, m: 2.5 }),
    pI(tCat - .05, [-2.1, 1.78, -2.65], [-2.1, 1.25, -.3], 42, [-2.1, 1.74, -2.5], [-2.1, 1.25, -.3], 42),
    pI(tAce - .05, [-2.55, 1.28, -1.0], [-2.9, 1.12, -.35], 28, [-2.7, 1.24, -.85], [-2.9, 1.12, -.35], 24, { x: -2.9, z: -.3, m: 2 }),
    pI(tPer - .05, [-1.9, 1.6, -1.75], [HX, 1.45, PZ], 34, [-1.85, 1.6, -1.6], [HX, 1.45, PZ], 32),
    pI(tSor - .05, [-1.45, 1.66, -.95], [HX, 1.6, PZ], 30, [-1.5, 1.65, -.88], [HX, 1.6, PZ], 28, { x: HX, z: 0, m: 2 }),
    pI(tEst - .05, [-1.4, 1.64, -1.1], [HX, 1.58, PZ], 32, [-1.45, 1.62, -1.0], [HX, 1.58, PZ], 30, { x: HX, z: 0, m: 2 }),
    pI(tVas - .05, [-2.15, 1.58, -2.05], [-2.15, 1.42, .1], 38, [-2.15, 1.56, -1.85], [-2.15, 1.42, .1], 36),
    pE(tResp - .05, [.9, 1.65, 4.3], [2.45, 1.25, 2.45], 36, [1.05, 1.62, 4.1], [2.45, 1.22, 2.45], 33, { x: 2.4, z: 2.6, m: 3 }),
    pE(tDa - .05, [2.6, 1.7, 8.4], [7.0, 1.1, 5.2], 40, [3.4, 1.9, 9.6], [9.0, .4, 8.6], 40, { x: 6, z: 6, m: 8 }),
    pE(119.5, [5.6, 4.6, 12.2], [10.8, yH(10.8, 14) + .6, 14.5], 42, [6.6, 3.6, 18.4], [10.2, yH(10.2, 21) + .5, 21.5], 42, { x: 9, z: 17, m: 10 }),
    pE(tDc - .05, [-1.2, 1.5, 2.75], [-3.3, 1.1, 1.95], 42, [-1.4, 1.48, 2.7], [-3.3, 1.1, 1.95], 40, { x: -2.5, z: 2.5, m: 4 }),
    pE(tOut - .05, [.8, 1.6, 6.2], [-.1, 1.5, 2.6], 40, [1.1, 1.7, 6.8], [-.1, 1.5, 2.6], 40, { x: 0, z: 3, m: 7 }),
    pE(139.0, [0, 3.2, 9.5], [8, -1.5, 24], 44, [-2, 9, 6], [10, -4, 32], 48, { x: 6, z: 16, m: 22 })];
  /* portada: Hamilton se quema; doña Esmeralda lo mira con una ceja levantada */
  fotoPortada = P.foto(() => { const tt = tEst + .55; dibujar(tt); dibujar(tt); P.cam.position.set(-1.75, 1.64, -1.15); P.cam.lookAt(-2.0, 1.52, PZ); P.cam.fov = P.fovAncho(40); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
