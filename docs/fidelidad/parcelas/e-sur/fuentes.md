# Fuentes de E · Sur

[Índice](README.md)

Ninguna foto se guarda en el repositorio ni en el juego.

| Fuente | Para qué | Fecha |
|---|---|---|
| [Catastro, foto de fachada](https://www.sedecatastro.gob.es/) de cada finca | Plantas, huecos, colores, balcones, remates, tejas y cierres | Mayo de 2017 casi todas; tres son de 2021 y 2023 |
| Catastro, parcelas y edificios (`data/plots.json`, `data/volumes.json`) | Planta, alturas y línea de cada finca | La del juego |
| [Ortofoto PNOA](https://www.ign.es/wms-inspire/pnoa-ma) | Tejados, azoteas y la calle trasera de Vicent Fuentes | La publicada en diciembre de 2026 |
| Google Street View | Contraste de 21 frentes de calle | Noviembre de 2024. La página solo mostró la fecha en tres; el resto son del mismo recorrido, por lo que se ve |
| Viario medido de E (`bec91ac2`, en `main`) | Aceras y calzadas para situar los cierres | La de esa rama |

## Cómo se citan en el código

- En las fachadas, cada fila lleva su fuente en palabras.
- En los cierres, `F` es visto en la foto o en la calle. `E` es estimado y solo queda en tres fincas: 4533, 4534 y 4535, en Almenara.
- Si la foto de 2017 y la calle de 2024 no coinciden, el cierre sigue a la de 2024.
- **El sitio de las puertas es siempre aproximado:** lo elige el script donde se puede pasar.

Las medidas son proporciones ajustadas a la planta catastral. No proceden de un levantamiento.
