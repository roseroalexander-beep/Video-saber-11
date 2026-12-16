  /* ---------------------------- reparto (personajes del motor: proporciones reales, ropa y movimientos grabados) ---------------------------- */
  const R = await P3D.reparto({
    an: { cuerpo: 'm', piel: 'clara', pelo: '#3a2217', peinado: 'cola', aretes: true, semilla: 431, escala: .95, ropa: { sup: { tipo: 'esqueleto', color: '#C8102E', manga: 'sin', cuello: 'v', ribete: '#ffffff', vivo: '#ffffff', texto: '7' }, inf: { tipo: 'corto', color: '#1f2a44', vivo: '#ffffff' }, pies: { tipo: 'tenis', color: '#eceff1', media: '#f4f4f4' } } },
    ga: { cuerpo: 'h', piel: 'morena', pelo: '#15151c', peinado: 'rizado', semilla: 443, escala: .97, ropa: { sup: { tipo: 'esqueleto', color: '#d9a441', manga: 'sin', cuello: 'v', ribete: '#ffffff', vivo: '#ffffff', texto: '11' }, inf: { tipo: 'corto', color: '#3c5a6e', vivo: '#d9a441' }, pies: { tipo: 'tenis', color: '#222831', color2: '#d9a441', media: '#f4f4f4' } } } }, P), { an: AN, ga: GA } = R; ACT.push(AN, GA);
  AN.gestos = [[-2, 2.9, 'neutro'], [2.9, 4.9, 'concentracion'], [4.9, 7.7, 'sorpresa'], [7.7, 99, 'alegria']];
  GA.gestos = [[-2, 4.6, 'preocupacion'], [4.6, 7.7, 'sorpresa'], [7.7, 10.9, 'alegria'], [10.9, 99, 'sorpresa']];
  AN.habla = [[12.0, 12.9]]; GA.habla = [[8.9, 9.6]];
  const A0 = [.35, 1.3], G0 = [2.4, -3.0], haciaY = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]), ryA = haciaY(A0, [ARO.x, ARO.z]), ryG = haciaY(G0, A0), ryGA = haciaY(G0, [ARO.x, ARO.z]);
  const FA = V3(Math.sin(ryA), 0, Math.cos(ryA)), DA = V3(Math.cos(ryA), 0, -Math.sin(ryA));   // frente y lado de Antonella
  /* ---------- el balón: función pura del tiempo (en las manos, bote, vuelo en cámara lenta, red y rebotes) ---------- */
  const G9 = 9.8, salto = t => t > TL.despega && t < TL.aterriza ? Math.max(0, (t - TL.despega) * 3.1 - .5 * G9 * (t - TL.despega) ** 2) : 0;
  const pto = (f, d, y) => V3(A0[0], y, A0[1]).addScaledVector(FA, f).addScaledVector(DA, d);
  const enMano = t => { if (t < TL.agacha) { const sube = U(3.1, 3.6, t), hold = pto(.33, 0, lp(1.05, 1.15, sube)), lado = pto(.42, -.22, .95);
      if (t > TL.bote0 - .3 && t < TL.bote0) return hold.clone().lerp(lado, U(TL.bote0 - .3, TL.bote0, t));
      if (t >= TL.bote0 && t < TL.bote1) { const f = (t - TL.bote0) / (TL.bote1 - TL.bote0); return lado.clone().setY(lp(.95, .12, f * f)); }
      if (t >= TL.bote1 && t < TL.bote2) { const f = (t - TL.bote1) / (TL.bote2 - TL.bote1); return lado.clone().setY(lp(.12, .95, 1 - (1 - f) ** 2)); }
      if (t >= TL.bote2 && t < TL.bote2 + .35) return lado.clone().lerp(hold, U(TL.bote2, TL.bote2 + .35, t)); return hold; }
    const k = U(TL.despega - .1, TL.suelta, t), ag = sm(TL.agacha, TL.despega, t) * (t < TL.despega ? 1 : 0); return pto(lp(.33, .12, k), 0, lp(1.15 - .22 * ag, 2.28, k) + salto(t)); };
  const lentoV = ENERGIA.lento(TL.lentoA, TL.lentoB, .22), tv = t => lentoV(t) - TL.suelta;   // cámara lenta del vuelo (22 %)
  const P0 = enMano(TL.suelta), TT = tv(TL.aro), VB = V3((ARO.x - P0.x) / TT, (ARO.y + .06 - P0.y + .5 * G9 * TT * TT) / TT, (ARO.z - P0.z) / TT);
  const bola = t => { if (t < TL.suelta) return enMano(t); const q = tv(t); if (t <= TL.aro) return V3(P0.x + VB.x * q, P0.y + VB.y * q - .5 * G9 * q * q, P0.z + VB.z * q);
    const d = t - TL.aro, y0 = ARO.y + .06; if (d < .22) return V3(ARO.x, y0 - .62 * ease(d / .22), ARO.z + .04 * ease(d / .22));
    const y1 = y0 - .62, v1 = -2.6, tc = (v1 + Math.sqrt(v1 * v1 + 2 * G9 * (y1 - .12))) / G9, d2 = d - .22, x = ARO.x + .35 * d2, z = ARO.z + .04 + .9 * d2;
    if (d2 < tc) return V3(x, y1 + v1 * d2 - .5 * G9 * d2 * d2, z); let dd = d2 - tc; for (const hh of [1.15, .45, .16]) { const tt = 2 * Math.sqrt(2 * hh / G9); if (dd < tt) { const vv = Math.sqrt(2 * G9 * hh); return V3(x, .12 + vv * dd - .5 * G9 * dd * dd, z); } dd -= tt; } return V3(x, .12, z); };
  /* ---------------------------- C · la cancha ---------------------------- */
  ESCENA.C = t => {
    const tl = t;
    /* ---- Antonella ---- */
    if (t < TL.agacha) { pon(AN, ...A0, ryA, 0); act(AN, t, ['de_pie', t]); const b = bola(t), dr = t > TL.bote0 - .05 && t < TL.bote2 + .05;
      man(AN, 'D', dr ? b.clone().add(V3(0, .14, 0)) : b.clone().addScaledVector(DA, -.13), 1, 'abierta'); man(AN, 'I', dr ? pto(.2, .25, .95) : b.clone().addScaledVector(DA, .13), 1, 'abierta'); P3D.mirarA(AN, t < 1.5 ? b : ARO, .8); }
    else if (t < TL.aterriza + .5) { const y = salto(t), ag = t < TL.despega ? sm(TL.agacha, TL.despega - .05, t) : t > TL.aterriza ? 1 - sm(TL.aterriza, TL.aterriza + .45, t) : 0; pon(AN, ...A0, ryA, y); act(AN, t, ['de_pie', t]); P3D.agachar(AN, ag * .8, .32, .35);
      if (t < TL.suelta) { const b = bola(t); man(AN, 'D', b.clone().addScaledVector(DA, -.12).add(V3(0, -.04, 0)), 1, 'abierta'); man(AN, 'I', b.clone().addScaledVector(DA, .12).add(V3(0, -.04, 0)), 1, 'abierta'); }
      else { const k = U(TL.suelta, TL.suelta + .12, t); man(AN, 'D', pto(.48, -.05, 2.32 + y), 1, 'abierta'); man(AN, 'I', pto(.3, .28, 2.0 + y - .2 * k), 1, 'abierta'); }
      P3D.mirarA(AN, ARO, .8); }
    else if (t < TL.p6b) { pon(AN, ...A0, ryA, 0); act(AN, t, ['de_pie', t]); const k = 1 - U(5.5, 6.4, t); if (k > 0) { man(AN, 'D', pto(.48, -.05, 2.32), k, 'abierta'); man(AN, 'I', pto(.3, .28, 1.8), k, 'abierta'); } P3D.mirarA(AN, t < TL.aro + .3 ? bola(t) : ARO, .8); }
    else if (t < TL.p7a) { pon(AN, ...A0, ryA, 0); act(AN, t, ['celebrar', t - TL.p6b + .3]); P3D.mirarA(AN, P.cam.position, .5); }
    else { const ry = lp(ryA, haciaY(A0, G0), U(10.7, 11.3, t)); pon(AN, ...A0, ry, 0); act(AN, t, t < TL.p7b ? ['de_pie', t] : ['reir', t - TL.p7b]); if (t > TL.p7b) man(AN, 'D', junto(AN, .13, -.02, -.1), U(TL.p7b, TL.p7b + .25, t), 'abierta'); P3D.mirarA(AN, cab(GA), .7); }
    /* ---- Gael ---- */
    if (t < TL.aro) { pon(GA, ...G0, lp(ryG, ryGA, U(TL.suelta, TL.suelta + .7, t) * .8), 0); act(GA, t, ['de_pie', t]); P3D.agachar(GA, .55 * (1 - U(4.7, 5.2, t)), .2, .45);
      if (t > 6.2) { const k = U(6.2, 6.55, t); man(GA, 'D', junto(GA, .02, .13, .1), k, 'abierta'); man(GA, 'I', junto(GA, .02, -.13, .1), k, 'abierta'); } P3D.mirarA(GA, t < TL.suelta ? cab(AN) : bola(t), .8); }
    else if (t < TL.p7a) { let y = 0; for (const [a, d] of [[TL.p6a + .05, .55], [TL.p6a + .75, .5], [TL.p6a + 1.4, .38]]) if (t > a && t < a + d) { const f = (t - a) / d; y = 4 * .3 * f * (1 - f); }
      pon(GA, ...G0, ryG - .25, t > TL.p6a ? y : 0); act(GA, t, ['celebrar', t - TL.aro]); P3D.mirarA(GA, t < TL.p6a ? ARO : P.cam.position, .6); }
    else { pon(GA, ...G0, ryG - .25, 0); act(GA, t, ['celebrar', 1.05]); P3D.mirarA(GA, t > TL.palomaPosa + .3 ? cab(GA).add(V3(0, 1.2, .2)) : cab(AN), .7); }
    /* ---- balón y red ---- */
    const b = bola(t); BAL.position.copy(b); BAL.rotation.set(t >= TL.suelta ? -tv(t) * 18 : 0, 0, 0);
    { const g = RED.geometry, p = g.attributes.position, d = t - TL.aro, e = d > -.05 && d < 1.6 ? Math.exp(-Math.max(0, d) * 3.2) : 0, paso = cl((d + .05) / .25);
      for (let i = 0; i < p.count; i++) { const x = RED0[i * 3], y = RED0[i * 3 + 1], z = RED0[i * 3 + 2], f = -y / .43, bu = Math.sin(cl(paso * 1.3 - f * .3) * PI) * .45 * f * (d < .3 ? 1 : 0) + Math.sin(d * 18 - f * 3) * .12 * e * f, es = (d > 0 && d < .5 ? Math.sin(d / .5 * PI) * .14 : 0) * f + e * .04 * Math.sin(d * 14) * f;
        p.setXYZ(i, x * (1 + bu), y - es, z * (1 + bu)); } p.needsUpdate = true; g.computeVertexNormals(); TAB.rotation.x = d > 0 && d < 1 ? Math.sin(d * 30) * .012 * Math.exp(-d * 4) : 0; }
    marcador(t < TL.aro + .1 ? '58' : '61', '59', t < 3.9 ? '0:03' : t < 5.6 ? '0:02' : t < TL.bocina ? '0:01' : '0:00');
    /* ---- la paloma: en el tablero, se asusta con el swish y aterriza en la cabeza de Gael ---- */
    { const tab = V3(.35, 4.13, -6.0), dest = cab(GA).add(V3(0, .19, -.01));
      if (t < TL.palomaVuela) PAL.pose(t, { x: tab.x, y: tab.y, z: tab.z, giro: .6 + Math.sin(t * .7) * .3, pica: (t > 2.6 && t < 3.0) || (t > 5.4 && t < 5.8) ? 1 : 0, mira: t > TL.aro ? .5 : 0 });
      else if (t < TL.palomaPosa) { const f = (t - TL.palomaVuela) / (TL.palomaPosa - TL.palomaVuela), cu = new THREE.CatmullRomCurve3([tab, V3(1.8, 5.6, -6.2), V3(4.6, 5.2, -3.6), V3(3.4, 3.3, -1.6), dest.clone().add(V3(.1, .35, .2)), dest]), u = ease(f) * .5 + f * .5, q = cu.getPoint(u), q2 = cu.getPoint(Math.min(1, u + .02));
        PAL.pose(t, { x: q.x, y: q.y, z: q.z, giro: Math.atan2(q2.x - q.x, q2.z - q.z), vuela: 1, cabeceo: (q.y - q2.y) * 3 }); }
      else PAL.pose(t, { x: dest.x, y: dest.y, z: dest.z, giro: ryG + .9 + Math.sin(t * 1.3) * .2, vuela: t < TL.palomaPosa + .25 ? 1 - (t - TL.palomaPosa) / .25 : 0, cabeceo: t > TL.arrullo && t < TL.arrullo + .6 ? Math.sin((t - TL.arrullo) * 18) * .3 : 0 }); }
    /* ---- toma de seguimiento del balón en el aire (cámara lenta) ---- */
    if (t >= TL.p4 && t < TL.p5) { const k = sm(TL.p4, TL.p5, t), w = sm(6.6, 7.5, t) * .6; P.cam.position.set(b.x + 1.5 - .55 * k, b.y - 1.0 + .2 * k, b.z + 1.7 - 1.2 * k); P.cam.up.set(0, 1, 0); P.cam.lookAt(lp(b.x, ARO.x, w), lp(b.y, ARO.y, w), lp(b.z, ARO.z, w)); P.cam.rotateZ(.08 - .1 * k); P.cam.fov = P.fovAncho(lp(46, 52, k)); P.cam.updateProjectionMatrix(); }
  };
  escenas();

  /* ---------------------------- planos: cerca de las caras, un corte cada 1–2 s en los momentos clave ---------------------------- */
  const pC = planoDe('C', 'dia', { m: 10 }), fA = (d, lat, y) => [A0[0] + FA.x * d + DA.x * lat, y, A0[1] + FA.z * d + DA.z * lat];
  const fG = (ry, d, lat, y) => [G0[0] + Math.sin(ry) * d + Math.cos(ry) * lat, y, G0[1] + Math.cos(ry) * d - Math.sin(ry) * lat];
  PLANOS = [
    pC(0, [-2.4, 3.9, 6.4], [.2, 1.35, -4.2], 50, [-1.25, 1.85, 4.25], [.3, 1.55, -3.6], 45, { x: 0, z: -1, m: 12 }),
    pC(TL.p2, fA(1.0, .1, 1.55), [A0[0], 1.56, A0[1]], 31, fA(.8, .06, 1.56), [A0[0], 1.57, A0[1]], 28, { x: A0[0], z: A0[1], m: 4, cara: 1 }),
    pC(TL.p3, fA(1.9, -1.6, .42), [A0[0], 1.25, A0[1]], 46, fA(2.1, -1.4, .5), [A0[0] - .1, 2.6, A0[1] - .4], 50, { x: A0[0], z: A0[1], m: 5 }),
    pC(TL.p4, [1, 3, 0], [0, 3, -3], 46, null, null, null, { x: 0, z: -2, m: 9 }),
    pC(TL.p5, [1.65, 2.75, -3.0], [.05, 3.4, -5.7], 50, [1.45, 2.85, -3.25], [.05, 3.45, -5.7], 47, { x: 0, z: -5, m: 5 }),
    pC(TL.p6a, fG(ryG - .25, 2.0, .15, 1.15), [G0[0], 1.52, G0[1]], 40, fG(ryG - .25, 1.8, .1, 1.1), [G0[0], 1.58, G0[1]], 38, { x: G0[0], z: G0[1], m: 5 }),
    pC(TL.p6b, fA(1.4, .4, 1.25), [A0[0], 1.42, A0[1]], 36, fA(1.2, .35, 1.28), [A0[0], 1.42, A0[1]], 34, { x: A0[0], z: A0[1], m: 5 }),
    pC(TL.p7a, fG(ryG - .25, 1.75, .2, 1.65), [G0[0], 1.78, G0[1]], 36, fG(ryG - .25, 1.55, .18, 1.68), [G0[0], 1.74, G0[1]], 33, { x: G0[0], z: G0[1], m: 5 }),
    pC(TL.p7b, [A0[0] + .43 * 1.05 - .9 * .25, 1.55, A0[1] - .9 * 1.05 - .43 * .25], [A0[0], 1.5, A0[1]], 33, [A0[0] + .43 * .9 - .9 * .22, 1.55, A0[1] - .9 * .9 - .43 * .22], [A0[0], 1.5, A0[1]], 31, { x: A0[0], z: A0[1], m: 5 })];

  P3D.pasoIlustracion(P);   // bandas suaves, sombras frías, luces cálidas, trazo fino y grano de pincel
  /* ---------------------------- capa de energía: efectos de anime, cuadro de impacto y burbuja de reacción ---------------------------- */
  const E = ENERGIA.capa(P, MW), fg = E.fg, scr = E.scr;
  const BUR = [[1.0, 2.15, GA, .85], [5.45, 7.38, AN, .8], [7.95, 8.72, AN, .8]];   // burbujas de reacción: [desde, hasta, persona, distancia]
  const energia = t => {
    const W = E.W, H = E.H; E.limpiar();
    const bpos = E.burbuja(t, BUR);   // primer plano de la reacción (otra cámara)
    E.impacto(t, TL.swishFx);         // cuadro de impacto en tres tintas + destello
    FX.motas(fg, W, H, t, { n: 12 });
    if (t > TL.p2 && t < TL.p3) FX.velocidad(fg, W, H, -.25, .3, t, { n: 12, alfa: .3 });
    if (t > 3.25 && t < 3.75) { const e = cab(AN).addScaledVector(fre(AN), .1).addScaledVector(der(AN), -.035).add(V3(0, .035, 0)), [x, y] = scr(e), k = Math.sin(cl((t - 3.25) / .5) * PI); FX.destello(fg, x, y, 70 * k, t * 2, '#ffffff', k); }
    if (t > 4.08 && t < 4.75) { const [x, y] = scr(cab(AN)); FX.enfoque(fg, W, H, x, y + 110, Math.sin(cl((t - 4.08) / .67) * PI) * 1.2, t, { r0: .3, alfa: .75 }); }
    if (t > TL.suelta + .1 && t < TL.aro) { const p0 = scr(bola(t)), p1 = scr(bola(Math.max(TL.suelta + .01, t - (t > TL.lentoA && t < TL.lentoB ? .5 : .12)))), an = Math.atan2(-(p1[1] - p0[1]), p1[0] - p0[0]), L = Math.min(260, Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) * 1.4 + 60);
      for (let i = 0; i < 9; i++) { const a2 = an + (i - 4) * .06; FX.raya(fg, p0[0] + Math.cos(a2) * 34, p0[1] - Math.sin(a2) * 34, a2, L * (.6 + .5 * FX.hs(i + Math.floor(t * 15))), 'rgba(255,255,255,.8)', 4); } }
    const tinta = '#1d1020';
    FX.onomatopeya(fg, '¡BIIIP!', W * .7, H * .3, t, TL.bocina, TL.p5 - .05, { size: 104, rot: .1, relleno: '#ff5a3a', relleno2: '#ffd23a', borde: tinta, sombra: tinta });
    if (t > TL.swishFx && t < TL.swishFx + .55) { const [x, y] = scr(ARO); FX.enfoque(fg, W, H, x, y, 1 - (t - TL.swishFx) / .55, t, { r0: .22, n: 140, color: tinta, alfa: .8 }); FX.anillo(fg, x, y, 260, (t - TL.swishFx) / .45, '#ffffff', 16); }
    FX.onomatopeya(fg, '¡SWISH!', W * .36, H * .32, t, TL.swishFx + .02, TL.p6a - .15, { size: 172, rot: -.14, relleno: '#ffffff', relleno2: '#7fe3ff', borde: tinta, sombra: tinta, inclina: -.12 });
    if (t > TL.palomaVuela - .05 && t < TL.p6a) { const [x, y] = scr(PAL.raiz.position); FX.signo(fg, '!', x + 30, y - 60, 70, t, TL.palomaVuela - .05, { color: '#ffd23a', borde: tinta }); }
    if (t > TL.p6a && t < TL.p6b) { const [x, y] = scr(cab(GA)); for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2 + t * 1.5, r = 230 + 40 * Math.sin(t * 5 + i), k = .5 + .5 * Math.sin(t * 9 + i * 2); FX.destello(fg, x + Math.cos(a) * r, y + 120 + Math.sin(a) * r * .7, 30 * k + 10, t + i, i % 2 ? '#ffd23a' : '#ffffff', .9); }
      FX.onomatopeya(fg, '¡SÍÍÍ!', x - 270, y - 150, t, TL.p6a + .1, TL.p6b - .1, { size: 118, rot: -.18, relleno: '#f2b33d', relleno2: '#e07a3a', borde: tinta, sombra: tinta }); }
    if (t > TL.p6b && t < TL.p7a) { const [x, y] = scr(mh(AN, 'D')); FX.destello(fg, x + 30, y - 40, 60 * Math.abs(Math.sin(t * 7)), t * 3, '#ffd23a'); }
    if (t > TL.palomaPosa && t < TL.p7b + .1) { const [x, y] = scr(cab(GA)); FX.signo(fg, '?!', x + 160, y - 40, 84, t, TL.palomaPosa + .1, { color: '#ff4a5a', borde: tinta, rot: .2 }); if (t > TL.palomaPosa + .35) FX.gota(fg, x - 130, y + 20 + 12 * (t - TL.palomaPosa), 30, { borde: tinta }); }
    if (t > TL.arrullo && t < TL.p7b) { const [x, y] = scr(PAL.raiz.position); FX.notas(fg, x + 40, y - 40, t, TL.arrullo, {}); }
    if (t > TL.p7b + .15) { const [x, y] = scr(cab(AN)); FX.onomatopeya(fg, 'JA JA JA', x + 250, y - 40, t, TL.p7b + .2, TL.fin, { size: 76, rot: -.06, relleno: '#ff8ab3', relleno2: '#ffffff', borde: tinta, sombra: tinta }); }
    E.dibujarBurbuja(bpos);
  };
  peli = t => { dibujar(t); energia(t); };
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
Promise.all([document.fonts.ready, armado]).then(() => { refitAll(); window.READY = true; }).catch(e => console.error('ilustracion-energia: ' + (e && e.stack || e)));
