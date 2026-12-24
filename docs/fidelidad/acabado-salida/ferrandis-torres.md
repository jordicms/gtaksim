# Avinguda de Ferrandis Salvador · torres y traseras

Paredes que asoman por encima de lo que hay delante y se quedaban planas: se veían desde la avenida, pero no estaban en la lista de fachadas.

| Antes | Después |
|---|---|
| ![Torre junto al 124](ferrandis-torre-124-antes.jpg) | ![Torre junto al 124](ferrandis-torre-124-despues.jpg) |
| ![Torre del 110](ferrandis-torre-110-antes.jpg) | ![Torre del 110](ferrandis-torre-110-despues.jpg) |
| ![Torre del 186, al atardecer](ferrandis-torre-186-ocaso-antes.jpg) | ![Torre del 186, al atardecer](ferrandis-torre-186-ocaso-despues.jpg) |
| ![Bloque de La Ratlla](ferrandis-torre-290-antes.jpg) | ![Bloque de La Ratlla](ferrandis-torre-290-despues.jpg) |
| ![Torre de La Corte](ferrandis-torre-60-antes.jpg) | ![Torre de La Corte](ferrandis-torre-60-despues.jpg) |
| ![Bloques del 308](ferrandis-torre-308-antes.jpg) | ![Bloques del 308](ferrandis-torre-308-despues.jpg) |
| ![Torre junto al 124, de noche](ferrandis-torre-124-noche-antes.jpg) | ![Torre junto al 124, de noche](ferrandis-torre-124-noche-despues.jpg) |

## Hecho

- **246 paredes nuevas en volumen:** 112 en la parte central y 134 en los dos extremos. Son las que más se ven de una lista de 392.
- **Cómo se eligen:** `GUARDA=2.2 node scripts/acabado/costados.mjs <calle…>` escribe `caras-torres.js` en cada tramo. Guarda también desde qué altura asoma cada pared, para no gastar memoria en lo que tapan las casas.

## Estimado

- Las que no tienen alzado medido usan el reparto común de la avenida: huecos, colores y barandillas aproximados.

## Pendiente

- **146 paredes menores**, de poco tamaño en pantalla o muy lejos.
- **Memoria en Trinimar (Z 2600 a 2990):** ya antes se pasaba de lo reservado para revoco (81.000 vértices de 70.000 en ordenador; 31.000 de 24.700 en móvil). Con las paredes nuevas se pasa algo más. Lo más lejano se queda con su dibujo anterior. La reserva está en `fachada/tramo.js`.
