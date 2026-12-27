# Relieve, cubiertas y huerta en el móvil

Estudio del 27 de diciembre de 2026. No cambia nada del juego. Los tamaños salen
de los archivos y de las medidas que usa el código; no se han leído en un teléfono.

Las tres imágenes se bajan enteras también en el móvil, que luego las reduce:

| Imagen | Se baja | Tamaño que se baja | Tamaño que usa el móvil | Cuándo se usa |
|---|---|---|---|---|
| Relieve | 902 KB | 2048 × 3072 | 1024 × 1536 | Desde el arranque |
| Cubiertas | 941 KB | 2048 × 2048 | 1024 × 1024 | Solo al volar |
| Huerta | 1.264 KB | 2048 × 4096 | 768 × 1536 | Solo al volar |

Aunque no se vuele, la copia sin conexión (`src/sw.js`) baja las tres.

## Bajar una versión del tamaño del móvil

| Imagen | Ahora | A su tamaño, WebP 88 |
|---|---|---|
| Relieve | 902 KB | 255 KB |
| Cubiertas | 941 KB | 267 KB |
| Huerta | 1.264 KB | 272 KB |
| **Total** | **3.108 KB** | **794 KB** |

Son 2,3 MB menos de descarga. Al abrirlas se pasa además de 24, 16 y 32 MB
sueltos en memoria a 6, 4 y 4,5. Es el cambio que más ahorra.

## Apretarlas en la gráfica

El juego ya aprieta los rótulos en el teléfono a un byte por punto (`src/prensa.js`
y `src/astc.js`). Con ese mismo código, sin instalar nada:

| Imagen | En la gráfica ahora | Apretada | Parecido (PSNR) |
|---|---|---|---|
| Relieve | 2 MB | 0,5 MB | De 31 a 36 dB |
| Cubiertas | 5,3 MB | 1,3 MB | 43 dB |
| Huerta, ya puesta en el plano lejano | 6 MB | 1,5 MB | De 39 a 40 dB |

- Cubiertas y huerta salen bien, pero solo ahorran mientras se vuela: 8,5 MB.
- El relieve no compensa: guarda direcciones, no colores, y con ese parecido los
  muros perderían dibujo para ahorrar 1,5 MB.

Mandarlas ya apretadas, en KTX2, pesaría más que en WebP: 507 KB las cubiertas y
656 KB la huerta, contra 267 y 272. Tampoco sirve en los teléfonos sin ASTC.

## Qué conviene hacer

1. Que la compilación saque las tres en pequeño y el móvil pida esas. Ahorra 2,3 MB.
2. Si hace falta memoria al volar, apretar cubiertas y huerta con lo que ya hay.
3. Dejar el relieve como está y no usar KTX2 para estas tres.

Falta comprobarlo en un teléfono y con fotos: aquí solo se han comparado las imágenes.
