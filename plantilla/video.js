/* =====================================================================
   PLANTILLA DE VIDEO AlexRMate (copiada por motor/nuevo.sh a videos/NN/)
   Solo se escribe lo propio del ejercicio: datos, tiempos, la mini película
   (makeScene) y la matemática de arriba. Todo lo demás lo hace el motor.
   Ejemplos completos y probados en ejemplos/reto2/*.js
   ===================================================================== */
const VIDEO = {
  dur: 140.0,                                   // = duración del audio + ~1 s (ffprobe)
  css: { '--ink': '#2B2D42', '--inkrgb': '43,45,66', '--shadow': '43,45,66', '--cream': '#fbf3e3', '--data': '#4F86C6', '--hi': '#F4A261' },
};
// Correcciones de texto de los subtítulos en español (símbolos: ×, ÷, θ, (1, 4)…): SENTS[n].es = '…';
// Traducción al inglés, una por frase de SENTS (mismo número de elementos):
const EN = ['…'];
const tP0 = frase(0).t0, tP1 = frase(0).t1 + .3;   // ← frase «Pausa e inténtalo»
const mtime = congelar(tP0, tP1);                    // la película se congela en la pausa
// Tiempos clave con palabra('…', desde) y secuencia([...], desde). Ej.: const tAns = frase(30).t0;

/* ---------- mini película (SVG 1010×720): se dibuja una vez y se actualiza con el estado ---------- */
function makeScene(svg, opt = {}) {
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: '#fde6d2' }, cam);   // cielo / fondo pastel
  // escenario, objetos que actúan con la medida real, personajes: makePerson(cam, {...}), walker([...])
  const p1 = makePerson(cam, { skin: '#d9a47e', hair: '#3b2a22', coat: '#4F86C6', pants: '#2b2d42', seed: 1 });
  const informe = makeInforme(cam), burbuja = makeBurbuja(cam), duda = makeDuda(cam);
  return function upd(S, t) {
    p1(Object.assign({ x: 300, y: 640, sc: 1.2 }, S.p1 || {}), t);
    informe(S.inf || {}); burbuja(S.bub || {}); duda(S.qm, 360, 300, t);
    T(cam, `translate(${jit(t, 4, 1.2)} 0)`);
  };
}

/* ---------- armado ---------- */
boot(VIDEO);
const { Z, MV } = buildStage('linear-gradient(180deg,#FBE3D2 0%,#FFF4E2 60%,#FBE3D2 100%)');
const scene = makeScene(MV, { id: 'm' });
CUSTOM.push(t0 => { const t = mtime(t0), S = {}; /* estado de la película según t */ scene(S, t); });

/* ---------- zona de arriba (y 140–930): tiras de papel con pc(strip(Z, html, x, y, tamaño, clase), entra, sale) ---------- */
// pc(strip(Z, 'Contexto', 540, 170, 54, 'teal'), 5, frase(3).t0 - .2);
// chip(Z, 'PASO 1 · …', frase(20).t0, frase(24).t0 - .2, '#4F86C6');
// buildOptions({ Z, opts: [['A', '…'], ['B', '…'], ['C', '…'], ['D', '…']], titulo: '¿…?', tTitulo: frase(9).t0, tIn: [..4 tiempos..],
//   tPausa: tP0, correcta: 'B', tDescarte: { A: .., B: .., C: .., D: .. }, tFin: frase(43).t0, ink: VIDEO.css['--ink'] });
// razones(Z, [['A: …', a, b], ['C: …', a, b]]);
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);

finish({
  EN, tOut: frase(0).t0,                               // ← frase «¿Qué tema quieres ver resuelto?»
  tema: 'Lectura de tablas y gráficas estadísticas',   // texto EXACTO de la lista fija de 20 temas
  portada: { bg0: '#FBE3D2', bg1: '#FFF4E2', tema1: 'Lectura de tablas', tema2: 'y gráficas estadísticas', historieta: '…',
    gancho1: '…', gancho2: '…', pregunta: 'RETO N · PREGUNTA N', artY: 690, artH: 560, artView: '0 90 1010 640',
    art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({}, t); } },
});
