# Guía de estilo: personajes y escenarios (fase 2, 29-nov-2026)

Objetivo: que cada fondo se vea como un lugar real, pensado para un público exigente, y no como un dibujo infantil.
Todo sigue siendo vector + código (SVG), determinista y en función de `t`.

## 1. Una sola luz para todo
- Empezar SIEMPRE con `Escena.luzEscena({ sol: [x, y], hora, viento })`. Todas las piezas leen esa luz:
  el lado iluminado mira al sol y la sombra va al lado contrario, en montañas, casas, árboles, rocas y animales.
- `hora`: `'dia'`, `'amanecer'`, `'tarde'`, `'nublado'` o `'noche'`. Para la noche y la tarde, poner `Escena.tinte(g)`
  después del fondo y ANTES de los personajes: une el color de toda la escena (modo multiplicar).
- La paleta del lote (una distinta por video) se elige según el contexto: desierto → arenas y ocres; finca → verdes y teja;
  laboratorio → blancos fríos, acero y resina negra; de noche → azules profundos.

## 2. Profundidad (tres planos como mínimo)
- Fondo: cielo + `cordillera` lejana con `lejania` alta (se aclara y toma el color del aire).
- Medio: colinas con `parcelas` y `arboles`, o mesetas con `estratos`; casas y edificios.
- Frente: `terreno` con textura (arena, tierra, pasto o grava), rocas, cultivo, animales y los personajes.
- `parallax` en la cordillera cuando la cámara se mueve (`upd(t, camX)`).

## 3. Lo que hace que no parezca infantil
- **Nada de contornos negros gruesos** en el fondo: los volúmenes salen de luz y sombra (`tono`), no de la línea.
- **Detalle que escala con la distancia**: lejos, siluetas y manchas; cerca, hojas aserradas, espinas, vetas, tejas.
- **Variación con semilla**: ninguna planta, nube o piedra es copia exacta de otra (`semilla`, `rng`, `fbm1`).
- **Imperfección controlada**: catenaria en los alambres, postes algo inclinados, parches de color en el suelo.
- **Algo vivo siempre**: nubes que derivan, matas y follaje que se mecen con el viento, aves, mariposas,
  lluvia, vapor, burbujas; nunca un fondo quieto más de 4 s.

## 4. Catálogo (`motor/escenarios.js`, todo dentro de `Escena`)
| Pieza | Para qué |
|---|---|
| `cielo` | degradado por hora, halo del sol o luna, cirros, cúmulos con sombra, rayos opcionales |
| `cordillera` | capas de montañas con cárcavas, nieve, estratos, bruma, parcelas y bosquecitos |
| `dunas` | dunas con cara de sombra y arena que vuela de las crestas |
| `terreno` | suelo con parches, rizos de arena, grava o matas que se mecen |
| `rocas`, `arbol` (`frondoso`, `palma`, `cactus`) | elementos de apoyo con sombra proyectada |
| `cultivoMora` | plantación en espaldera: cañas con espinas, hojas densas, racimos verdes, rojos y vino |
| `casa` | casa campesina de bahareque con zócalo, teja en hileras, canecillos y materas |
| `observatorio` | cúpula que se abre (`upd(t, abierto)`) |
| `vaca` (`raza`: `cebu`, `holstein`, `criolla`; `cabeza`: `pastar`, `alerta`, `auto`) | anatomía real: corvejón, ubre, papada, giba del cebú; pasta con la cabeza vertical, rumia, espanta moscas con cola y orejas |
| `gallina` (`color`: `roja`, `blanca`, `negra`, `pinta`; `camina`) | plumaje por hileras, esclavina, cresta y barbillas, tarsos escamosos; picotea, escarba, sacude la cabeza y camina |
| `mariposas`, `aves` (`bandada` o `condor`) | vida de fondo |
| `rio` (`lejos`, `cerca`, `rocas`, `corriente`) | río con reflejo de la orilla que ondula, corriente, brillo del sol o la luna, piedras con espuma y juncos |
| `mar` (`horizonte`, `orilla`) | mar con crestas que avanzan, brillo, resaca que sube y baja y arena mojada |
| `cafetal`, `cafeto` | surcos de café en ladera con sombrío de plátano; cafetos cónicos con cerezas verdes, amarillas, rojas y vino |
| `platano`, `cana` | mata de plátano con hojas rasgadas, hojas secas y racimo con bellota; cañaduzal con nudos, hojas arqueadas y espigas |
| `caballo` (`color`, `mula`, `carga`, `camina`) | caballo o mula con crin, corvejones y cascos; pasta, mueve orejas y cola, camina al paso; carga de bultos de café |
| `perro` (`color`, `pose`), `cerdo` (`color`) | perro criollo parado o sentado que jadea, ladea la cabeza y mueve la cola; cerdo que hoza |
| `pueblo` (`iglesia`, `tienda`, `letrero`, `banderines`) | calle de pueblo: fachadas con zócalo, balcones con materas, aleros de teja, iglesia de dos torres, tienda con toldo, faroles, empedrado |
| `vehiculo` (`tipo`: `chiva`, `willys`, `moto`; `ruta`) | ruedas que giran sin patinar, suspensión, inclinación al arrancar y frenar, humo del escape |
| `aula` (`tablero`) | salón de clase: tablero verde con tiza, bandera, cartelera, reloj, ventilador que gira, cortinas, pupitres y escritorio |
| `lluvia` | gotas con salpicadura en el suelo |
| `laboratorio` | sala completa: muro, LED, ventana con persianas, piso en perspectiva, tabla periódica, tablero, estantería de reactivos, campana extractora, mesón de resina, poceta, balanza analítica, agitador magnético, bureta, gradilla, microscopio y monitor |
| `vaso`, `erlenmeyer`, `aforado` | vidriería suelta con líquido, menisco y graduaciones |

`laboratorio(...)` devuelve `upd`, y `upd.meson` es la altura de la superficie del mesón para apoyar objetos o manos.

## 5. Personajes dentro del escenario
- Planos medios y primeros planos con `crearCamara` (`fisica.js`): el rostro de Personaje 2.0 se lee mejor así.
- `A.hablar(t0, t1)` mueve la boca por sílabas de `WORDS`; `A.pose({ manoR: 'senalar' })` cambia la mano
  (`abierta`, `puno`, `senalar`, `pulgar`, `contar1`…`contar3`).
- El personaje nunca tapa el dato que se está explicando; la escena deja aire en la dirección de la mirada.
