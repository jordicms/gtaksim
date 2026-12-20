# Candidata local de integración

Se usó una copia independiente, con dependencias instaladas mediante `npm ci --offline --no-audit --no-fund`. La referencia local de main era exactamente `8ed4d166c5b427eacfa4a1eb264d28c91af1b119`. Los tres commits parten de esa base. Se respetaron las demás copias de trabajo. No se incorporaron D1, la rama de avisos de Sentry ni cambios de despliegue.

| Prueba | Código |
| --- | --- |
| A · móvil y viario | `1f67cdbcc649ba5925451f687a6a8e455e889473` con `102023a` y `0808b54`. El viario incluye C5 a C9 y la revisión de C4. |
| B · con arquitectura | Código jugable `5cd8ffae7d5e8eb4d4e2e64a980c69d25cf9f455`. Integración de `afd69f6` en `cdca63e` y sincronización de datos derivados. |

En la copia de trabajo, `dist/integracion/Brisa-1f67cdb.zip` y `dist/integracion/Brisa-5cd8ffa.zip` contienen los dos paquetes completos. Cada uno incluye el HTML, el service worker y 440 archivos de sectores verificados. Para regenerarlos, usar el hash correspondiente en una copia limpia, instalar dependencias y ejecutar `npm run build` y `node scripts/pages.mjs dist/ensayo`. Se debe servir la carpeta como sitio web. La vista previa del ZIP no ejecuta el juego.

## Ensayo pendiente en hardware

El usuario indicó iPhone 15 con Safari y orientación vertical. Ha recibido un segundo aviso de otro iPhone con Chrome, sin confirmar. Conviene registrar ese caso por separado. No hubo acceso operativo al teléfono desde el entorno de trabajo. Las dos compilaciones locales contienen la misma opción de diagnóstico de `102023a`. No se publicaron.

| Versión | Modelo | iOS y navegador | Apertura y orientación | Ajustes y duración | Reinicios y JSON |
| --- | --- | --- | --- | --- | --- |
| A | iPhone 15 | iOS pendiente, Safari | Navegador vertical | Pendientes | Sin ensayo físico |
| B | iPhone 15 | iOS pendiente, Safari | Navegador vertical | Repetir A | Sin ensayo físico |
| Segundo caso | iPhone sin identificar | iOS pendiente, Chrome | Pendiente | Pendientes | Referencia de tercero |

1. Usar ambos paquetes web en el mismo origen de pruebas autorizado, uno cada vez. Para mantener la comparación, abrir desde Safari en vertical como en el incidente. Repetir el perfil, la nitidez, el ahorro de batería y el recorrido original si se conocen. Anotar la versión de iOS, el estado del teléfono y la duración real. Conservar los datos entre pruebas y exportar cada sesión antes de sustituir la versión. No abrir dos pestañas del juego.
2. En Pausa → Ajustes → Activar diagnóstico, la primera navegación es deliberada. Empezar a contar cuando aparezca el indicador de FPS. Si no se conoce el recorrido exacto, usar tres vueltas por Carrer Sant Tomàs, Torre de Sant Vicent, Gran Avinguda 217 y Hotel Voramar mediante viajes rápidos. Tras la primera y segunda vuelta cambiar de aplicación 15 segundos, regresar y comprobar que continúan la partida, el control y el registro. Repetir el paseo de Sant Tomàs hasta la torre y avanzar por las Villas. Mantener el mismo orden y duración en A y B.
3. Si se reinicia, abrir el indicador de FPS y leer Sesión anterior. Usar Compartir o Descargar JSON antes de recargar, cambiar de versión o recuperar el paseo. Conservar la hora y la acción inmediatamente anterior. Una sesión sin cierre no identifica por sí sola el motivo. Si no hubo reinicio, exportar también el control. Repetir con Chrome solo como comparación independiente.

## Pruebas sin GPU

Para repetirlas se necesitan las fuentes de cada revisión, Node y las dependencias del proyecto. Los scripts de integración pueden copiarse desde la candidata a la carpeta scripts de una copia temporal de A. Las mediciones de Node describen las asignaciones del proceso y las geometrías de la escena. No son FPS, RAM de Safari ni memoria real de la GPU.

