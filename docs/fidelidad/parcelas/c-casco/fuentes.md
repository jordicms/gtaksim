# Fuentes de C · casco y Almadrava

[Índice](README.md)

Ninguna foto se guarda en el repositorio ni en el juego.

| Fuente | Para qué | Fecha |
|---|---|---|
| [Catastro, foto de fachada](https://www.sedecatastro.gob.es/) de cada finca | Plantas, huecos, colores, balcones, bajos, remates y cierres | Casi todas, abril de 2017. Ocho, entre 2020 y 2025. Nueve, sin fecha en el archivo |
| Catastro, parcelas y edificios (`data/plots.json`, `data/volumes.json`) | Planta, alturas y línea de cada finca | La del juego |
| [Ortofoto PNOA](https://www.ign.es/wms-inspire/pnoa-ma) | Tejados, azoteas, patios, setos y rampas | La publicada en diciembre de 2026 |
| Google Street View | Comprobar cierres dudosos | Noviembre de 2024 |

## Cómo se citan en el código

- En las fachadas, cada fila lleva su fuente en palabras. «Casas gemelas» quiere decir que repite una casa igual ya medida.
- En los cierres, `F` es fotografía y `E` es estimado con la ortofoto y las fincas iguales de la misma calle.
- En los cierres con `F`, el dibujo, el color y la altura salen de la foto. **El sitio de las puertas es siempre aproximado:** lo elige el script donde se puede pasar.

Las medidas son proporciones ajustadas a la planta catastral. No proceden de un levantamiento. Una reforma posterior a 2017 puede no verse.
