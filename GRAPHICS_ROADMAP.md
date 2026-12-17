# Brisa · Evolución gráfica

Trabajo local desde `main@eba9f1c` en la rama `mejora/arquitectura-grafica`. Este trabajo no se publica ni se integra en main automáticamente. Véase [arquitectura, acoplamientos y protocolo](GRAPHICS_ARCHITECTURE.md).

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

Se probaron visualmente seis recetas nuevas y el viento de las palmeras tanto en web como sin conexión. El pino y el olivo combinan curvas de v2 con ramillas propias y consumen 2900 y 3420 triángulos. El ciprés usa 2078, el arbusto con hierba 2088, el seto 884 y la muestra de hierba 1539. Los lotes de setos de Ferrandis provocaban 175 sustituciones en el primer encuadre de Alto a 1280 × 720. Con un máximo de 13 m, 66 píxeles y margen de sombra de 8 m bajaron a 17. Esta cifra cuenta instancias, no dibujos.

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

## Secuencia de integración

1. Contrastar la referencia de Chrome con los artefactos finales y vigilar altas y bajas en varias vueltas.
2. Validar banco, papelera y palmera antes de extender las familias. Mantener el contrato de `bindProp` y los lotes de bajo coste.
3. Incorporar el cargador sin simplificar la jerarquía original, con presupuestos y cancelación.
4. Probar acabados por superficie y proteger letras, vidrio y cubiertas.
5. Medir detalle, perfiles y técnicas de luz de forma independiente.
6. Contrastar vegetación y escenarios en un laboratorio aislado en web y sin conexión.
