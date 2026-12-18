# Viario B2 · de Mediterrània al casco

Rama local `fidelidad/viario-b2`, creada desde `cab65b8` (B1) con `main` (`b66aced`) incorporado. Sin push, sin fusión hacia `main` y sin publicación. Las ramas `fidelidad/viario-a` (`bb83308`) y `fidelidad/viario-b1` (`cab65b8`) y las copias del agente de parcelas no se han tocado. B3 no se ha iniciado.

Ámbito: casillas `-7,-2`, `-7,-1`, `-7,0`, `-7,1`, `-6,0` y `-6,1` de `fidelidad-167/sectores.json` (X de −1260 a −1080 con Z de −360 a 360, y X de −1080 a −900 con Z de 0 a 360). La segunda pasada de B1 está en [../viario-b1/segunda-pasada.md](../viario-b1/segunda-pasada.md).

## Resultado

Se puede ir de Mediterrània al casco a pie y en coche cruzando los tres lotes sin saltos de anchura en los ejes compartidos, sin obstáculos nuevos y sin tramos dibujados dos veces. Lo respaldan 80 trayectos en coche con física, los recorridos a pie y las 14 pruebas de `test/viario-b2.test.mjs`. La cobertura con sección propia es desigual: alta en las dos casillas del sur y baja en las cuatro del norte y el este, donde el casco ya tenía calles a medida que solo se han revisado contra la ortofoto.

## Estado por casilla

Metros de eje rodado dentro de cada casilla, de [casillas.csv](casillas.csv).

| Casilla | Con sección B2 | Sin sección | Pasos | Plazas | Estado |
|---|---|---|---|---|---|
| `-7,-2` | 292 m en 6 vías | 564 m | 4 | 32 | Verificado en mi ámbito: Comba, 25 d'Abril, Ausiàs March sur, Mossén Oliver, Metge Segarra. Parcial: Uruguay y Montevideo (medidas, coinciden con la sección general), enlace del paso inferior 34379224 y les Oliveres sur (a medida, solo revisadas). |
| `-7,-1` | 547 m en 7 vías | 498 m | 5 | 124 | Verificado en mi ámbito: Tárrega, Muntaner, Ausiàs March (pasillos con batería y calzada este), Bad Salzdetfurth, Dolors. Parcial: les Oliveres centro y Quatre Camins (a medida, solo revisadas). |
| `-7,0` | 392 m en 3 vías | 717 m | 0 | 0 | Verificado en mi ámbito: Ausiàs March norte, Dolors, la Granja. Parcial: Oliveres norte, Cubells, Sangüesa (a medida, solo revisadas). Sin comprobar: variante 170564762. |
| `-7,1` | 70 m en 2 vías | 1307 m | 0 | 0 | Parcial: final de Dolors y de Ausiàs March norte con sección. Sin comprobar: Desert, Il·lustració, Bodolz, Ceremoniós, Antonio Puerto, Cierva (34 vías, solo capturadas antes y después, sin cambios). |
| `-6,0` | 23 m en 2 vías | 826 m | 1 | 0 | Verificado en mi ámbito: empalmes de Sant Tomàs y Dolors con A. Parcial: Avinguda de Castelló y l'Estatut sur (a medida, revisadas contra la ortofoto). Sin comprobar: Sequiota, Segarra, Colón. |
| `-6,1` | 0 m | 843 m | 0 | 0 | Parcial: Castelló norte, l'Estatut norte y Plaça de les Corts Valencianes revisadas contra la ortofoto, sin cambios. Sin comprobar: Guitarrista Tárrega, Évian, Albéniz. No aplicable: no entra ningún eje con perfil de A o B1. |

«Revisada» significa que la tira de ortofoto y la vista del juego muestran la misma organización (sentidos, cordón o batería, arbolado, pasos) y no he tomado medidas de sección. No he cambiado las calles a medida del casco: son de `src/town.js` y `src/streets.js`, compartidas con A.

## Secciones

Tabla completa en [secciones.csv](secciones.csv) y vados en [accesos.csv](accesos.csv). Todas las medidas son lecturas sobre PNOA (vuelo 2024-07, 0,25 m por píxel, consultado el 2026-12-18) con un error de lectura de ±0,3 m.

Observado en la ortofoto:

