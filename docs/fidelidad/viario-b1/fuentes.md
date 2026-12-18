# Viario B1 · fuentes, fechas, estimaciones e incógnitas

Ámbito: casillas `-9,-2`, `-8,-2`, `-9,-1`, `-8,-1`, `-9,0`, `-8,0`, `-9,1` y `-8,1`
(x de −1620 a −1260, z de −360 a 360, en metros del sistema local de `src/geo.js`).
Todas las consultas son del 2026-12-18.

## Fuentes usadas

| Fuente | Qué aporta | Fecha | Límite |
|---|---|---|---|
| Datos del proyecto (`data/benicassim.json`, `src/town.js`, `src/streets.js`) | Ejes, sentidos, anchuras cartográficas, edificios, parcelas, puertas | Los del commit `bb83308` | Las anchuras son genéricas (4,4 o 6,6 m) |
| OpenStreetMap vía Overpass | Sentidos, carriles, límites, pasos de cebra, bolardos, badenes, acceso «destination» | Base de datos a 2026-12-18T07:28:50Z. Última edición de cada elemento en [osm.md](osm.md) | Sin anchuras, aparcamiento, farolas ni arbolado en el ámbito. Etiquetas no verificadas sobre el terreno |
| Ortofoto PNOA máxima actualidad, WMS del IGN | Bordes de calzada, aceras, bandas de aparcamiento, carril bici, isletas | Descargada el 2026-12-18. **Vuelo 2024-07**, resolución 0,25 m (`GetFeatureInfo` sobre `OI.MosaicElement` en tres puntos del ámbito, consultado el 2026-12-18) | 0,15 m por píxel en la descarga. Sombras y copas tapan bordes. Solo medición, sin uso como textura |
| Estudio de movilidad de la modificación puntual del PGOU DG-UN/6-2025-82 (agosto de 2025) | Contexto de la parcela Clot | Firmado 2025-09-02 | No describe secciones de estas calles |

Teselas PNOA descargadas (EPSG:4326, capa `OI.OrthoimageCoverage`):

- `https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:4326&BBOX=40.05327000,0.05331000,40.05713000,0.05854000&WIDTH=2975&HEIGHT=2857&FORMAT=image/jpeg`
- `https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:4326&BBOX=40.05713000,0.05331000,40.06099000,0.05854000&WIDTH=2975&HEIGHT=2857&FORMAT=image/jpeg`
- `https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:4326&BBOX=40.05327000,0.05854000,40.05713000,0.06377000&WIDTH=2975&HEIGHT=2857&FORMAT=image/jpeg`
- `https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:4326&BBOX=40.05713000,0.05854000,40.06099000,0.06377000&WIDTH=2975&HEIGHT=2857&FORMAT=image/jpeg`

Registro de la ortofoto con el juego: comprobado con huellas de edificios y con los
nodos de paso de cebra. Coincide dentro de ±1 m.

## Fuentes buscadas sin resultado

- Catastro: no consultado en esta entrega. Los linderos son los de las parcelas del proyecto.
- Imagen a pie de calle: KartaView devuelve una sola foto de 2017 en el borde sur. Mapillary exige sesión y no se consultó. **No hay ninguna observación a pie de calle.**
- Proyectos municipales de urbanización, cambios de sentido u obras en Mediterrània, Teresa Tárrega, la Comba, Muntaner, Vallejo y Cuarter: cuatro búsquedas sin resultado.

## Observado

- Sentidos únicos y dobles: los de OSM coinciden con los del juego en todas las vías del ámbito.
- Trazado: los ejes del juego coinciden con OSM dentro de 0,1 m, salvo el nudo Comba / Mediterrània / Vallejo / Ferran d'Aragó, ajustado a mano en el proyecto entre 1,2 y 2,0 m. No se ha tocado.
- Pasos de cebra: los 24 nodos de OSM del ámbito existen en el juego. B1 dibuja y da uso peatonal a 20, los que caen en vías con perfil.
- Carrer del Cuarter (tramo central, vía 75746296): OSM lo marca `living_street` con `vehicle=destination` y dos bolardos. En el juego queda como acceso local sin tráfico de paso.
- Avinguda de la Mediterrània al norte del Molinàs (z > 188): sin aceras en OSM y en la ortofoto.
- Carril bici de Ramón Muntaner (vía 32602189) sobre la acera norte y carril bici de Cuarter (vía 32789852) a cota de calzada.

## Inferido de la ortofoto (estimaciones, ±0,5 m)

Las anchuras de calzada, acera y banda de aparcamiento de [secciones.csv](secciones.csv)
salen de perfiles de brillo perpendiculares al eje. **Son estimaciones, no medidas.**
El lado y la existencia de cada banda de aparcamiento también se infieren de la ortofoto
(coches alineados junto al bordillo). El número de plazas es el que cabe en la banda con
el módulo de A, no un recuento real.

Correcciones a la primera lectura, hechas al contrastar con los edificios del proyecto:

- Muntaner, acera sur: 9,5 → 8,8 m desde el eje (fachada a 8,9 m).
- Cuarter central: sin acera este. La banda clara de la ortofoto era una cubierta a 3,8 m del eje.

## Pendiente o desconocido

- Anchuras reales, altura y tipo de bordillo, pavimento de aceras y rebajes: sin fuente. Los vados usan el rebaje y el resalto del lote A.
- Farolas, árboles, bancos, papeleras, contenedores, señales verticales y paradas: sin inventario. B1 no añade ni mueve mobiliario.
- Líneas de aparcamiento, sentido de estacionamiento y zonas reservadas (carga, PMR): sin fuente.
- Dos cruces ciclistas de la vía 32602189 con Germà Colom y 25 d'Abril (nodos 366618728 y 366618730): no dibujados.
- Badén de Muntaner (nodo 11375056849) y mesa del paso de Mediterrània (nodo 5600375644): no modelados.
- Uso real del ensanche de Cuarter norte (vía 25924249, 7 m en la ortofoto): sin confirmar. Se deja sin plazas.
- Montevideo, la Granja de Marinus Rich, Font Tallada, Font d'Arrufat, Font de la Teula, Molinàs y los viales de servicio: sin perfil. Ver el resumen por casilla.
