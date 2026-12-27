# Avinguda de Ferrandis Salvador · torres y traseras

Paredes que asoman por encima de lo que hay delante y se quedaban planas: se veían desde la avenida, pero no estaban en la lista de fachadas.

## Hecho

- **246 paredes nuevas en volumen:** 112 en la parte central y 134 en los dos extremos. Son las que más se ven de una lista de 392.
- **Cómo se eligen:** `GUARDA=2.2 node scripts/acabado/costados.mjs <calle…>` escribe `caras-torres.js` en cada tramo. Guarda también desde qué altura asoma cada pared, para no gastar memoria en lo que tapan las casas.

## Estimado

- Las que no tienen alzado medido usan el reparto común de la avenida: huecos, colores y barandillas aproximados.

## Pendiente

- **146 paredes menores**, de poco tamaño en pantalla o muy lejos.
- **Memoria en Trinimar (Z 2600 a 2990):** ya antes se pasaba de lo reservado para revoco (81.000 vértices de 70.000 en ordenador; 31.000 de 24.700 en móvil). Con las paredes nuevas se pasa algo más. Lo más lejano se queda con su dibujo anterior. La reserva está en `fachada/tramo.js`.
