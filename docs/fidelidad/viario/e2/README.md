# Viario E2 · Gimeno Tomás, les Barraques, Azahar y Astoria

[Antes y después](comparar.html) · [Fuentes](fuentes.md)

E2 cubre Z 1440 a 1620 entre [E1](../e1/README.md), [E3](../e3/README.md) y el mar, y la casilla `−5,7`. Los anchos son lecturas en planta con ±0,5 m, no un levantamiento.

| Casilla | Estado | Qué hay ahora |
|---|---|---|
| `−5,7` | sección | Gimeno Tomás de doble sentido junto al campo de fútbol. En X −845 pasa a un carril, con paseo al sur. |
| `−5,8` | sección | Curva de Gimeno Tomás y paseo junto a la tapia. La senda, antes de color teja, es gris con bordillos claros y farolas. |
| `−4,8` | sección | Les Barraques de un sentido, con acera ancha ante las villas. Llegan Ferrocarril, Xarq y Jordi de Sant Jordi. |
| `−3,8` | sección | Gran Avinguda con cordones, vados, cebra y contenedores. Tárrega Tárrega, Azahar y el callejón de les Barraques. |
| `−2,8` | sección | Les Barraques con coches a la derecha y Astoria con sus árboles entre plazas. Salidas a Ferrandis Salvador, que conserva su sección. |
| `−1,8` | sin calzada | Paseo y playa. |

Azahar es un fondo de saco con un solo carril: ya no entra tráfico de paso, que se quedaba más de un minuto esperando para salir.

## Estimado

- **Bordillo bajo las copas** en Tárrega Tárrega y en Gimeno Tomás al sur de Z 1560.
- **Farolas** de les Barraques, Azahar y Astoria, leídas por su sombra.

## Pendiente

- **Puente de Gimeno Tomás.** En la realidad la senda pasa por debajo, en X −751. El modelo del terreno muestra que es la calle la que sube, hasta 25,8 m en X −790, y que la senda sigue llana. Corregirlo pide rehacer unos 200 m de calle entre E2 y E3.
- Los accesos privados entre villas (1209620058, −59 y −60) siguen con la sección general.

## Comprobado

[Pruebas](../../../../test/viario-e2.test.mjs) de empalmes con E1, pendientes, aceras, carriles, cebras y aparcamiento. Once rutas en coche sin contacto, tráfico, recorrido a pie y llegada a los cinco comercios. Datos en [recorridos.json](../../../../scripts/viario-e2/recorridos.json).
