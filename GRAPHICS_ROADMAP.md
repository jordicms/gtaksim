# Brisa · Evolución gráfica

La versión para probar está en `prueba/brisa-candidata`. Combina la [ciudad de las 798 cubiertas](docs/graphics/city-base.json) de `main@ddf7bb4` con el trabajo de `mejora/arquitectura-grafica`. Solo se ha integrado en esa rama de prueba. Se mantiene la edición normal de Brisa. La integración definitiva requiere aprobación.

## Probar la candidata

- En la carpeta de la revisión, abre `Brisa-Comparativa.html`. Hay 28 vistas en Alta y las mismas 28 en Eco. Arrastra la separación, elige Antes o Después y usa **Jugar esta vista**. En vuelo el enlace lleva al aeroclub. El visor usa capturas del motor con cámara y hora fijas.
- Abre `Brisa-Candidata.html` para jugar sin red. Pulsa **Y** durante la partida o usa **Pausa → Ajustes → Gráficos** para recuperar el dibujo anterior. Cambia la calidad de forma independiente. La hora y el tráfico siguen avanzando durante la partida.
- Desde el código, ejecuta `npm run candidata` y `npm run candidata:web`. Prueba [Els Terrers](http://127.0.0.1:5239/?vista=botavara) a pie, [Heliòpolis](http://127.0.0.1:5239/?vista=heliopolis) en coche y [las tejas de Vicent](http://127.0.0.1:5239/?vista=las-tejas-de-vicent) desde arriba. En [el Desert](http://127.0.0.1:5239/?vista=horquilla) conviene comparar los pinos y el arcén.
- La exposición de vehículos, terraza y playa y los cuatro perfiles de prueba siguen en `Brisa-Graphics.html`, que se genera con `npm run graphics`. Los vehículos de exposición siguen separados de los mandos y las físicas del juego. La sección 18 contiene la selección de los 25 diseños. Las secciones 20 y siguientes recogen la integración y los resultados de esta revisión.

La [arquitectura y el protocolo de medición](GRAPHICS_ARCHITECTURE.md) detallan cómo reproducir la comparación. Las secciones iniciales conservan los resultados históricos desde `main@eba9f1c`.

## 1 · Referencia inicial

- La compilación de partida genera 440 paquetes de detalles, 7 728 450 bytes de HTML web y 15 423 945 bytes de HTML autónomo. Los hashes se guardan en la medición. La cartografía de entrada tiene SHA-256 `1c508f4377d401f4c9194c0904eed80491341a5fba755088aa565e13c43e0d42`.
- La medición histórica en Node se detenía por falta de `measureText` en el lienzo simulado. Se añadió una estimación del ancho solo para que la maquetación pueda continuar. Con Node 23.10.0 x64 se midieron 100,04 MiB al inicio, 117,13 MiB en Els Terrers tras vaciar la cola y de nuevo 117,13 MiB al regresar. Al cambiar a Eco quedaron 107,99 MiB. Son geometrías y matrices, con 852 sectores creados y 811 retirados antes del cambio.
- La prueba corta de Chrome recorrió las seis escenas con WebGL 2 y KTX2. El proceso de control x64 agotó el tiempo de espera del navegador. Se repitió correctamente con Node 24.22.3 arm64. La pantalla táctil emulada corre en la GPU del Mac.
- Queda fuera del alcance de una prueba de escritorio conocer el consumo térmico o la autonomía en iOS y Android físicos.

### Chrome 159.0.8154.107 · Apple M4 · 17/12/2026

[Datos completos de las 72 mediciones](docs/graphics/baseline.json) con las distribuciones de FPS, tiempos y coste de construir cada sector. Tres vueltas por combinación con 180 intervalos por escena, 12 960 en total. WebGL 2, ANGLE Metal, KTX2, DPR 1, Chrome sin interfaz. Alta a 1280 × 720 y Eco con táctil emulado a 844 × 390. En la tabla se ve la tercera vuelta web en Alta. Las cifras de memoria están en MiB. GPU es estimada. El tiempo de espera del salto incluye las colas.

| Vista | FPS | ms mediana / p95 / p99 | Llamadas / triángulos medianos | Geometrías / texturas | Heap / búferes / GPU | Salto ms |
|---|---:|---|---|---|---|---:|
| Sant Tomàs | 59,97 | 16,7 / 19,0 / 20,1 | 609 / 1 824 078 | 660 / 381 | 215 / 204 / 560 | 789 |
| Ferrandis | 59,96 | 16,6 / 19,3 / 23,3 | 591 / 1 871 987 | 646 / 378 | 204 / 186 / 551 | 507 |
| Horquilla | 59,98 | 16,6 / 17,7 / 18,2 | 309 / 821 761 | 615 / 379 | 216 / 175 / 546 | 622 |
| Conducción nocturna | 59,93 | 16,6 / 19,8 / 24,2 | 660 / 2 063 764 | 667 / 382 | 217 / 205 / 563 | 710 |
| Escaparates de Bayer | 59,92 | 16,8 / 18,9 / 20,7 | 475 / 1 574 597 | 695 / 389 | 220 / 207 / 570 | 88 |
| Vuelo | 60,00 | 16,7 / 19,1 / 21,9 | 883 / 1 960 451 | 678 / 385 | 210 / 190 / 557 | 698 |

| Configuración en orden de ejecución | Primer envío en s | Cuerpos HTTP adicionales en bytes | GPU al terminar cada vuelo en MiB |
|---|---:|---:|---|
| Alta web | 15,57 | 4 545 921 | 549,39 / 556,85 / 557,03 |
| Eco autónoma | 10,57 | 0 | 346,76 / 351,43 / 351,43 |
| Eco web | 4,47 | 4 339 393 | 346,76 / 351,43 / 351,43 |
| Alta autónoma | 5,89 | 0 | 551,65 / 559,46 / 558,22 |

Hay una sola apertura por combinación, en un mismo proceso de Chrome. Influyen cachés, compilación y carga del equipo. No cabe atribuir las diferencias de arranque a una edición. El vuelo deja mapas aéreos residentes. Entre la segunda y la tercera vuelta el almacenamiento externo del vuelo se mantiene dentro de 0,5 MiB. Es una comprobación corta. En Alta autónoma el vuelo oscila entre 48,94 y 57,61 FPS. En Alta web el primer paso de noche registró un máximo de 191,2 ms y p99 de 97,8 ms. No se han filtrado esos tirones.

## 2 · Catálogo y originales

El catálogo valida 23 identificadores. Banco, papelera y palmera tienen [modelos, autoría y receta](assets/graphics/README.md), presupuestos y alternativas. Las otras veinte entradas describen familias actuales y conservan sus dibujos. No representan veinte migraciones. Los tres archivos suman 599 748 bytes antes de comprimir. Las pruebas de dimensiones miden menos de 3 mm de diferencia en los extremos del mobiliario, sin alterar sus transformaciones.

## 3 · Carga y primera sustitución

- Se han probado la jerarquía, los dos materiales, normales y tangentes, transparencia, pesos, dos huesos, morph y clip de una escena de prueba. Dos actores animan sus huesos de forma independiente y comparten la geometría. Una baja durante la decodificación no resucita un modelo. El caché se prueba con cancelaciones y presupuesto cero.
- Las pruebas de `presentation` montan los lotes de Litoral y una palmera con el generador real. Las matrices coinciden, incluida la escala no uniforme. Con un impacto a 30 m/s el banco produce siete piezas y la papelera se vuelca. Tras descargar y recrear el grupo mantiene la pose hasta el reinicio. El mismo archivo sustituye un tronco y 20 hojas, sin tocar el registro de colisiones.
- El índice usa celdas de 180 m. Los grupos que atraviesan bordes se contabilizan una vez. Se comprueban previsión por velocidad y dirección, pérdida de red, reintento, umbral en píxeles y la franja donde conviven los niveles.

## 4 · Perfiles y control de luz

Eco y Alto heredan los radios de suelo, vuelo y el escalón inicial de nitidez. Medio limita la sombra a 1024 y conserva la salida directa. Ultra solicita hasta 3072 según la GPU. El filtro opcional puede omitir el precálculo de brillo y la oclusión por separado. Sin soporte para color flotante se prueba la salida directa. El relleno toma el horizonte y el sol del juego en el mismo instante. Los ajustes solo se prueban en el laboratorio.

## 5 · Laboratorio y superficies

Se han recorrido Sant Tomàs, Bayer, Ferrandis, Heliòpolis, Voramar, Aquarama, la horquilla del Desert, Sant Tomàs de noche y el vuelo en las dos ediciones. Chrome probó los tres modelos, 16 muestras físicas, los cuatro perfiles, los dos formatos de pantalla táctil emulada, el deslizador por teclado y la exportación PNG. El glTF de control conservó las cinco texturas, UV, tangente, transparencia, pivote, dos huesos y animación, con búfer relativo en HTTP e incrustado sin conexión. La comprobación compara matrices de vista y proyección. Heliòpolis reunió los tres modelos en el mismo encuadre. En el vuelo quedaron únicamente las alternativas existentes.

El comparador paga dos dibujos y una copia de pantalla. No usar sus FPS como cifra de rendimiento del juego. Se ajustó el encuadre de la palmera y la altura del mando para dejar el modelo libre. La esfera emplea ahora UV en metros. Se confirmó en Chrome el relieve del ladrillo curvo y se probaron los ajustes de escala y normales, el restablecimiento y la conservación de materiales tras cien ediciones. El comparador de las seis fotos parte de la misma fotografía. En las recetas procedurales se indica que el testigo es liso.

## 6 · Contraste del juego y recursos aportados

En Alta autónoma se compararon dos aperturas por compilación, dos vueltas cada una, 180 intervalos por escena. Se reconstruyó exactamente el HTML inicial. Cada serie usó 8640 intervalos. FPS pondera por tiempo total. Los tiempos son las medianas de los percentiles de cada muestra, en ms.

| Orden | HTML | FPS | Mediana | p95 | p99 |
|---|---|---:|---:|---:|---:|
| [ABBA](docs/graphics/paired.json) | A · original | 59,52 | 16,6 | 19,3 | 22,5 |
| ABBA | B · rama | 57,69 | 16,7 | 19,9 | 25,2 |
| [BAAB](docs/graphics/paired-reverse.json) | A · original | 59,97 | 16,6 | 18,7 | 19,6 |
| BAAB | B · rama | 59,97 | 16,7 | 18,6 | 20,5 |

Con el primer orden las dos aperturas de B dieron 59,25 y 56,21 FPS. En la segunda serie todas rondaron 60. La pérdida de la primera serie merece seguimiento, pero no se reproduce de forma sostenida al invertir el orden. Los hashes de ambos HTML de juego B coinciden en ambas series. El autónomo y la web añaden 578 bytes cada uno respecto a la referencia, sin los modelos del laboratorio.

El 17 de diciembre se revisó `main@adeb5f0`. Los cambios de Montornés y Riu Ebre no se solapan con los archivos de integración. Continúa la evaluación del paquete propio Benicàssim v2, de sus 75 GLB y del paseo de exposición. La conducción real y la publicación quedan fuera de esta prueba.

## 7 · Auditoría Benicàssim v2

Se leyeron los 75 binarios por nombre dentro del ZIP, sin ejecutar scripts adjuntos. [Geometría, materiales y anclajes](docs/graphics/collection.json) y [mediciones de cada modelo en Chrome](docs/graphics/collection-render.json). La colección es propia y se ha autorizado su adaptación para Brisa. Se mantiene la procedencia del autor. No se asigna una licencia pública.

| Estilo | GLB en bytes | Triángulos | Llamadas de color | Geometrías en bytes |
|---|---:|---:|---:|---:|
| Semirrealista | 11 428 892 | 402 162 | 1205 | 10 584 052 |
| Low-poly | 2 499 728 | 38 617 | 550 | 2 106 306 |
| Cartoon | 12 052 412 | 459 226 | 1265 | 11 162 482 |

Cada suma toma un ejemplar de cada modelo. Todos conservan normales de longitud unitaria, sin índices fuera de rango ni triángulos sin área. No hay mapas de textura. Solo algunos componentes llevan UV. Hay 237 caras de cartoon con orientación opuesta a la normal media, que requieren revisión junto con los contornos invertidos. El estilo queda en el inventario.

Los 30 coches tienen cuatro bujes en sus centros. El giro de 90° de la raíz lleva el eje Z local del buje al X del vehículo. Avanzan hacia +Z. Las ruedas low-poly dejan entre 13 y 20 mm de aire por el perfil poligonal. La sombrilla de playa incluye 35 cm para hincar en la arena. Las patas de la mesa de pícnic atraviesan la cota de apoyo en unos 7 cm. Se deben tratar por separado.

Se mantuvo el encuadre del semirrealista para las tres variantes. Chrome con Metal, 592 × 384 y cuatro muestras. Tras cinco dibujos de calentamiento se solicitaron 24 tiempos de GPU con EXT_disjoint_timer_query_webgl2 por modelo y los intervalos reales. Se cronometró la escena vacía salvo el objeto, luces y entorno. El receptor de sombra se añade solo a la foto. Hubo 1797 consultas válidas de 1800. La adelfa cartoon tiene 21. El total de llamadas y triángulos de cada render coincide con la inspección estática. Los tiempos incluyen la limpieza de pantalla y dependen de la ocupación de píxeles y del estado de caché. No se suman para predecir FPS de calle.

Las versiones low-poly de los diez coches conservan la batalla del semirrealista. En cartoon la acortan un 16 %, otra razón para mantenerlo como propuesta artística separada.

## 8 · Prototipos mediterráneos

El lote de 50 derivados ocupa 3 763 716 bytes, 2 075 025 al comprimir cada GLB con gzip a nivel 9. Se guardó la [comparación completa](docs/graphics/import.json). Las 440 779 caras siguen teniendo área, se conserva la posición de cada buje y la geometría compactada de un ejemplar de cada semirrealista solicita 96 llamadas de color. En low-poly son 86. La prueba valida cada derivado con el decodificador de Three sin necesitar el ZIP.

Se probaron visualmente seis recetas nuevas y el viento de las palmeras tanto en web como sin conexión. Las primeras versiones del pino y el olivo combinaban curvas de v2 con ramillas propias y consumían 2900 y 3420 triángulos. El ciprés usa 2078, el arbusto con hierba 2088, el seto 884 y la muestra de hierba 1539. Los lotes de setos de Ferrandis provocaban 175 sustituciones en el primer encuadre de Alto a 1280 × 720. Con un máximo de 13 m, 66 píxeles y margen de sombra de 8 m bajaron a 17 instancias.

## 9 · Inspector de Benicàssim v2

Se recorrieron los 25 pares en el visor web y en el autónomo sin red con pantalla táctil emulada, junto a los nueve prototipos, 16 materiales, nueve escenarios y cuatro perfiles. No hubo errores de WebGL ni de cámara. En la mesa de inspección se fija el modelo cercano incluso en Eco para poder evaluar su forma. La selección por distancia se aplica en exteriores. Los 35 ensayos específicos de Node pasaron, incluidos los dos juegos de ruedas de cada coche y la recuperación tras una descarga fallida.

En esta iteración el HTML web del laboratorio ocupa 7 658 227 bytes. Los modelos se sirven con gzip según demanda. El autónomo del laboratorio ocupa 14 943 138 bytes con las 50 variantes comprimidas y los tres GLB de prototipo. Ninguno se añade al juego distribuido.

## 10 · Paseo de exposición

Se probaron siete encuadres con el mismo cielo, reloj, motor y materiales de Brisa. El paseo aislado tiene 205 emplazamientos de 21 familias, seis coches, ocho mesas de café y 16 sillas. La referencia combina modelos de Brisa y formas simples. Las vistas de ciudad conservan el mapa y la referencia del juego. En el paseo se puede comparar también con los GLB ligeros de v2.

En el primer encuadre a 1280 × 720 con Alto se seleccionaron 30 semirrealistas y 126 ligeros, con 220 006 triángulos de objetos antes de sombras. En la pantalla táctil emulada de 844 × 390 con Eco se usaron 158 ligeros y 101 208 triángulos. La copa alternativa de la palmera usa el tronco low-poly y una máscara generada de 256 × 64. Pasa de 1012 a 796 triángulos por árbol y evita los huecos grandes entre hojas. Las dos versiones pasaron la prueba de movimiento, vuelta al punto de partida y captura PNG.

Se comprobó `main@1f21ac8` el 17 de diciembre. Los porches y jardines nuevos tampoco se solapan con los archivos de integración de la rama.

## 11 · Rendimiento del juego después de los puntos de extensión

Se repitieron los 12 960 intervalos del juego [con la rama](docs/graphics/game.json), en el mismo orden y con los mismos ajustes. Se conservan las pausas de 228,8 ms en Eco web y 222,5 ms en Alta autónoma. Los FPS ponderan por tiempo. Los tres percentiles son medianas de los percentiles de las 18 muestras por modo.

| Modo | FPS inicial / rama | Mediana, p95 y p99 de la rama en ms | GPU al final de las tres vueltas en MiB |
|---|---|---|---|
| Alta web | 59,67 / 59,97 | 16,6 / 19,0 / 20,2 | 549,39 / 556,85 / 557,03 |
| Eco autónoma | 59,98 / 59,98 | 16,6 / 19,1 / 20,3 | 346,76 / 351,43 / 351,43 |
| Eco web | 59,97 / 59,76 | 16,6 / 18,8 / 20,2 | 346,76 / 351,43 / 351,43 |
| Alta autónoma | 58,13 / 52,04 | 18,8 / 25,3 / 30,0 | 550,55 / 558,65 / 559,11 |

El vuelo de la tercera vuelta en Alta autónoma bajó a 44,66 FPS. Se repitió esta combinación alternando el orden, con tres vueltas por página y 12 960 intervalos por serie. En [BAAB](docs/graphics/paired-load.json) se midieron 48,60 FPS en A y 40,34 en B con carga media de un minuto entre 4,2 y 74,4. En [ABBA](docs/graphics/paired-soak.json) se midieron 56,10 en A y 59,26 en B con carga entre 6,6 y 15,0. A es la referencia y B tiene los mismos hashes en las cuatro series alternadas. El signo del cambio depende de la serie. No se puede atribuir una mejora ni descartar tirones en equipos ocupados. Conviene repetir la serie en una máquina reservada antes de integrar.

## 12 · Control visual del juego

Con los modelos de exposición fuera del juego se cotejaron 18 vistas de la edición autónoma con [el original del mapa de partida](docs/graphics/pixels.json). En cada pareja coinciden la pose del jugador, las matrices de cámara y proyección, el tamaño del lienzo, las llamadas y los triángulos. Los 16 fotogramas de suelo son idénticos píxel a píxel. En vuelo cambian 2216 de 921 600 píxeles en Alta, con diferencia máxima de 2 sobre 255 por canal, y 294 de 329 160 en Eco, con máximo de 1. Al [abrir dos veces la propia referencia](docs/graphics/pixels-repeat.json) el vuelo también varía, con 396 píxeles y máximo de 1 en Alta, 2430 y máximo de 2 en Eco. No se presupone determinismo perfecto del vuelo.

## 13 · Adelfas de primer plano

Se sustituyeron las esferas rosas y las masas opacas por grupos de flores y ramillas a partir de los once volúmenes del modelo. Los 105 centros se recuperan por conectividad de la malla semirrealista. Incluidos los tallos v2, la adelfa pasa de 12 202 a 5466 triángulos. Mantiene dos lotes y añade una textura local de 512 × 256 compartida. En el paseo se pueden desactivar por separado esta modificación y la copa de palmera. El inspector de la colección sigue mostrando los derivados sin esas modificaciones.

## 14 · Selección en la ciudad

Se probaron cuatro catálogos en las tomas reales, sin modificar la copia distribuida. El selector conserva los prototipos y las dos variantes importadas. Las 47 pruebas específicas y la vuelta web y autónoma del laboratorio pasaron. En el Banco se midió menos de 1,1 mm de diferencia en cada extremo del ajuste con las dos versiones. La opción de papelera de poste cabe dentro del círculo original y se estrecha unos 3 cm a cada lado en profundidad para incluir el soporte. Se validaron la rotura en siete piezas, el vuelco y la vuelta al origen con las distintas opciones.

| Objeto | Juego | Prototipo | Semirrealista v2 | Selección en el mapa |
|---|---:|---:|---:|---|
| Banco | 1180 | 3940 | 1936 | v2 adaptado con veta, herrajes y separación de los listones en dos lotes. Eco usa 384 triángulos. |
| Papelera | 692 | 5504 | 636 | 1224 en un lote con cubierta y listones. Poste v2 en la exposición. |
| Palmera | 7720 | 14 168 | 15 692 | 2368 en dos lotes con las veinte transformaciones de las hojas. Árbol completo v2 en el paseo de prueba. |

Las cifras son triángulos por ejemplar antes de sombras. Para la palmera se cuentan tronco y veinte hojas, sin el remate de copa que el mapa genera aparte. La silueta y la medida originales se mantienen como alternativa. En la mesa v2 se pueden comparar las cuatro referencias de cada familia a escala de autor. En Mobiliario y Vegetación se ve la adaptación de la ciudad.

## 15 · Revisión a pie de calle

Se inspeccionó el mobiliario existente de Heliòpolis, Sant Tomàs y el entorno de Bayer. El encuadre se obtiene de las instancias visibles, sin añadir coordenadas. Al volver al recorrido se comprueban las matrices originales en web y autónomo. Ferrandis y Voramar no tienen un banco compatible a menos de 58 m del punto de inicio probado. Se indica cuándo falta la pieza. En Eco se corrigió una transición parcial de la palmera al usar cada hoja su propia distancia. Se verificó la transición de la copa completa cada 20 cm entre 8 y 37 m. También se liberan las copias temporales del modelo anterior tras 90 fotogramas sin uso.

## 16 · Transmisión y recuperación

Se probaron los dos códecs de geometría con las 182 primitivas de los 50 derivados. Tras decodificar se cotejaron las 440 779 caras con su orientación y los cuatro atributos en cada vértice, admitiendo permutaciones de índices. [Resultado completo](docs/graphics/codecs.json). Los bytes gzip corresponden al nivel 9 por modelo, sin metadatos glTF. Los tiempos de CPU en ms miden la vuelta completa a matrices tipadas con WebAssembly ya iniciado, en Node 24.22.3 arm64. Son 20 vueltas por códec, alternando ABBA tras dos de calentamiento. La carga media del último minuto era 13,94.

| Códec | Datos | Gzip | Decodificador gzip | Mediana | p95 |
|---|---:|---:|---:|---:|---:|
| Meshopt | 3 439 500 | 2 030 279 | 6499 | 9,96 | 13,42 |
| Draco Edgebreaker 5/5 | 2 052 762 | 1 617 950 | 75 062 | 229,72 | 316,27 |

Draco reduce el lote en 412 329 bytes gzip antes del decodificador. En los diez semirrealistas de calle, terraza y arena pesa más. Para el acceso por cercanía se conserva Meshopt, que abre el conjunto más rápido y permite mantener los atributos intercalados. Se puede reconsiderar Draco para una descarga separada de coches con un worker. No se midió el arranque en un teléfono ni el coste de red.

El grano KTX2 de diez niveles mide 175 176 bytes. Con BC1 usa 174 776 bytes de texels frente a 1 398 100 en RGBA8. Se conserva la alternativa del juego en equipos sin S3TC. Ninguno de los 75 GLB trae imágenes. El transcodificador de Basis de Three costaría otros 262 678 bytes gzip. Se mantiene la entrada KTX2 del cargador y se aplaza Basis hasta disponer de texturas de modelo que lo justifiquen. No se ha medido un codificador Basis ni se ha recomprimido el relieve fotográfico.

Un fallo HTTP simulado en ambos niveles de la furgoneta deja el modelo de reserva de Brisa en pantalla. El reintento recupera la misma cámara. La exportación espera a ambos lados de la comparación. Tras retener en red el taxi semirrealista durante ocho fotogramas, el PNG coincidió byte a byte con una segunda captura en caliente.

## 17 · Controles de imagen y memoria

La primera medición de sombras reducía las llamadas de 280 a 149 sin cambiar la imagen. Se estaba leyendo el último mapa al detener la actualización. Se sincronizó también el estado de la luz. En el recorrido de prueba apagar, encender y apagar cambia 135 572 píxeles en el paseo, 33 401 en la mesa del banco y 121 328 en Heliòpolis. Entre las dos imágenes apagadas quedan cero píxeles con diferencia de al menos seis niveles en un canal RGB.

La [primera prueba de memoria del laboratorio](docs/graphics/memory-before.json) recorre cuatro veces 18 vistas en web y autónomo. El primer paseo de Alto ocupa 116 MiB en reservas WebGL estimadas. Después de ver la ciudad y volar quedan 676,82 MiB al regresar al paseo desde la segunda vuelta. Se conservan el atlas de la ciudad y los objetivos de dibujo de otras escenas. En Eco se midieron 365,47 MiB al terminar.

Tras liberar los atlas y los destinos de renderizado de las vistas inactivas se repitieron los [mismos 144 pasos](docs/graphics/memory.json) en `0e08b4e`. Al volver al paseo, Alto pasa de 676,82 a **380,62 MiB** y Eco de 365,47 a **252,40 MiB** estimados. Son reducciones del 43,8 % y el 30,9 %. Las tres últimas vueltas cierran con los mismos bytes, 69 o 37 sectores residentes y 31 o 21 recursos en uso, respectivamente. El laboratorio mantiene la ciudad preparada al cambiar de escena. Estas cifras no representan la memoria del juego en carretera.

## 18 · Recomendación por familia

En la tabla, cada par indica semirrealista y low-poly, en ese orden. Las llamadas cuentan primitivas de color por modelo preparado. Al repetir un lote estático por instancias se paga una llamada por primitiva y pase, sea cual sea el número de copias visibles en ese lote. Los vehículos articulados conservan las cuatro ruedas por separado. Los [50 derivados](docs/graphics/import.json) se pueden regenerar desde el ZIP. Cartoon queda reservado. No se distribuyen los originales, los archivos de Blender ni los generadores del ZIP.

**Adoptar** indica que el modelo aporta una mejora donde encaje su uso. **Adaptar** requiere el ajuste indicado. **Exposición** mantiene el vehículo disponible para inspección, fuera de la conducción y el tráfico. La selección de la calle está acotada en la sección 14. Estas recomendaciones no autorizan cambiar el mapa.

| Familia | Triángulos | Llamadas | Decisión | Motivo y límites |
|---|---:|---:|---|---|
| Banco del paseo | 1936 / 384 | 2 / 2 | Adoptar | El perfil de hierro y los listones separados mejoran el respaldo. En el mapa encajan los herrajes añadidos y el giro de 180°. Eco usa la versión de 384 triángulos. |
| Banco de hormigón | 836 / 84 | 2 / 2 | Adoptar | El bloque de dos metros y el asiento de madera funcionan como banco sin respaldo. Usar la versión de 84 triángulos desde media distancia y mantener el banco del juego donde tenga respaldo. |
| Papelera de poste | 636 / 132 | 1 / 1 | Adaptar | Usar el poste verde en la arena y el paseo de exposición. Conservar en la ciudad la papelera cubierta de madera de un solo lote, más próxima al volumen que se vuelca. |
| Farola de paseo | 1190 / 186 | 2 / 2 | Adoptar | El fuste fino y la linterna se leen bien junto al mar. El difusor emisivo se puede instanciar. Limitar las luces puntuales a las más cercanas. |
| Mesa redonda | 712 / 236 | 1 / 1 | Adoptar | El canto redondo y el pie de cuatro apoyos se mantienen en una sola llamada de dibujo. Separar el mástil de la sombrilla para que no cruce el pedestal. |
| Silla de aluminio | 800 / 336 | 1 / 1 | Adoptar | El respaldo abierto y los reposabrazos de aluminio aportan detalle con una sola llamada por lote. Reservar la ligera para las mesas del fondo. |
| Sombrilla de terraza | 524 / 148 | 2 / 2 | Adaptar | Conservar el volumen cuadrado de tres metros y el borde de color. La lona lisa agradece el grano y las bandas del laboratorio. Revisar la altura libre antes de usarla bajo toldos. |
| Mesa de pícnic | 1836 / 204 | 1 / 1 | Adaptar | Usar el derivado con los pies corregidos. Descartar el apoyo original, que penetra unos siete centímetros en el suelo. El tablero conserva su altura. |
| Tumbona | 1200 / 368 | 1 / 1 | Adoptar | Los listones y las ruedas pequeñas definen el perfil cerca del agua. La versión ligera conserva la inclinación y permite filas largas. |
| Sombrilla de playa | 948 / 88 | 2 / 2 | Adoptar | Conservar los flecos cerca y el cono ligero al fondo. Los 35 cm de mástil bajo la cota cero permiten hincarla en la arena. |
| Palmera | 15692 / 1012 | 2 / 2 | Adaptar | Conservar el árbol entero v2 para la exposición. En la ciudad, mantener las veinte hojas orientadas por el mapa y usar el tronco y los foliolos plegados de Brisa. Descartar la copa low-poly sin retoques en primer plano. |
| Pino | 13248 / 1705 | 2 / 2 | Adaptar | Aprovechar la curva del tronco y abrir la copa con ramillas recortadas. La adaptación de 1798 triángulos conserva las puntas exteriores, las sombras y el viento. Eco mantiene el pino de la ciudad. |
| Olivo | 14168 / 1658 | 2 / 2 | Adaptar | Conservar las ramas principales y usar hojas plateadas en el prototipo de 3420 triángulos. La copa compacta v2 oculta las bifurcaciones desde la calle. |
| Naranjo | 8968 / 1220 | 3 / 3 | Adoptar | Los frutos identifican la especie en el primer plano. Reservar el modelo ligero para jardines lejanos. Encajar el disco de tierra en el alcorque al colocar ejemplares nuevos. |
| Adelfa | 12202 / 1768 | 2 / 2 | Adaptar | Conservar la distribución de las 105 flores y reemplazar las formas macizas por ramilletes. La versión del café baja a 5466 triángulos por ejemplar. |
| Utilitario | 32554 / 2656 | 7 / 6 | Exposición | Buen candidato para coche urbano por su longitud de 4,10 m. Conservar las ruedas independientes y el acabado de pintura. Validar las holguras antes de usarlo en circulación. |
| Berlina | 33630 / 2768 | 7 / 6 | Exposición | El perfil largo funciona como base de flota. La carrocería y el taxi comparten batalla. Evaluar la reutilización de ruedas y del interior antes de multiplicar ejemplares. |
| Taxi | 34562 / 2792 | 7 / 6 | Exposición | Mantener la franja, el rótulo y el testigo luminoso en el modelo cercano. Mejorar la señalización lateral del ligero para que siga siendo reconocible. |
| SUV | 32950 / 2976 | 7 / 6 | Exposición | El techo oscuro se mantiene al variar la pintura. Comprobar el contacto de los pasos de rueda con la suspensión comprimida. |
| Furgoneta | 31580 / 2664 | 7 / 6 | Exposición | Buena silueta para reparto y servicios. Conservar la caja opaca y preparar variaciones de carrocería sin añadir un material por vehículo. |
| Clásico | 32468 / 2772 | 7 / 6 | Exposición | Los faros redondos y la batalla corta lo diferencian en la muestra. Reservar el cromado y las llantas detalladas para planos cercanos. |
| Superdeportivo | 32114 / 2908 | 7 / 6 | Exposición | El alerón y las entradas de aire se reconocen a distancia. Limitar las copias cercanas y revisar el bajo delantero en rampas. |
| Descapotable | 29196 / 3124 | 7 / 6 | Exposición | El interior abierto justifica la versión cercana. Descartar el parabrisas opaco de la ligera en planos próximos y verificar la altura del conductor. |
| Todoterreno | 33966 / 3108 | 7 / 6 | Exposición | La caja alta y el volumen trasero lo distinguen. Con 5,30 m de longitud necesita una comprobación específica de gálibo, giros y plazas. |
| Coupé deportivo | 34246 / 3320 | 7 / 6 | Exposición | Las franjas y los pilotos distinguen el cupé. Mantener el color de los detalles al cambiar la pintura y revisar el voladizo antes de activar daños. |

### Comparación de los tres modelos prioritarios

En el [ensayo de modelos](docs/graphics/models.json) de `d5b6e24` se hicieron 34 tomas de 120 intervalos a 1280 × 720, con sombras de 2048 y cuatro muestras en Chrome. Para el banco, el prototipo propio necesitó 9 llamadas de la escena completa, frente a las 7 del adaptado. Para la papelera se pasó de 11 a 5 y para la palmera se conservaron 9, con 29 138 y 5538 triángulos respectivamente, contando sombras y suelo. La mediana GPU del banco seleccionado fue 2,29 ms, la de la papelera 2,21 ms y la de la palmera 1,41 ms. Una toma aislada a 60 Hz no predice la velocidad en la ciudad.

[Comparar bancos](docs/graphics/views/banco_paseo-comparativa.jpg) · [Comparar papeleras](docs/graphics/views/papelera-comparativa.jpg) · [Comparar palmeras](docs/graphics/views/palmera-comparativa.jpg) · [Comparar pinos](docs/graphics/views/pino-comparativa.jpg) · [Comparar olivos](docs/graphics/views/olivo-comparativa.jpg). Los cuatro encuadres de cada hoja usan la escala del autor. La versión ajustada al mapa se comprueba sobre las instancias de la ciudad.

## 19 · Conducción en la primera candidata

En la ciudad de `2aff77e`, la [primera comparación de Alta](docs/graphics/city-alta-inicial.json) alternó original, propuesta `7ac5de2`, propuesta y original. Cada sesión del HTML autónomo recorrió nueve escenas dos veces. Sobre 12 960 intervalos, la frecuencia global pasó de 56,24 a 56,29 FPS y la mediana de los p95 por toma de 21,25 a 20,45 ms. El promedio ocultaba un problema. Al acelerar de noche, el p95 subió de 26,45 a 30,75 ms y se registró un intervalo de **470,1 ms** en la primera salida de la propuesta. En Heliòpolis pasó de 26,40 a 28,25 ms.

Se hicieron [44 salidas con teclado](docs/graphics/acceleration.json) en Chrome sin red, con la tecla W mantenida en Sant Tomàs por la noche o en Heliòpolis. Se esperó a que terminaran las colas de carga, se calentó el dibujo y se registraron los intervalos reales y los enlaces de programas WebGL. Las primeras series duraron 300 intervalos. Las dos últimas usaron 4400 ms para limitar las diferencias de recorrido si el coche llegaba a chocar. No volvió a aparecer la pausa de 470,1 ms. La carga del Mac varió mucho y no permite atribuirla a una única causa.

Algunos ensayos que liberaban los modelos al acelerar necesitaron volver a enlazar hasta 29 programas en Heliòpolis al frenar. La variante elegida, `rapida` en los datos y `b11b1a0` en Git, preparó la transición antes de salir y conservó las piezas ya listas. Registró cuatro enlaces durante cada aceleración y máximos de 33,3 y 33,4 ms en esas dos salidas. Se mantuvieron las palmeras y sus sombras. Es una decisión para reducir trabajo repetido, pendiente de contraste en la versión completa de la ciudad.

## 20 · Integración aislada de la ciudad y revisión visual

Se mantuvo la rama de desarrollo y se creó la copia de prueba `prueba/brisa-candidata`. El primer cruce con los jardines de `2aff77e` conservó íntegro `scripts/medir.mjs` del mapa, incluida la medición de jardines. El cambio en `src/stream.js` se limita al argumento de perfil opcional y a su selección. Las llamadas a `updateTrees` y `updateFences` y el control de lotes vacíos se conservan. Se comprueba la permutación de las matrices y colores en el bosque mediante la API de la ciudad, que ahora usa `pairInstances`.

En [la prueba con los 43 porches](docs/graphics/city-porches.json) de `9c1b218` pasaron 603 pruebas. Al obtener varias series de imágenes a la vez, una captura superó los 90 s en la parada 224 de Alta. Se repitió la ruta desde el principio de forma aislada y se verificó la secuencia completa de 287 destinos en Alta web y otros 287 en Eco sin conexión.

Al parar en Heliòpolis se podían ver ramas superpuestas al cambiar de nivel. Se conservó la banda de distancia y se acotó el fundido de la vegetación a 125 ms. En [ocho encuadres por calidad](docs/graphics/city-foliage.json) se mantuvieron el tamaño, la cámara, la posición y la hora. En Heliòpolis, seis transiciones abiertas quedaron resueltas y se ahorraron 4032 triángulos en Alta. En la horquilla se evitaron 32 020 triángulos y diez llamadas de dibujo. Estas diferencias miden solo el ajuste del fundido sobre la misma ciudad.

### Candidata `c5d0271` sobre el mapa `ddf7bb4`

La combinación de prueba incorpora el relieve de 798 cubiertas y la cámara alta del mapa. El código de la cámara sigue en `src/render.js`. Las muestras usan el valor de inclinación de cada destino. Se incluyeron las tejas de Vicent, diecisiete azoteas del 25 d’Abril y una casa a cuatro aguas de Fleming.

En `9c2e3c6` se veían puntos entre los listones del banco de la derecha en Els Terrers en Eco. La mezcla de los dos modelos se quedaba fija al parar. Una prueba unitaria reprodujo un 18,26 % de cobertura residual. Se aplicó la misma duración de fundido que en las ramas. En [la repetición de las 56 vistas](docs/graphics/city-furniture.json) las ocho mezclas abiertas en siete encuadres pasaron a cero. Las otras 47 imágenes terrestres coinciden byte a byte con la primera candidata. En las dos vistas de vuelo las cifras coinciden con la ciudad base de cada ejecución, aunque el conteo del vuelo en Eco varió una llamada entre ejecuciones.

Se [comprobaron los 56 pares](docs/graphics/city-viewer.json) del [visor](docs/graphics/views/ciudad-visor.jpg) en Chrome sin red, incluidos sus recuentos, tamaños y enlaces. Se abrió la partida en el espigón desde el visor. Una primera apertura agotó el tiempo de espera y otra comprobación detectó que el archivo anterior seguía en disco mientras se generaba el nuevo. Se repitió la comprobación completa tras cerrar la generación.

Los [112 fotogramas de control](docs/graphics/city-pixels.json) se capturaron en el propio motor. Cada pareja tiene la misma pose, matrices de cámara y proyección, hora y tamaño de dibujo. La versión original se reconstruyó y se verificó mediante el SHA-256 de su HTML autónomo. Los recuentos incluyen todas las pasadas del fotograma.

| Vista | Calidad | Llamadas de dibujo | Triángulos | Cambio de triángulos |
|---|---|---:|---:|---:|
| Media de 28 vistas | Alta | 454 → 460 | 1 460 297 → 1 407 674 | −3,60 % |
| Media de 28 vistas | Eco | 264 → 265 | 842 699 → 833 719 | −1,07 % |
| Heliòpolis | Alta | 767 → 778 | 1 761 042 → 1 535 214 | −12,82 % |
| Espigón de Els Terrers | Alta | 277 → 287 | 1 249 010 → 1 104 906 | −11,54 % |
| Espigón de Els Terrers | Eco | 109 → 109 | 635 251 → 597 787 | −5,90 % |
| Horquilla del Desert | Alta | 309 → 317 | 821 761 → 869 045 | +5,75 % |
| Horquilla del Desert | Eco | 150 → 150 | 544 191 → 544 191 | 0 % |
| Desde el olivo | Alta | 550 → 550 | 1 215 595 → 1 184 915 | −2,52 % |
| Las tejas de Vicent | Alta | 398 → 402 | 1 165 413 → 1 128 189 | −3,19 % |
| Las tejas de Vicent | Eco | 188 → 188 | 681 432 → 681 432 | 0 % |
| Vuelo | Alta | 816 → 816 | 1 899 549 → 1 899 549 | 0 % |

El pino cercano se redujo de 2900 a 1798 triángulos y el alcance máximo pasó de 46 a 34 m. En el Desert, el incremento de Alta se acepta para revisión visual de los pinos próximos. Eco conserva el dibujo anterior en esa ladera. En vuelo no hay sustituciones activas de primer plano. El conteo de triángulos por sí solo no mide la fluidez.

El juego autónomo pasa de 15 992 659 a 16 098 649 bytes, y el HTML web de 8 297 168 a 8 403 158. La diferencia respecto a la ciudad limpia es de **105 990 bytes** por edición. De ellos, 594 corresponden a los puntos de extensión que permanecen en la compilación normal de esta rama. El paquete web normal preparado con `scripts/pages.mjs` contiene 454 archivos, entre ellos los 440 sectores verificados. Quedan fuera las copias de revisión, la colección de GLB, los originales de Blender, el ZIP y los generadores.

### Regreso al dibujo de la ciudad

Se pasó de propuesta a actual y de vuelta con la tecla Y mientras avanzaba el Levante, y desde el menú táctil del HTML sin conexión. Se cambió de calidad y se volvió a la de partida. Se comprobó que el banco recibe el acabado de los listones en WebGL, que el contador del juego tiene cero trabajos pendientes y que ningún GLB se solicita por red.

En cada una de las dos comprobaciones de restauración coinciden las 56 parejas de matrices, poses, resoluciones, llamadas y triángulos. Las diferencias de color se calculan antes de convertir las capturas a WebP.

| Edición frente a la ciudad limpia | Calidad | Imágenes RGB idénticas | Mayor error medio absoluto sobre 255 | Diferencia máxima de un canal |
|---|---|---:|---:|---:|
| [Normal](docs/graphics/city-normal.json) | Alta | 27 de 28 | 0,00008 | 1 |
| Normal | Eco | 27 de 28 | 0,00227 | 2 |
| [Candidata en Actual](docs/graphics/city-actual.json) | Alta | 0 de 28 | 0,00538 | 10 |
| Candidata en Actual | Eco | 26 de 28 | 0,00019 | 1 |

En la edición normal solo cambia el vuelo. En Actual la candidata conserva las extensiones del material compiladas e inactivas. Es una restitución visual muy próxima, con pequeñas diferencias numéricas. Para comparar píxeles con la referencia se conserva el HTML limpio.

La [primera serie](docs/graphics/city-first-pass.json), anterior a la corrección del banco, sirvió para detectar variación de carga. La primera sesión de la ciudad original en Alta dio 44,55 FPS y la última 52,57 FPS en el mismo ordenador. Las medias de las versiones en aquella prueba fueron 48,23 y 51,16 FPS. Eco dio 59,93 en ambas. Esos datos se conservan aparte de las mediciones de la candidata corregida.

## 21 · Comprobaciones de integración

Las [comprobaciones de la ciudad](docs/graphics/city-checks.json) fijan las huellas SHA-256, las fuentes compartidas y los recuentos de la candidata. El mapa de entrada conserva la huella indicada en la sección 1. Se ejecutaron 612 pruebas en Node y pasaron todas, sin omisiones.

Los 47 estados de `scripts/medir.mjs` coinciden con la ciudad de referencia al excluir la duración. Al regresar al primer viaje hay 41 sectores residentes, tras crear 852 y retirar 811. La memoria de geometrías e instancias vuelve a 119,37 MiB. El cambio a Eco deja 26 sectores y 109,65 MiB. En los 26 jardines de `--jardines` también coinciden los recuentos. La media en Alta es de 321 mallas y 807 759 triángulos, y en Eco de 238 y 632 007. Este ensayo en Node mide los lotes de la ciudad. Los modelos que se sustituyen al dibujar, las sombras y las reflexiones se miden en Chrome.

En las vías cerradas de `scripts/conduccion.mjs`, con edificios, barreras y vehículos aparcados, los cuatro coches de Brisa completaron 35 recorridos cada uno. Sumaron 151,39 km y 778 744 comprobaciones de apoyo de ruedas. El mayor error vertical fue de 1,644 mm. Estos recorridos se simulan sin tráfico aleatorio ni peatones. Se probaron por separado la circulación, las prioridades, desvíos, impactos, rescate, cambio de motor y reintento tras un fallo de descarga. En la prueba de circulación Rapier se descargó una vez en web y ninguna al abrir el archivo autónomo sin red.

Con los [ajustes táctiles](docs/graphics/views/ciudad-ajustes.png) se comprobó también la vista elevada de Vicent, el giro de pantalla y el regreso al paseo. Se verificaron la nitidez, la textura de reserva con datos dañados y los [retrovisores desde la cabina](docs/graphics/views/ciudad-cabina.jpg) durante 750 intervalos por calidad. La vuelta de Mohino al Desert y de nuevo a Mohino pasó de 219,96 a 220,86 MiB de heap en Alta y de 210,44 a 211,30 MiB en Eco.

Se completaron los 16 puntos del [vuelo guiado en Alta](docs/graphics/views/ciudad-vuelo.jpg) hasta La Ratlla y se probaron los [mandos de vuelo en Eco](docs/graphics/views/ciudad-vuelo-eco.jpg) con alturas, velocidad, regreso y toma. La edición web, la autónoma táctil y el modo cenital terminaron en el coche sin errores. Estos ensayos adelantan el reloj y sirven para validar los controles.

## Pendiente antes de una publicación

1. Recoger la valoración visual de esta candidata, en particular los bancos y palmeras de Els Terrers, el arbolado de Heliòpolis y el coste de los pinos del Desert.
2. Contrastar nitidez, temperatura, tiempo de carga y estabilidad de memoria en iOS y Android físicos. Aquí los controles táctiles se emulan en Chrome sobre el Mac.
3. Reservar los coches para una revisión de holguras, dirección, suspensión, conductor y daños con la geometría del juego. La actuación de los mandos de exposición es visual.
4. Esperar autorización antes de integrar la candidata en la rama principal.
