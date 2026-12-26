# Realismo 3D (dic-2026)
Personas con rostro y cuerpo reales, lugares con arquitectura, plantas, animales, interiores y luz de cine. Todo se arma con código; solo se descargan datos libres (ver `humano/LICENCIAS.md`).

## Un video completo, paso a paso
1. `bash motor/setup.sh` y `bash motor3d/setup3d.sh`, una vez por chat.
2. `bash motor/nuevo.sh NN guion.txt audio.mp3 real` copia `plantilla/index_real.html`, `video_real.js` y `personas.json`.
3. Escribir la ficha de cada personaje en `videos/NN/personas.json` y armarlos: `python3 motor3d/humano/humano.py videos/NN/personas.json videos/NN/personas.js` (unos 10 s por persona).
4. En `video.js`, los lugares van en `SETS` y la tabla del guion de rodaje va en `PLANOS`, fila por fila. `P3D.peliculaReal` abre cada lugar cuando hace falta, conserva a las mismas personas en todos y corta entre planos.
5. Revisar con `motor/render.py videos/NN shots …`, producir con `motor/rend.sh` y cerrar con `motor/final.sh`.

## Rostros (humano/rostro.py, fuente/rostro3d.js)
- La cabeza viene de **ICT-FaceKit**: escaneos de personas, con 53 músculos, ojos, dientes, encías y lengua. Se une al cuerpo por el cuello. `registro.npz` guarda qué punto de una cabeza corresponde a cuál de la otra, y la sombra de los rincones.
- La piel se deforma en cada cuadro y sus normales se recalculan: las mejillas suben, los párpados siguen la mirada y las arrugas de frente, ceño, ojos y boca aparecen con el gesto.
- Cejas, pestañas y cabello van pelo por pelo (`humano/pelo.py`).
- `"real": false` en la ficha vuelve a la cabeza simple de MakeHuman, para gente lejana.

### Ficha de una persona
| Campo | Qué hace |
|---|---|
| `sexo` (`m` mujer, `h` hombre), `edad`, `origen` {cau, asi, afr}, `peso`, `musculo`, `altura` | cuerpo y base del rostro |
| `semilla`, `variacion` (0,4–0,7), `caracter` (1,2–1,6) | quién es: cambiar la semilla da otra persona; más `variacion`, más rasgos propios; más `caracter`, más se notan sexo y origen |
| `tono` (0,7 oscuro – 1 claro), `croma`, `rubor`, `ojeras`, `lunares`, `pecas` | piel |
| `peinado`: corto, lado, melena, suelto, bob, cola, recogido, rizado, afro | con `color`, `raya`, `lado`, `rizo`, `mechones`, `linea` (baja o sube el nacimiento, en cm), `entradas`, `pelo_largo` |
| `ojos`: darkbrown, brown, lightbrown, hazel, green, blue, grey | |
| `barba`: sombra, completa, bigote, candado; `barba_fuerza` | |
| `labial`, `labial_fuerza`, `ceja_grosor`, `ceja_densidad`, `pestana_largo` | |
| `ropa`, `ropa_color` {arriba, abajo, estampa, color2}, `zapatos` | |
| `flequillo` (0–1) | capul. En pelo corto cae hacia un lado y queda bien en adolescentes (0,6) |
| `gafas` (`redondas`, `rectas`), `gafas_color`, `aretes` (`perla`, `aro`) | van unidos a la cabeza |
| `canas`, `arrugas` (0–1), `barba_largo`, `armonia` (0–1) | salen de la edad si no se escriben |

### Edades: primero la historia, después la ficha
La edad de cada personaje sale de lo que pide la película: su oficio, su experiencia y su relación con los demás. Nunca todos de la misma edad. Con solo escribir `edad`, `segun_edad` (en `humano.py`) ajusta lo demás, y cualquier campo escrito en la ficha manda.

| Edad | Qué cambia solo |
|---|---|
| 6–12 | cabeza grande para el cuerpo, ojos grandes, cuello delgado, piel lisa, sonríe con los ojos abiertos y es inquieto |
| 13–17 | cuerpo en crecimiento, pelo con nacimiento bajo, piel lisa |
| 18–35 | proporciones adultas, piel firme, primeras líneas solo con el gesto |
| 36–55 | canas que empiezan por las sienes, líneas suaves en reposo, entradas en hombres |
| 56–80 | pelo gris o blanco, arrugas y manchas, párpado más bajo, labios finos, espalda un poco encorvada, gestos más lentos |

- Reparto de ejemplo ya probado: `humano/ejemplo_edades.json` (8, 15, 24, 46 y 70 años).
- **Todos se ven bien**: `armonia` (1 por defecto) favorece los rasgos de los adultos. Los mayores van elegantes.
- **Menores de 18**: tiernos, sanos y propios de su edad. El programa solo acepta la ropa cubierta de `ROPA_MENORES`, les quita el maquillaje y no les aplica `armonia`.
- Para quien camina, pantalón. La falda recta solo sirve si el personaje está quieto, porque las piernas la atraviesan.

