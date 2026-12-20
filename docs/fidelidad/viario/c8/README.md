# Viario C8 · Sanchis Guarner, Vistabella y el paseo de Villa Elisa

[Comparar en el juego](comparar.html) · [Fotos de calle y encuadres](calle.md) · [Recorridos](recorridos.md) · [Cómo leer las mediciones](../metodo.md) · [Mapa de las 167 casillas](../../alcance.png)

La referencia anterior corresponde a `8f9a39f`, con C7 y sus ajustes de paso peatonal. Para los encuadres ampliados se reconstruyó `425f7a9` y se verificó la misma huella SHA-256 de la compilación. Hay 10 ejes con sección propia en C8, unos 1051 m dentro de la selección, 4 pasos, 89 plazas estimadas con 51 coches y 102 elementos colocados. [Secciones](secciones.csv) y [posiciones](mobiliario.csv).

## Casillas

| Casilla | Alcance | Eje (m) | Pasos | Plazas | Coches | Accesos | Sin sección (m) | Red a pie (m) | Vistas del juego |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| `-4,-9` | sin calzada | 0 | 0 | 0 | 0 | 0 | 0 | 882 | huerta-poniente, margen, monte, via-sur |
| `-3,-9` | sección | 513 | 1 | 57 | 35 | 9 | 0 | 480 | via-verde, cruce-via, paralelo, via-norte, juan-carlos, juan-curva, fondo-norte, holanda, holanda-alger, pasaje, dinamarca, suecia, alger, alger-curva, alger-final, guarner, guarner-sur, cuneta |
| `-2,-9` | sección | 336 | 3 | 32 | 16 | 6 | 0 | 124 | vistabella, tapia-sur, tapia-norte, entrada, guarner-medio, guarner-vistabella, guarner-barcelona, paso-av, guarner-avenida, servicio |
| `-1,-9` | sección | 202 | 0 | 0 | 0 | 0 | 0 | 687 | av-villas, avenida-norte, av-voramar, callejon, paso-estrecho, pilar-coloma, al-mar, palmeras, acceso-voramar, murete, mirador, bajada, villa-elisa, pasarela-norte, pasarela-sur, bancos |
| `0,-9` | sin calzada | 0 | 0 | 0 | 0 | 0 | 0 | 0 | arena |

[Inventario por celda](casillas.csv). Los metros se redondean por casilla. La columna de red a pie incluye los caminos de partida. «Parcial» se mantiene cuando quedan vías rodadas sin sección, incluidos los servicios privados. «Sin calzada» describe la red rodada de la selección.

## Lectura del lugar y decisiones

