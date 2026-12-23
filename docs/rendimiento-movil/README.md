# Estabilidad móvil de Brisa

> Medidas más recientes, con la ciudad completa: [23 de diciembre](2026-12-23/README.md).

**Diagnóstico a 20 de diciembre de 2026.** El reinicio observado en el teléfono sigue sin causa demostrada. Se redujo la memoria de partida y el trabajo en segundo plano, se añadió recuperación del contexto WebGL y se hizo observable la sesión anterior. Las pruebas sin GPU muestran estabilidad de los recursos de escena en tres vueltas. No permiten certificar que iOS o Android dejen de terminar la pestaña.

Rama local `motor/estabilidad-movil`, desde `main` en `8ed4d16`. La [guía de pruebas](PRUEBAS.md) explica cómo reproducir, recuperar el paseo y exportar el informe desde el móvil. La compilación genera `Brisa-Diagnostico.html` junto a `Brisa.html`. La carpeta `web/` es la versión instalable. Ninguna se publica con este trabajo.

## Resultados reproducibles

### Mismo motor y mapa en Node, sin WebGL

Node 23.10, perfil táctil Eco, generación local, tres vueltas de cuatro destinos. Cada muestra se toma al vaciarse la cola y después de solicitar GC. [Serie original](node-antes.json) y [serie optimizada](node-despues.json). La escena estática incluye el mundo y la simulación antes de cargar sectores. Las cifras de geometría cuentan cada buffer una vez. No sumar estas columnas como si fueran memoria total del proceso.

| Indicador | Base 8ed4d16 | Motor c745d0b | Diferencia |
| --- | ---: | ---: | ---: |
| Heap JS de la escena estática | 331,18 MiB | 212,36 MiB | −35,9 % |
| Máximo de heap JS en las 12 muestras | 355,99 MiB | 235,76 MiB | −33,8 % |
| Geometría estática | 114,29 MiB | 110,09 MiB | −3,7 % |
| Canvas creados antes de cargar sectores | 480 | 79 | −401 |
| RGBA teórico de esos canvas | 237,88 MiB | 137,63 MiB | −100,25 MiB |
| Capa base del radar móvil, cálculo independiente | 45 MiB | 20 MiB | −25 MiB |
| Sectores creados / retirados al finalizar | 234 / 234 | 234 / 234 | Sin diferencia |
| Descargas automáticas del paquete completo en una primera visita web sin ahorro de datos | Hasta 440 | 0 | Descarga completa opcional |

| Ubicación | Sectores activos en ambas | Geometría antes → después (MiB) | Materiales antes → después | Heap después por vuelta (MiB) |
| --- | ---: | ---: | ---: | ---: |
| Sant Tomàs | 20 | 153,20 → 141,22 | 1034 → 988 | 232,57 / 234,45 / 235,76 |
| Torreón | 18 | 139,21 → 132,43 | 966 → 948 | 224,73 / 227,40 / 226,99 |
| Gran Avinguda 217 | 22 | 131,49 → 124,47 | 1037 → 992 | 233,15 / 235,70 / 235,33 |
| Voramar | 18 | 122,31 → 117,43 | 965 → 943 | 227,04 / 228,99 / 228,71 |

Los recuentos de sectores, materiales y bytes de geometría se repiten en las tres visitas a cada sitio. El máximo de JS de la segunda vuelta es 235,70 MiB y el de la tercera 235,76 MiB. La variación por posición y el calentamiento del motor JS impiden extrapolar a una hora. En la base también se repiten los recursos. Se ha reducido el coste fijo, sin encontrar una fuga ilimitada en este recorrido.

### Referencia de navegador

[Doce muestras originales](antes.json) del commit `ac38153`, que añade las sondas a la base. Chrome de macOS, archivo autónomo, perfil táctil forzado, Eco con nitidez Original fija, 1224 × 636 px internos y DPR 2. Tres segundos por parada tras vaciar las colas y esperar 18 fotogramas. Los percentiles de la tabla son medianas de los doce percentiles individuales, no percentiles de una sesión concatenada. Llamadas y triángulos corresponden al fotograma de captura. Esta prueba excluye deliberadamente las transiciones y sus tirones.