### Humor: preparación, accidente, silencio, reacción
1. **Preparación**: el personaje está muy seguro de sí (`orgullo`, `decision`) y la música lo acompaña.
2. **Accidente** pequeño y sin daño, a mitad de la pose. La cámara se abre para que se vea completo.
3. **Silencio** de 2 a 3 s: la música se corta y el personaje no se mueve; solo los ojos (`p.ojosA(punto)`), un parpadeo y una mirada resignada a la cámara.
4. **Reacción** de otro personaje, de la sorpresa a la risa.
5. **Remate**: el accidente sigue ahí en el último plano.

Ejemplo probado: la paloma que se posa en la cabeza (`P3D.ani.paloma()`). `q.pose(t, { x, y, z, giro, vuela, pica, mira, ladea, echada })` la hace volar, aterrizar, echarse y picotear.

### Actuación
- `p.animo` es el estado de base. `p.gestos = [[a, b, 'duda', fuerza], …]` son los cambios. Emociones: neutro, calma, alegria, risa, sorpresa, asombro, preocupacion, tristeza, miedo, enojo, concentracion, duda, alivio, decision, orgullo, asco.
- Cada músculo entra a su tiempo (ojos y cejas, luego mejillas y boca), y la cabeza y el cuello acompañan.
- `p.habla = [[a, b, 'texto que dice']]`: los labios siguen las letras del español. Sin texto, hablan de relleno.
- `p.parpadeos = [t, …]`: un parpadeo al cambiar de emoción o de mirada la hace creíble. Además parpadea solo.
- `P3D.mirarA(p, punto)` gira la cabeza, y los dos ojos enfocan ese punto. `P3D.rostroDe(otro)` sirve para mirarse entre ellos.
- `p.cara = { browInnerUp: .3, … }` suma músculos sueltos (nombres ARKit).
- Movimientos del cuerpo: los de Xbot (idle, walk, run…) y unos 70 más en `movimientos.py` (sentarse, sentado, pararse, senalar, hablar_gestos, telefono, escribir_tablero, senalar_tablero, barrer, recoger, dejar, abrir_puerta, empujar, cargar_caminar, saludar, celebrar, aplaudir, reir, bicicleta, moto, conducir, canoa, remar, caballo…).

### Moverse como una persona (`fuente/andar3d.js`)
Los movimientos son grabaciones de personas reales, largas y con su avance. El pie que pisa queda clavado (0,1 cm/s; antes resbalaba unos 8), la rodilla se dobla a su ritmo, el talón se levanta al empujar, las manos van sueltas y el pelo largo se mece.

```js
const A = P3D.andar(p, { clip: 'andar_suelto', v: 1, fase: .3, ruta: s => [x(s), z(s)], y: .03, mirada: [[-9, punto], [1.5, t => P3D.rostroDe(otra)]] });  A.pose(t);
const Q = P3D.quieto(p, { clip: 'explicar_manos', t0: 10.3, x, z, giro, mirada });  Q.pose(t);
```
- **Se crea una vez y se llama en cada cuadro.** `actua` guarda A o Q la primera vez (`M.a1 ||= …`); la postura depende solo de `t`.
- **Cada persona, su caminata.** Nunca dos personas del mismo plano con el mismo clip, y siempre con `fase` distinta. `A.ritmo` debe quedar entre 0,85 y 1,15: si no, se cambia el clip o la velocidad.
- **Nadie quieto de verdad**: quien espera o escucha usa `quieto` con `cambia_peso`, `quieto_mujer`, `esperar`…
- **Mirada**: `mirada: [[t, punto], …]`. Primero saltan los ojos con un parpadeo, luego gira la cabeza y al final el pecho. Reemplaza a `mirarA` en estos planos.
- **Tomas completas** (`tipo: libre`): `llega_casual`, `llega_tranquila`, `arranca_casual`, `toma_taza`, `recoge_normal`, `reirse`, `reirse2`. Con `ancla: 'fin'`, el final de la toma cae en `x, z, giro`. Con `reloj: t => …` se acomoda el instante a la historia.
- `P3D.manosCintura(p, k)` apoya las manos en la cadera. `P3D.orientaMano(p, lado, dedos, palma, k)` gira una mano. Se llaman después de `pose`.

| Quién | Caminata |
|---|---|
| Niña o niño | `andar_alegre` |
| Adolescente | `andar`, `andar_casual` |
| Mujer | `andar_suelto`, `andar_mujer`, `andar_mujer2` |
| Hombre | `andar_sereno`, `andar_parejo`, `andar_amplio`; con prisa: `andar_firme` |
| Mayor | `andar_tranquilo`, `andar_lento` |

Otra acción: se busca en el índice de Carnegie Mellon (unas 2.500 tomas), se agrega a `humano/capturas.json`, se borra `modelos/capturas.js` y se corre `setup3d.sh`.

