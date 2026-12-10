# Reto AlexRMate N.° 07 · 10 videos en Película 3D (7 y 8-dic-2026)

Cada carpeta trae `partes/a.js … d.js` (se unen con `motor3d/ayudas/junta.sh NN` dentro de `videos/NN/`) y `rodaje.md` (guion interno de la película). No hay audios, `data.js`, fotogramas ni MP4.

**Regla que manda en este reto:** arriba y abajo nunca muestran la misma información en el mismo cuadro. Arriba va el procedimiento; abajo, la historia. En un momento de 4 a 9 s («el turno de la película») arriba queda despejado y la película demuestra la cuenta.

## Cuál copiar según la pregunta
| N.° | Tema | Historia | Sirve de modelo para |
|---|---|---|---|
| 01 | Sistemas de ecuaciones lineales | Las termales | Agua, vapor, dos ecuaciones equivalentes |
| 02 | Conversión de unidades de medida | La mancha vista desde el satélite | Mar, barco, satélite, área que se convierte dos veces |
| 03 | Funciones cuadráticas y cúbicas | La carroza del carnaval | Calle con público, confeti, parábola con medidas reales |
| 04 | Funciones exponenciales y logarítmicas | Las hortensias | Escala de pH, jardín con clima, potencias de diez |
| 05 | Sucesiones y patrones numéricos | El collar de chaquiras | Manos que tejen, cuentas contadas una por una |
| 06 | Funciones trigonométricas | Las ballenas y la marea | Mar que sube y baja, lancha, gráfica del coseno con un corte |
| 07 | Funciones racionales y asíntotas | El vinilo de la banda | Fábrica, concierto de noche, curva que se acerca a su asíntota |
| 08 | Percentiles y dispersión de datos | La media maratón | Multitudes que corren de frente, barra 25 % · 65 % · 10 % |
| 09 | Coordenadas polares y en el espacio | El radar del estrecho | Tormenta, relámpagos, barcos que flotan sobre las olas, radar, plano polar |
| 10 | Probabilidad de eventos | La bóveda de semillas | Nieve, avión, animal, las 45 parejas generadas por código |

## Ayudas nuevas (`motor3d/ayudas/`)
| Archivo | Para qué |
|---|---|
| `pel.js` | Armazón de la película: sets, luces, planos por tiempo, actores, etiquetas. Marca `//@PEL` |
| `pel2.js` | Más piezas: terreno, público, reloj de manecillas, `corredores(n)` (gente articulada que corre, camina, festeja, lanza o carga). Marca `//@PEL2` |
| `zon.js`, `zon2.js` | Zona de arriba: tarjetas, filas con fracciones, curvas, cotas, opciones, respuesta y descartes. Marcas `//@ZON` y `//@ZON2` |
| `lupa.sh NN paso` | Hojas ampliadas solo de la película, antes de renderizar |
| `../../motor/cadena.sh` | Renderiza y cierra varios videos seguidos; se reanuda sola |
| `../../motor/parche.py` | Corrige unos segundos de un MP4 ya cerrado: renderiza solo ese tramo y lo injerta entre cuadros clave, sin tocar el resto |

## Lecciones
- **Revisar con `lupa.sh` antes de renderizar.** En la hoja pequeña no se ven las manos sin la herramienta, las cabezas cortadas ni las ventanas quemadas; en la ampliada, sí.
- La ruana tapa el brazo: la mano va adelante y cerca del cuerpo, o el antebrazo parece suelto.
- Ventanas de interiores: con dibujo propio (jardín, ciudad, mar) y sin emisión fuerte, para que no borren la cara.
- Espuma y salpicaduras: gotas de 1 a 3 cm y muchas.
- Personas en primer plano: cámara a 1,2–2,6 m. Un objeto en la mano va a un lado de la cara, nunca delante.
- Vapor, nubes y aliento: planos con degradado que miran a la cámara. Las esferas transparentes se ven como burbujas.
- Para agarrar a otro personaje hay que acercar el cuerpo: el brazo alcanza unos 0,6 m.
- Dos objetos largos (barcos, aviones): alejar la cámara hasta que quepan completos.
- Relámpago: una luz propia que se mezcla unas décimas de segundo, sin quemar el plano.
- Resultados que aún no se calculan: que aparezcan a su tiempo; no dejarlos en gris desde el comienzo.
- Cada dato del ejercicio se comprueba en `a.js` con un `throw` si no cuadra.
