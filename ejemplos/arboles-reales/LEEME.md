# Árboles reales (25-dic-2026)

El bosque de Illinois del video 10 del Reto 12, rehecho con los árboles de `motor3d/fuente/arboles3d.js` (`P3D.arb`): robles, fresnos, álamos y arbustos con hojas y corteza reales (EZ-Tree, licencia MIT), luz ambiental de foto real (`P3D.arb.hdri(P, 'bosque')`) y los árboles lejanos como fotos del mismo árbol que miran a la cámara (`P3D.arb.lejanos`).

Qué mirar en `partes/b.js`:
- Árboles cercanos (a menos de 24 m de la acción) en 3D con `P3D.arb.arbol({ especie, semilla, alto, hojas: .55 })`; las hojas de los cercanos no proyectan sombra (solo el tronco), para no alargar el render.
- Lejanos con `P3D.arb.lejanos(P, { especie, semilla, alto: 10, hojas: .55 }, sitios, estados)`: un solo objeto por especie, con una foto por estación.
- Los dos árboles de la historia con `alto` fijo; `P3D.arb.tronco(A, y)` da el centro y el radio del tronco a cada altura para poner las cintas y las cigarras sobre la corteza (`enCorteza`).
- `await P3D.arb.listos()` antes de seguir: las texturas de hojas y corteza tienen que estar cargadas.

En `partes/c.js`: `P3D.arb.viento(t, .1)` mece las hojas en cada cuadro, y las estaciones cambian el color de las hojas (`userData.hojas.color`) y las esconden en invierno (`visible = false`).

Costo medido (un proceso, 1080 × 1920): en planos de bosque, cerca de 1,7 veces el tiempo por cuadro de los árboles de bolitas (de 0,5–0,7 s a 0,95–1,2 s). Para aliviar: bajar `hojas` (0,4) o pasar más árboles a `lejanos`.