| Medida | Referencia |
| --- | ---: |
| FPS, mediana | 58,55 |
| Fotograma p50 / p95 / p99 | 16,80 / 25,15 / 28,65 ms |
| Llamadas de dibujo / triángulos, medianas | 209,5 / 1 052 143 |
| Geometrías / texturas de Three, máximos | 353 / 179 |
| WebGL solicitado, máximo estimado | 267,12 MiB |
| Heap JS aproximado expuesto por Chrome | 440,60 MiB |

La sonda WebGL estima buffers, texturas con niveles mip y renderbuffers, incluidos los multisample. No incluye memoria del compositor, copias internas del controlador, la cadena de presentación ni el coste total de canvas. Los formatos desconocidos quedan indicados. El valor JS de Chrome aparece redondeado y no cambia en la referencia. No se debe comparar con el heap medido por Node. Safari puede no exponer ese dato.

## Qué se comprobó

**Hechos confirmados**

- En `b66aced` se incorporaron los controles actuales, un segundo intento de obtener WebGL 2 en el mismo canvas, la apertura en Sant Tomàs y el service worker. En la web, a los nueve segundos de estar listo, se pedían los sectores que faltaban con tres transferencias simultáneas salvo ahorro de datos. El paquete de esta compilación suma 3 599 410 bytes y 440 archivos. El sector mayor pesa 103 302 bytes comprimido y el máximo declarado al inflar es 509 344 bytes. Esto genera trabajo de red y caché. No implica que los 440 se descomprimieran juntos.
- Tras ese commit, hasta la base auditada, se añadieron recorridos en el arranque y un atlas compartido de carpinterías, además del crecimiento urbano. Se ha respetado su propiedad compartida. Las dos llamadas explícitas a recargar están asociadas a Reintentar y al cambio de edición. La medición del dispositivo y la activación del diagnóstico son navegaciones voluntarias.
- La escena mantenía 401 lienzos de rótulos de 512 × 128 desde el arranque. El muestreo del heap apuntó a dos Object3D por elemento interactivo en bindProp. Al pasar a transformaciones compartidas y descomponer la matriz solo al impactar, la sonda aislada pasó de 331,15 a 211,89 MiB. Las dos versiones conservan la matriz de reposo y las roturas.
- Un lote global incluía las 2 755 bombillas, 220 400 triángulos si se enviaba completo. En móvil se compacta la parte próxima del mismo lote con margen para giros y desplazamientos. Se conservan las luces y las poses originales.
- En la base no había un protocolo del juego para suspender la simulación al perder WebGL ni invalidar al restaurar los recursos auxiliares. El motor ya liberaba geometrías al descargar sectores. La intervención mantiene esa separación y acorta la vida de las referencias de colisión, tareas y lienzos.

**Hipótesis sin apoyo en lo revisado**

- No se encontró una recarga periódica, una recarga en controllerchange, un nuevo renderer por giro de pantalla ni un worker nuevo por sector. La caché web no se registra en la edición de archivo. Tampoco se observó crecimiento indefinido de sectores en el circuito corto. Estas observaciones no excluyen un fallo específico de otro recorrido o de un sistema operativo.
- El aviso de errores repetidos, por sí solo, no identifica ni agotamiento de RAM, ni pérdida de contexto, ni un fallo de WebKit. Para distinguirlos hacen falta el registro de la sesión afectada y, si el sistema lo permite, sus registros de terminación.

## Cambios y límites de integración

