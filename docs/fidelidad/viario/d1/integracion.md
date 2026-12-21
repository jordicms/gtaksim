# D1 · Notas para la integración

[Informe de viario](README.md) · [Pruebas reproducibles](pruebas.md) · [Encuentros con las parcelas](revision-accesos.md)

## Procedencia

La rama local `fidelidad/viario-d1-167` parte de `5d29e3a323cd78f4d80b11a47eefd1f868196501`. El cierre anterior de calles es `0808b54`. En la base ya estaban las balconadas, los rellanos, los gráficos del juego habitual, la revisión de las Villas y las pasarelas de C8, el ajuste del directorio de Sapa Nails y la estabilización para móvil. No se ha movido la rama de C, la de D1 conservada ni la principal.

La recuperación se hizo aplicando los cambios exclusivos uno a uno, con referencia al origen en los commits. Ningún fichero central de la rama anterior sustituyó al de la base.

| Origen en `fidelidad/viario-cde` | Aplicado en esta rama | Alcance inicial |
|---|---|---|
| `3550e25` | `0b0d124` | Primer trazado, enlace, dos niveles y corredor de Farja |
| `d483367` | `3214774` | Contactos en las transiciones y vados sin finca |
| `0c9d058` | `ff3e236` | Informe de pendientes del avance, sustituido aquí por resultados sobre la base nueva |

## Puntos compartidos

El trazado, secciones, levantamiento, mobiliario, reglas de giro, tableros y rasantes están en [src/viario/d1](../../../../src/viario/d1). Para cotejar sobre otra base, revisar el cambio acumulado desde `5d29e3a` en los puntos siguientes.

| Fichero | Intervención y condición que debe conservarse |
|---|---|
| [main.js](../../../../src/main.js) | Una expresión de ubicación. El paso inferior pregunta el nombre al tramo activo y conserva Pont de la Comba como valor anterior. No se toca el ciclo móvil. |
| [world.js](../../../../src/world.js) | Aplica el recorte condicional de la proyección 16858 al índice de obstáculos y a la lista de volúmenes tras construir los bloques. Conservar cachés, tratamiento de luces, superficies y liberación de recursos de la base. |
| [sim.js](../../../../src/sim.js) | Compara con la misma huella efectiva después de obtener el suelo privado. Añade los dos niveles si existe D1 y toma la pendiente del contacto de las ruedas. El peatón de una cebra del viario termina el cruce o la reacción si sale del radio activo de 145 m. Fuera de ese radio no inicia un cruce nuevo. Este último ajuste también afecta a pasos de lotes anteriores. La entrada a una cebra puede usar los bordes medidos a lo largo del trayecto oblicuo. Solo Montemolino aporta esa medida. |
| [geo.js](../../../../src/geo.js) y [region.js](../../../../src/region.js) | El relieve local se resuelve en [rasante.js](../../../../src/viario/d1/rasante.js), en presencia de la carretera. Mayor resolución del suelo en los desniveles. La malla de terreno sigue bajo los tableros. |
| [survey.js](../../../../src/survey.js) | Recupera la cota de la acera de D1 cuando se atraviesa el límite interno del paseo en Z = 396,6. Incluye la pequeña salida y reentrada de Querol. Si el paso define una aproximación específica, delega el cálculo en ella. Montemolino mide por la curva hasta los dos bordes de la cebra. |
| [interaction.js](../../../../src/interaction.js) | Se consulta la holgura del carril ante una reacción anticipada a un coche guiado. Solo la curva de Montemolino la define. Se mantienen los contactos efectivos, la reacción al vehículo del jugador y los deslizamientos. |
| [navigation.js](../../../../src/navigation.js) y [viario/traffic.js](../../../../src/viario/traffic.js) | Se puntúa el nodo al que realmente conduce el giro obligatorio. Se admite también la entrada en sentido de avance de una vía bidireccional con canalización. La salida inversa mantiene sus enlaces. La espera de 0,7 s en un STOP empieza con la misma condición anterior. Durante ella la distancia de avance pasa a cero. La corrección afecta a las vías con STOP en C4–C9 y D1. No cambia la distancia de frenado previa ni el tiempo de espera. |
| [traffic.js](../../../../src/traffic.js) | En el cruce de incorporación inferior solo el tramo que declara `yieldTo` espera al tráfico preferente próximo que pueda entrar en el nudo. En la Y de Montemolino, la distancia de espera se mide sobre la curva antes de la cebra. El único tramo que declara `queue` es 1150499669 y solo al llegar a X = −1612,10 y Z = 596,70. La solicitud puede hacerse a 60 cm de esa línea aunque el nudo quede a más de 12,5 m. Mientras haya un peatón ambiental cruzando se libera la reserva del nudo. Los demás accesos siguen con sus distancias anteriores. |
| [bodegaView.js](../../../../src/bodegaView.js) y [centreFinish.js](../../../../src/centreFinish.js) | Sustitución de pintura pública duplicada en Bodolz y reconocimiento de la segunda firma de huella para conservar el mismo acabado. Las fachadas, las dos puertas de Castelló y la geometría fuente siguen en manos de arquitectura. |
| [gual.js](../../../../src/gual.js) y [gualView.js](../../../../src/gualView.js) | En el lado de Marabrasa se desplaza un bolardo público y se acortan dos franjas del pavimento que tapaban la curva de Castelló. Se mantiene la fase de las baldosas rojas a lo largo de las dos rectas. Los [dos bordillos](cruce.md) y el remate de las losetas se calculan en D1. Si se retira D1, revertir también esos dos cambios de acera. Las dos cancelas, los pilares y la terraza no cambian. |

