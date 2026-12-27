# Relieve, cubiertas y huerta en el móvil

El móvil bajaba estas tres imágenes enteras y luego las reducía. Ahora baja unas ya
reducidas (`assets/*-movil.webp`, WebP 88), y la copia sin conexión guarda solo las
de su tamaño. En ordenador y en el archivo suelto no cambia nada.

## Descarga

| Imagen | Antes | Ahora | Tamaño | Cuándo se usa |
|---|---|---|---|---|
| Relieve | 902 KB | 254 KB | 1024 × 1536 | Desde el arranque |
| Cubiertas | 941 KB | 270 KB | 1024 × 1024 | Solo al volar |
| Huerta | 1.264 KB | 277 KB | 768 × 1536 | Solo al volar |
| **Total** | **3.107 KB** | **801 KB** | | |

Al abrirlas, cada una ocupaba un momento 24, 16 y 32 MB sin comprimir. Ahora, 6, 4 y
4,7 MB. Son cuentas por el tamaño, no medidas en un teléfono.

## Memoria en la tarjeta gráfica

Lo que se sube a la gráfica mide lo mismo que antes. Se podría apretar a un byte por
punto (ASTC), que es lo que daría KTX2:

| Imagen | Ahora | Apretada | Parecido (PSNR) |
|---|---|---|---|
| Relieve | 2 MB | 0,5 MB | De 31 a 36 dB |
| Cubiertas | 5,3 MB | 1,3 MB | 43 dB |
| Huerta, ya puesta en el plano lejano | 6 MB | 1,5 MB | De 39 a 40 dB |

Con las imágenes pequeñas, KTX2 ya no compensa:

- **Cubiertas y huerta:** 8,5 MB menos en la gráfica, pero solo mientras se vuela, a
  cambio de unos 0,6 MB más de descarga (507 y 656 KB contra 270 y 277). Si hacen
  falta esos 8,5 MB, los da el código que ya aprieta los rótulos en el teléfono
  (`src/prensa.js`), sin bajar nada más.
- **Huerta:** además se pinta sobre el plano que dibuja el juego. Para mandarla
  apretada habría que mandar también el plano.
- **Relieve:** guarda direcciones y no colores. Con ese parecido los muros pierden
  dibujo, y solo se ganan 1,5 MB.

Falta comprobarlo en un iPhone.

Si cambia alguna de las grandes, hay que repetir `node scripts/imagenes-movil.mjs`.
