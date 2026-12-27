# Benicàssim a pie de calle · E, centro

Comparador · [Fuentes](fuentes.md) · [Notas para viario](viario.md)

Trece casillas: X de −8 a −1 en Z 8, y X de −5 a −1 en Z 9.

| Casilla | Ficha | Empieza por | Parejas |
|---|---|---|---:|
| −1,8 | [Ferrandis Salvador, primera línea](e18.md) | Ferrandis Salvador, villa de placas de piedra | 3 |
| −1,9 | [Ferrandis Salvador, villa de arcos](e19.md) | Ferrandis Salvador, villa de arcos | 2 |
| −2,8 | [Ferrandis, Astoria, Eivissa y Les Barraques](e28.md) | Ferrandis Salvador, Astoria y torres marinas | 8 |
| −2,9 | [La Punta: frente de mar, torres y Sant Roc](e29.md) | Ferrandis Salvador, Esmeralda | 7 |
| −3,8 | [Jaume I, l’Azahar y Les Barraques](e38.md) | Les Barraques, villa de ladrillo | 8 |
| −3,9 | [Jaume I, Gimeno Tomás y Sant Roc](e39.md) | Gimeno Tomás, Villa Rosa | 6 |
| −4,8 | [Urbanizaciones de Les Barraques y Jordi de Sant Jordi](e48.md) | Les Barraques, tres casas | 7 |
| −4,9 | [Gimeno Tomás, Severo Ochoa y La Punta](e49.md) | Gimeno Tomás, villa salmón | 7 |
| −5,9 | [La Punta, Columbretes y Ferrocarril](e59.md) | La Punta, casas grises | 6 |
| −5,8 | La caseta abandonada de CP 4400, entre eucaliptos: pasa de casa a caseta blanca con ventanucos y cubierta plana. El resto es campo. La pintada real no se copia. | Caseta del camino | 1 |
| −6,8 | Campo. Sin edificios. | Campo | vista |
| −7,8 | Campo. Sin edificios. | Campo | vista |
| −8,8 | Campo junto al camino. Sin edificios. | Campo junto al camino | vista |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasE/centro/` tiene un archivo por grupo de calles. Usa el compositor de D centro a través de `obra.js`. `plano.js` sale de `node scripts/parcelas-e-centro/plano.mjs centro`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `node scripts/parcelas-e-centro/lindes.mjs centro` mide por dónde pasa, qué valla genérica sustituye y dónde cabe cada puerta. Son 68 fincas y 125 puertas.
- **Ferrandis Salvador.** El juego deducía una valla por tramo entre Z 1045 y Z 2805. `avenida.js` la retira donde ya hay un cierre medido.
- **Suelos.** Catastro cuenta como edificio algunas calles interiores, piscinas y pistas. Aquí son suelo y se puede andar por ellas.

## Cómo mirar las parejas

**Antes** es `10c1d20c`. **Después** es esta rama. Las dos usan la misma cámara, en Alta. Eco se ha mirado en doce vistas y no se archiva. Las posiciones están en [camaras.json](camaras.json).

**La calle de las imágenes es la anterior al viario E.** Los cierres ya están colocados con las calles de E (`bec91ac2`), así que alguno queda algo separado de la acera antigua.

```bash
BRISA_PUNTOS=$PWD/docs/fidelidad/parcelas/e-centro/camaras.json BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

## Pruebas

`node --test test/parcelas-e-centro.test.mjs` comprueba que cada fachada caiga en su edificio, que ningún cierre atraviese una casa, que se llegue a pie a todas las puertas, que los muros dejen un coche y un metro a cada lado, que los caminos a pie queden libres y que en Ferrandis no haya dos vallas.
