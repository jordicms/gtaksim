# D1 · Cómo se ha probado la versión jugable

[Informe por casilla](README.md) · [Trayectos y puestos](recorridos.md) · [Comparador](comparar.html) · [Encuentros con arquitectura](revision-accesos.md) · [Integración](integracion.md)

## Versión y alcance

El [cruce de la plaza](cruce.md) muestra la última corrección con dos cámaras adicionales. La [comparación de las 90 casillas anteriores](integracion.md#comparación-con-el-trabajo-paralelo) incluye una lectura separada de la rama de arquitectura.

- Rama local `fidelidad/viario-d1-167`. La revisión de código probada es `02aa7ef3e9ce719d59da3401a976338b76109eaa`, sobre `5d29e3a323cd78f4d80b11a47eefd1f868196501`. El resumen se refiere a esta revisión. Los recuentos de la entrega provisional del 20 de diciembre se pueden consultar en `0c9d058`.
- El [guion](../../../../scripts/viario-d1/recorridos.json) conserva los orígenes, destinos, velocidades, 19 puestos, 13 paseos y umbral de 23 locales del avance. Las cuatro rutas adicionales de Montemolino se guardan en `extra` y se cuentan por separado.
- Se han mantenido los datos de edificios, el directorio, el callejero, las misiones y los controles móviles de la base. El contraste con la carpeta de la entrega y los ficheros compartidos se describe en [integración](integracion.md).
- Se ensaya el motor del juego con mandos automatizados. Cada tramo de conducción tiene un solo emplazamiento inicial. No se mueve el coche a lo largo de la guía por asignación de coordenadas. El volante, el freno y el acelerador los gobierna [el mismo seguidor de itinerarios](../../../../src/pursuit.js). Los puestos de observación se ensayan con el tráfico circulando. En los trayectos de precisión se desactiva la incorporación aleatoria de coches. Siguen activos los cruces peatonales, los obstáculos y el modelo de conducción. Los 25 itinerarios miden paso y seguimiento del GPS. El conductor automático de esa serie no interpreta señales. Las prioridades y las detenciones del tráfico ambiental tienen pruebas independientes.
- Pruebas sobre Apple M4, Node 24 y Chrome local, sin red para el juego. La emulación táctil Eco usa 844 × 390 con escala 1 y Alta 1280 × 720. No se ha medido el calentamiento, la batería, el consumo total del proceso ni la estabilidad de un teléfono físico.
- Se excluyen del recuento final las iteraciones de diagnóstico. La de `78be045` se interrumpió tras 79 trayectos de Alta para resolver la retención de Montemolino. El ensayo anterior a la corrección del radio de Camp se conserva como referencia en [el detalle del cruce](cruce.md).

## Resultado sobre la misma revisión

- **`npm run check`** completado con 937 pruebas superadas y sin omisiones. La selección específica de D1 dio 45 de 45. Esas 45 están incluidas en la suite general.
- **`npm run conduccion`** completó 35 recorridos por modelo. Son 140 controles generales del juego. Se registran por separado de la serie local.
- **[Serie D1](recorridos.md)** con 25 trayectos por cuatro modelos, 26.448,19 m acumulados, 2,17 m de máxima separación respecto a la guía y 0 entradas con roce. Los 13 paseos suman 665,97 m. Las 23 llegadas comerciales y los puntos fijos del callejero se comprobaron por separado.
- **Tráfico de D1** observado durante 95 segundos por puesto. 19 puestos, 83 vías con tráfico y 23 de 23 pasos cruzados por peatones. La mayor espera registrada en la muestra ordinaria fue de 8,40 s. Se toma una lectura cada diez pasos de 50 ms. En la prueba prolongada se toma una en cada paso, por lo que las máximas pueden diferir ligeramente.

### Curva de Montemolino y salida de la bifurcación

En `78be045` el segundo puesto terminó con un coche que llevaba 12,15 s detenido. Al prolongar la ejecución 20 s la espera alcanzó 32,60 s. La Pinar con preferencia esperaba a 78 cm de su giro. El compacto de frente frenaba después de la cebra, en la prolongación de la trayectoria de la furgoneta. El atasco se reprodujo al invertir el orden de los coches.

La llegada desde el sur espera antes del paso. El turno se solicita desde allí y se deja libre la bifurcación mientras el peatón cruza. El [ensayo de regresión](../../../../test/viario-d1.test.mjs) sitúa ambos vehículos tal como estaban a los 79,05 s, varía cuál llega primero y prueba los dos órdenes del cálculo a 20 y 60 Hz. Se comprueba también que ceder al peatón durante más de siete segundos no consume la reserva.

[Ensayo de la curva](../../../../scripts/viario-d1/montemolino.mjs). En las dos últimas líneas se miden las esperas a menos de 18 m de la bifurcación. Se cuentan los vehículos que pasan a menos de 3 m del nudo y luego se alejan más de 9 m. En el primer puesto se observan 95 s y en el segundo 115 s.

- 20 encuentros sin solape, distancia mínima entre centros 2,65 m, máxima espera 0,77 s.
- 8 aproximaciones sin sobresalto en la acera ni detención indebida.
- 48 cruces completados, distancia mínima al centro del coche 2,05 m, máxima espera 6,87 s.
- Horquilla, puesto 1 a los 95 s 8,30 s de espera máxima, al terminar 8,30 s y 13 salidas.
- Horquilla, puesto 2 a los 95 s 2,45 s de espera máxima, al terminar 2,45 s y 16 salidas.

Los [32 trayectos suplementarios](curva-molino.csv) recorren cuatro aproximaciones con los cuatro vehículos, primero en la pasada ordinaria y después con frenada anticipada si hay un peatón a punto de entrar. Se accionó el freno por cesión en 4 de las 16 segundas pasadas. En las cuatro llegadas por PasoDesdeLaVia se aplicó el freno entre 12,72 y 12,90 s, incluidos la anticipación y el cruce. Las 32 terminaron sin daño ni roce. Se mantienen aparte de los cien casos del guion.

### Regresión en las calles de C

Se repitieron los 48 puestos de los bloques C4 a C9 por el cambio en la espera del STOP y la finalización de cruces peatonales al salir de la zona activa. En los [48 registros del control](trafico-c.csv) se observaron los 53 pasos. La columna de pasos mide los que llegaron a cruzar los peatones ambientales durante la muestra. Puede haber pasos libres que nadie utilice en ese intervalo.

| Bloque | Puestos | Vías con tráfico | Pasos utilizados | Mayor espera (s) |
|---|---:|---:|---:|---:|
| C4 | 6 | 25 | 13 de 13 | 23,25 |
| C5 | 6 | 16 | 9 de 9 | 3,70 |
| C6 | 8 | 30 | 16 de 16 | 7,15 |
| C7 | 8 | 16 | 4 de 4 | 28,80 |
| C8 | 10 | 8 | 4 de 4 | 6,00 |
| C9 | 10 | 15 | 7 de 7 | 33,10 |

Las mayores esperas de C7 y C9 fueron de 28,80 y 33,10 s. En los registros históricos de [C7](../c7/recorridos.md) y [C9](../c9/recorridos.md) figuraban 38,30 y 33,10 s respectivamente. En C6 y C8 subieron de 6,35 a 7,15 s y de 5,80 a 6 s. Hubo actividad en 25 vías de C4 y 30 de C6, una y dos menos que en los [informes](../c4r/recorridos.md) [previos](../c6/recorridos.md). Son conteos de vehículos generados cerca del observador durante 95 s. El número de calles en las que aparecen depende de cómo transcurre la simulación. Esta prueba conserva los puntos de observación y comprueba el sentido autorizado y la ausencia de solapamiento con aparcados. No demuestra que todos los vehículos salgan de cualquier cola.

## Pruebas que respaldan cada casilla

La selección sirve para repetir los puntos delicados. Una misma ruta puede atravesar varias casillas. Los nombres se corresponden con el [guion](../../../../scripts/viario-d1/recorridos.json) y el [registro completo](recorridos.md). Las dos calidades usan el mismo emplazamiento en cada enlace visual.

| Casilla | Coche | A pie y en los límites | Qué se puede comprobar en la comparación |
|---|---|---|---|
| −9,2 | Mediterrania, HaciaElDesert | Cantera hasta el borde de Mediterrània | [Ensanche y STOP](comparar.html#comba-arranque), [cruce del Desert](comparar.html#desert-cruce), [paso junto a la nave](comparar.html#retorno-cantera) y [extremo de la trinchera](comparar.html#via-oeste) |
| −9,3 | PuenteDelTren, HaciaElDesert y las cuatro maniobras del anexo | Ferroviario, subida y bajada de la escalera y cruce de Z 595 | [Vías](comparar.html#sobre-vias), [entrada al puente](comparar.html#pretil-molino) y [espera en el giro](comparar.html#curva-molino) |
| −8,2 | BajadaAPeral, PeralACurva, Galileo | Rodeo de la nave 3579, fondo de Peral, Galileo y portones | [Acera de las naves](comparar.html#peral-curva), [llegada al taller](comparar.html#acceso-galileo) y [pista](comparar.html#cruce-cantera) |
| −8,3 | MasDeXiva, LasNaves | AndenXiva, acceso a 3690 y prueba de la cancela | [Borde del camino](comparar.html#xiva), [caseta](comparar.html#caseta-xiva) y [límite cerrado](comparar.html#cierre-xiva) |
| −7,2 | Bodolz, DesdeLaPlaza, JutgeGual, HaciaLaFeria e Incorporacion | Bodega, Bodolz, Pista y Cierva | [Curva ante la bodega](comparar.html#bodega), [carril bici](comparar.html#bici-norte) y [cruce de Gual](comparar.html#giro-gual) |
| −7,3 | ACastello, ATarragona, BajoLaVariante, VueltaDelPoligono, SalidaSur y DelRecinto | Bajar y volver al coche en el tablero y en los tres carriles inferiores | [Paso inferior](comparar.html#paso-inferior), [nivel superior](comparar.html#tablero) y [ramal](comparar.html#ramal-barcelona) |
| −6,2 | SobreFarja, Querol, JutgeGual, Bodolz y GiroAlEnlace | Camp, Plaza, Curva, Estadi, Castello, Querol, Palmeras y paso junto a la reserva del BUS | [Curvas de Camp](cruce.md), [paso ciclista](comparar.html#farja-desde-sur), [ambulatorio](comparar.html#ambulatorio) y [reserva](comparar.html#reserva-bus) |
| −6,3 | Polideportivo, HaciaElOvalo y EntradaSur | Lateral, portones de Morales y acceso a la feria | [Taller](comparar.html#portones), [isleta](comparar.html#isleta-recinto) y [pabellón](comparar.html#pabellon) |

El guion `AndenXiva` sigue la pista 694118968 por el lado occidental. Se mide el paso del personaje sobre esa traza. La prueba no acredita un derecho de paso por el recinto ni autoriza a atravesar la cancela de la pista transversal. Para esta última se comprueba que la llegada se detenga en el cerramiento.

## Acera, pasillos y llegadas

- **20 de 20 empalmes reales.** La comprobación general `--pie` registra cero enlaces de acera con el mismo identificador y sección en ambos lados del corte. Los tramos vecinos también usan las aceras del modelo de centro. [La prueba de empalmes](../../../../scripts/viario-d1/empalmes.mjs) exige las nueve parejas y los dos lados sueltos de Querol y Montemolino por su identificador y margen. El personaje atraviesa cada límite desde 6 m antes hasta 6 m después. Son [240 m de marcha](empalmes.csv). El cambio máximo del resalto de la acera fue de 3,1 cm en un paso de 10 cm, sin contar la pendiente del terreno.
- **114.568 muestras del borde** cada 10 cm como máximo. Había 245 contactos con la proyección original de la bodega. Con la corrección condicional quedan cero contactos con el volumen efectivo. [Detalle del frente de Carles Salvador](revision-accesos.md#bodega-y-paseo-de-farja).
- Se encontró hueco para el personaje en las 32.734 secciones de acera de al menos 65 cm que quedan fuera de bocacalles. Se excluyeron 2.261 remates de menos de 65 cm en Peral, Galileo y Querol. En los tres la marcha se dirige al lado opuesto. Se recorrieron 56,74 m, 76,94 m y 91,65 m respectivamente, y otros 62,89 m en el lateral del recinto.
- **2.767,50 m de acera transitable y 23 pasos libres.** En la línea fija de referencia se encontraron [170 puntos ocupados](desvios-acera.csv). Se buscaron y recorrieron [86 rodeos continuos](pasillos.csv) a pie en 227,184 m, con un ajuste puntual máximo de 1,05 m. Ninguna de las 170 muestras quedó sin resolver. La longitud mide tramos rectificados, excluyendo las bocacalles. En el giro de Camp los dos enlaces curvos se verifican por separado y quedan fuera de ese cómputo. El número de puntos ocupados mide interrupciones en la línea a distancia constante del bordillo. Un solo vehículo o banco puede ocupar varios puntos.
- **23 llegadas comerciales** con ruta desde el origen del guion, la más larga de 1.535 m. Para cada comercio se recorrió la continuación a pie desde el último punto GPS (170,76 m entre todos los locales), se comprobó el punto del coche y se hicieron 2 m de marcha y 2 m de regreso junto al acceso. [Origen, destino y distancia final a pie por comercio](aproximaciones.csv).
- Los ensayos de las pistas siguen la malla de grava cada 10 cm en cinco posiciones de borde a borde. También comprueban entrada, ida y vuelta con el personaje por 144,92 m de la cantera, 57,15 m de la transversal y 24,54 m de la curva de Xiva. Se exige el contacto con la cancela en ambos sentidos sin interrumpir el acceso público. Las distancias son longitudes aproximadas de la traza en un sentido.

Se comprueba el paso del personaje con radio de 32 cm y el de cada vehículo con su modelo de conducción. La pendiente, las rampas y el espacio disponible no se han certificado para movilidad reducida. En particular, el itinerario de Montemolino tiene escalones.

## Conducción dentro del juego

La sonda comprueba primero que el programa del juego coincida con el de la compilación. Sobre una copia temporal añade lecturas de los ejes, las suspensiones y la cámara. Rapier está seleccionado en todos los trayectos. El motor usa el cálculo de movimiento habitual y activa la resolución de contactos donde hay obstáculos próximos. Un paso del solucionador no implica un golpe.

| Perfil | Rutas | Distancia (m) | Pasos de física a 60 Hz | Rutas con pasos de contacto | Impactos | Lecturas de rueda | Mayor error de apoyo (mm) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Alta | 100 | 26.448,19 | 308.753 | 68 | 0 | 215.284 | 1,0050 |
| Eco | 100 | 26.448,19 | 308.753 | 68 | 0 | 215.284 | 1,0050 |

Los 100 pares de trayectorias completaron el mismo número de pasos. La diferencia máxima de distancia entre perfiles fue de 0,000 mm. Se comprueba cada rueda al presentar el fotograma y con mayor frecuencia en los vanos. El control mide la separación entre el punto inferior de la rueda dibujada y la superficie que soporta el coche. El máximo desvío del centro respecto a la guía fue de 2,165 m en **Bodolz pinar**. La [comprobación de las esquinas y ruedas](cruce.md) contrasta la trayectoria con el borde de asfalto en el doble giro hacia Camp de Farja.

En cada calidad se comprueban 28 cruces de control, siete recorridos por cuatro modelos. Incluyen el paso sobre el ferrocarril, los dos sentidos del tablero de la N‑340, los desplazamientos por debajo y el puente de Castelló. En los cinco ensayos de bajada y regreso al coche se comprueba la altura de ojos de 1,66 m respecto al piso elegido y el desplazamiento de 0,40 m a pie. El coche se sitúa de nuevo para cada bajada. El recorrido en marcha se registra aparte.

Además del registro de terminal se vuelven a ensayar los 19 puestos y los 13 itinerarios a pie en cada calidad. Se obtienen 83 vías con tráfico, 8,55 s de espera máxima y 665,974 m caminados en cada una. [Mediciones por ruta y perfil](rodadura.csv) · [Trayectos, apoyos, niveles y observaciones](conduccion.json).

### Giro de La Comba

**Qué cambió en la salida de La Comba.** En el ensayo previo a la corrección, la Pinar llegó a separarse 4,12 m de la guía y atravesaba la línea del sentido contrario. El ensanchamiento eliminó la invasión del vehículo guiado. La prueba de continuidad detectó entonces que los coches ambientales se situaban a 2,79 m del eje antes de la ampliación y dejaban solo 0,53 m entre su centro y el borde. Se corrigió a 2,075 m. Al comprobar la parada con esa posición se registraron solo 34 pasos a menos de 0,15 m/s durante la espera. El cálculo de frenado volvía a dar margen para avanzar unos centímetros.

La [prueba de La Comba](../../../../test/viario-d1.test.mjs) exige ahora 42 pasos con velocidad cero y posición fija. La comprobación de anchura de la [prueba común](../../../../test/viario-continuidad.test.mjs) permanece intacta. Se han repetido las comprobaciones completas después de esos cambios.

Se ajustaron la boca, el agarre y la tangente de salida. Se mantuvo la velocidad del guion. En cada paso de Mediterrania se contrastan centro y cuatro esquinas con las caras de asfalto. En el giro se exige además que las cuatro esquinas se mantengan a este lado del eje de la CV. El margen depende de la guía y las dimensiones del modelo. Es una distancia de la simulación.

| Modelo | Comprobaciones de posición por perfil | Pasos en el giro | Margen mínimo al eje (cm) |
|---|---:|---:|---:|
| gt | 13.465 | 519 | 20,2 |
| pinar | 13.525 | 516 | 14,0 |
| cala | 13.625 | 531 | 28,6 |
| serra | 13.470 | 518 | 17,8 |

Las lecturas de ambos perfiles coinciden. El tráfico ensayado al salir del STOP espera al menos 42 pasos de 1/60 s antes de incorporarse. Se probaron las dos salidas y la entrada desde la vía preferente, que queda exenta de la parada.

### Capturas en marcha

| Punto de control | Modelo | Alta | Eco |
|---|---|---|---|
| Puente del tren, hacia las naves | Levante GT | [Ver Alta](rodadura/Alta-PuenteDelTren-gt.webp) | [Ver Eco](rodadura/Eco-PuenteDelTren-gt.webp) |
| Puente del tren, hacia el Desert | Serra | [Ver Alta](rodadura/Alta-HaciaElDesert-serra.webp) | [Ver Eco](rodadura/Eco-HaciaElDesert-serra.webp) |
| N‑340 hacia Castelló | Pinar | [Ver Alta](rodadura/Alta-ACastello-pinar.webp) | [Ver Eco](rodadura/Eco-ACastello-pinar.webp) |
| N‑340 hacia Tarragona | Cala | [Ver Alta](rodadura/Alta-ATarragona-cala.webp) | [Ver Eco](rodadura/Eco-ATarragona-cala.webp) |
| Paso inferior, entrada | Levante GT | [Ver Alta](rodadura/Alta-BajoLaVariante-gt.webp) | [Ver Eco](rodadura/Eco-BajoLaVariante-gt.webp) |
| Paso inferior, salida | Serra | [Ver Alta](rodadura/Alta-VueltaDelPoligono-serra.webp) | [Ver Eco](rodadura/Eco-VueltaDelPoligono-serra.webp) |
| Castelló sobre Farja | Cala | [Ver Alta](rodadura/Alta-SobreFarja-cala.webp) | [Ver Eco](rodadura/Eco-SobreFarja-cala.webp) |

## Comparación gráfica y cadencia

[Comparar 112 vistas](comparar.html) · [Mediciones por emplazamiento](mediciones.csv) · [Poses y distribución de intervalos](comparabilidad.json) · [Control de Galileo](eco-galileo.json)

Hay 224 pares antes y después, 112 en cada calidad. Se mantuvieron el minutero, el ojo, el rumbo, la inclinación y la proyección. La mayor diferencia absoluta de los 32 coeficientes de las dos matrices fue 1.42e-15. Al repetir las 224 capturas de la candidata, los 224 PNG fueron idénticos byte a byte. Cada vista tiene 31 intervalos de presentación. La siguiente tabla reúne los 3.472 valores de cada condición. P95 indica el tiempo bajo el que se situó el 95 % de los intervalos. La tabla del [informe](README.md) calcula las medianas de cada vista por separado.

| Calidad | Versión | Mediana (ms) | P95 (ms) | P99 (ms) | Máximo (ms) | Más de 25 ms |
|---|---|---:|---:|---:|---:|---:|
| Alta | Base | 16,7 | 16,8 | 16,8 | 33,3 | 1 |
| Alta | D1 | 16,7 | 16,8 | 16,8 | 33,3 | 1 |
| Eco | Base | 16,7 | 16,8 | 16,8 | 33,3 | 1 |
| Eco | D1 | 16,7 | 16,8 | 16,8 | 33,3 | 1 |

Entre las tomas de D1 con el intervalo más largo de cada perfil figuran Alta (desert-poniente) y Eco (camino-fib). Estos tiempos incluyen la espera del navegador y la carga del equipo. No aíslan el coste de la GPU ni miden la conducción continua. Las lecturas de memoria de geometría excluyen texturas, navegador y simulación.

### Acceso a Galileo en Eco

En la pasada de `78be045` se registró un intervalo de 216,7 ms en `acceso-galileo`. Se conserva íntegra la serie de esa cámara en el apartado `origen` del [control](eco-galileo.json). Para distinguir ese caso del resultado de `02aa7ef` se midieron diez rondas de cuatro vistas, con el mismo orden y las mismas matrices en ambas compilaciones. En Galileo el mayor intervalo de las diez tomas fue de 16,8 ms en la base y de 16,8 ms en D1. No se ha identificado la causa del intervalo anterior.

| Cámara | Versión | Intervalos | Mediana (ms) | P95 (ms) | Máximo (ms) | Más de 25 ms |
|---|---|---:|---:|---:|---:|---:|
| nave-cinco | Base | 310 | 16,7 | 16,7 | 16,8 | 0 |
| acceso-galileo | Base | 310 | 16,7 | 16,8 | 16,8 | 0 |
| camino-fib | Base | 310 | 16,7 | 16,7 | 133,3 | 1 |
| castello-gual | Base | 310 | 16,7 | 16,8 | 16,8 | 0 |
| nave-cinco | D1 | 310 | 16,7 | 16,8 | 16,8 | 0 |
| acceso-galileo | D1 | 310 | 16,7 | 16,8 | 16,8 | 0 |
| camino-fib | D1 | 310 | 16,7 | 16,7 | 16,8 | 0 |
| castello-gual | D1 | 310 | 16,7 | 16,8 | 16,8 | 0 |

### Segunda medición consecutiva

Al probar la revisión previa de D1 (22367e1) el promedio de carga del sistema a un minuto pasó de 13,25 a 211,25. En Alta hubo 556 intervalos por encima de 25 ms en ese ensayo. Para separar el efecto de la carga se conservó la misma batería de 112 vistas. En la candidata se comparó primero con las referencias originales y, en la siguiente tabla, se ejecutaron ambas compilaciones seguidas sin otras pruebas de esta rama a la vez. Se mantienen los [datos de la primera pasada de la candidata](comparabilidad.json) y los [de la repetición](control-cadencia.json) con las respectivas fechas y huellas.

| Calidad | Versión | Mediana (ms) | P95 (ms) | P99 (ms) | Máximo (ms) | Más de 25 ms |
|---|---|---:|---:|---:|---:|---:|
| Alta | Base | 16,7 | 16,7 | 16,8 | 66,6 | 3 |
| Alta | D1 | 16,7 | 16,8 | 16,8 | 33,4 | 4 |
| Eco | Base | 16,7 | 16,7 | 16,8 | 16,8 | 0 |
| Eco | D1 | 16,7 | 16,7 | 16,8 | 83,3 | 2 |

Los promedios de carga del sistema a un minuto, antes de la base, entre las dos compilaciones y al terminar, fueron de 3,35 · 6,47 · 17,45. Son valores del sistema completo, sin conversión a porcentaje. El recuento de triángulos y la memoria de geometría son mediciones del motor. El tiempo entre fotogramas también depende de la carga del resto del equipo.

### N‑340 y paso inferior en Eco

En la segunda pasada consecutiva apareció un intervalo de 83,3 ms en la vista `nacional`. Se hicieron diez visitas adicionales a esa vista alternando con `paso-inferior`, con la misma cámara en ambas versiones. Las 310 lecturas por punto y versión están en [eco-nacional.json](eco-nacional.json). En estas visitas el máximo de D1 fue de 16,8 ms en las dos vistas. En la base fue de 33,3 ms en la N‑340 y de 283,3 ms bajo la variante. Se han incluido también los máximos aislados en el informe. La causa queda sin atribuir.

## Entradas de la versión jugable

Las [doce salidas para conducir](jugar.html) abren el juego autónomo en partida libre. Los doce enlaces se pasaron por el sistema de viaje del juego, con espacio de 1,35 m al aparecer, aceleración durante 65 pasos, frenada durante 55 y comprobación de contacto en cada paso. Se comprobó a pie la posición de las otras cuatro entradas. En [arranques.csv](arranques.csv) se registran el punto pedido, el identificador de vía resuelto, el rumbo de la salida y el desplazamiento del coche en los dos primeros segundos.

En Galileo, la salida provisional en X = −1299 m exigía girar de inmediato. Al ensayar dos segundos sin maniobrar el coche llegó a tocar el borde. Para la entrada de juego libre se eligió X = −1295 m, ya superado el quiebro. Se mantuvieron el giro en el recorrido de prueba, las coordenadas del callejero y la llegada al taller.

Se abrieron las 16 entradas de la guía tanto en el archivo autónomo, sin conexión, como en la compilación web por la dirección local de este equipo. En cada pareja se alternó el perfil entre las dos ediciones. El [registro de los 32 arranques](entradas.csv) recoge el rótulo, la zona y el perfil efectivo. Se comprobó que la portada se cerraba, que el jugador aparecía en coche o a pie según la entrada, sin daños y en reposo, y que la vista 3D estaba disponible. Los dos nudos de la variante y los accesos del recinto sin nombre en la red muestran el rótulo genérico de Benicàssim al aparecer.

El índice y el comparador se abrieron sin red. En ventana de 1.344 × 910 se comprobaron los 224 pares y las dos resoluciones, también al cambiar la calidad y el punto elegido. En una pantalla táctil emulada de 390 × 844 se usaron las doce fichas de la guía y una muestra de 24 pares del comparador. No se detectaron imágenes sin cargar ni desbordamiento horizontal en estas medidas.

## Cómo repetir la comprobación

Con las dependencias del repositorio, desde la raíz de la copia que se va a probar. Chrome o Chromium compatible con Playwright, WebGL 2 y un directorio de trabajo fuera del paquete. Las sondas solo se instalan en las copias temporales. En la copia de entrega, los commits posteriores a `02aa7ef` solo añaden documentación. Se pueden comprobar las huellas de código y datos en [revision.json](revision.json).

```sh
git rev-parse HEAD
git status --short
npm run check
npm run conduccion
node --test --test-name-pattern=D1 test/viario-continuidad.test.mjs test/viario-d1.test.mjs
node scripts/fidelidad/recorridos.mjs d1 --pie
node scripts/fidelidad/recorridos.mjs d1 --comercios
node scripts/fidelidad/recorridos.mjs d1 --paseo
node scripts/fidelidad/recorridos.mjs d1 --trafico
for lote in c4 c5 c6 c7 c8 c9
do
  node scripts/fidelidad/recorridos.mjs "$lote" --trafico
done
node scripts/fidelidad/recorridos.mjs d1
dir=$(mktemp -d)
DIR="$dir" node scripts/viario-d1/accesos.mjs
DIR="$dir" node scripts/viario-d1/empalmes.mjs
DIR="$dir" node scripts/viario-d1/obstaculos.mjs
node scripts/viario-d1/montemolino.mjs
node scripts/fidelidad/recorridos.mjs d1 --extra
node scripts/fidelidad/recorridos.mjs d1 --extra --ceder=33181252
DIR="$dir/rodadura" node scripts/viario-d1/conduccion.mjs --serie
git rev-parse HEAD
```

La serie de navegador escribe el informe y las vistas de los puntos de control en la carpeta indicada. Omitir `--serie` para una inspección corta de las siete rutas de control y las cinco bajadas y subidas en cada perfil.

## Volver a medir y comparar

La referencia de imagen utiliza una copia separada de `5d29e3a` compilada con las mismas dependencias. Se utilizó en ella la sonda de la candidata, compatible con el ciclo móvil de esa revisión. `BASE` es su ruta absoluta. `MDT` apunta al GeoTIFF del [MDT05](../metodo.md). Los comandos que generan fichas y comparador actualizan solo la documentación de D1. Para conservar la comparación entregada se pueden lanzar desde otra copia del candidato.

```sh
dir=$(mktemp -d)
node scripts/viario-d1/continuidad-abc.mjs "$BASE" > "$dir/continuidad-abc.csv"
cam="$PWD/docs/fidelidad/viario/d1/camaras.json"
sonda="$PWD/scripts/fidelidad/perspectivas.mjs"
(cd "$BASE" && FRAMES="$cam" DIR="$dir/d1-antes" node "$sonda")
FRAMES="$cam" DIR="$dir/d1-despues" BEFORE="$dir/d1-antes" node "$sonda"
MDT="$MDT" FICHA=d1 node scripts/fidelidad/tablas.mjs d1 -9,2 -8,2 -7,2 -6,2 -9,3 -8,3 -7,3 -6,3
python3 scripts/fidelidad/contraste.py d1 "$dir"
```

Para repetir los dos encuadres de la esquina de Marabrasa, usar otro directorio de salida y sustituir el valor de `cam` por el de [las cámaras de cruce](cruce/camaras.json). Esas dos perspectivas son independientes de la generación del comparador.

El directorio de cada fase incluye los PNG de origen y `data.json`. En el repositorio se conservan las imágenes del juego en WebP, las métricas por vista y las cámaras. Las fotos externas sólo se enlazan.