- **Comba (23970425)**. Calzada de 4,4 m, igual que en B1. La calzada real va de −3,0 a +3,4 m del eje almacenado e incluye una fila de aparcamiento en línea al norte. [tira](evidencia/tira-comba.jpg)
- **Teresa Tárrega (25924247)**. 4,4 m, sin acera norte, bahía sur de 2,9 m. Misma sección a ambos lados de X = −1260. [tira](evidencia/tira-tarrega.jpg)
- **Ramón Muntaner (25924252)**. 7,6 m, cordón al sur, carril bici sobre la acera norte. Misma sección a ambos lados de X = −1260. [tira](evidencia/tira-muntaner.jpg)
- **25 d'Abril (25924254)**. 3,9 m con bahía este de 2,1 m. Misma sección a ambos lados del límite. [tira](evidencia/tira-25-abril.jpg)
- **Ausiàs March**. No es una calle sino tres piezas: dos pasillos de aparcamiento al oeste (455253325 y 25924251) de 6,2 m con batería de 5 m a cada lado, una calzada este (455253324) de 6,6 m con cordón a ambos lados, y un tramo norte (23970656) de unos 8,4 m sin aceras junto a la variante. [tiras](evidencia/tira-ausias-455253325.jpg), [2](evidencia/tira-ausias-25924251.jpg), [3](evidencia/tira-ausias-455253324.jpg), [4](evidencia/tira-ausias-23970656.jpg)
- **La Granja (170245641)**. Camino de grava de unos 2,9 m. [tira](evidencia/tira-granja.jpg)
- **Uruguay y Montevideo**. Unos 4,2 m y 4,5 m sin aceras. La sección general del juego (4,4 m) coincide y no llevan sección propia. [tiras](evidencia/tira-uruguay.jpg), [2](evidencia/tira-montevideo.jpg)
- **Ejes de A** (Sant Tomàs, Metge Segarra, Bad Salzdetfurth, Dolors, Mossén Oliver). Calles estrechas de casco, de fachada a fachada unos 7,2 m en Dolors. Conservan el perfil de A. [tira](evidencia/tira-dolors.jpg)

Inferido, no medido:

- La Granja como «solo destino» (camino sin salida aparente para tráfico de paso).
- La acera este de la calzada este de Ausiàs March (455253324), una franja de 0,75 m junto al seto.
- El tipo de pavimento de cada acera.

## Saltos en los límites

Mediciones a ambos lados, en el juego, de `test/viario-b2.test.mjs` («cota y colisión iguales en cada empalme»): en el punto exacto de cada límite el bordillo está a la misma distancia del eje en los dos lotes, y a 0,1 m a cada lado la cota de la acera difiere menos de 0,03 m.

| Eje | Límite | Calzada a cada lado | Observación |
|---|---|---|---|
| Comba | B1 / B2, X = −1260 | 4,4 / 4,4 m | Sin salto. |
| Teresa Tárrega | B1 / B2 | 4,4 / 4,4 m | La calzada no cambiaba. Antes la bahía y la acera sur se cortaban en el límite y ahora llegan a él desde los dos lados. |
| Ramón Muntaner | B1 / B2 | 7,6 / 7,6 m | Antes saltaba de 7,6 a 6,6 m. Cordón sur y carril bici continuos. |
| 25 d'Abril | B1 / B2 | 3,9 / 3,9 m | Antes saltaba de 3,9 a 4,4 m. |
| La Granja | B1 / B2 | 2,9 / 2,9 m | Añadida también en B1 para que no cambie en el límite. |
| Sant Tomàs | A / B2, Z = 0 | 6,6 / 6,6 m | La bahía de A termina en cuña dentro de B2. El vado del paso de cebra se copia al lote vecino. |
| Metge Segarra, Bad Salzdetfurth, Mossén Oliver | A / B2, X = −1080 | perfil de A a ambos lados | Sin salto. |
| Dolors | A / B2, Z = 0 | 3,12 / 3,12 m | Cruza además de una franja de casillas a la otra dentro de B2 sin perder 13 m de tramo. |

Vistas de cada empalme en Alta y Eco: [empalmes/](empalmes/), con sus cámaras en [empalmes.csv](empalmes.csv).

## Selección de tramo por posición

