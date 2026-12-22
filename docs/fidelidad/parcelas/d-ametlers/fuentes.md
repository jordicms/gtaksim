# Fuentes de D · Ametlers y Cervantes

[Índice](README.md)

Ninguna foto se guarda en el repositorio ni en el juego.

| Fuente | Para qué | Fecha |
|---|---|---|
| [Catastro, foto de fachada](https://www.sedecatastro.gob.es/) de cada finca | Plantas, huecos, colores, balcones, remates y tejas | Abril y mayo de 2017 |
| Catastro, parcelas y edificios (`data/plots.json`, `data/volumes.json`) | Planta, alturas y línea de cada finca | La del juego |
| [Ortofoto PNOA](https://www.ign.es/wms-inspire/pnoa-ma) | Tejados, azoteas, porches y solares | La publicada en diciembre de 2026 |
| Google Street View | Cierres y casas reformadas | Noviembre de 2024 |

## Cómo se citan en el código

- En las fachadas, cada fila lleva su fuente en palabras.
- En los cierres, `F` es visto en foto o en la calle y `E` es estimado por las casas iguales de la misma calle.
- En los cierres con `F`, el dibujo, el color y la altura son aproximados a la imagen. **El sitio de las puertas es siempre aproximado:** lo elige el script donde se puede pasar.

Las medidas son proporciones ajustadas a la planta catastral. No proceden de un levantamiento. Una reforma posterior a 2017 puede no verse.
