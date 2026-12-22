# Notas para las calles · villas del norte

Lo que afecta a aceras, bordillos, paseo o coches aparcados. En esta entrega no se ha tocado `src/viario/`. Las coordenadas son X y Z del juego; los anchos, en metros.

> **Actualizado.** Las aceras acaban ya en la linde donde cabe el mínimo de 0,86 m. Los vados, las calzadas anchas y las plazas de Mas Vell siguen pendientes. [Portones y aceras](../../viario-portones/README.md)

## Paseo de Pilar Coloma

- **Franja de arena entre el pavimento y las villas.** El suelo del paseo acaba a 5,3 m de su eje y las tapias están entre 7,2 y 9,9 m. Queda una banda de arena de 2 a 3,5 m de ancho entre Z −1180 y −835, y entre −815 y −796. En la ortofoto el pavimento llega hasta los muros. Habría que ensancharlo.
- **Muro deducido.** `src/villas.js` ya no lo dibuja entre Z −1246 y −833, donde hay cierres medidos.

## Sendas

- **Senda de la villa 1530**, esquina con Conde Bau (−132,6, −1183,3): el eje roza la finca. El cierre empieza en Z −1181,3 para dejar paso.
- **Senda al norte de la 1480**, de (−165,1, −896,2) a (−55,8, −883,7): va a 1,1 m de la linde. El cierre de Conde Bau se corta en Z −898,7.
- **Senda de Mas de Sirera** junto a la 1492, de (−219, −916,8) a (−172,4, −913,2): el eje va a 0,3 m de la linde. No se ha puesto cierre en ese lado.
- **Jardín público 1529**, senda de (−152,5, −1006,6) a (−44,1, −988,9): se deja abierto por los dos extremos.

## Calzada más ancha que la calle

La calzada del juego tiene un ancho tipo de 4,4 m, o 6,6 m en Vilaroig, y no siempre va centrada. En estas calles pisa la linde de Catastro. Los cierres se han metido hacia la finca hasta dejar 0,3 m con la calzada. Si se corrige el eje, pueden volver a la linde.

| Calle | Tramo | Lo que pisa |
|---|---|---:|
| València | De (−324, −1184) a (−144, −1184) | hasta 1,1 m |
| València, lado de la 1512 | De (−365, −1185) a (−336, −1182) | hasta 0,6 m |
| Puig | De (−276, −1206) a (−238, −1244) | hasta 1,1 m |
| Vilaroig, ramal de la 1414 | De (−594, −1199) a (−537, −1185) | hasta 1,0 m |
| Vilaroig | De (−611, −1226) a (−540, −1191) | hasta 0,8 m |
| Albufera | Junto a la 1499, en (−257, −1165) | 0,3 m |
| Espadilla, Oviedo | Esquinas de la 1511 y la 1512 | hasta 0,3 m |

- **Vial interno del camping**, de (−849, −919) a (−821, −1033): corre sobre la linde oeste. No se ha puesto cierre en ese lado.
- **Pasos abiertos** donde un vial de servicio cruza la linde: Barcelona, en (−586, −949), y Jaume I, en (−480, −987).

## Aceras medidas que entran en la finca

En estas calles la acera ya está medida en `src/viario/` y su borde interior queda dentro de la línea de Catastro. Los cierres se han puesto justo detrás de la acera. Puede sobrar acera o faltar precisión en Catastro: conviene mirarlo donde pasa de un metro.

| Calle | Dónde | Lo que entra |
|---|---|---:|
| Colòmbia, tramo del camping | De (−850, −902) a (−778, −898) | hasta 2,4 m |
| Font de la Parreta | De (−551, −757) a (−551, −705) y (−565, −758) | hasta 1,7 m |
| Font de la Bartola | De (−660, −762) a (−658, −625) | hasta 1,5 m |
| Oviedo | (−331, −1169) | hasta 1,5 m |
| Bisbe Serra | De (−344, −1105) a (−303, −1098) | hasta 1,3 m |
| Bisbe Serra, residencia 1512 | De (−442, −1122) a (−388, −1113) | hasta 1,2 m |
| València, junto a la 1638 | De (−389, −1194) a (−358, −1191) | hasta 1,1 m |
| Jaume I, junto a la 1377 | De (−484, −948) a (−479, −999) | hasta 0,9 m |
| Jorge Comín | De (−334, −765) a (−111, −741) | hasta 0,8 m |
| Conde Bau, los dos lados | De Z −1220 a −750 | hasta 0,7 m |
| Barcelona, Vilaroig, Colòmbia este | Varios tramos | hasta 0,6 m |
| Mas de Sirera, Pascual Tirado, Joan Fuster, Estellés | Varios tramos | hasta 0,3 m |

## Aparcamientos

- **Mas Vell**, de (−337, −1093) a (−373, −918): las plazas en batería entran 2,7 m en la finca 1488. El seto se ha puesto detrás, a 2,85 m de la linde.
- **Oviedo**, (−337, −1149): un coche aparcado pisa 9 cm la linde de la finca 1494.

## Vados que faltan

Hay una puerta de coche en el cierre y el bordillo sigue entero. La posición de casi todas es estimada; ancho libre entre 2,8 y 5 m.

| Calle | Fincas con puerta de coche |
|---|---|
| Conde Bau | 1410, 1411, 1477 a 1480, 1482 a 1484, 1488, 1491 a 1493, 1510, 1511, 1530 a 1532, 1535, 1635, 1655 |
| Jorge Comín | 1318, 1356, 1357, 1384, 1398 a 1402, 1483 |
| Fonts de la Bartola y de la Parreta | 1318 |
| Colòmbia | 1374, 1375, 1378, 1380, 1381, 1387 |
| Jaume I | 1377, 1379, 1383, 1386, 1408, 1471 a 1473 |
| Mas Vell | 1471, 1474 a 1476, 1488 |
| Bisbe Serra | 1511, 1512, 1528 |
| València | 1495 a 1498, 1501 a 1509, 1635, 1636 |
| Oviedo, Albufera y Puig | 1494, 1499, 1500, 1512, 1635 |
| Joan Fuster | 1419, 1420, 1424, 1427, 1431 a 1435, 1437 |
| Pascual Tirado | 1413, 1429, 1436 |
| Vilaroig | 1414, 1415, 1417, 1418, 1423, 1425, 1592, 1593 |
| Estellés y Carles I | 1423, 1593, 1602 |
| Avinguda de Barcelona | 1418, 1588, 1589, 1638 |

Las posiciones exactas están en `src/parcelasC/villas/tapias*.js`: cada puerta es `[u, ancho, …]` y `u` son los metros desde el primer punto del cierre.

## Filas de `calles.json` que cambiarían

Con esta entrega dejan de ser genéricos los frentes de finca de Passeig de Pilar Coloma, Conde Bau, Jorge Comín, Colòmbia, Mas de Sirera, Fonts de la Bartola y de la Parreta, Jaume I, Mas Vell, Bisbe Serra, València, Albufera, Oviedo, Puig, Joan Fuster, Vilaroig, Pascual Tirado y Estellés, más el tramo de la avinguda de Barcelona entre Z −1250 y −889. Las aceras y la calzada no cambian.
