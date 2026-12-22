# Fuentes de E · norte

[Índice](README.md)

Ninguna foto se guarda en el repositorio ni en el juego.

| Fuente | Para qué | Fecha |
|---|---|---|
| [Catastro, foto de fachada](https://www.sedecatastro.gob.es/) de cada finca | Plantas, huecos, colores, balcones, bajos, remates y cierres | 42, de mayo de 2017. Cuatro, entre 2021 y 2023 (CP 4813, 4843, 4845 y 4851). La de la CP 4836, sin fecha en el archivo |
| Viario medido de E (`b6daf0ac`) | Ancho de calzada y acera ante cada cierre. No se ha traído a esta rama | Diciembre de 2026 |
| Catastro, parcelas y edificios (`data/plots.json`, `data/benicassim.json`) | Planta, alturas y línea de cada finca | La del juego |
| [Ortofoto PNOA](https://www.ign.es/wms-inspire/pnoa-ma) | Tejados, azoteas, patios y setos | La publicada en diciembre de 2026 |

## Cómo se citan en el código

- En las fachadas, cada fila lleva su fuente en palabras.
- En los cierres, `F` es fotografía y `E` es estimado con la ortofoto y las fincas iguales de la misma calle.
- En los cierres con `F`, el dibujo, el color y la altura salen de la foto. **El sitio de las puertas es siempre aproximado:** lo elige el script donde se puede pasar.

Las medidas son proporciones ajustadas a la planta catastral. No proceden de un levantamiento. Una reforma posterior a 2017 puede no verse.
