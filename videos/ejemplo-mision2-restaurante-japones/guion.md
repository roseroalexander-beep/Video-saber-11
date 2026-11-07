# Guion de narración

_Texto corrido, sin tiempos. Es la versión legible: la voz se genera desde `frases.py`, que usa ortografía fonética (por ejemplo «De equis» para Dx)._

## Escena 1 — llegada bajo la lluvia (gancho)

¿Cuánto cuesta cada sushi? Llueve, es de noche, y a Mika le ruge el estómago. Haru y ella corren bajo un solo paraguas, hasta que ven las luces de un restaurante japonés.

## Escena 2 — contexto con historia

Adentro, el sensei Aoki les sirve una cena deliciosa. Haru pide dos porciones de sushi y una bebida. Su cuenta: veinticinco mil pesos. Mika, una porción de sushi y dos bebidas. Su cuenta: veinte mil. Pero la carta se mojó con la lluvia. El sensei sonríe: si hallan los precios, el postre va por la casa. ¿Cuánto vale cada porción de sushi, y cuánto cada bebida?

## Escena 3 — modelo

Pasemos la historia a matemáticas. Llamemos x al precio de una porción de sushi, e y al precio de una bebida. La cuenta de Haru dice: dos x, más y, igual a veinticinco mil. La de Mika: x, más dos y, igual a veinte mil. Dos ecuaciones, dos incógnitas: un sistema de dos por dos.

## Escena 4 — determinantes

Ordenamos los números en una tabla. Los coeficientes de x, en azul; los de y, en rosa; y los términos independientes, en amarillo. Con los coeficientes calculamos el determinante principal: D. Multiplicamos la diagonal principal, la turquesa: dos por dos, cuatro. Restamos la diagonal secundaria, la violeta: uno por uno, uno. Cuatro menos uno: D vale tres. Como no es cero, el sistema tiene una única solución. Ahora, Dx: reemplazamos la columna de x por los términos independientes. Diagonal principal: veinticinco mil por dos, cincuenta mil. Diagonal secundaria: uno por veinte mil, veinte mil. Cincuenta mil menos veinte mil: Dx vale treinta mil. Y ahora, Dy: reemplazamos la columna de y. Diagonal principal: dos por veinte mil, cuarenta mil. Diagonal secundaria: veinticinco mil por uno, veinticinco mil. Cuarenta mil menos veinticinco mil: Dy vale quince mil.

## Escena 5 — solución y comprobación

Ahora sí. x es Dx sobre D: treinta mil entre tres, diez mil. y es Dy sobre D: quince mil entre tres, cinco mil. Comprobemos. Dos por diez mil, más cinco mil: veinticinco mil. Y diez mil, más dos por cinco mil: veinte mil. ¡Las dos cuentas cuadran!

## Escena 6 — interpretación y cierre

Volvamos al restaurante: cada porción de sushi cuesta diez mil pesos, y cada bebida, cinco mil. La clave: D te dice si hay solución, y Dx y Dy te entregan cada precio. Y el postre, por supuesto, fue gratis. AlexRMate · Las matemáticas permiten descubrir lo que no conocemos.