### Módulos comunes de viario

- [continuacion.js](../../../../src/viario/continuacion.js) incorpora exclusivamente D1. [lote.js](../../../../src/viario/lote.js) admite isletas calculadas con el perfil definitivo y el mismo filtro de volúmenes que el motor. [surfaces.js](../../../../src/viario/surfaces.js) deja el suelo de un tablero en manos de su geometría de puente.
- [curbs.js](../../../../src/viario/curbs.js) admite la proyección de acera de D1 en esquinas. Las demás calles conservan la proyección existente. [parking.js](../../../../src/viario/parking.js) mantiene sin vehículo inicial el tramo indicado en Bodolz. Las plazas siguen dibujadas.
- [signs.js](../../../../src/viario/signs.js) y [streetView.js](../../../../src/viario/streetView.js) usan el mismo tamaño de atlas y añaden la rotulación de salida, curva y límite, el sentido obligatorio y el giro sobre soporte. En La Comba se invierte la misma placa de curva para el sentido opuesto y se dibujan las dos series de flechas con las piezas existentes. Se incorpora el color gris del contenedor y [marcas.js](../../../../src/viario/marcas.js) acepta las ocho bandas con los extremos recortados de Montemolino. Verificar de día y con sombras reducidas la salida de la variante.

[La Comba](../../../../src/viario/d1/comba.js) comparte las dos ampliaciones del firme entre el dibujo y la consulta de suelo. En esa boca la última lectura del tramo más próximo puede tener hasta 0,18 s de antigüedad. Se consulta también el asfalto real de ambos ejes al abandonar la cuña para evitar una transición a tierra. Se mantienen los nodos y se acota la trayectoria al giro hacia el puente. El tráfico llega a 2,075 m del eje en el tramo recto de aproximación. Quedan 1,24 m hasta el borde más estrecho antes de la ampliación. La detención solo se exige al salir. Esta corrección no cambia la frecuencia de actualización del motor.

