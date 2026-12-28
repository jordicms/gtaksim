# Cuerpos interiores y edificios con el dibujo antiguo

Casco y de la Torre al Voramar, 28 de diciembre de 2026. Parte de los 1.427 edificios que el mapa daba por medidos con el dibujo antiguo.

## Qué eran de verdad

| | Casco | Torre–Voramar |
|---|---|---|
| Ya estaban en la lista de una calle o un patio, pero el mapa no los reconocía | 139 | 27 |
| Tienen dibujo propio (iglesia, Torre, Voramar, vuelos y pérgolas) | 7 | 14 |
| Medidos, con su color | 611 | 215 |
| Sin medir, con un color ya decidido | 91 | 13 |
| Sin medir y con un color al azar | 284 | 26 |

El mapa busca cada edificio por el contorno del Catastro. Cuando el juego recorta ese contorno, la pared acabada no coincide y el edificio salía en verde. Los de las dos primeras filas van ahora en `ciudad.json`.

## Qué se ha hecho

- **Los 93 que dan a la calle.** 31 ya estaban acabados y 13 tienen dibujo propio. Los otros 49 se han mirado uno a uno en el juego: 44 con la foto de fachada del Catastro y dos con la vista de calle (18434 y 17802, esta borrosa). De 18187, 18193 y 18195 no hay foto: conservan el color de su hotel. Solo 18434 sale distinto del real (ver Pendiente). En ocho la foto no enseña ese cuerpo, solo su finca: 22452, 22454, 22456, 22458, 18808, 18809, 18810 y 21132.
- **Acabado ligero** en las 78 caras de 27 de esos edificios que se ven desde la calle (`src/acabado/ligero/sueltos.js`). Las demás no se ven o ya eran de otra lista.
- **Los que salían al azar.** Toman el color de la casa medida con la que comparten más pared: `src/costuras/patios.js`, que genera `scripts/costuras/patios.mjs`. Los de una planta y los tapados son de pared lisa. Ninguno lleva ya el portal ni la cornisa de catálogo.
- **Cubiertas.** Casi todas ya salían de la ortofoto. Solo a doce les faltaba, y copian la de su casa.
- La misma tabla cubre los del resto del municipio que estaban igual. Las casetas del campo sin ninguna casa cerca van encaladas.

**Coste.** Las paredes de los 408 cuerpos suman los mismos triángulos que antes y las piezas sueltas bajan de 1.832 a 432.

**Estimado:** el color de todos los cuerpos sin medir. No se ven en las fotos.

## El resto del municipio

29 de diciembre de 2026. Eran 1.453 cuerpos y 19.537 m², el 1,6 % de la superficie construida. Solo quince pasan de 60 m².

| | Cuerpos | m² |
|---|---|---|
| Se ven desde una calle o un camino: acabado ligero | 289 | 3727 |
| Tapados por otros igual de altos: solo se les ve el tejado | 251 | 3350 |
| Con modelo propio, ya terminados | 41 | 256 |
| Sustituidos o quitados por otro dibujo | 7 | 167 |
| No se ven desde ninguna calle | 856 | 11922 |
| Sin medir | 9 | 115 |

**Por qué estaban así.** No les faltaba dibujo: 1.386 ya tenían las caras medidas y el color de su foto. Las listas de las urbanizaciones miran hasta unos 40 m de la calle y estos quedan detrás, o encima, de otra casa. Ahora se ha mirado hasta 75 m.

- **Acabado ligero** en 555 caras de esos 289: cajas de escalera, áticos, cocheras y costados que asoman. Ninguno pasa de 40 m².
- **El bloque de nueve plantas de la parcela 3858** (10750, 10753, 10754 y 10759, 887 m²) era la mancha grande de Heliòpolis. Es el interior del edificio: no tiene pared al aire.
- **Modelo propio:** los cuerpos de las hileras de Salines, Ramón y Cajal, Joaquim Turina, Machado y Delibes. Se han mirado las cuatro primeras en el juego y están terminadas; en Delibes no se ven.
- **Seis parcelas del campo sin repasar**, dibujadas ahora: el almacén blanco de la 618, la casa de la 433, la de dos plantas de la 719 con su terraza, la caseta de la 724, los dos cuerpos en ruina de la 2322 y la caseta de la 509.

**Estimado:** la 509 entera (el Catastro no tiene foto) y los lados que no salen en las fotos. El almacén de la 618 es algo mayor en la ortofoto y la caseta de la 509 está unos 5 m más al suroeste; se quedan donde los pone el mapa.

**Sin medir:** 2096, 3671, 18744, 18745, 18752, 22064, 22419, 22425 y 22431. Solo se ven la 2096, encalada como en la ortofoto, y la 18745, de 2 m². Ninguna sale en una foto.

Los que no se ven conservan su dibujo y su color, sin acabado.
