# B4 oeste · Accesos para viario

[Todos los umbrales](umbrales-oeste.csv) · [Datos de B4.1 y B4.2](viario.md)

**Respuesta.** Resuelto o justificado en viario, uno por uno. Las tablas de abajo recogen el estado anterior. `umbrales-oeste.csv` ya es el actual. [Decisiones](../../viario-b4/portones.md#b43-a-b46--resueltos).

X y Z sitúan el centro del hueco. Y es la cota del terreno del juego. Las medidas van en metros. **Paso** es la mayor franja continua frente al hueco tras descontar los aparcados del mismo lado, en línea recta. No describe una maniobra ni acredita un vado. No se han cambiado bordillos, señales, pasos ni coches.

`umbrales-oeste.csv` se genera con `scripts/parcelas-b4/umbralesOeste.mjs`. Su última columna es el recorrido a pie hasta la calzada.

<a id="b45"></a>
## B4.5

### Impiden llegar a pie

| Puerta | X / Z | Y | Luz | Observación |
|---|---:|---:|---:|---|
| Tárrega 13, BU 18842 · 45ba | −866,880 / 212,449 | 25,335 | 1,147 | El coche empieza en Z 213,09. Quedan unos 0,64 m de acera. |
| Tárrega 15, BU 18842 · 45ba | −859,438 / 212,499 | 25,112 | 1,126 | El coche empieza en Z 213,11. Quedan unos 0,61 m de acera. |

La acera norte de Tárrega es estrecha en todo el tramo. Conviene revisar juntas las seis plazas de Z 213–215.

### Cocheras y persianas con coche delante

| Puerta | X / Z | Y | Luz | Paso |
|---|---:|---:|---:|---:|
| Querol 52, cierre CP 5214 · 45am | −888,223 / 241,332 | 26,040 | 2,613 | 0 |
| Querol 46, BU 18935 · 45ac | −883,794 / 195,905 | 25,617 | 2,978 | 1,595 |
| Tárrega norte, BU 18837 · 45aj | −831,380 / 211,637 | 23,884 | 2,083 | 0 |
| Tárrega norte, BU 18834 · 45aj | −837,598 / 211,600 | 24,199 | 2,174 | 0,169 |
| Tárrega norte, BU 18837 · 45aj | −822,140 / 211,717 | 23,397 | 2,062 | 0,154 |
| Tárrega sur, BU 18856 · 45bz | −864,809 / 221,200 | 25,332 | 2,687 | 0,309 |
| Tárrega sur, BU 18867 · 45ah | −839,600 / 221,200 | 24,394 | 2,284 | 0 |
| Tárrega sur, BU 18867 · 45ah | −827,300 / 221,800 | 23,795 | 2,914 | 0 |
| Tárrega sur, BU 18867 · 45ah | −814,350 / 221,200 | 23,101 | 2,873 | 0,051 |
| Carles Salvador, BU 18198 · 45bb | −849,943 / 367,621 | 18,850 | 2,413 | 0,128 |
| Carles Salvador, BU 18206 · 45bb | −837,350 / 361,350 | 18,283 | 2,413 | 0,025 |

Una persiana no acredita por sí sola un garaje ni un vado. Los demás solapes están en la tabla completa.

### Pasaje entre Peris y Albéniz

En noviembre de 2024 un portón metálico gris cerraba el pasaje por Peris (45al), hacia X −811,0 / Z 251,6, con unos 4 m entre las dos fincas. En el juego sigue abierto y no se ha cerrado desde arquitectura, porque puede formar parte de un recorrido. Falta comprobar si es un paso privado.

### Boniche

El portón doble de la avenida del Ferrocarril queda en −766,843 / 354,942, Y 14,316, luz 2,087. El hueco está libre. En 45be la acera es de tierra con bordillo escalonado.

<a id="b46"></a>
## B4.6

Los 23 accesos de los cierres nuevos se alcanzan a pie desde la calzada y ninguno tiene un coche delante. No se ha acreditado ningún vado: en la tabla solo consta el hueco.

| Acceso | X / Z | Y | Luz |
|---|---:|---:|---:|
| Romerets, urbanización, vehículos · 46aa | −700,930 / 218,489 | 15,424 | 3,387 |
| Camino a Peris, cochera de Farja 21 · 46ad | −694,453 / 204,395 | 14,731 | 2,913 |
| Farja 34, puerta de la punta · 46al | −678,622 / 231,470 | 14,433 | 3,013 |
| Farja 21, hoja estrecha · 46af | −656,652 / 224,320 | 12,863 | 1,013 |
| Farja 21, puerta doble · 46af | −653,058 / 224,522 | 12,654 | 3,313 |
| Senda de Farja, parcela vacía · 46af | −646,710 / 220,412 | 12,188 | 2,413 |
| Farja, parcela vacía · 46ag | −620,934 / 226,204 | 11,039 | 3,013 |
| Farja 22 · 46ah | −615,490 / 226,533 | 10,778 | 3,813 |
| Farja 23, peatonal · 46ai | −579,111 / 228,347 | 9,187 | 1,013 |
| Farja 23, corredera · 46ai | −576,115 / 228,498 | 9,066 | 3,513 |
| Farja 20, vial común · 46aj | −570,001 / 229,262 | 8,829 | 3,413 |
| Farja 30 · 46an | −597,412 / 236,245 | 10,130 | 3,013 |
| Farja, parcela en obras · 46ao | −549,992 / 235,521 | 8,131 | 3,813 |
| Romerets 15, corredera · 46ar | −616,646 / 318,493 | 7,189 | 3,387 |
| Romerets 15, peatonal · 46ar | −614,960 / 321,094 | 7,061 | 1,013 |
| Romerets 23, peatonal · 46as | −608,377 / 332,646 | 6,581 | 1,013 |
| Romerets 23, corredera · 46as | −602,675 / 344,329 | 6,196 | 3,413 |
| Magnòlia 11, corredera · 46aq | −609,598 / 292,099 | 7,521 | 3,213 |
| Magnòlia 11, peatonal · 46aq | −605,603 / 292,293 | 7,346 | 1,087 |
| Magnòlia 9 · 46at | −586,799 / 293,175 | 6,594 | 3,913 |
| Magnòlia 7 · 46au, 2013 | −565,510 / 294,035 | 5,840 | 3,687 |
| Magnòlia 5 · 46bc, posición estimada | −543,299 / 294,555 | 5,166 | 3,313 |
| Nou d'Octubre 1 · 46az | −634,591 / 352,040 | 7,347 | 3,413 |

### Para revisar en viario

- **Vial de Farja 20.** El eje 1155334307 entra en la finca y figura como paseo peatonal. En 46aj es un vial privado con puerta cerrada. La puerta corta ahora ese recorrido en X −570,0 / Z 229,3.
- **Camino a Peris.** El eje 52099246 conserva sus 2,75 m libres junto al muro nuevo. En 46ad había postes con cadena y un rótulo de camino particular, que no se han añadido.
- **Ancho de Magnòlia.** La linde de la base deja solo 0,9 m entre el eje y Magnòlia 5, y unos 2 m en la esquina del 15 y junto a la pista. Con 4,4 m de calzada, el cierre quedaba dentro del carril. Se han retirado los cierres 1,3 m, 0,3 m y 0,5 m hacia el jardín. Conviene revisar el eje de las vías 24884002 y 1553629400 en esos puntos.
- **Magnòlia 15.** BU 19518 tiene una cochera directa a la calle en X −615,550 / Z 291,900.
- **Magnòlia 7.** BU 19534 tiene una cochera directa en X −570,650 / Z 294,400.
- **Nou d'Octubre.** BU 18717 tiene una cochera en la esquina, en X −614,950 / Z 351,350.
