# D3 · Fuentes y método

[Ficha por casilla](README.md) · [Pruebas](pruebas.md) · [Lecturas](lecturas.csv)

## Qué se ha usado

- **Ortofoto.** [PNOA Máxima Actualidad · IGN/CNIG](https://pnoa.ign.es/pnoa-imagen/visualizadores-y-servicios-web), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [scne.es](https://www.scne.es). Vuelo de julio de 2024. Cada eje se ha estirado en una tira recta para leer los bordes a cada lado, con un margen de ±0,5 m.
- **Parcelas.** Cartografía INSPIRE de la [Dirección General del Catastro](https://www.catastro.hacienda.gob.es/esp/inspire.asp), municipio 12028, en [data/plots.json](../../../../data/plots.json). Da la distancia del eje a cada cierre.
- **Red de calles.** [Datos del juego](../../../../data/benicassim.json), procedentes de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. De ahí salen los sentidos y los nombres.
- **Vistas de calle.** Google Street View, solo para mirar. No hay ninguna foto ajena en el repositorio ni en el juego.

## Vistas de calle consultadas

Las que muestran fecha son de noviembre de 2024. El visor puede ofrecer hoy una imagen posterior.

| Calle | X, Z del juego | Rumbo | Enlace |
|---|---|---:|---|
| Querol y puente de Farja | -898, 432 | 49° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.050891,0.058885&heading=49&pitch=-8&fov=95) |
| Carles Salvador | -850, 374 | 20° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.050908,0.059767&heading=20&pitch=-8&fov=95) |
| Carles Salvador | -837, 369 | 49° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.050849,0.059912&heading=49&pitch=-8&fov=95) |
| Carles Salvador | -830, 366 | 10° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.05082,0.05999&heading=10&pitch=-8&fov=95) |
| Ferrocarril | -773, 498 | 319° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.04965,0.05926&heading=319&pitch=-8&fov=95) |
| Ferrocarril | -770, 440 | 49° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.049974,0.059799&heading=49&pitch=-8&fov=95) |
| Ferrocarril | -770, 402 | 229° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.050198,0.060135&heading=229&pitch=-8&fov=95) |
| Ferrocarril | -764, 508 | 229° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.049533,0.0592436&heading=229&pitch=-8&fov=95) |
| Boniche | -734, 487 | 96° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0494484,0.0596609&heading=96&pitch=-8&fov=95) |
| Martos | -722, 498 | 229° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.049302,0.059654&heading=229&pitch=-8&fov=95) |
| Cremaller | -704, 440 | 182° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.049525,0.060306&heading=182&pitch=-8&fov=95) |
| Riu Anna | -682, 505 | 182° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.048995,0.059897&heading=182&pitch=-8&fov=95) |
| Nou d'Octubre | -645, 440 | 182° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.049124,0.06076&heading=182&pitch=-8&fov=95) |
| Boniche | -620, 476 | 96° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.048742,0.060634&heading=96&pitch=-8&fov=95) |
| Romerets | -583, 394 | 160° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.048975,0.061643&heading=160&pitch=-8&fov=95) |
| Romerets | -565, 495 | 176° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.048258,0.060887&heading=176&pitch=-8&fov=95) |
| Boniche | -480, 460 | 96° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.047885,0.061851&heading=96&pitch=-8&fov=95) |
| Jaume I | -434, 470 | 190° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.047513,0.062117&heading=190&pitch=-8&fov=95) |
| Boniche | -386, 448 | 96° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0473205,0.0626815&heading=96&pitch=-8&fov=95) |
| Boniche | -222, 431 | 276° | [ver](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.046305,0.064095&heading=276&pitch=-8&fov=95) |

## Cómo leer los datos

- **Estimado** es una medida sacada de la ortofoto o de una foto. **Medido en plano** es una distancia al Catastro, que no acredita titularidad ni paso.
- La izquierda y la derecha son las del sentido guardado del eje, no siempre el de circulación.
- En Romerets, junto a Z = 444, hay tres rayas blancas que en miniatura parecen una cebra. Ampliadas son bandas de aviso y así se han dibujado.
- La valla que dibuja el juego no coincide siempre con la real. Cuando queda más cerca del eje, la acera del juego se estrecha y la valla no se mueve.
