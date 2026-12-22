# Viario E5 · La N-340, el recinto de conciertos y el camino de la Pastora

[Antes y después](comparar.html) · [Fuentes](fuentes.md)

E5 cubre Z 1260 a 1620 desde la vía del tren hasta [E2](../e2/README.md), al sur de [D8](../d8/README.md). Los anchos son lecturas en planta con ±0,5 m, no un levantamiento.

| Casilla | Estado | Qué hay ahora |
|---|---|---|
| `−9,7` | sección | Camino de la Pastora, de asfalto claro y sin aceras, y la explanada de poniente del recinto. |
| `−8,7` | sección | Pasillos y explanadas del recinto de conciertos. |
| `−7,7` | sección | N-340 con arcenes, cebreado y salida a Gimeno Tomás. Aquarama con sus dos rayas de borde. |
| `−6,7` | sección | Gimeno Tomás con acera, bordillo y dos hileras de árboles. |
| `−8,8` | sección | Camino perimetral del recinto. |
| `−7,8` | sección | N-340 de tres carriles entre Z 1386 y 1545, y de dos hacia el sur. |
| `−6,8` | sin calzada | Campo. Las sendas a pie conservan su dibujo. |

La casilla `−9,8` no está en el encargo. Se ha hecho porque por ella pasan la Pastora y el recinto.

**Colas.** Los coches del recinto se quedaban de frente en (−1502, 1289) hasta 50 s, porque dos pasillos estrechos compartían un codo. El recinto ya no lleva tráfico de paso y en sus codos pasa un coche cada vez. Lo mismo se ha arreglado en el codo de la Pastora, el de Seixa y la llegada de Aquarama a Gimeno Tomás. La espera máxima medida es de 6,8 s.

**N-340 ante la gasolinera** (`−7,4` y `−7,5`, de D7 y D2). Los cuatro carriles siguen hasta allí y el de levante se cierra en Z 945. Antes la calzada se estrechaba de golpe en Z 861.

## Estimado

- **Contorno de las explanadas** del recinto y color de su asfalto viejo, solo por ortofoto.
- **Árboles de Gimeno Tomás**: las hileras son reales; la posición de cada tronco es aproximada bajo las copas.

## Pendiente

- **Pasarela a pie sobre la N-340** (133524482, Z 1478). En el juego se sigue cruzando a nivel.
- **Puente de Seixa sobre la vía** (23972586, Z 1224). El juego la cruza a nivel. Hace falta un tercer paso a dos alturas, como los dos de D1, dos rampas (calculo unos 7 m de subida en cien metros, sin medir) y mover el encuentro con la Pastora.
- Al sur de Z 1620 las calles siguen con su sección general.

## Comprobado

[Pruebas](../../../../test/viario-e5.test.mjs) de empalmes con D8 y E2, pendientes, carriles y sentidos. Diez rutas con cuatro vehículos sin contacto y tráfico en seis puntos. Datos en [recorridos.json](../../../../scripts/viario-e5/recorridos.json).
