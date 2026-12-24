# Viario F3 · Heliòpolis sur y la Ratlla

[Edificios y vallas](../../parcelas/f-sur/README.md) · [Antes y después](../../parcelas/f-sur/comparar.html#g1-01)

F3 empieza en Z 3240, donde acaba F2. El paseo de Ferrandis Salvador no entra: ya está hecho en `heliopolis.js`, `bassot.js` y `ratlla.js`.

| Tramo | Qué hay ahora |
|---|---|
| Doctor Fleming, de Mohíno a la Ratlla | Dos sentidos, línea central, coches a los dos lados, pasos en el Bassot, el Tasio y Balaguer |
| Apòstol Santiago | Un sentido, una fila de coches, ensanche con coches en batería junto a Mohíno |
| El Bassot, Pintor Tasio, Rafael Balaguer | Dos sentidos, coches a los dos lados, pasos en las bocas |
| La Curva, el Senillar | Un sentido, coches a uno o dos lados, paso en la boca del paseo |
| Esplá, Fortea, Iturbi, Serrano, Chapí, Asensio, Rodrigo | Dos sentidos sin acera, de tapia a tapia |
| Marjal Blanca, el Jardí, Riu Millars | Un sentido sin acera, coches a un lado |
| Pintor Porcar, Pintor Sorolla | Dos sentidos, acera estrecha solo junto a las casas de Porcar |
| Avenida de Mohíno, de X −20 a 145 | Dos sentidos, igual que en F2 |
| Sant Joan de Moró | Aceras anchas hasta Miguel Delibes; después, dos sentidos entre tapia y campo |
| Antonio Machado, Niño Perdido, Miguel Delibes | Un sentido, con coches a los lados |
| Villahermosa, Bellido Mor, Ribera, Castellfort, Castellnovo | Sin acera, de tapia a tapia |
| Lope de Vega, Calderón, Blaumar, Camí del Palmeral hasta Z 3600 | Dos sentidos entre campos y tapias |
| Isla del Hierro, el Serradal | Calzada estrecha y acera solo donde la hay |

**Bordillo.** Sale de la distancia medida entre fincas menos la acera, cada 3 m. `node scripts/viario-f3/linderos.mjs` rehace esa medida en `src/viario/f3/linderos.js`.

**Estimado.** Anchos de acera (±0,3 m), sitio de cada farola y lado de los coches a la sombra de las torres.

**Comprobado.** `node --test test/viario-f3.test.mjs`: anchos, sentidos, carril libre junto a los aparcados, loseta fuera de la calzada, cebras y pendientes.
