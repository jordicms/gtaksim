# Acabado de la mitad norte

Repaso de los encuentros entre zonas con Z menor de 720: A, B1 a B5, casco, Vil·les, Voramar, D norte y la parte alta de D centro y Ametlers. Solo fachadas, cubiertas y vegetación. Punto de partida: `87e17bcf`.

## Qué se ha hecho

- **Paredes sin tratar.** 185 caras de edificios ya medidos conservaban un color y unas ventanas al azar, y se veían desde la calle. Ahora siguen a su casa: las medianeras, ciegas; las que dan a un patio propio, con huecos sencillos.
- **Cajas de escalera y áticos.** 240 cuerpos pequeños salían de un color al azar y ahora toman el de su casa.
- **Lidl de la avenida de Barcelona.** Era una pared lisa pegada a una casa de pisos. Ahora es una sola nave, con chapa gris, banda blanca y la esquina del aparcamiento acristalada.
- **Ayuntamiento.** Tres de sus cuatro lados eran muros lisos.
- **Árboles.** 36 copas entraban más de 60 cm en una casa. Ahora la copa se estrecha hasta la pared. Una palmera y un naranjo que nacían dentro de una casa se han movido, y otros dos se han quitado.
- **Avenida de Castelló.** De cerca se veía una bola verde claro dentro de los 70 árboles. Ahora va en el tono de las hojas.

## Antes y después

| Dónde | Antes | Después |
|---|---|---|
| Lidl, desde el aparcamiento | ![](lidl-aparcamiento-antes.jpg) | ![](lidl-aparcamiento-despues.jpg) |
| Lidl, desde la avenida | ![](lidl-avenida-antes.jpg) | ![](lidl-avenida-despues.jpg) |
| Ayuntamiento, norte | ![](ajuntament-norte-antes.jpg) | ![](ajuntament-norte-despues.jpg) |
| Ayuntamiento, oeste | ![](ajuntament-oeste-antes.jpg) | ![](ajuntament-oeste-despues.jpg) |
| Santo Tomás, medianeras del solar | ![](sant-tomas-antes.jpg) | ![](sant-tomas-despues.jpg) |
| Casco, medianera (−1021, −190) | ![](casco-medianera-antes.jpg) | ![](casco-medianera-despues.jpg) |
| Casco, patio (−856, 185) | ![](casco-patio-antes.jpg) | ![](casco-patio-despues.jpg) |
| Avenida de Castelló | ![](castello-arbol-antes.jpg) | ![](castello-arbol-despues.jpg) |

## Qué sale de una fuente y qué es estimado

- **De foto de Catastro:** las filas marcadas `F…` en `src/costuras/caras.js` (CP 5989, 6113 y 5318) y las caras sur y este del Lidl (CP 1271).
- **Estimado:** el resto de caras, los tonos de los cuerpos pequeños, los lados y la trasera del ayuntamiento, la altura del Lidl, sus caras norte y oeste y su carpintería, y el sitio nuevo de la palmera y del naranjo.

## Qué se ha comprobado

- Barrido de toda la mitad norte: ningún edificio dibujado dos veces y ningún tejado con dos sistemas. Solo un par de tejados comparte planta (BU 185 y 188, en −356, −106), con 17 cm de diferencia; no se ve desde los dos puntos mirados.
- Límites mirados en 129 puntos, en los dos sentidos, con vistas fijas a la altura de la calle. No se han recorrido enteros jugando.

## Pendiente

- Lidl: la puerta de la tienda sale en la esquina suroeste; en la foto está en la sureste. Depende de `data/locales.json`. Faltan los rótulos de la esquina.
- Teatro (BU 21392 y 21394): la pared trasera sigue muy lisa. Sin foto.
- Siete cuerpos pequeños siguen con color genérico: no está claro de qué casa son.
- Cuatro copas aún rozan una pared, entre 0,7 y 1,5 m: su tronco está pegado a la casa.
