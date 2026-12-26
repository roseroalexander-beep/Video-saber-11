# Reto AlexRMate N.° 12 · 10 películas 3D por partes (17–18 dic-2026)

El Reto 12 se hizo primero con formatos de otra biblioteca; a Alex no le gustaron y se rehízo entero en la Película 3D de los Retos 9–11, con colores alegres, detalle preciso y portada viva. Esta carpeta guarda esos diez videos.

Cada carpeta trae `partes/a.js` (atmósfera, datos verificados, tiempos de la voz), `b.js` (sets y utilería), `c.js` (reparto, escenas, planos), `d.js` (zona de arriba), `sonido.py` (hoja de sonido) y, casi siempre, `rodaje.md` (guion de rodaje). Para reutilizar uno: copiar `partes/` y `sonido.py` a `videos/NN/` (creado con `motor/nuevo.sh NN guion audio 3d`), cambiar `videos/NN` en `sonido.py` y correr `bash motor3d/ayudas/junta.sh NN`. Los tiempos de la voz son los del audio de Alex: con otro audio se recalculan.

| N.° | Película | Lo que trae de nuevo |
|---|---|---|
| 01 | El pueblo de la lluvia (Lloró, Chocó, 6 p. m.) | Lluvia y pueblo del Pacífico al anochecer |
| 02 | La campana del lunes (Nobsa, Boyacá) | Campana, plaza y tarde de sol |
| 03 | La final borrosa (Montevideo, noche) | Estadio de noche y la jugada en la pantalla |
| 04 | La cata de Bitaco (Valle del Cauca) | Cafetal en terrazas, casa de cata, vapor en hilos (`VAP`), termómetro |
| 05 | El diez que se fue a la caneca (Roma) | Torre de clavados, tribunas en ocho colores, cartas de jueces con textura en caché |
| 06 | El último papel (Cartagena) | Buque científico, muralla con bugambilias, mochila wayuu |
| 07 | El espejo de la milonga (Rosario) | Espejo circular que pasa inclinado por la diagonal de la puerta, salón de tango |
| 08 | El puente del Támesis (Londres) | Puente levadizo de dos hojas, velero, autobús rojo |
| 09 | La rueda de Viena (Prater, otoño) | Rueda gigante con cabinas de vidrio que giran a velocidad constante, cotas 3D (34, 30 y 4 m), escalera y abordaje |
| 10 | Las cigarras de Illinois (bosque en primavera) | Cigarras con alas que baten (`cig`), ninfas que salen de la tierra, estaciones en las copas, saltos en arco hasta un faro |

## Lecciones del lote
- `videos/NN/caja` debe existir durante el primer render (la portada viva la dibuja): si no está, se copia la de otro video y `motor/avance.py --rehacer` la vuelve a hacer.
- En `fusiona`, cada pieza con un solo material: los arreglos de materiales dentro de un grupo fusionado salen invisibles.
- Los `num1` y grupos internos de la zona de arriba se muestran solo con `esc(g, 1)`.
- Con la cámara mirando hacia +z, la derecha de la pantalla es −x: ordenar los objetos al revés si deben leerse de izquierda a derecha.
- No usar `VEL` ni nombres de una sola letra reservados; no repetir el nombre de un tiempo (`tCab`) en una textura dentro de la película.
- Para la portada viva, escoger momentos legibles: un plano casi blanco (una pizarra) se pierde en el estilo de papel recortado.
- Nombres de efectos: solo los de `motor/sonido/efectos.py` o los del banco (por ejemplo `footsteps_gravel`, `boing_1`); `salta` y `pasos` no existen.