Antes, `src/sim.js` y `src/world.js` daban preferencia al primer plan que tuviera el identificador de la vía. Ahora un único módulo, `src/viario/lots.js`, decide por posición qué lote dibuja, da cota y colisión y aporta nodos de navegación a cada trozo de un eje. No hay excepciones por lote: un lote nuevo se añade a `plan.lots` y aporta solo datos (`src/viario/b2/secciones.js`). El plan genérico de lote (`lote.js`) y sus marcas (`marcas.js`) salen de B1.

Las pruebas comprueban que cada punto muestreado de un eje compartido pertenece a exactamente un lote o a la sección general, que el GPS conserva todos los nodos de corte y que no se duplican plazas, pasos, vados, marcas ni coches aparcados.

## Pruebas

| Prueba | Resultado |
|---|---|
| `npm run check` (compilación y todas las pruebas, incluidas A, B1, B2, colas, centro y mandos) | 687 de 687, salida 0, sobre el código final. |
| `node scripts/viario-b2/recorridos.mjs` | 80 trayectos en coche con física (20 rutas por 4 modelos), sin contactos. Cruzan B1/B2 por Comba, Muntaner (ambos sentidos), Tárrega, 25 d'Abril y la Granja, y A/B2 por Bad Salzdetfurth, Mossén Oliver, Sant Tomàs (ambos sentidos), Metge Segarra y Dolors. Tres rutas atraviesan los tres lotes desde Mediterrània y la Comba hasta el casco. |
| `… --pie` | 1608 m de acera transitable, 81 puntos ocupados por mobiliario o coches con paso alrededor, 10 pasos libres, 17 aceras continuas a ±6 m de los límites. |
| `… --trafico` | 72 vías con tráfico, 10 de 10 pasos cruzados por peatones, ningún solape con aparcados. Esperas máximas de 51 s (Ausiàs March) y 49 s (Montevideo). Sin B2, con `--sin-b2`, las esperas máximas son de 54 a 68 s en Uruguay y Muntaner. |
| `… --comercios` | 125 locales de B2 con llegada a pie libre y ruta de GPS continua desde la estación. |
| `node scripts/viario-b1/recorridos.mjs` (y `--pie`, `--trafico`) | Sin cambios respecto a la segunda pasada: 56 trayectos, 3317,5 m de acera, 19 de 20 pasos cruzados. Incluye la Comba y Cuarter. |

Son recorridos simulados por guion, no partidas. Además hay dos **tramos jugados** en el navegador con los mandos normales de teclado (W y Mayús, eventos de teclado sintetizados, física y cámara normales), a pie: Muntaner de B1 a B2 (58 m, de X = −1278 a −1220) y Sant Tomàs de A a B2 (46 m, de Z = −20 a 26). Fotos y registro de posiciones en [jugados/](jugados/). No hay tramo jugado en coche ni con mandos táctiles.

Fallos investigados, sin rebajar comprobaciones:

- **Dolors como solo destino en B2**. Lo había puesto así y el GPS rodeaba por les Oliveres. Lo he retirado: Dolors conserva en B2 el tráfico que tenía.
- **Fila de aparcamiento frente a la boca de Muntaner**. El coche que sale de Muntaner hacia Ausiàs March tocaba la fila este. La fila se interrumpe entre Z = −97 y −70, aunque en la ortofoto hay coches hasta Z ≈ −88. Diferencia con la realidad, anotada.
- **Dos contactos anteriores a B2**, que se reproducen igual con `--sin-b2` y quedan fuera de mi ámbito (casco de A). Se repiten con `--conocidos`: el giro de Mestre Cubells a Dolors roza la esquina en (−1109,8, 155,5), y el modelo «pinar» roza la esquina al entrar de les Oliveres a Bad Salzdetfurth en (−1118,5, −122,3).
- **Carril bici de Muntaner**. La primera versión de B2 lo tapaba con la acera. Corregido con una función común a B1 y B2 y una prueba.

## Vistas

Mismas 43 cámaras antes y después, en Alta (1728 × 972) y Eco (717 × 331), a 1,2 m y a las 15:43: [camaras.csv](camaras.csv), [antes/](antes/), [despues/](despues/) y una comparativa por cámara en [comparativas/](comparativas/). Son vistas de sonda (jugador colocado por guion y simulación detenida), no recorridos jugados.