- **Ciclo de vida.** Un solo propietario de requestAnimationFrame. Pausa de reloj, controles y audio al ocultar, congelar o salir. Las notificaciones repetidas de regreso son idempotentes. Se agrupan redimensionados a 100 ms y se reutilizan canvas y renderizador. En pérdida se cancela el comportamiento por defecto, se pausa y se espera a Three. Al volver se invalidan sombras, reflejos, óptica, espejos, vista de garaje y capas de comercios. En móvil se pasa a Máxima estabilidad. La vista cenital permite continuar si el contexto no vuelve. No hay recargas preventivas.
- **Sectores.** Un worker para la ciudad. Los trabajos obsoletos salen de la cola antes de clonar los datos. Se precalculan las cajas de sector, se conserva la prioridad del primer plano y se mira hasta 72 m por delante según velocidad y orientación. Hay un límite de 2,1 ms o tres construcciones por pasada fuera del primer plano. Una construcción individual y el primer plano pueden superarlo. Se procesan hasta 4 MiB por archivo de detalle inflado y se comprueba su integridad. Una lectura e inflado simultáneos en móvil, cuatro en escritorio. La generación y decodificación de modelos usa otra cola con los mismos límites.
- **Propiedad de recursos.** Geometrías propias, buffers de instancias y texturas de parcela se liberan al retirar la celda. Las formas instanciadas, el atlas de carpinterías y los materiales comunes viven en su propietario. El registro de colisiones deja de retener elementos intactos al descargarlos. Los dañados retienen el estado físico hasta el reinicio. El detalle se escribe directamente en buffers instanciados. Coordenadas y UV se mantienen en punto flotante. En móvil se compactan normales y colores admisibles a 16 bits y solo se reúnen vértices equivalentes.
- **Presupuestos.** Rótulos móviles a demanda, 8 MiB estimados incluyendo lienzo y mipmaps, límite flexible para conservar visibles. La prueba necesitó 36 texturas en Sant Tomàs y 13 en Voramar. Modelos con 2, 4 u 8 MiB por perfil para la caché, con protección de referencias activas y presupuestos individuales. Se mantienen KTX2, planos próximos de comercios de 512 × 256 en móvil, cobertura y detalle de calle. El coste fijo del mapa, fachadas de reserva y elementos globales aún crece con el contenido. Para las 167 casillas conviene repetir el mismo circuito en cada lote y revisar los sectores que se aproximen al límite, sin cortar fachadas.
- **PWA.** Se guarda el núcleo de manera secuencial al instalar. Al visitar se retiran hashes obsoletos y se cargan los sectores necesarios. La descarga total es explícita y secuencial. El almacenamiento auxiliar conserva hasta 64 entradas y evita duplicar nuevas escrituras cuando controla el service worker. Un fallo de cuota no bloquea la respuesta de red. El perfil sin conexión puede generar localmente el detalle ausente.
- **Calidad.** Se mantienen Alta por defecto en escritorio y Eco en táctil. Automático arranca en el nivel correspondiente. Baja tras dos ventanas lentas de cuatro segundos y exige cinco buenas para subir, con espera de 24 s tras bajar. Reduce posprocesado y reflejos, sombras, detalle lejano, alcance y finalmente resolución. El móvil automático evita activar HDR multisample y sombras grandes. Máxima estabilidad conserva los 95 m de detalle Eco, baja el alcance de 260 a 205 m y limita el techo de la resolución dinámica a 780 000 píxeles. La interfaz se dibuja aparte. En Alta manual se conservan cuatro muestras de escritorio y se usan dos en móvil.
- **Coordinación.** En world.js solo se conectan las optimizaciones de rótulos, montañas y bombillas. En render.js se gestiona su visibilidad y la presentación. En residency.js se mantiene la interfaz del generador de parcelas, el mapa y los materiales existentes. No se cambian datos geográficos, tiendas, trazados, posiciones ni módulos de viario y parcelas. La lógica física del juego no se usa para rebajar detalle.

## Comparación visual

