# Casas del casco que se veían planas, y contraventanas

El «antes» es la versión anterior con el acabado puesto (`bf0255a9`).

| Lugar | Antes | Después |
|---|---|---|
| Jorge Comín | ![](volum-comin-antes.jpg) | ![](volum-comin-despues.jpg) |
| Tàrrega | ![](volum-tarrega-antes.jpg) | ![](volum-tarrega-despues.jpg) |
| Els Dolors | ![](volum-dolors-antes.jpg) | ![](volum-dolors-despues.jpg) |
| Comte de Creus | ![](volum-creus-antes.jpg) | ![](volum-creus-despues.jpg) |
| Mossén Peris | ![](volum-peris-antes.jpg) | ![](volum-peris-despues.jpg) |
| El Cremaller | ![](volum-cremaller-antes.jpg) | ![](volum-cremaller-despues.jpg) |

## Hecho

- **Contraventanas de las casas ocres de Ferrocarril:** ya salían cerradas y por fuera en la versión de partida. Se ha comprobado en foto; no hay cambio.
- **Contraventanas abiertas:** nuevas en las casas del casco que las tenían pintadas. Van contra el muro, a los lados del hueco. Cerca de la esquina se estrechan, y si quedan menos de 12 cm no se ponen.
- **Chapas, celosías y tablas:** tienen su propio relieve. Antes salían como un cristal.
- **Las 153 caras con el dibujo de siempre:** 141 tienen ahora huecos hundidos, marcos, puertas y balcones. Están en `src/acabado/calles/terra/volumen.js`.
- **Puertas:** en esas caras conservan el color que tenían.

## Estimado

- Las 141 caras. El volumen sale del dibujo que ya había, no de una medida: `scripts/acabado/dibujo.mjs` lo lee y da los huecos.

## Se quedan como estaban

Doce caras (`src/acabado/calles/terra/aparte.js`): cinco terrazas que ya tenían volumen, un mirador medido y seis con su propio dibujo sacado de foto (dos de Lavamac, el Nou Casino, La Maranya, el Kilkenny y `-821.4,341.1`).