El [plano de Turismo](https://turismo.benicassim.es/wp-content/uploads/2024/04/guia_servicios_beni_2020.pdf#page=12) sitúa las calles. La [ficha de Voramar](https://turismo.benicassim.es/playas/playa-voramar/) y el [folleto municipal de la Vía Verde](https://turismo.benicassim.es/wp-content/uploads/2024/04/folleto_via_verde_castellano.pdf#page=1) ayudan a identificar los itinerarios. Las anchuras de proyecto se estiman con el PNOA, las huellas y las vistas de calle. Las coordenadas con decimales sirven para repetir el dibujo en Brisa. La precisión de las referencias es menor.

- **Holanda, Dinamarca y Suècia.** En V1–6 se distinguen los bordillos, vados y giros prohibidos. La ortofoto de 2024 permite ver aparcamiento que no se aprecia en la toma antigua de Holanda. Los coches aparcados ocupan el mismo lado de las dos primeras calles, con el eje de marcha separado alrededor de 0,85–0,97 m de la polilínea original. Se mantiene el ancho de C7 en los tres empalmes. Suècia llega sin una hilera añadida a la última recta.
- **L’Alger y Vistabella.** En el tramo de 3,02 m de circulación única el cordón cambia de lado al pasar Suècia, con una transición antes de los primeros coches. La tapia de bloque y malla que se aprecia en V7 y V8 corta Vistabella a la altura de `−317,50, −1471,30`. A ambos lados llegan ramales locales de 3,95 m. La barrera física ocupa 6,33 m por 0,24 m. El GPS rodea la manzana, con unos 462 m en un sentido y 707 m en el otro entre las dos posiciones del ensayo.
- **Curva de la Vía Verde.** La cartografía de partida cambia de nombre en la curva. El [documento municipal](https://ayto.benicassim.es/wp-content/uploads/2023/11/PLE-EXTRAORDINARI-26-06-2023.pdf#page=149) y las panorámicas identifican la prolongación por Sanchis Guarner. Se mantiene el identificador de Juan Carlos I. En V9–13 y V29–33 aparecen el cierre, el cebreado, los resaltes bajos entre dos líneas blancas, el carril bici, la senda de grava y la boca de drenaje. Se modelan dos carriles de 2,82 m en el giro de radio estimado 10,34 m. La pista de 2,55 m mantiene su rasante al pie del talud y continúa más allá de la valla. Los cortes de la pista ya se unen sobre la bisectriz para que no asome tierra entre tramos. En `-4,-9` se prolongan los caminos. La vegetación baja del terraplén se aproxima por manchas.
- **Guarner y cruce con Barcelona.** Los dos cordones dejan hueco a los chaflanes, vados, contenedores y pasos. Se reproducen las interrupciones del aparcamiento, los avances de loseta, los bolardos de piedra y la línea de detención del STOP vista en V14–18. El tráfico cumple el STOP solo al salir del ramal y espera por detrás de la marca hasta poder entrar. Los cuatro pasos comunican ambos lados a cota rebajada. En V19–23 se apoyan las franjas rojizas, los plátanos, las farolas, las discontinuas y el rebaje de 4,89 m frente al acceso del 105.
- **Pilar Coloma y Voramar.** El pasaje de servicio de V24 termina en el borde de la losa. En V25–28 y la ortofoto se apoyan los dos ensanches con bancos, los alcorques y las cinco palmeras del lado de la arena, la curva del mirador, las alas y los tres escalones de la bajada de Villa Elisa. Las aperturas de las dos pasarelas de madera se sitúan en Z −1488,67 y −1578,16 en lugar de alinearlas con las puertas. La pasarela norte se recorre hasta `22, −1578,16` y la sur hasta `24, −1488,67`, en la casilla de playa `0,-9`. El perfil de la plaza continúa en C7 hasta enlazar en Baladres. Se comprueba también con la cámara `encuentro`, fuera de las cinco casillas nuevas.

## Encuentros y límites

Se comprobaron los 355 tramos de los cierres de jardín por posición, anchura, longitud, orden y tipo respecto a la base. Se conservan todos. La salida hacia el mar mantiene libres los accesos del paseo. La toma de Veleros de Voramar necesitaba unos dos metros de margen adicional en la prolongación junto a la arena. Se acota allí el ancho del ensanche, sin mover el punto de viaje, la cámara ni el edificio. Las alturas de peldaño y la posición longitudinal exacta de cada banco son estimaciones. Se conserva el acceso de madera alternativo a la arena.

En el primer control de Barcelona se detectó una penetración de 0,36 m en la huella entre `−162,91, −1535,14` y `−160,67, −1538,45`. El borde trasero de acera se recoge hasta 5,81 m al eje en ese frente. No queda contacto con huella de edificio en el barrido. Sí quedan diferencias con perímetros de parcela. Conviene comprobar especialmente el comienzo de Juan Carlos I y el pasaje 525637952, donde el polígono llega hasta el eje, el cordón de l’Alger y el final de Vistabella. [Lindes](lindes.csv) indica posición, intervalo y penetración máxima de cada caso. [Accesos](accesos.csv) contiene las 15 puertas del modelo en Guarner, cinco de ellas con rebaje de 2,80 m. El resto de bocas de parcela sin posición de puerta confirmada se mantienen sin asignación.

[Perfiles del terraplén](talud.csv) reúne 162 muestras en nueve transectos. S avanza desde la valla y D es positivo hacia la ladera. La diferencia de 2–3 m a unos 16 m del eje motivó la corrección del relieve junto a la antigua vía. La cota absoluta de juego es menor que la del MDT05 y se conserva la de las fincas. La calzada de Juan Carlos I sube un 1,58 % donde el MDT da extremos de la misma cota entera. En Guarner se obtiene −1,22 % frente a −2,12 %. Quedan pendientes de levantamiento el fondo del desagüe, la rasante exacta de la rampa y la transición de los dos caminos de la antigua explanación.

[Puertas y cotas](accesos.csv) · [Contactos con parcelas y huellas](lindes.csv) · [Pendientes y control con el MDT05](cotas.csv) · [Pasadas del PNOA](../ortofotos.md).

## Comprobación jugable

72 recorridos con cuatro modelos, 10905.62 m en total. 1008.1 m caminados con el personaje. 8 vías con tráfico. 4 de 4 pasos cruzados por peatones. La espera máxima registrada entre 10 observaciones es de 5.8 s. [Itinerarios, velocidades y puntos de observación](../../../../scripts/viario-c8/recorridos.json).

La prueba inicial descubrió dos contactos con el Pinar, en la salida de Holanda y junto al poste de STOP en Guarner. Se corrigieron la tangencia del giro, la primera reserva y la posición de la señal. Un vehículo esperaba dentro de la embocadura de Barcelona y un peatón retrocedía sobre la calzada después de la curva. Se ajustaron la espera de prioridad y los dos puntos seguros del cruce. Las esperas máximas llegaron a 83,25 s antes de estas correcciones. El ensayo final incluye los 72 recorridos completos y una repetición de los 16 que alcanzan el tramo norte de la avenida tras ajustar la acera. Se conserva el último resultado por modelo y trayecto, todos sin roces ni daños.

Superadas 85 pruebas de continuidad, Voramar, C4, Pinarlandia, centro y Villas. El barrido de aceras informa por separado de las muestras con paso reducido por mobiliario o coches y de la continuidad en diez enlaces. Se recorrieron nueve itinerarios a pie, incluidas las dos sendas, el mirador y la escalera. No hay un destino comercial de la guía del juego con entrada en estas cinco casillas.

## Coste en las mismas cámaras

| Perfil | Fase | Vistas | Llamadas | Triángulos | Geometría (MiB) | Mediana (ms) | P95 (ms) | Libres a pie |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Alta | antes | 50 | 297 | 1072562.5 | 146.88 | 16.7 | 16.7 | 50 |
| Alta | después | 50 | 306.5 | 1199076 | 149.43 | 16.7 | 16.75 | 50 |
| Eco | antes | 50 | 141.5 | 707387.5 | 137.19 | 16.7 | 16.7 | 50 |
| Eco | después | 50 | 149.5 | 746951.5 | 139.6 | 16.7 | 16.7 | 50 |

Medianas entre vistas, incluida la de sus percentiles 95. Muestras breves con cámara fija a 1280 × 720 en Alta y 844 × 390 en Eco táctil. La carga del equipo varió entre tomas. [Mediciones](mediciones.csv) · [Matrices, hora, proyección y fotogramas](lecturas.json) · [Cámaras](camaras.json).

Las cinco pruebas específicas de `test/viario-voramar.test.mjs` contrastan el cierre de Vistabella y sus alternativas, la curva y el desnivel transversal, el STOP y los rebajes, las trayectorias por Holanda y la separación entre pasaje, escalera y madera. En `test/villas.test.mjs` se comprueban por separado las 101 palmeras anteriores del recorrido y las cinco nuevas con sus posiciones.

## Revisión conjunta al cerrar C

En l’Alger y Dinamarca se dejan libres las llegadas a los tres viajes de las fachadas. Los puntos fijos `−354,64, −1455,59`, `−386, −1458,55` y `−472,233, −1449,839` quedaban bajo coches. Las reservas son una medida de compatibilidad con los viajes, sin pintura inventada en el suelo. Se conservan las cámaras y las vistas de partida. Las capturas posteriores y el inventario se han vuelto a obtener con C9 activo. Los recorridos corresponden al ensayo del sublote.
