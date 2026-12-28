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

## Lo que queda en el resto del municipio

Primero se contaron 1.797, pero 290 tienen dibujo propio y no se habían reconocido. Quedaban 1.507: 89 de calle y 1.418 en parcelas y patios. De esos 1.507, 1.426 tienen todas sus caras medidas y con color; les falta el acabado de cerca. El trabajo sigue por tandas en [edificios-de-calle.md](edificios-de-calle.md), donde también están ya hechos el costado de les Oliveres, 41, y la cuña de pizarra de la parcela 1200.