### Reglas del primer plano (por esto se veían deformes)
1. **El lente se acerca, la cámara no.** `L.primerPlano(P3D.rostroDe(p), { ancho })` deja la cámara a 1,35 m y ajusta el lente. A 60 cm con lente abierto, la nariz y la mandíbula crecen y el rostro se deforma. `ancho`: 0,36 muy cerca · 0,5 primer plano · 0,8 plano medio.
2. **Sombra y rincones pequeños**: `sombra: [x, y, z, 1.4, 14]` y `ao: [.05, .9]` en el plano.
3. **Luz de retrato**: `luz: { contra, relleno }`. Si el sol ya entra por detrás, `contra: 0`.
4. **Nunca una sola emoción quieta**: dos o tres cambios por plano largo, cada uno con su parpadeo y su mirada.
5. **La cámara depende solo de `t`**: alturas y centros escritos como números, nunca guardados del primer cuadro. Con dos procesos de render, cada uno guardaría uno distinto y la imagen salta unos píxeles.
6. La foto de la portada sale de un instante con los ojos abiertos y un gesto claro.

## Piezas
| Archivo | Qué trae | Dónde queda |
|---|---|---|
| `humano/humano.py`, `rostro.py`, `pelo.py` | arman a cada persona | `python3 motor3d/humano/humano.py personas.json personas.js` |
| `fuente/humano3d.js`, `rostro3d.js` | movimiento, gestos, mirada, parpadeo y labios | `await P3D.crearHumano(gltf, P3D_HUMANOS.nombre)` |
| `fuente/andar3d.js` | caminar, esperar y reaccionar con captura de personas reales | `P3D.andar(p, {…})`, `P3D.quieto(p, {…})` |
| `fuente/real3d.js` | la película de un video: lugares, planos y reparto | `P3D.peliculaReal(movieW, { reparto, sets, planos })` |
| `fuente/materia3d.js` | materiales con relieve: revoque, teja, ladrillo, adoquín, andén, madera, veta, zinc, pasto | `P3D.mtr.material('teja')` |
| `fuente/ciudad3d.js` | casas con ventanas hundidas, rejas, balcones, portones, tejados, locales, postes y cables | `P3D.ciu.casa(O, { estilo, pisos, color… })` |
| `fuente/lugares3d.js` | `panoramica`, `callejon`, `parque`, `ladera`, `iglesia`, `carro`, `sensor` | `P3D.lug.parque(L)` |
| `fuente/plantas3d.js` | urapán, eucalipto, ciprés, arrayán, guayacán, matas y pasto | `P3D.pla.arbol({ tipo, alto })` |
| `fuente/arboles3d.js` | roble, fresno, álamo, pino y arbustos con hojas y corteza reales (EZ-Tree, MIT); lejanos como fotos; luz de foto real (HDRI de Poly Haven, CC0) | `P3D.arb.arbol({ especie, alto, hojas })` · `P3D.arb.lejanos(P, o, sitios, estados)` · `P3D.arb.hdri(P, 'bosque')` (ejemplo en `ejemplos/arboles-reales`) |
| `fuente/animales3d.js` | perro con pelaje, palomas que caminan y una `paloma` que vuela y se posa | `P3D.ani.perro({ color })` |
| `fuente/interiores3d.js` | `cabina` de radio y objetos: micrófono, consola, portátil, audífonos, taza, libros, planta, silla, lámpara, parlante, reloj | `P3D.int.cabina(L)` |
| `fuente/luz3d.js` | cielo con nubes, sol, sombra de rincón, bruma, desenfoque y color | `P3D.luz.crearLuz(canvas, w, h, { hora })` |

## Sin `peliculaReal` (pruebas sueltas)
1. `L = P3D.luz.crearLuz(…)`, se agregan el lugar y los personajes a `L.sc`.
2. `L.sombra(x, y, z, radio, hondo)` y `L.ao(radio)`: radio grande en panorámicas (3), medio en calles (0,6) y pequeño en primeros planos (0,13) o detalles (0,045).
3. `L.prepara({ dinamicos: [grupos que se mueven] })` una vez: la sombra del lugar queda fija y solo se recalcula la de los personajes.
4. En cada cuadro: posar, `L.mira(pos, mira, fov)`, `L.foco(distancia, apertura)` y `L.render(t)`.

## Tiempos medidos (2 procesos, sin tarjeta gráfica)
Medido con la página completa: 1,8 s por cuadro en planos generales y 2,3 s en primeros planos; con cinco personas a la vez, 3,9 s. Un video de 2:10 tarda unas 2 horas. La portada y la pausa congelada no cuestan, porque no se vuelven a dibujar.
El motor anterior en modo cine tarda ≈ 0,57 s por cuadro.

## Falta
- Prendas de oficio sobre este cuerpo (bata, delantal, ruana) y más interiores.
- Que la ropa suelta se mueva con el cuerpo, y que una persona pase de caminar a detenerse en cualquier punto (hoy se usa una toma completa).
