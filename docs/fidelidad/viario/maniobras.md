# Maniobras, circulación y recorridos guiados

[Volver al lote A](README.md) · [Pruebas y coste](pruebas.md) · [Datos de las maniobras](maniobras.csv) · [Programa de comprobación](../../../scripts/viario-a.mjs)

## Espacio de giro con los cuatro vehículos

Cada celda expresa **metros recorridos / desviación máxima en metros respecto a la trayectoria indicada**. Ensayo con Rapier a 60 pasos por segundo. Se mantiene la colisión del entorno, incluido el estacionamiento inicial. Se aísla el tráfico en movimiento para medir el paso de cada carrocería. Tras situar el vehículo al principio se aplican dirección y pedales. Se exige posición libre con radio 0,85 m a cada paso, sin choque ni daño, y llegada a menos de 0,46 m del final.

Se usa el GPS hasta el destino. En la vuelta de Farcha se pasa expresamente el anillo al trazador de curvas del juego, porque el menor camino entre puntos tan cercanos omitiría la vuelta. La velocidad objetivo general es 6,9 m/s. Se baja a 3,8 en las bocas del aparcamiento de la Corte, 4,09 en Farcha y 4,2 en Joaquín Ibáñez. Es una prueba de espacio y seguimiento. Las fases de semáforo se verifican aparte.

| Maniobra | GT | Pinar | Cala | Serra |
|---|---:|---:|---:|---:|
| Jaume I desde el sur, recto | 124,96 / 0,61 | 125,05 / 0,54 | 124,95 / 0,57 | 125,00 / 0,56 |
| Jaume I desde el norte, recto | 125,45 / 0,18 | 125,54 / 0,19 | 125,45 / 0,21 | 125,46 / 0,17 |
| Jaume I norte → Torre | 120,20 / 0,45 | 120,00 / 0,43 | 120,36 / 0,49 | 120,11 / 0,41 |
| Jaume I sur → Torre | 93,91 / 0,41 | 93,86 / 0,39 | 94,11 / 0,44 | 93,89 / 0,41 |
| Torre → Jaume I sur | 90,19 / 0,40 | 90,09 / 0,37 | 90,24 / 0,42 | 90,08 / 0,39 |
| Torre → Jaume I norte | 114,36 / 0,62 | 114,25 / 0,55 | 114,51 / 0,56 | 114,26 / 0,61 |
| Torre → Torre por el cruce | 90,77 / 0,07 | 90,78 / 0,07 | 90,72 / 0,08 | 90,71 / 0,07 |
| Oceania → Torre | 114,91 / 0,40 | 114,77 / 0,39 | 115,08 / 0,43 | 114,86 / 0,39 |
| Tramuntana → Torre | 119,57 / 0,40 | 119,44 / 0,39 | 119,77 / 0,44 | 119,58 / 0,40 |
| Torre → Tirant | 112,58 / 0,44 | 112,52 / 0,41 | 112,84 / 0,44 | 112,51 / 0,40 |
| Torre → Mossén Elíes | 126,62 / 0,42 | 126,40 / 0,40 | 126,98 / 0,48 | 126,53 / 0,41 |
| Mossén Elíes → Moll | 139,05 / 0,74 | 139,15 / 0,73 | 139,08 / 0,75 | 139,14 / 0,72 |
| Moll → glorieta | 130,91 / 0,50 | 130,86 / 0,48 | 130,90 / 0,52 | 130,84 / 0,49 |
| Plaza → glorieta | 146,57 / 0,43 | 146,48 / 0,42 | 146,56 / 0,45 | 146,58 / 0,43 |
| Peris → plaza | 117,45 / 0,18 | 117,46 / 0,14 | 117,46 / 0,14 | 117,35 / 0,17 |
| Plaza → Peris | 116,75 / 0,11 | 116,65 / 0,10 | 116,65 / 0,10 | 116,66 / 0,10 |
| Estació → Querol | 149,00 / 0,08 | 148,98 / 0,08 | 148,95 / 0,08 | 148,97 / 0,08 |
| Sant Tomàs al sur | 318,68 / 0,18 | 318,63 / 0,22 | 318,66 / 0,24 | 318,68 / 0,20 |
| Sant Tomàs al norte | 315,40 / 0,19 | 315,43 / 0,38 | 315,32 / 0,21 | 315,41 / 0,38 |
| Sant Tomàs → Font | 133,34 / 0,41 | 133,14 / 0,40 | 133,60 / 0,44 | 133,30 / 0,41 |
| Oliver → Sant Tomàs | 160,56 / 0,45 | 160,43 / 0,42 | 160,75 / 0,49 | 160,51 / 0,40 |
| Rafael Gil → la Corte | 121,17 / 0,40 | 121,09 / 0,38 | 121,34 / 0,44 | 121,12 / 0,39 |
| Aparcamiento de la Corte, entrar | 68,74 / 0,44 | 68,63 / 0,46 | 68,87 / 0,46 | 68,68 / 0,44 |
| Aparcamiento de la Corte, salir | 59,23 / 0,43 | 59,18 / 0,47 | 59,32 / 0,44 | 59,19 / 0,46 |
| La Corte sin girar | 166,98 / 0,08 | 167,00 / 0,08 | 167,01 / 0,10 | 166,93 / 0,08 |
| Vuelta en la rotonda de Farcha | 75,57 / 0,41 | 76,01 / 0,43 | 75,65 / 0,41 | 75,57 / 0,40 |
| Entrada a Joaquín Ibáñez | 109,59 / 0,39 | 109,51 / 0,38 | 109,71 / 0,41 | 109,59 / 0,39 |
| Salida de Joaquín Ibáñez | 107,67 / 0,46 | 107,46 / 0,41 | 107,94 / 0,47 | 107,60 / 0,41 |

