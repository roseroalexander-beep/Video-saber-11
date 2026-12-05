/* =====================================================================
   Ejemplo · Película 3D dentro del motor (motor3d, dic-2026) · «Cinco minutos»
   Portada de 5 s → película 3D abajo (sin marco) + matemática arriba en tiras → cierre.
   Guion de rodaje en rodaje.md. Sin voz: data.js es sintético (en un video real lo crea nuevo.sh).
   Patrón para cualquier video 3D:
     1. const pel = (async () => { … })(); ESPERAR.push(pel)   ← la película se arma aparte y READY la espera
     2. dentro: crearPelicula(#movieW) → escenario con el kit → reparto(def, P) → tramos de cada personaje
        → trayecto() con las velocidades medidas → planos de cámara → sfx de pasos
     3. CUSTOM.push(t => peli(t)) para dibujar cada cuadro
   Estilo Grafito Cinemático según el momento del día (dic-2026): la historia pasa a las 5:55 p. m. → atmósfera «atardecer».
   La misma atmósfera manda en la película (cielo, sol, faroles, grado) y en la zona de arriba (fondo y colores de las tiras).
   ===================================================================== */
const ATM = 'atardecer';                             // mediodia · nublado · atardecer · noche (según el lugar y la hora de la historia)
const ZA = P3D.zona(ATM);
const VIDEO = { dur: 29.0, css: ZA.css };
const EN = ['Mariana has 1,200 meters to reach the store.', 'The store closes in 5 minutes: 300 seconds.', "Walking won't do it: she needs 4 m/s.", 'She runs! Four meters every second.',
  'Which topic do you want solved? Write it in the comments.', 'Follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const T0 = 5;                                        // la película empieza después de la portada
const { clamp: cl, lerp: lp, ease } = P3D;

boot(VIDEO);
const { BG, Z, MV } = buildStage(ZA.fondo);          // el fondo de arriba continúa el cielo de la película
P3D.decorarZona(BG, ATM);                            // trazos de grafito (+ estrellas de noche, vetas de nube al atardecer)
MV.style.display = 'none';                           // la película 3D reemplaza al SVG de la película
window.ESPERAR = window.ESPERAR || [];
let peli = null, fotoPortada = null;

/* ------------------------------ película 3D ------------------------------ */
const armado = (async () => {
  await P3D.fuentes();                               // los letreros se dibujan con Poppins: esperar la fuente
  const P = P3D.crearPelicula(document.getElementById('movieW'), { atm: ATM });
  // escenario: pueblo, tienda con reloj y persiana, letrero del dato, montañas
  P3D.suelo(P); P3D.calle(P, { z: .1 }); P3D.filaCasas(P, { desde: -30, hasta: 15 });
  const TX = 19.4, tie = P3D.tienda(P, { x: TX, avisoTexto: 'TIENDA DON JULIÁN' });
  const dibujaReloj = P3D.reloj(P, { x: TX + 2.55, y: 1.95, z: tie.frente + .1, r: .54 });
  for (let k = 0; k < 3; k++) { P.M(new THREE.BoxGeometry(.8, .45, .55), '#a9773f', TX + 1.0 + k * .9, .23, tie.frente + .55);
    for (let j = 0; j < 4; j++) P.M(new THREE.SphereGeometry(.13, 10, 8), ['#f4a261', '#e9c46a', '#d1495b'][k], TX + .75 + k * .9 + j * .17, .5, tie.frente + .55 + (j % 2 ? .1 : -.1)); }
  P3D.letrero(P, { texto: 'TIENDA  1.200 m  →', x: -3.1, z: -2.95 });
  for (let x = -26; x < 30; x += 9) if (x < 14 || x > 24) P3D.poste(P, x, -3.4);
  [[-24, -10, 1.3], [-12, -10.5, 1.5], [3, -11, 1.4], [12, -10, 1.2], [27, -9.5, 1.5], [-18, 6.5, 1.2], [8, 7.5, 1.4], [24, 6.8, 1.1]].forEach(a => P3D.arbol(P, ...a));
  P3D.montanas(P); const aves = P3D.aves(P);
  // reparto fijo (mismo pelo y piel en todos los planos)
  const R = await P3D.reparto({
    mariana: { piel: 'triguena', pelo: 'castano', peinado: 'largo', cuerpo: 'm', camisa: '#2a9d8f', pantalon: '#264653', zapatos: '#f4f1ea', bolso: '#e0a526', semilla: .7 },
    julian: { piel: 'morena', pelo: 'negro', peinado: 'corto', camisa: '#c8553d', pantalon: '#5b5f6b', zapatos: '#5a3a26', delantal: '#f3e6c8', mangaLarga: true, semilla: 1.9 },
  }, P);
  const MAR = R.mariana, JUL = R.julian;
  // velocidades medidas: caminar ×0,85 ≈ 1,4 m/s; correr ×1,22 = 4,0 m/s (los pies no patinan)
  const vW = P3D.medirVelocidad(MAR, 'walk') * .85, vR = P3D.medirVelocidad(MAR, 'run') * 1.22;
  MAR.tramos = [['walk', -2, 7.6, .35, .85], ['idle', 7.6, 10.5, .35], ['run', 10.5, 14.35, .25, 1.22], ['idle', 14.35, 99, .35]];
  JUL.tramos = [['idle', -2, 4.5, .3], ['headShake', 4.5, 6.6, .3], ['idle', 6.6, 13.6, .3], ['agree', 13.6, 99, .3]];
  JUL.raiz.position.set(TX + .75, 0, tie.frente + .75); JUL.raiz.rotation.y = -.75;
  const ruta = P3D.trayecto(-8, [[0, vW, .01], [7.4, 0, .5], [10.45, 4.0, .5], [14.15, 0, .4]]);
  const tag = P3D.etiqueta(P, '4 m/s'), polvo = P3D.polvo(P, { t0: 10.7, t1: 14.4, xFn: ruta.x, z: .3 });
  const colocar = t => { MAR.raiz.position.set(ruta.x(t), 0, .3); MAR.raiz.rotation.y = Math.PI / 2; return ruta.v(t); };
  // sonido: pasos sincronizados con los pies (más suaves cuando Mariana no está en el plano)
  P3D.pasos(MAR, colocar, 0, 15).forEach(([t, v]) => sfx(v < 2 ? 'paso' : 'carrera', T0 + t, t < 3.5 ? .7 : t < 7 ? .25 : 1));
  [3.5, 7, 10.5].forEach(t => sfx('whoosh', T0 + t - .3, .9)); for (let t = 3.55; t < 7; t += .5) sfx('tac', T0 + t, 1);
  sfx('metal', T0 + 4.3, 1); sfx('metal', T0 + 13.9, .8); sfx('thud', T0 + 9.45, 1); sfx('campana', T0 + 14.4, 1);
  // planos (guion de rodaje): general en travelling · reloj → medio · órbita sobre el hombro → frente · carrera de frente → llegada
  const TZ = tie.z, fr = tie.frente;
  function camara(t) {
    const x = ruta.x(t);
    if (t < 3.5) { const u = t / 3.5; P.plano({ pos: [x + 3.2 - u * .6, 1.75, 8.6], mira: [x + 2.8 - u * .5, 1.15, -1], fov: 34 }, { pos: [x + 3.2 - u * .6, 1.75, 8.6], mira: [x + 2.8 - u * .5, 1.15, -1] }, 0); return x; }
    // primer plano del reloj y corte al plano general de la tienda: en un alejamiento continuo el aviso quedaba cortado por el borde
    if (t < 5) { P.plano({ pos: [TX + 2.6, 1.95, TZ + 4.9], mira: [TX + 2.55, 1.95, TZ + 2.1], fov: 24 }, { pos: [TX + 2.6, 1.95, TZ + 4.9], mira: [TX + 2.55, 1.95, TZ + 2.1], fov: 21 }, ease((t - 3.5) / 1.5)); return TX; }
    if (t < 7) { P.plano({ pos: [TX + .2, 1.95, TZ + 12.6], mira: [TX + .4, 1.8, TZ + 2.2], fov: 38 }, { pos: [TX + .6, 1.85, TZ + 11.2], mira: [TX + .4, 1.8, TZ + 2.2], fov: 35 }, ease((t - 5) / 2)); return TX; }
    if (t < 10.5) { const u = ease((t - 7) / 3.5), th = lp(Math.PI * .86, Math.PI * .1, u), Rr = lp(1.8, 2.1, u), k = ease(cl((u - .04) / .2));
      P.cam.fov = 30; P.cam.updateProjectionMatrix(); P.cam.position.set(x + Rr * Math.cos(th), lp(1.75, 1.55, u), .3 + Rr * Math.sin(th)); P.cam.lookAt(lp(x + 5, x, k), lp(1.3, 1.42, k), lp(-.3, .3, k)); return x; }
    const u = cl((t - 10.5) / 4.5), e = ease(cl((t - 13.4) / 1.6));
    P.plano({ pos: [x + 5.2 - u * 1.6, .75, .9], mira: [x + .2, 1.35, 0], fov: 36 }, { pos: [TX - 3.2, 2.1, 7.6], mira: [TX - .9, 1.3, -1.6], fov: 36 }, e); return x + 2;
  }
  const dibujar = t => {
    colocar(t); MAR.pose(t); JUL.pose(t);
    dibujaReloj(55 + 5 * cl((t - 3.5) / 11.4), (300 * cl((t - 3.5) / 11.4)) % 60, 5);
    tie.persiana(.5 * ease((t - 4.2) / 3.2) - .24 * ease((t - 13.9) / .8));
    if (t < 10.5) { tag.position.set(ruta.x(t) + .05, 1.22 + .03 * Math.sin(t * 6), -.2); tag.scale.set(.6, .23, 1); } else { tag.position.set(ruta.x(t), 2.2 + .06 * Math.sin(t * 6), .3); tag.scale.set(1.15, .45, 1); }
    tag.material.opacity = cl((t - 10.6) / .35) * (1 - cl((t - 13.2) / .35)); tag.visible = t > 10.6 && t < 13.6;   // solo en la carrera (arriba ya está el dato)
    polvo(t); aves(t);
    const cx = camara(t); P.enMano(t); P.enfocarSol(cx, -1); P.render(t);
    return t;
  };
  fotoPortada = P.foto(() => dibujar(12.2));          // la portada usa un momento de acción: la carrera
  peli = t => dibujar(cl(t - T0, 0, 24));
  window.VEL = t => ruta.v(cl(t - T0, 0, 24));
})();
window.ESPERAR.push(armado);
CUSTOM.push(t => { if (peli) peli(t); });

/* ------------------------------ zona de arriba ------------------------------ */
const tt = x => T0 + x, fin = SENTS[4].t0 - .3;     // todo lo de arriba sale antes del cierre
CUSTOM.push(P3D.pinceladas(ST, { desde: T0, hasta: fin }));   // arcos de pincel en las 4 esquinas (después de la portada, antes del cierre)
pc(strip(Z, 'v = <span style="color:var(--data)">d</span> ÷ <span style="color:var(--data)">t</span>', 540, 150, 104, ''), tt(.3), fin);
const sd = strip(Z, 'd = <b id="cd">0</b> m', 300, 320, 62, 'teal'); pc(sd, tt(1.5), fin); counter(document.getElementById('cd'), tt(1.6), 1.3, 0, 1200, v => num(Math.round(v)));
const st = strip(Z, 't = <b id="ct">0</b> s', 780, 320, 62, 'teal'); pc(st, tt(3.9), fin); counter(document.getElementById('ct'), tt(4.0), 2.6, 0, 300);
pc(strip(Z, 'Caminando: 1,4 m/s × 300 s = 420 m &lt; 1.200 m ✗', 540, 450, 40, 'red'), tt(7.2), fin);
pc(strip(Z, 'v = 1.200 m ÷ 300 s', 540, 560, 66, ''), tt(8.3), fin);
const res = strip(Z, 'v = 4 m/s', 540, 680, 120, 'gold'); pc(res, tt(9.45), fin); ring(Z, 540, 760, 560, 160, tt(9.9), tt(12));
const sv = strip(Z, 'Velocidad de Mariana: <b id="vel">0,0</b> m/s', 540, 860, 38, ''); pc(sv, tt(10.5), fin);
CUSTOM.push(t => { const e = document.getElementById('vel'); if (e && window.VEL) e.textContent = window.VEL(t).toFixed(1).replace('.', ','); });

finish({
  EN, tOut: SENTS[4].t0,
  tema: 'Proporcionalidad y regla de tres',
  portada: { bg0: '#DCEEFB', bg1: '#FFF6E5', tema1: 'Proporcionalidad', tema2: 'y regla de tres', historieta: 'Cinco minutos', gancho1: '¿Llega antes', gancho2: 'de que cierren?', pregunta: 'EJEMPLO · PELÍCULA 3D',
    artY: 690, artH: 560, art: svg => { const im = s('image', { x: 0, y: 0, width: 1010, height: 720, preserveAspectRatio: 'xMidYMid slice' }, svg);
      armado.then(() => im.setAttribute('href', fotoPortada));
      return t => im.setAttribute('transform', `translate(505 360) scale(${(1 + t * .012).toFixed(4)}) translate(-505 -360)`); } },
});