Cada pareja de PNG usa la misma cámara en un pase geométrico de CPU de 1024 × 560. La columna de diferencias cuenta píxeles cuyo RGB varía en algún canal. La mayor variación fue de un nivel sobre 255. No se aprecia pérdida de elementos próximos en estas vistas. Se incluye el fotograma WebGL original por ubicación para identificar los lugares. Su perspectiva y sus materiales son distintos de los del pase de geometría.

| Zona | Geometría original | Geometría optimizada | Píxeles distintos de 573 440 | WebGL de referencia |
| --- | --- | --- | ---: | --- |
| Sant Tomàs | [Antes](geo-antes-centro.png) | [Después](geo-despues-centro.png) | 224 | [Chrome](antes-centro.jpg) |
| Torreón | [Antes](geo-antes-torreon.png) | [Después](geo-despues-torreon.png) | 0 | [Chrome](antes-torreon.jpg) |
| Gran Avinguda | [Antes](geo-antes-gran-avinguda-217.png) | [Después](geo-despues-gran-avinguda-217.png) | 23 | [Chrome](antes-gran-avinguda-217.jpg) |
| Voramar | [Antes](geo-antes-voramar.png) | [Después](geo-despues-voramar.png) | 0 | [Chrome](antes-voramar.jpg) |

## Verificación y límites de la entrega

- **Pruebas del repositorio.** La primera ejecución de `npm run check` detectó un fallo en la salida directa cuando se pierde la extensión de color flotante. Se corrigió la comprobación de compatibilidad antes de reutilizar el destino en `f19b331`. La repetición completa terminó con 795 aprobadas, cero fallos y cero omitidas. Se mantuvieron intactas las pruebas preexistentes. Se comprobó además la activación del paquete de diagnóstico en las tres salidas generadas.
- **Resistencia en Node.** [Registro de 81 muestras](recorrido-30min.json). En 1 800,09 segundos de reloj se ejecutaron 37 153 subpasos, 164 viajes, 94 cambios a pie o en coche, 15 873,56 m de conducción y 259,04 m de paseo. Velocidad máxima de 42 m/s. Pico de 25 sectores activos y 240,85 MiB de heap JS en las muestras. Se liberaron los 2 302 sectores creados, incluidos los que seguían en escena al terminar. Hubo 4 revisitas muestreadas con la cola vacía en Sant Tomàs, 9 en Torreón, 5 en Gran Avinguda y 10 en Voramar. Cada sitio repitió los mismos bytes de geometría y número de sectores. El heap de Voramar pasó de 229,16 a 232,01 MiB y el del Torreón de 226,93 a 230,25 MiB. No se puede descartar una deriva pequeña.
- **Interrupción del ensayo.** Durante la saturación del equipo hubo 267 s entre las muestras de 1 121,07 y 1 388,07 s, con un único sector nuevo y varios cambios de fase omitidos. La prueba continuó y finalizó. Mide 30 minutos transcurridos y no acredita 30 minutos de movimiento ininterrumpido ni fluidez al cargar sectores.
- **Navegador.** Se inició una prueba de 33 minutos en Chrome de macOS con la versión intermedia `e2ba564`. El último contador observado fue 1 041 / 1 980 s, después de la fase que solicita la pérdida simulada. Se perdió el acceso al escritorio, incluidas las ventanas de Chrome y Finder. No se pudo recuperar el JSON final, confirmar el recuento de restauraciones ni repetir las capturas WebGL y los FPS con la última compilación. La falta de acceso a la ventana no demuestra un cierre del juego.
- **Pendiente.** Sin teléfono físico, instalación PWA real ni mediciones de energía. La prueba de caché empleó un service worker simulado. Las pruebas de palancas y ciclo de vida usan punteros y reloj controlados. Quedan por validar la causa del incidente, los cambios de orientación y aplicación en hardware, la recuperación tras descarte, los 30 o 60 FPS y una sesión WebGL continua de 30 o 60 minutos. No se puede dar por resuelto el incidente móvil con estas mediciones.