**112 de 112 llegadas**, 14 680,9 m acumulados sumando las distancias redondeadas. El mayor desvío, 0,75 m, se produjo con el Cala entre Mossén Elíes y el Moll. La desviación se mide respecto a la guía de Brisa. La exactitud geográfica se juzga con las [fuentes](fuentes.md).

## Quince observaciones de tráfico en juego libre

Cada observación dura 95 s simulados en pasos de 0,05 s. El coche del jugador queda a más de 240 m para no taponar el entorno. Las cifras indican actores distintos observados a lo largo de cada ventana. Se cuentan coches en A con velocidad superior a 0,4 m/s y peatones que han recorrido más de 1,8 m en la simulación activa. Las ventanas se solapan y el número de actores no es un aforo municipal. La última columna es el máximo del contador de espera de los coches, en segundos.

| Entorno | Observador X / Z | Coches | Peatones | Espera máx. |
|---|---|---:|---:|---:|
| Sant Tomàs al norte | -964,03 / -275,43 | 26 | 28 | 7,90 |
| Dolors | -1055,43 / -105,28 | 11 | 26 | 0,05 |
| Sant Tomàs al sur | -993,59 / -54,44 | 32 | 25 | 1,35 |
| Plaça de l’Estació | -827,90 / -126,35 | 37 | 26 | 5,50 |
| Peris | -825,15 / -47,26 | 39 | 25 | 6,50 |
| Mossén Elíes hacia el pabellón | -735,39 / -84,36 | 31 | 25 | 7,95 |
| Polideportivo | -636,28 / -79,75 | 36 | 26 | 8,45 |
| Tramuntana | -548,61 / -66,95 | 31 | 25 | 15,55 |
| Jaume I | -449,45 / -52,15 | 29 | 25 | 20,50 |
| Torre, tramo bajo | -337,30 / -63,92 | 32 | 25 | 24,15 |
| La Corte junto al paso | -176,77 / -42,41 | 42 | 26 | 2,50 |
| La Corte al norte | -173,84 / -126,40 | 31 | 25 | 2,50 |
| Alameda y paseo | -40,00 / -51,00 | 74 | 26 | 2,70 |
| Ferrandis y Farcha | -63,50 / 160,80 | 35 | 29 | 7,25 |
| Tarima y playa | 7,00 / 62,00 | 16 | 26 | 6,65 |

Se observó tráfico en **40 vías** y una travesía completa en cada uno de los **29 pasos**. En cada paso de simulación se verificó que el tráfico observado no usara un enlace de destino restringido ni circulara a contramano por un enlace de sentido único. Cada medio segundo se comprobó la ausencia de solapamiento con los nuevos aparcados. Hubo 14 detenciones ante semáforo y se observó reanudar la marcha a 13 de esos vehículos. La reanudación restante se comprobó al prolongar la observación.

### Seguimiento del último vehículo de Jaume I

Con el observador en −449,45 / −52,15, el coche de la vía 224867485 se detuvo frente al semáforo en −442,90 / −75,20 a los 92,25 s. Quedaban solo 2,75 s de ventana. Para comprobar si podía salir se repitió la observación con la misma semilla de tráfico (115). Al cerrar la ventana se mantuvo la referencia al vehículo detenido y se siguió avanzando a 0,05 s por paso, sin mover al jugador ni cambiar el semáforo.

A los **118,05 s** la luz de Torre estaba verde, el mismo vehículo seguía activo, el semáforo había dejado de limitar su marcha y su velocidad alcanzaba **1,21 m/s**. Cumplió el mismo umbral de reanudación que los otros trece. La tabla y la salida ordinaria de `--trafico` se mantienen en 95 s por ventana para hacer comparables las esperas.

## Recorridos completos con fases de salida diferentes

Se usa el mismo controlador de la ruta del juego, con Rapier y pasos de 1/60 s. La última columna muestra la fase **para los coches** en el momento en que el personaje se adentra en la avenida o el vehículo entra al cruce desde Torre Sant Vicent. Las esperas registradas son las del controlador guiado.

| Recorrido | Tiempo s | Distancia m | Desvío máx. m | Espera s | Semáforo |
|---|---:|---:|---:|---:|---|
| Corte → Estació · GT | 90,38 | 683,28 | 0,41 | 0,00 | Verde |
| Corte → Estació · Pinar | 105,12 | 683,12 | 0,39 | 12,97 | Verde |
| Corte → Estació · Serra | 115,82 | 683,22 | 0,40 | 24,20 | Verde |
| Corte → Estació · Cala | 121,87 | 683,55 | 0,44 | 30,02 | Verde |
| Centro → mar · andando | 577,17 | 1 793,03 | 0,18 | 32,23 | Rojo |
| Centro → mar · corriendo | 281,22 | 1 793,03 | 0,17 | 23,28 | Rojo |

Llegaron los seis sin daño. Durante los dos recorridos a pie se comprobó que la posición fuese transitable en cada paso. En las pruebas de integración se recorren también la variante habitual y la de terrazas con pausa, reanudación y control de desplazamiento entre fotogramas. Los informes de [la partida real en navegador](pruebas.md) son independientes de estos tiempos simulados.
