# Reto AlexRMate N.° 10 · 10 películas 3D por partes (11–12 dic-2026)

Cada carpeta trae `partes/a.js` (atmósfera, datos verificados, tiempos de la voz), `b.js` (sets y utilería), `c.js` (reparto, escenas, planos), `d.js` (zona de arriba), `sonido.py` (hoja de sonido) y, casi siempre, `rodaje.md` (guion de rodaje). Para reutilizar uno: copiar `partes/` y `sonido.py` a `videos/NN/` (creado con `motor/nuevo.sh NN guion audio 3d`), cambiar `videos/NN` en `sonido.py`, juntar con `bash motor3d/ayudas/junta.sh NN` y, si el video usa `AG` (agua, palmas, barcos), agregar `<script src="../../motor3d/ayudas/agua.js"></script>` después de `p3d.js` en su `index.html` (01, 02, 03, 04, 05 y 10).

| N.° | Película | Lo que trae de nuevo |
|---|---|---|
| 01 | La comida del acuario (Valencia, mañana) | Módulo `ZOO`: peces, tortuga y animales del acuario con aletas y patas que se mueven |
| 02 | La rana dorada (selva de Timbiquí, lluvia) | Rana de cuerpo orgánico con garganta que respira; selva con heliconias, raíces de tabla y charco; campamento con lona |
| 03 | La vacuna promedio (clínica veterinaria de Sogamoso, atardecer) | Calle al atardecer y consultorio veterinario |
| 04 | El teatro de sombras (Java, noche) | Pendopo con pantalla de wayang, títeres y lámpara que proyecta sombras |
| 05 | El aire del buceo (San Andrés, 10 a. m.) | Bote de buceo (casco extruido, motor fuera de borda, bimini), kit de buceo pegado a los huesos (`fija`), flotar y nadar bien orientados, burbujas a los lados |
| 06 | Los tejidos de seda (Timbío, nublado) | Telar, madejas torcidas, perro; ayuda `sienta(p, t, x, z, ry, alto)` con la cadera en (x, z); cursivas en la matemática (`itz`) |
| 07 | El rastro en el maíz (laboratorio de Palmira) | Materiales que brillan como trazador, mata de maíz procedural, sensor con pantalla, letrero que rueda |
| 08 | La final de baloncesto (coliseo de Cúcuta, atardecer) | Coliseo con cancha, aro, graderías llenas y marcador; mesa de planilla; tiro con parábola (`tiro`) |
| 09 | El grabado al revés (Bezerros, mediodía) | Plancha que se voltea como una página (`gira`), lámina que se imprime en espejo, pájaro que vuela de cola; grabado en SVG arriba (`mot`) |
| 10 | La luz de las islas Feroe (junio, 9 p. m.) | **Ovejas** (`oveja`, `rebano`, `enFila`, `pastan`): lana de 260 motas, cara, orejas y patas por pares diagonales; gaviotas; casa feroesa de techo de pasto; acantilado de basalto en capas y farallones; cuarto con ventana al mar, sol que se corre de lado, rayo de luz y reloj de pared sin números (`reloj`); cerca de 24 postes con banderitas para contar horas en el turno; oscuridad que cae en cámara lenta (`mezclaLuz` + capa oscura); arriba, gráfica de un año con máximo, mínimo y cotas (`graf`, `cotaG`) |

## Lecciones del lote
- **Pegar objetos a los huesos con escala:** la escala se pone *antes* de `bone.attach(obj)` (`fija(o, p, hueso, off, escala)` en 10/c.js). Si se cambia después, la escala queda multiplicada por la del esqueleto (0,01) y el objeto desaparece.
- **`mezclaLuz` entre dos luces:** los degradados de cielo de las dos luces deben tener el mismo número de paradas; si no, `LUZ.mezcla` falla.
- **`cota()` de zon2.js es un trazo suelto:** para animarlo con `esc()` se envuelve en un grupo centrado (`cotaG`, 10/d.js).
- **Primer plano en la cama:** la almohada delgada y detrás de la cabeza; si es gruesa, tapa la cara de quien está acostado.
- **Plano desde afuera de una ventana:** alejar la cámara al menos 2 m del vidrio; más cerca, la ventana llena el cuadro y no se ve la pared ni lo que hay afuera.
- **Turno con muchos objetos pequeños (24 postes):** cámara alta de frente a las filas, banderitas grandes y etiquetas fuera de las filas; nadie alto camina entre la cámara y las filas.
