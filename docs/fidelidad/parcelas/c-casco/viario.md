# C · casco · Notas para viario

[Índice](README.md)

No se ha cambiado ninguna calzada, bordillo, paso ni aparcamiento.

> **Actualizado.** Los coches ante portones se han revisado. De los doce, solo se conservan los de CP 1262, 1347 y 1389. [Portones y aceras](../../viario-portones/README.md)

## Coches aparcados ante un portón

Medidas en metros del juego. «Libre» es la mayor franja recta que queda delante. Son 12 de 128 portones, y a todos se llega a pie. La posición del portón es aproximada, así que se puede mover el coche o el portón. Se repite con `node scripts/parcelas-c/umbrales.mjs`.

| Casilla | Finca y calle | X / Z del portón | Luz | Libre | Coches en |
|---|---|---:|---:|---:|---|
| −5,−3 | CP 1257 · Carrer de Violant de Casalduch | −748,84 / −452,56 | 3,41 | 0,41 | −750,17 / −449,23 |
| −5,−3 | CP 1258 · Carrer de Violant de Casalduch | −753,40 / −452,90 | 3,41 | 1,28 | −756,22 / −449,64 y −750,17 / −449,23 |
| −5,−3 | CP 1259 · Carrer de Violant de Casalduch | −758,20 / −453,20 | 3,41 | 1,44 | −756,22 / −449,64 |
| −5,−3 | CP 1261 · Carrer de Violant de Casalduch | −767,80 / −453,84 | 3,41 | 0,00 | −768,32 / −450,46 |
| −5,−3 | CP 1262 · Carrer de Violant de Casalduch | −772,69 / −454,20 | 3,41 | 1,12 | −774,37 / −450,87 |
| −4,−3 | CP 1251 · Carrer de Violant de Casalduch | −712,29 / −450,11 | 3,41 | 0,63 | −713,87 / −446,74 |
| −4,−3 | CP 1226 · Carrer de Violant de Casalduch | −612,46 / −442,56 | 3,41 | 1,42 | −610,59 / −439,74 |
| −3,−3 | CP 1312 · Carrer de la Font Pollosa | −392,34 / −472,70 | 3,41 | 0,00 | −396,22 / −472,70 |
| −1,−3 | CP 1347 · Carrer del Concejal Juan Bonet Tárrega | −165,00 / −475,06 | 4,41 | 1,97 | −162,43 / −479,86 y −168,50 / −480,33 |
| −3,−4 | CP 1196 · Carrer de Carles Sarthou Carreres | −531,51 / −596,84 | 3,41 | 0,05 | −532,19 / −602,71 |
| −2,−4 | CP 1310 · Carrer de l'Ullat Salat | −322,91 / −544,07 | 4,41 | 0,77 | −322,13 / −547,79 |
| −1,−4 | CP 1389 · Carrer de la Corte | −100,22 / −652,11 | 3,41 | 1,27 | −104,08 / −649,14 y −103,33 / −655,03 |

## Otras notas

- **Carta Pobla, llegada del callejero (−708,05 / −525,66).** Está a 0,5 m de la linde de Carta Pobla 19. El cierre se abre entre X −710,1 y −707,4 para no taparla. Si la llegada se retira 1,5 m hacia el eje, el muro puede cerrarse.
- **Santa Àgueda 51 (−1050,36 / −553,09).** Los coches aparcados dejan solo 1,6 m de paso en un frente de 9,9 m.

## `data/calles.json`

Al levantar los volados a su planta cambian las caras que dan a algunas calles. Con `npm run calles`, que también rehace `data/familias.json`, cambiarían estas filas:

| Calle | Caras | Metros |
|---|---:|---:|
| Calle del Castillo | 5 → 6 | 36 → 33 |
| Carrer Bayer | 82 | 451 → 452 |
| Carrer Moscatell | 25 | 185 → 181 |
| Carrer Sant Tomàs | 131 → 130 | 754 → 751 |
| Carrer de Sant Antoni | 42 | 268 → 266 |
| Carrer de Santa Rita | 23 → 22 | 191 → 188 |
| Carrer de Santa Àgueda | 49 | 325 → 326 |
| Passeig de Pérez Bayer | 40 | 216 → 215 |

El total de caras pasa de 1759 a 1758, y ese número está escrito en `test/streets.test.mjs`. Tiendas y placas no cambian. Hasta entonces fallan la primera prueba de ese archivo y tres de `test/familias.test.mjs`, que comparan con los datos publicados. Con los datos rehechos y 1758 en la prueba pasan todas.
