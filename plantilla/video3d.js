/* =====================================================================
   PLANTILLA DE VIDEO AlexRMate · PELÍCULA 3D (copiada por motor/nuevo.sh NN … 3d)
   Antes de programar: guion de rodaje en videos/NN/rodaje.md (premisa con reloj, reparto,
   cinco golpes, tabla de planos, continuidad, puentes arriba ↔ abajo).
   Ejemplo completo y probado: ejemplos/pelicula-3d/video.js · API: motor3d/LEEME.md
   ===================================================================== */
const VIDEO = { dur: 140.0, css: { '--ink': '#14213D', '--inkrgb': '20,33,61', '--shadow': '20,33,61', '--cream': '#fff6e5', '--data': '#2a7fb8', '--hi': '#FCA311' } };
const EN = ['…'];                                   // una traducción por frase de SENTS
const tP0 = frase(0).t0, tP1 = frase(0).t1 + .3;    // ← frase «Pausa e inténtalo»
const mtime = congelar(tP0, tP1);
const { clamp: cl, lerp: lp, ease } = P3D;

boot(VIDEO);
const { Z, MV } = buildStage('linear-gradient(180deg,#DCEEFB 0%,#e6f0f2 50%,#f6ecdc 75%,#FFF6E5 100%)');   // el fondo continúa el cielo de la película
MV.style.display = 'none';
window.ESPERAR = window.ESPERAR || [];
let peli = null, fotoPortada = null;

const armado = (async () => {
  await P3D.fuentes();
  const P = P3D.crearPelicula(document.getElementById('movieW'), { cielo: ['#e9f2f4', '#d7eaf5', '#fbe6c8', '#f7d9b0'] });
  P3D.suelo(P); P3D.calle(P, { z: .1 }); P3D.filaCasas(P, {});            // escenario del contexto (o propio con P.M y P3D.toon)
  const R = await P3D.reparto({
    a: { piel: 'triguena', pelo: 'castano', peinado: 'largo', cuerpo: 'm', camisa: '#2a9d8f', pantalon: '#264653' },
    b: { piel: 'morena', pelo: 'negro', peinado: 'corto', camisa: '#c8553d', pantalon: '#5b5f6b' },
  }, P);
  const vW = P3D.medirVelocidad(R.a, 'walk');
  R.a.tramos = [['walk', -2, 99, .3]]; R.b.tramos = [['idle', -2, 99, .3]];
  const ruta = P3D.trayecto(-6, [[0, vW, .01]]);
  const colocar = t => { R.a.raiz.position.set(ruta.x(t), 0, .3); R.a.raiz.rotation.y = Math.PI / 2; return ruta.v(t); };
  P3D.pasos(R.a, colocar, 0, VIDEO.dur).forEach(([t, v]) => sfx(v < 2 ? 'paso' : 'carrera', t, .8));
  const dibujar = t => {
    colocar(t); R.a.pose(t); R.b.pose(t);
    const x = ruta.x(t);                                                  // planos de la tabla del guion de rodaje
    P.plano({ pos: [x + 3, 1.7, 8.5], mira: [x + 2, 1.1, -1], fov: 34 }, { pos: [x + 2.4, 1.7, 8.5], mira: [x + 1.6, 1.1, -1] }, cl(t / 6));
    P.enMano(t); P.enfocarSol(x, -1); P.render();
  };
  fotoPortada = P.foto(() => dibujar(8));
  peli = t => dibujar(mtime(t));
})();
window.ESPERAR.push(armado);
CUSTOM.push(t => { if (peli) peli(t); });

/* ---------- zona de arriba (y 140–930): pc(strip(Z, html, x, y, tamaño, clase), entra, sale antes del cierre) ---------- */
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);

finish({
  EN, tOut: frase(0).t0,                              // ← frase «¿Qué tema quieres ver resuelto?»
  tema: 'Proporcionalidad y regla de tres',           // texto EXACTO de la lista fija de 20 temas
  portada: { bg0: '#DCEEFB', bg1: '#FFF6E5', tema1: '…', tema2: '…', historieta: '…', gancho1: '…', gancho2: '…', pregunta: 'RETO N · PREGUNTA N',
    artY: 690, artH: 560, art: svg => { const im = s('image', { x: 0, y: 0, width: 1010, height: 720, preserveAspectRatio: 'xMidYMid slice' }, svg);
      armado.then(() => im.setAttribute('href', fotoPortada)); return t => im.setAttribute('transform', `translate(505 360) scale(${(1 + t * .012).toFixed(4)}) translate(-505 -360)`); } },
});