| Orden | Comando |
| --- | --- |
| Validación y compilación | `npm run check` |
| Pruebas focalizadas | `node --test test/viario-voramar.test.mjs test/parcelas-artola.test.mjs test/villas.test.mjs test/torreon.test.mjs` en B |
| Tres vueltas de viajes rápidos | `node --expose-gc scripts/auditar-movil.mjs --vueltas` |
| Ciclo de vida y registro | `node scripts/ciclo-integracion.mjs` |
| Rutas peatonales y accesos en coche | `node scripts/rutas-integracion.mjs --pie` y `node scripts/rutas-integracion.mjs` |

Las doce suspensiones sintéticas por versión detuvieron el bucle y restauraron una única petición de animación al volver. Al recrear el diagnóstico se recuperaron los últimos 48 eventos y la última posición almacenada. Se ejercitaron los manejadores con un documento simulado. No se pulsaron los controles en Safari ni se provocó una terminación real del proceso.

### Artola y C8

Antes de corregir la integración se reprodujo el fallo original de la línea 384. En A había 355 paños privados y 483 de mar. En B hay 333 privados genéricos y los mismos 483 de mar en el plan de las Villas. Los cinco frentes medidos se construyen en el sistema de parcelas y no forman parte del array de muros del paseo.

El contraste directo entre las listas de A y B antes de ajustar la junta aisló 16 paños entre Z −195,45 y −140,25 y 6 entre −129,90 y −109,20. Se corresponden con Tamarindos (9), Celosía (5), Arcos (2), Rosa (5) y Madera (1), asignados por el centro de cada tramo. La abertura antigua entre los dos grupos no se rellena con geometría genérica. Se conservan las cinco entradas medidas de las fincas y los accesos públicos independientes.

La junta entre el último muro inferido y la esquina de Tamarindos dejaba 1,403 m entre extremos. El personaje podía pasar entre las dos líneas. Se ajustó solo el final de ese paño, desde (−35,671, −195,45) hasta la esquina medida (−37, −195,9). El renderizado y la colisión usan el mismo segmento. No se desplazaron las tapias medidas, las puertas ni la calzada. El nuevo control falló antes de cerrar la junta y pasó después.

La prueba conserva la expectativa de 355 en el mapa de control sin fincas medidas, verifica los intervalos exactos de las 22 sustituciones y compara todos los segmentos restantes salvo la junta, que se comprueba por sus extremos y su colisión cada 5 cm. En C8 protege 37 segmentos en cuatro grupos (1, 4, 18 y 14). Comprueba la partición de cada frente de Artola en paños y hojas sin huecos ni solapes. Se conservan los cortes originales de jardín mediante `plantilla`, los accesos ajustados mediante `openings` y la condición `!measured(z)`.

Las 45 pruebas focalizadas en B pasaron, incluidos los accesos al Torreón, escalones, cancelas, las dos pasarelas de C8 y las escaleras de Villa Elisa.

### Reproducibilidad de los datos

En A pasaron las 857 pruebas de `npm run check`. En el primer pase con arquitectura pasaron 890 de 892. Las dos discrepancias adicionales se aislaron ejecutando los generadores en un directorio temporal con el mismo mapa. Los 18 casos de rellanos y callejero pasaron tras sincronizar las salidas. Se repitió `npm run check` en `5cd8ffa` con 892 pruebas superadas, cero fallos, cero omitidas y cero canceladas. Los scripts de comprobación y el informe se guardan en un commit aparte sin cambios en el código jugable.

- `node scripts/rellanos.mjs` actualizó una única referencia de cinco huecos de 21261 a 21760, como ya ocurría en familias. Conservó los edificios 1059 y 1061 y sus paños. En la compilación cambió un único archivo de sector, (−2, −3), donde están ambos edificios.
- `node scripts/calles.mjs` actualizó una fila de `data/calles.json` y su reflejo en `CALLEJERO.md`. El frente de Sapa Nails se cuenta en Les Creus, junto con Caliu y Azahar 1991. El panel secundario de Bayer no se vuelve a contar. Se exigen las 362 entradas anteriores más la nueva y se comprueba la unicidad de los 363 identificadores. Se conservaron las posiciones, rótulos, comercios y destinos de la rama recibida.

### Escena durante los viajes rápidos

