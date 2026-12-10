# Realismo 3D (dic-2026)
Personas con rostro y cuerpo reales, lugares con arquitectura, plantas, animales, interiores y luz de cine. Todo se arma con código; solo se descargan datos libres (CC0) de MakeHuman.

| Archivo | Qué trae | Dónde queda |
|---|---|---|
| `humano/humano.py` | arma a cada persona: cuerpo, rostro, piel, pelo, barba, ropa | `python3 -I motor3d/humano/humano.py reparto.json personas.js --tex 2048` |
| `fuente/humano3d.js` | les da movimiento, gestos, mirada, parpadeo y boca | `await P3D.crearHumano(gltf, P3D_HUMANOS.nombre)`; misma interfaz que las personas anteriores |
| `fuente/materia3d.js` | materiales con relieve: revoque, teja, ladrillo, adoquín, andén, madera, veta, zinc, pasto | `P3D.mtr.material('teja')` |
| `fuente/ciudad3d.js` | casas con ventanas hundidas, rejas, balcones, portones, tejados, locales, postes y cables | `P3D.ciu.casa(O, { estilo, pisos, color… })` |
| `fuente/lugares3d.js` | `panoramica`, `callejon`, `parque`, `ladera`, `iglesia`, `carro`, `sensor` | `P3D.lug.parque(L)` |
| `fuente/plantas3d.js` | urapán, eucalipto, ciprés, arrayán, guayacán, matas y pasto | `P3D.pla.arbol({ tipo, alto })` |
| `fuente/animales3d.js` | perro con pelaje y palomas | `P3D.ani.perro({ color })` |
| `fuente/interiores3d.js` | `cabina` de radio y objetos: micrófono, consola, portátil, audífonos, taza, libros, planta, silla, lámpara, parlante, reloj | `P3D.int.cabina(L)` |
| `fuente/luz3d.js` | cielo con nubes, sol, sombra de rincón, bruma, desenfoque y color | `P3D.luz.crearLuz(canvas, w, h, { hora })` |

## Cómo se usa
1. `L = P3D.luz.crearLuz(…)`, se agregan el lugar y los personajes a `L.sc`.
2. `L.sombra(x, y, z, radio, hondo)` y `L.ao(radio)`: radio grande en panorámicas (3), medio en calles (0,6) y pequeño en primeros planos (0,13) o detalles (0,045).
3. `L.prepara({ dinamicos: [grupos que se mueven] })` una vez: la sombra del lugar queda fija y solo se recalcula la de los personajes.
4. En cada cuadro: posar, `L.mira(pos, mira, fov)`, `L.foco(distancia, apertura)` y `L.render(t)`.

## Tiempos medidos (2 procesos, sin tarjeta gráfica)
Entre 2 y 4,5 s por cuadro y por proceso, según el plano: alrededor de 1,6 s por cuadro en total. El motor anterior en modo cine tarda ≈ 0,57 s.

## Falta
- Conectar estas personas y lugares con `reparto()`, las atmósferas y la plantilla de los videos.
- Prendas de oficio sobre este cuerpo (bata, delantal, ruana, gafas) y más interiores.