Cambios más visibles: [Ausiàs March centro](comparativas/ausias-centro.jpg), [sur](comparativas/ausias-sur.jpg), [norte](comparativas/ausias-norte.jpg), [Muntaner](comparativas/muntaner-este.jpg), [Tárrega](comparativas/tarrega-este.jpg), [25 d'Abril](comparativas/abril-este.jpg), [Dolors](comparativas/dolors-centro.jpg), [la Granja](comparativas/granja-este.jpg).

## Fuentes

- Ortofoto PNOA de máxima actualidad, WMS del IGN, capa `OI.OrthoimageCoverage`. Vuelo de julio de 2024 según `GetFeatureInfo`, consultado el 2026-12-18. Atribución: «PNOA 2024 CC-BY 4.0 scne.es». Las 18 tiras de [evidencia/](evidencia/) son recortes enderezados a lo largo de cada eje, con marcas cada 2 m. No se usan como textura.
- Trazados, sentidos y pasos: datos de OpenStreetMap ya incluidos en `data/benicassim.json`.
- Sin imágenes a pie de calle fechadas: Panoramax y Commons no tienen cobertura, KartaView tiene una foto de 2017 y Mapillary exige iniciar sesión.
- Los edificios altos aparecen inclinados en la ortofoto. Las líneas de fachada se toman de las huellas del proyecto.

Herramientas: `scripts/viario-b2/mosaico.py` (descarga el mosaico local) y `tira.py` (tira enderezada). Los mosaicos no se guardan en el repositorio.

## Archivos compartidos modificados

| Archivo | Cambio |
|---|---|
| `src/viario/plan.js` | Registra B2 y la lista `plan.lots`. Copia vados entre lotes vecinos (`joinCuts`). |
| `src/viario/sections.js` | Exporta `profileA`. El recorte puede unir rectángulos contiguos de un lote (`merge`). |
| `src/viario/curbs.js` | Las claves repintadas propias de A solo se aplican a A. Un vado pertenece al tramo que pasa por delante. Trasdós de acera variable (`r.back`). |
| `src/viario/parking.js` | Nuevo tipo de bahía `across` (batería a 90°). |
| `src/sim.js`, `src/world.js`, `src/survey.js` | Usan las funciones de `lots.js` en lugar de consultar B1 por nombre. |
| `src/town.js` | Una línea, de la segunda pasada de B1. |
| `test/viario-b1.test.mjs` | Dos expectativas actualizadas a los datos nuevos de B1 (la Granja con 2,9 m). No se relaja ningún invariante. |

Datos de B1 que cambian: bahías de Tárrega y Muntaner hasta el límite, perfil de la Granja, y reparto de tres vados de 25 d'Abril a B2. B1 queda con 16 tramos, 15 vados y 147 plazas. Sus tablas están regeneradas.

Sin cambios en parcelas, catálogo comercial, controles ni PWA.

## Dependencias de parcelas

- **Comba**. El carril real va unos 1,2 m al sur del eje almacenado por la fila de aparcamiento norte. Moverlo desplaza frentes de parcela a ambos lados.
- **25 d'Abril**. Las casas 19334, 19342 y 19346 quedan a caballo del límite. Sus vados son ahora de B2.
- **Font Tallada** (B1). Sigue sin sección por la misma razón que en la segunda pasada.
- **Ausiàs March**. Las bolsas de aparcamiento ocupan suelo que el plano de parcelas trata como terreno libre.

## Pendiente

- Dos pasos de cebra vistos en la ortofoto y no cartografiados (Comba en X ≈ −1188, pasillo 25924251 en Z ≈ −101). No añadidos.
- Fila de aparcamiento norte de la Comba, no representable sin mover el eje.
- En los tramos de B2 de los ejes de A no se aplica el tráfico propio de A, solo su perfil.
- Arbolado y farolas generales del pueblo junto a las bahías de Ausiàs March, sin revisar una a una.
- Enlace del paso inferior (34379224) y calles a medida del casco, sin sección propia.
- Comprobación con mandos táctiles y tramo jugado en coche.

## Hashes

| Commit | Contenido |
|---|---|
| `bdd82ba` | Incorporación de `main` (`b66aced`). |
| `8a264d7` | B1, segunda pasada. |
| `a7f5352` | B2, vistas de partida. |
| `493ea70` | Reparto común de tramos por posición. |
| `d6e048f` | B2: secciones, aparcamiento, pasos, recorridos. |
| siguientes | Carril bici de Muntaner en B2, y este resumen con vistas, tablas y evidencia (ver `git log`). |