Cada celda de resultados muestra A y B, en ese orden. Las geometrías suman los buffers únicos de los objetos de la escena. El heap se midió después de solicitar GC en Node al final de la tercera vuelta.

| Parada | Sectores A / B | Materiales A / B | Geometría MiB A / B | Heap MiB A / B |
| --- | --- | --- | --- | --- |
| Sant Tomàs | 20 / 20 | 996 / 1006 | 148,45 / 149,24 | 242,38 / 247,03 |
| Torreón | 18 / 18 | 956 / 990 | 139,66 / 181,22 | 233,21 / 238,5 |
| Gran Avinguda 217 | 22 / 22 | 1000 / 1010 | 131,7 / 131,24 | 241,87 / 245,88 |
| Voramar | 18 / 18 | 951 / 961 | 124,8 / 124,34 | 235,28 / 239,6 |

En las tres vueltas de cada versión, sectores, materiales y geometría se repitieron exactamente en cada parada. En ambas se crearon 234 sectores, se retiraron 216 y quedaron 18 antes de liberar la escena. El contador de retirados coincidió finalmente con el de creados. La estabilidad de estos contadores en doce viajes no demuestra que la memoria se estabilice en una sesión larga de Safari.

En el Torreón el incremento de geometría fue de 41,56 MiB (+29,8 %). El desglose se obtuvo tras el primer salto desde el centro en las revisiones `1f67cdb` y `cdca63e`, agrupando cada ArrayBuffer una sola vez por su primer objeto en el recorrido de la escena. La suma coincidió con `geometryBytes(scene)`. Los sectores (−1, −1), (−1, 0), (−2, −1) y (−2, 0) suman 40,23 MiB del incremento. Por tipo, los objetos de edificio con material compartido sin nombre propio aportan 16,46 MiB adicionales, «Fincas · fábrica» 13,94 y «Fincas · jardín» 7,98. La repetición con `5cd8ffa` dio los mismos totales de geometría, materiales y sectores en las doce paradas. Los rótulos son los del modelo y las cantidades dependen del orden de atribución de los buffers compartidos. No se aplicaron recortes gráficos. El Torreón es el punto prioritario para comparar la presión de memoria en el iPhone.

### Recorridos sin GPU

| Tramo | A | B | Comprobación |
| --- | ---: | ---: | --- |
| Sant Tomàs – Torre de Sant Vicent a pie | 1.793,04 m | 1.791,88 m | Guía completada en ambos casos |
| Farcha – Villas – Voramar a pie | 1.868,99 m | 1.868,99 m | Guía completada en ambos casos |
| Sant Tomàs – acceso del Torreón por Ferrandis | 1.744,65 m | 1.744,65 m | Llegada a 0,35 m |
| Acceso del Torreón – acceso de Voramar por C9 | 2.728,08 m | 2.728,08 m | Llegada a 0,38 m |

Los dos paseos son independientes y se solapan cerca del Torreón. Se recorrieron en modo carrera a pasos de 1/60 s. La diferencia de 1,16 m procede del rodeo del seto de Bon Repòs incluido en `afd69f6`. La prueba de coche usa la red dirigida, la ruta de carril del GPS y el controlador de dirección a pasos de 1/30 s. Conserva los obstáculos y los coches aparcados y aísla el tráfico en movimiento como en `scripts/viario-a.mjs`. Es una prueba geométrica, sin comprobación dinámica de cesiones. Se llega por el acceso de la playa de Voramar (45561371) como destino local. No se usa el paseo de las Villas como atajo. Los cuatro recorridos pasaron sin daños.

Un ensayo exploratorio distinto en A intentó apuntar directamente al centro de los dos puntos de viaje rápido, a 1/60 s y con velocidad objetivo constante de 5,2 m/s. Se detuvo al superar 2 m de desviación, a 2,07 m de la marca de la rotonda y a 2,26 m de la del hotel, sin daño registrado. El primer punto está en la curva de la rotonda y el segundo tras un giro corto en el aparcamiento. Queda sin validar la maniobra de precisión en esas marcas. Para comparar A y B se eligieron los dos accesos rodados existentes, se redujo la velocidad en los últimos 22 m y se mantuvo el mismo itinerario en ambas revisiones. No se movieron los destinos del juego.