[Las cuatro pistas](../../../../src/viario/d1/caminos.js) utilizan los mismos bordes para el pie y el dibujo. Las sustituciones en Xiva se limitan a los primeros tramos del acceso. Se respeta el resto del camino, la valla y las edificaciones. Las anchuras y los puntos que debe revisar arquitectura están en la [ficha de límites](revision-accesos.md#pistas-de-la-cantera-y-de-xiva).

### Generadores y controles

- [empalmes.mjs](../../../../scripts/viario-d1/empalmes.mjs) exige las nueve parejas de acera, el lado de Querol y el añadido de Montemolino por separado. [conduccion.mjs](../../../../scripts/viario-d1/conduccion.mjs) acepta `--serie` para repetir todo el itinerario en los dos perfiles sin modificar la distribución. Para Mediterrània mide en cada paso el centro, las cuatro esquinas de la carrocería, el agarre y el margen respecto a la línea central de la CV.
- [comercios.mjs](../../../../scripts/comercios.mjs) utiliza dos encuadres de llegada fijos del mismo modo que los comercios vecinos. Se cubren con la prueba de primer paso, radio de maniobra y continuidad del navegador. Se conservan las 552 fichas y las 79 entradas del callejero, incluidas las coordenadas del coche y del peatón.
- [perspectivas.mjs](../../../../scripts/fidelidad/perspectivas.mjs) se adapta al arranque de la revisión móvil y comprueba el perfil efectivo. [tablas.mjs](../../../../scripts/fidelidad/tablas.mjs) registra las plazas inicialmente libres y separa los rebajes fotografiados sin parcela de las puertas identificadas. [lindes.mjs](../../../../scripts/fidelidad/lindes.mjs) mide el perfil longitudinal sobre el tablero en las vías elevadas. Las herramientas de ensayo no forman parte del juego.
- [Prueba de centro](../../../../test/centre.test.mjs). La lista de lotes con coches estacionados incluye D1 y conserva todos los anteriores.
- [Prueba de B2](../../../../test/viario-b2.test.mjs). El control exterior de (−1300, 500) pertenece a la casilla −8,2. Se exige el resultado anterior al retirar D1 de la lista, se exige D1 cuando está presente y se prueban los dos lados de X = −1620.
- [montemolino.mjs](../../../../scripts/viario-d1/montemolino.mjs) reproduce las llegadas a ambos lados de la curva y prolonga la observación del segundo puesto 20 s después de los 95 s del guion ordinario. La [regresión de la bifurcación](../../../../test/viario-d1.test.mjs) parte del encuentro entre la furgoneta y el compacto a los 79,05 s y comprueba la salida en los dos órdenes del cálculo.
- [Guion D1](../../../../scripts/viario-d1/recorridos.json). Se mantienen los 25 pares de origen y destino, los cuatro coches, las 19 posiciones, los 13 paseos y los límites del avance conservado. El anexo de cuatro rutas se ejecuta por separado con `--extra`.
- [recorridos.mjs](../../../../scripts/fidelidad/recorridos.mjs) añade el anexo opcional. En él se exige que no haya siquiera roces con peatones. La pasada opcional con `--ceder` anticipa la frenada en la cebra oblicua si el jugador se acerca a ella y hay una persona a punto de entrar. La predicción recta del guion ordinario veía el paso demasiado tarde en la curva. El tiempo máximo, el límite de llegada y las comprobaciones de daño se conservan.

## Comparación con el trabajo paralelo

El contraste se hizo sin combinar ramas. Entre `5d29e3a` y las revisiones `803df7d` y `e798151` de arquitectura aparece un fichero común de código con D1, [survey.js](../../../../src/survey.js). Las líneas afectadas son distintas. En la futura integración hay que mantener la llamada de arquitectura a `viarioPlan(map,setbacks.streetSide,…)` en `inlandPlan`, además de los dos ajustes de D1 en `survey` y `coastalYield`. El objeto `streetSide` mantiene las referencias de bordillo que ya no forman parte del dibujo de jardines. No se deben recuperar las versiones antiguas de las llegadas a Borriana y el Clot en `data/calles.json`.

Se calcularon por separado los viarios de la base, de las dos copias de arquitectura y de la entrega de D1. La segunda comprobación incluye la actualización de medianeras de B3. La [comprobación de A, B y C](../../../../scripts/viario-d1/continuidad-abc.mjs) compara el trazado, anchura, aberturas, cortes, aparcamiento y las dos orillas de cada tramo a intervalos máximos de 25 cm. El [resultado](continuidad-abc.csv) coincide en los 15 bloques, con **331 tramos, 250.396 muestras laterales, 193 pasos, 156 accesos, 2.245 plazas y 42 líneas de recorrido a pie**. Son recuentos por bloque, con extremos compartidos. Las seis últimas columnas son las huellas SHA-256 de los datos comparados.

En la rama de portada móvil `6516379` cambian el arranque y el servicio sin conexión. No aparecen ficheros de código, herramientas, datos o pruebas comunes con los cambios de D1. Estas comparaciones no ejecutan el futuro conjunto ni garantizan el comportamiento de peatones y vehículos cuando cambie la distribución de los obstáculos privados.

## Para el próximo cruce de ramas

1. Si cambia la parcela 16858, confirmar que [la corrección provisional](../../../../src/viario/d1/bodega.js) se desactiva y no queda doble alero, muro ni bloqueo en Carles Salvador. Revisar a pie los portones y los dos pasos a nivel del taller. Los detalles de cada límite están en la [ficha de accesos](revision-accesos.md).
2. Si cambia el ciclo móvil, conservar su arranque, la selección de perfil y la pausa en segundo plano. Verificar de nuevo carga, entrada y salida de los dos pisos, giro de cámara y estabilidad en dispositivo físico. El ensayo táctil en Chromium no sustituye esta comprobación.
3. Tras combinar las aportaciones en la futura candidata, repetir [las comprobaciones](pruebas.md) en esa revisión. Los encuentros con el siguiente lote se detallan en [la propuesta D2](../d2/README.md).
