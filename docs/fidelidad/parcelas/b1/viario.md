# B1 · Datos para viario

[Resumen](README.md) · [Todos los umbrales](umbrales.csv)

X y Z en metros, en el marco del juego. La tabla completa sale de `scripts/parcelas-b2/umbrales.mjs`, que ya admite cualquier casilla de B1 y B2.

> **Actualizado.** Los coches ante portillos se han revisado: el de Ramón Muntaner es real y el de Teresa Tárrega queda oculto por un árbol. Se conservan. Los vados siguen pendientes. [Portones y aceras](../../viario-portones/README.md)

## Portones que piden vado

| Acceso | X / Z | Ancho | Origen |
|---|---:|---:|---|
| Colegio, coches, la Comba | −1385,3 / −243,9 | 4,5 | Estimado |
| Colegio, Ramón Muntaner | −1452,9 / −161,1 | 3,0 | Estimado |
| Colegio, Cuarter | −1375,9 / −209,3 | 3,0 | Estimado |
| Cuartel, Cuarter | −1377,2 / −169,0 | 5,0 | El portón se ve en Catastro. Su sitio es estimado |
| Hileras CP 5264, Gerardo Vallejo | −1511,9 / −128,9 | 3,2 | Estimado |
| Montevideo, CP 5656 | −1266,9 / −269,0 | 3,2 | Estimado |
| Villa del Molinàs, CP 4869 | −1616,1 / 188,7 | 2,8 | Visto en Catastro |
| Font d'Arrufat, patio CP 4963 | −1363,0 / 272,1 | 2,8 | Visto en Catastro |

## Boca abierta

Fobesa, CP 4941, en la vía de servicio de Font Tallada. La verja va de −1279,7 / 287,4 a −1286,8 / 294,6 y deja libre el paso de camiones a su derecha.

## Línea de parcela dentro de la calzada

En el Passeig, la línea sur de CP 655 y 656 pasa a menos de un metro del eje de la calle Granja de Marinus Rich, cerca de −1369 / 144. No se ha puesto la valla que se ve en la foto. Conviene comprobar el trazado de ese tramo.

## Rebajes que no coinciden con los portillos de la hilera nueva

La base deducía un jardín con puerta para cinco casas de CP 5264. Esos jardines se han retirado y cada casa tiene su portillo. Los rebajes del bordillo no se han tocado (`keepKerb`) y quedan donde estaban:

| Casa, BU | Calle | X / Z del jardín anterior | Luz del rebaje |
|---|---|---:|---:|
| 18501 | Cuarter | −1412,9 / −97,4 | 1,28 |
| 18524 | Cuarter | −1406,4 / −119,7 | 1,28 |
| 18510 | Ramón Muntaner | −1442,3 / −139,5 | 1,28 |
| 18508 | Ramón Muntaner | −1446,8 / −140,6 | 1,28 |
| 18457 | Gerardo Vallejo | −1513,5 / −114,9 | 1,24 |

## Coches aparcados delante de un portillo

Se llega a pie, pero hay un coche justo delante: −1459,3 / −143,75 en Ramón Muntaner y −1451,0 / −86,9 en Teresa Tárrega.

## Puertas que no se alcanzan

Ningún portón ni portillo de calle queda cerrado. Las puertas de casa de CP 5264 están detrás de su portillo, que se dibuja cerrado, y constan como «cerrado» en la tabla. En −8,1 constan así las puertas de patio y tres puertas traseras, de CP 4958, 4959 y 4966, que son supuestas.
