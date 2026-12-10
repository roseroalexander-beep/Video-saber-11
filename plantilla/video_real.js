/* =====================================================================
   PLANTILLA DE VIDEO AlexRMate · PELÍCULA REALISTA (copiada por motor/nuevo.sh NN … real)
   Antes de programar: guion de rodaje en videos/NN/rodaje.md. Guía: motor3d/REALISMO.md
   1. videos/NN/personas.json: una ficha por personaje (rostro, piel, pelo, ropa). Se arman una vez:
      python3 motor3d/humano/humano.py videos/NN/personas.json videos/NN/personas.js
   2. SETS: los lugares de la historia.  3. PLANOS: la tabla del guion de rodaje, fila por fila.
   ===================================================================== */
const ATM = 'mediodia';                              // zona de arriba, al mismo momento del día que la historia: mediodia · nublado · atardecer · noche
const ZA = P3D.zona(ATM);
const VIDEO = { dur: 140.0, css: ZA.css };
const EN = ['…'];                                   // una traducción por frase de SENTS
const tP0 = frase(0).t0, tP1 = frase(0).t1 + .3;    // ← frase «Pausa e inténtalo»
const mtime = congelar(tP0, tP1);
const { clamp: cl, lerp: lp } = P3D, V = (x, y, z) => new THREE.Vector3(x, y, z), sm = x => { x = cl(x); return x * x * (3 - 2 * x); }, pulso = t => [.006 * Math.sin(t * 1.3), .005 * Math.sin(t * 1.7 + 1), 0];

boot(VIDEO);
const { BG, Z, MV } = buildStage(ZA.fondo);
P3D.decorarZona(BG, ATM);
MV.style.display = 'none';
window.ESPERAR = window.ESPERAR || [];

const SETS = {
  calle: { hora: 'manana', arma(L) { const P = P3D.lug.callejon(L); L.sc.add(P.g); const perro = P3D.ani.perro({}); L.sc.add(perro.raiz); return { anima: P.anima, perro, din: [perro.raiz] }; } },
  cabina: { hora: 'manana', ajuste: { sol: [.42, .27, -.7], env: 1, int: 4, expo: 1.12, nubes: .45 }, arma(L) { const P = P3D.int.cabina(L, { silla: 0 }); L.sc.add(P.g); return { anima: t => { P.anima(t); P.aire(1); } }; } },
};
const PLANOS = [   // a y b en segundos del video (los primeros 5 s son la portada)
  // plano general: camina con el perro. P3D.andar usa la caminata de una persona real y clava los pies (REALISMO.md, «Moverse como una persona»)
  { a: 0, b: 9, set: 'calle', quien: ['ana'], sombra: [0, 3, -5, 15, 50], ao: [.6, 1.4],
    actua(t, R, S) { const v = 1.05, alto = t => S.A && S.A.s(t) > .02 ? -.16 : 0; S.A ||= P3D.andar(R.ana, { clip: 'andar_suelto', v, s0: -.75 - 5 * v, ruta: s => [-.5 + .14 * s, s], y: t => alto(t), mirada: [[-9, V(.4, 1.4, 9)], [6.2, V(.5, .5, 5)], [7.6, V(.2, 1.5, 12)]] });
      const z = S.A.s(t); R.ana.animo = 'calma'; S.A.pose(t); S.perro.pose(t, { v, x: .48 + .1 * (z + .13), z: z + .13, y: alto(t), giro: .12, jadea: 1 }); },
    camara(t, _, R, L) { const h = pulso(t), k = cl((t - 5) / 4); L.mira([lp(1.15, .8, k) + h[0], lp(.85, 1.1, k) + h[1], lp(4.9, 8.75, k)], [lp(.1, .22, k), lp(1.05, .78, k), lp(-.6, 3.4, k)], 37); L.foco(5.2, .4); } },
  // primer plano: el lente se acerca, la cámara no (L.primerPlano)
  { a: 9, b: 14, set: 'cabina', quien: ['ana', 'leo'], sombra: [-.1, 1.35, -.95, 1.4, 14], ao: [.05, .9],
    actua(t, R, S) { const { ana, leo } = R, u = t - 9; S.Q ||= { ana: P3D.quieto(ana, { clip: 'explicar_calma', x: -.12, z: -1.02, giro: .1, cabeza: .8, parpadeos: [3.25], mirada: [[-9, V(0, 1.12, -.05)], [1.3, V(.75, 1.5, .6)]] }), leo: P3D.quieto(leo, { clip: 'cambia_peso', x: 1.15, z: -.2, giro: -1.3, mirada: [[-9, () => P3D.rostroDe(ana)]] }) };
      ana.animo = 'concentracion'; ana.gestos = [[1.4, 3.2, 'duda'], [3.3, 9, 'alivio']]; ana.habla = [[1.6, 3, '¿y si falta un dato?']]; S.Q.ana.pose(u); P3D.inclinar(ana, .14); S.Q.leo.pose(u); },
    camara(t, k, R, L) { L.primerPlano(P3D.rostroDe(R.ana), { ancho: lp(.52, .42, sm(k)), az: lp(.34, .2, k), mano: pulso(t), luz: { contra: 0, relleno: 1.05 } }); } },
];
let peli = null, fotoPortada = null;
const armado = (async () => { await P3D.fuentes(); const P = await P3D.peliculaReal(document.getElementById('movieW'), { reparto: ['ana', 'leo'], sets: SETS, planos: PLANOS }); fotoPortada = P.foto(12.8);   // un momento con los ojos abiertos y un gesto claro
  peli = t => P.dibuja(mtime(t)); })();
window.ESPERAR.push(armado);
CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });      // detrás de la portada no se dibuja (ahorra tiempo)

/* ---------- zona de arriba (y 140–930): pc(strip(Z, html, x, y, tamaño, clase), entra, sale antes del cierre) ---------- */
pauseCard(ST, tP0, tP1 - .1);

finish({
  EN, tOut: frase(0).t0,                              // ← frase «¿Qué tema quieres ver resuelto?»
  tema: 'Proporcionalidad y regla de tres',           // texto EXACTO de la lista fija de temas
  portada: { bg0: '#DCEEFB', bg1: '#FFF6E5', tema1: '…', tema2: '…', historieta: '…', gancho1: '…', gancho2: '…', pregunta: 'RETO N · PREGUNTA N',
    artY: 690, artH: 560, art: svg => { const im = s('image', { x: 0, y: 0, width: 1010, height: 720, preserveAspectRatio: 'xMidYMid slice' }, svg);
      armado.then(() => im.setAttribute('href', fotoPortada)); return t => im.setAttribute('transform', `translate(505 360) scale(${(1 + t * .012).toFixed(4)}) translate(-505 -360)`); } },
});
