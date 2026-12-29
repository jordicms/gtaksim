# Móvil: qué frenaba el juego y cuánto se ha ganado

En el móvil imitado, lo que frena es el procesador: bajar puntos casi no ayudaba. En el iPhone real está por confirmar; lo dirá el medidor. Se ha quitado trabajo que no se veía, y las fotos de antes y después salen iguales.

## Antes y después

Perfil de móvil con el procesador frenado, seis segundos en marcha por sitio. «Antes» es el juego de partida con el medidor puesto (`155d0ec5`).

Freno 4, parecido al del iPhone medido. Mediana de cinco vueltas alternadas, tres de ellas con el ordenador tranquilo:

| | Imágenes por segundo | Trabajo por imagen | Imágenes lentas (peor 5 %) |
|---|---|---|---|
| Sant Tomàs | 59 → 60 | 13,0 → 10,7 ms | 26 → 22 ms |
| Castelló | 59 → 60 | 12,6 → 9,6 ms | 26 → 22 ms |
| Ferrandis | 56 → 60 | 13,5 → 8,1 ms | 29 → 20 ms |
| Playa | 59 → 60 | 12,8 → 9,1 ms | 28 → 21 ms |
| Urbanización | 60 → 60 | 8,6 → 5,9 ms | 24 → 20 ms |

Freno 6, un teléfono más lento. Mediana de tres vueltas alternadas:

| | Imágenes por segundo | Trabajo por imagen | Imágenes lentas (peor 5 %) |
|---|---|---|---|
| Sant Tomàs | 42 → 54 | 22,4 → 17,6 ms | 36 → 27 ms |
| Castelló | 46 → 57 | 20,4 → 15,6 ms | 36 → 25 ms |
| Ferrandis | 38 → 56 | 24,8 → 14,1 ms | 47 → 25 ms |
| Playa | 43 → 58 | 22,0 → 14,2 ms | 41 → 22 ms |
| Urbanización | 59 → 60 | 13,3 → 9,5 ms | 28 → 21 ms |

| Memoria en la gráfica | Antes | Después |
|---|---|---|
| Al empezar | 268 MB | 242 MB |
| Tras un paseo por diez sitios | 369 MB, y seguía ahí | 280 MB a los 45 s |

## En el sitio del iPhone

El informe real (24 de diciembre) da unas 47 imágenes por segundo cerca de (-528,-167), también parado. Aquí, mismo sitio y misma página de 573×1033, con el procesador frenado. Son parejas sueltas, no medianas:

| | Carga del ordenador | Parado, trabajo por imagen | En marcha, trabajo por imagen | Imágenes por segundo, parado / en marcha |
|---|---|---|---|---|
| Freno 4 | tranquilo | 11,7 → 9,9 ms | 13,8 → 6,7 ms | 60 → 59 / 60 → 60 |
| Freno 4 | muy cargado | 16,7 → 12,6 ms | 17,2 → 12,7 ms | 44 → 54 / 46 → 54 |
| Freno 6 | cargado | 29,1 → 16,9 ms | 16,7 → 12,8 ms | 30 → 42 / 45 → 49 |

Con el ordenador tranquilo, parado, se pintan 645×1162 puntos en vez de 859×1549: un 44 % menos.

## Qué se ha hecho

- **Medidor.** `?diagnostico=1` dice en qué se va cada imagen y lleva un botón «Copiar».
- **Reglas del juego.** Solo se miran los coches aparcados cercanos, y nadie se coloca dos veces.
- **Órdenes a la gráfica.** Las luces apagadas, lo escondido y los lotes vacíos ya no se mandan.
- **Montaje.** Las casas, el suelo y los locales se montan a trozos de 4 ms como mucho.
- **Alivio por pasos.** Si el teléfono no llega a 50 imágenes, baja poco a poco la gente y los coches de lejos, la distancia, las cosas menudas y el minimapa. Vuelve solo cuando sobra.
- **Nitidez.** Sube solo si va a 60 imágenes y nada se está aligerando, y vuelve atrás si al subir pierde fluidez. Los puntos se cuentan sobre la pantalla real: con la página de Safari al 75 % se pintaban 1,78 veces más.
- **Memoria.** Lo que lleva 45 s sin verse sale de la gráfica. La lámina de escaparates lejanos es más pequeña.
- **Listas de lo que no se ve.** Dieciséis calles nuevas, y rehechas las quince de antes. En ordenador, las llamadas de dibujo de las nuevas bajan a menos de la mitad en casi todas. Il·lustració ya está por debajo de 1 ms (0,7–0,8).

## Listas de lo que no se ve, por tandas

`oculto.mjs calle,calle…` (también `faltan` y `todas`) hace varias en el mismo navegador: primero en ordenador y luego en móvil. Antes, un navegador por calle y por vuelta.

| | Antes | Ahora |
|---|---|---|
| Dos vueltas de la misma calle en ordenador | varían de 0,3 a 2,5 %, según la carga | de 0,02 a 0,6 % |
| Calle corta (unas 60 casillas), con las dos vueltas | sin medir con poca carga | 1,5 a 2,5 min |
| Por casilla, con las dos vueltas | sin medir | 1,75 s |

En móvil mira cada casilla también con los locales nuevos quitados. Un local que no cabe conserva su dibujo antiguo, y una lista hecha solo con los nuevos lo escondía: faltaban dos escaparates en Església. Sin faltas en Església, Sarthou baix, Ajuntament y Segarra.

### Cuándo caducan

Al dar acabado a una calle cambian los árboles, las tapas y las aceras de alrededor, y las listas de sus vecinas dejan de reconocerlos: se dibujan aunque queden detrás de las casas. En Sant Tomàs eran 129 dibujos más por cuadro en móvil. `caducas.mjs` dice qué parte de lo montado no conoce cada lista: del 6 al 9 % recién hecha, y del 20 al 78 % en las 107 anteriores al 26 de diciembre por la tarde.

Rehechas las 17 de más paso, Castelló dibuja en móvil 130 piezas, como la versión publicada (`cf5a4a10`), y Sant Tomàs baja de 307 a unas 200. En marcha y a 60, las dos versiones pierden los mismos cuadros desde el segundo 15 (`marcha.mjs`). Quedan por rehacer unas 100 listas; las calles que aún no tienen se hacen detrás.

### En un solo archivo

La compilación (`scripts/listas.mjs`) saca las listas del programa y las junta en un archivo aparte. El juego lo pide con el primer cuadro; hasta que llega, o si no llega, lo dibuja todo. Los `vista.js` siguen en cada calle y las fichas no cambian.

| Con 136 calles | Dentro del programa | Aparte |
|---|---|---|
| Listas, comprimidas | 1.490 KB | 540 KB |
| Página web, comprimida | 7,0 MB | 5,4 MB |
| Leerlas en móvil, a freno 4 | unos 200 ms, al arrancar | 20 ms, ya en marcha |

Dicen lo mismo casilla por casilla (`test/listas.test.mjs`). Donde se pisan dos calles manda la primera, igual que antes. `faltas.mjs` se para con un error si la lista no ha llegado.

## Montar las calles sin pasarse del cuadro

Con 48 calles registradas no se notaba; con 491, sí. Al arrancar o al llegar de un viaje, con el procesador frenado cuatro veces, el juego iba a unos 20 cuadros por segundo durante diez segundos, y para aguantar bajaba la resolución a la mitad. Eran dos cosas:

- Búsquedas que miraban la ciudad entera por cada losa, cada calle o cada punto: ahora van por casillas y por cajas, con el mismo resultado.
- Cada parte (calles, fachadas, tiendas y mapas del suelo) gastaba su tiempo en el mismo cuadro. Ahora trabaja una por cuadro (`turnos`, en `piloto/obra.js`). Las fachadas próximas van un cuadro sí y otro no mientras falten.

- Las fachadas de todos los sectores cargados se apuntaban y se buscaban al llegar, a cientos de metros. Ahora esperan a que uno se acerque: 180 m en móvil y 358 en ordenador. A 80 km/h por Ferrandis cada una aparece a los mismos metros.
- El tiempo de esos turnos sale de lo que sobra del cuadro, con un mínimo de 2 ms, o de 4 si falta algo cerca. Un paso que se pasa lo compensan los cuadros siguientes.

La resolución no sube mientras lo que se monta haga perder uno de cada diez cuadros. Si aun así falla con cosas a medio montar, se vuelve a probar a los dos segundos, y no al minuto.

Móvil frenado ×4, lo publicado (48 calles) y ahora (491), dos pasadas de cada uno:

| | Castelló | Sant Tomàs |
|---|---|---|
| Perdidos en 75 s | 84 y 78 → 66 y 67 | 107 y 96 → 91 y 91 |
| Primeros 15 s | 79 y 76 → 46 y 49 | 88 y 81 → 57 y 58 |
| Del 15 al 75, de 3.600 | 5 y 2 → 20 y 18 | 19 y 15 → 34 y 33 |
| Llega a 682 de ancho (segundo) | 22 y 22 → 22 y 22 | 23 y 21 → 25 y 25 |

El montaje dura más, así que pasado el segundo 15 se pierden más cuadros, aunque en total sean menos. `scripts/acabado/pareja.mjs` no enseña nada de esto: mide con todo ya montado, sin alivio y con la nitidez fija.

Esos cuadros eran de trabajos que no se podían cortar. Ahora van por pasos: las losas del mapa del suelo (de 25 a 6 ms el paso más largo), leer el dibujo de una tienda (en Castelló había dos de 25 y 50 ms), buscar lo que tapa cada tienda, y las aceras y el mobiliario al entrar en una calle. Dos cosas más se hacían para nada:

- En una calle llena se levantaban tiendas enteras para ver que no cabían. Ahora se mira antes: en la prueba, de 54 intentos a ninguno.
- Al volver por la misma calle se repetían las losas del suelo. Se recuerdan las 400 últimas en móvil (1 MB) y las 160 últimas en ordenador (2,6 MB).

Móvil ×4, cuadros perdidos del segundo 15 al 75, tres pasadas alternadas:

| | Antes | Ahora |
|---|---|---|
| Sant Tomàs | 38, 37 y 44 | 10, 18 y 12 |
| Castelló | 115, 22 y 28 | 57, 26 y 14 |

La primera pasada de Castelló salió con el ordenador cargado en las dos versiones. El recorrido va y viene por los mismos 60 m, así que lo de las losas ayuda aquí más que en un paseo de ida.

Repetido con el Mac libre y enchufado (carga de 3 a 4), tres pasadas alternadas, móvil ×4. Sant Tomàs es ahora un paseo de 500 m solo de ida:

| Cuadros perdidos del segundo 15 al 75 | Antes | Ahora |
|---|---|---|
| Sant Tomàs, solo de ida | 46, 95 y 69 | 48, 33 y 47 |
| Castelló, ida y vuelta | 37, 27 y 31 | 18, 15 y 18 |

Con más de 3.500 cuadros por pasada, se pierde el 1 %. En el paseo de ida la primera pasada sale igual en las dos versiones.

Se probó a pintar una sola vez en el mapa del suelo la calzada que comparten varias calles: 3,21 → 3,11 ms por losa y miles de valores distintos. No compensa.

## Al llegar de un viaje

El velo tenía un tope de 2,5 s y, con el ordenador cargado o el móvil frenado, se levantaba con casas sin acabar: antes de montar la primera se apuntaban y se buscaban todas las que hay a 240 m. Ahora el orden es otro:

1. Las casas y tiendas que están al lado, mire donde mire la cámara.
2. Lo que entra en la pantalla. Con eso se levanta el velo.
3. Lo demás, ya jugando y deprisa, empezando por donde se mira.

Si falta algo de lo primero, el velo espera hasta 4 s en vez de 2,5. Casas sin acabar que entran en la pantalla al dar media vuelta nada más levantarse, la peor pasada de cada sitio. No se descuentan las que tapan otras casas:

| | A menos de 60 m | Más lejos | Duración del velo |
|---|---|---|---|
| Ordenador, Castelló | 44 → 0 | 200 → 1 | 2,5 y 2,6 → 2,4 y 2,3 s |
| Ordenador, Sant Tomàs | 9 → 0 | 219 → 9 | 2,6 y 1,4 → 2,5 y 2,0 s |
| Ordenador, Heliòpolis | 0 → 0 | 0 → 0 | 1,6 y 1,6 → 1,6 y 1,8 s |
| Móvil ×4, Castelló | 59 → 0 | 13 → 0 | 2,6, 2,6 y 2,6 → 3,0, 3,0 y 3,7 s |
| Móvil ×4, Sant Tomàs | 46 → 0 | 4 → 3 | 2,6, 2,5 y 2,6 → 3,2, 2,8 y 4,1 s |
| Móvil ×4, Heliòpolis | 10 → 0 | 0 → 0 | 2,6, 2,5 y 2,6 → 2,8, 2,7 y 2,6 s |

Medido con otros trabajos en el ordenador, de 5 a 12 de carga, alternando las dos versiones. Las últimas pasadas de Sant Tomàs y todas las de Heliòpolis en ordenador salieron con menos carga: ahí la versión anterior también llegaba a tiempo y el velo no se acorta.

### Los primeros segundos en ordenador

La vista de la calle que reflejan coches y escaparates se rehace cada pocos metros. Cada sector nuevo trae materiales que ahí no se habían dibujado, y el juego se paraba a preparar su sombreador. Ahora se piden antes y, mientras llegan, los cristales siguen con la última vista completa. En cuatro sitios, 25 s en cada uno: de 9 paradas (149 ms en total, la peor de 28) a 2 (18 ms). Contado con el ordenador cargado y a batería: el número vale; los milisegundos son orientativos.

Quedan las de la sombra (entre 25 y 29 en esos cuatro sitios, de 3 a 26 ms cada una): se estrenan al salir por primera vez un árbol, un seto o una fachada que da sombra.

Con el Mac libre y enchufado, dos pasadas por versión y 15 s jugando después del velo:

| | Velo en `4a16a943` | Velo ahora | Cuadros perdidos con velo | Perdidos ya jugando |
|---|---|---|---|---|
| Castelló | 1,16 y 1,14 s | 1,03 y 1,04 s | 13 → 5 | 0 y 1 → 1 y 0 |
| Heliòpolis | 1,35 y 1,37 s | 1,26 y 1,27 s | 22 → 7 | 0 y 0 → 0 y 1 |
| Sant Tomàs | 1,35 y 1,34 s | 0,96 y 1,20 s | 20 → 6 | 0 y 0 → 0 y 0 |

Ya jugando no se pierde casi nada en ninguna versión, así que lo de los sombreadores no se nota en un ordenador descargado. El 1 % de cuadros más lentos sube de 8–13 a 12–14 ms de juego, por debajo de los 16,7 que hay.

## Trazado hecho al compilar

Al abrir, el juego traza calles, aceras, plazas y mobiliario de todo el municipio. Casi todo ese tiempo son preguntas de sí o no: si cabe un coche, si pasa un peatón, si una farola estorba. Ahora las contesta la compilación (`scripts/trazado.mjs`) y el juego las lee:

- 224.156 respuestas, una por bit, y las listas cortas que cuestan de calcular (bocas de calle, carriles arrimados). En total 51 KB más de descarga, y lo mismo dentro de `Brisa.html`.
- Las coordenadas se rehacen al abrir, con todos sus decimales. El trazado entero (4,58 millones de datos) tiene la misma huella antes, al grabar y al leer.
- La cinta se rehace en cada compilación: no hay ningún archivo guardado que se quede viejo. El juego comprueba la cuenta y los sitios de las preguntas y, si no cuadran, avisa en la consola y calcula todo como antes. También si el archivo no llega.
- Trazar (`survey` y `simulation`, en Node y con el Mac libre) pasa de 2,65 s a entre 0,55 y 0,62 s.
- Hasta poder jugar, una sola pasada con el Mac muy cargado: ordenador 22,9 → 15,0 s; móvil ×4, 75 → 55 s. La memoria queda igual: 825 y 822 MB en ordenador, 642 y 638 en móvil. Falta repetirlo con el Mac libre.
- `?trazado=calcula` vuelve al cálculo entero. `scripts/acabado/arranca.mjs` compara los dos.

Para quien toque el trazado no cambia nada. Si una comprobación nueva tarda, se envuelve con `responde` (sí o no) o `resultado` (una lista de números) de `src/trazado/cinta.js`. Solo vale para lo que se pregunta mientras se traza, no jugando.

## Tabla de caras hecha al compilar

Al abrir, el teléfono ejecutaba el código de todas las zonas para fabricar una tabla de 100.614 caras que siempre sale igual. Ahora la fabrica `scripts/caras.mjs` al compilar, viaja en un archivo de 2,2 MB y el programa comprimido pierde 1 MB.

- Safari del simulador, una pasada de cada: el pico baja de 1.513 a 1.379 MB. En los primeros 30 s, de 1.444 a 1.299 MB.
- El simulador no tiene el límite de memoria del iPhone: esto no prueba que allí deje de cerrarse.
- La tabla y el trazado tienen que cargar los módulos en el mismo orden. Si no, las filas salen cambiadas y el trazado se calcula de nuevo.

## Árboles lejanos en ordenador

Cada calle terminada pasa sus árboles al modelo bueno: de 278 a 918, y en Castelló 166 de los que entran en el cuadro están a más de 250 m. A más de 120 m llevan ahora 494 triángulos en vez de 1.324: sin ramitas y con menos hojas, más grandes. En 15 vistas del mismo instante cambia como mucho el 0,06 % de los puntos.

## Probado y descartado: agrupar los datos de los sombreadores

Cámara, niebla y luces iban una sola vez por cuadro en un bloque común, y no se repetían las listas iguales. La imagen salía igual y bajaban las órdenes, pero no el gasto. Milisegundos de procesador por cuadro, sin freno, mediana de 12 parejas:

| | Órdenes por cuadro | Juego | Proceso de la gráfica |
|---|---|---|---|
| Móvil, Sant Tomàs | 1508 → 1180 | −1,16 | +0,65 |
| Móvil, Torre | 1618 → 1323 | −0,24 | +1,31 |
| Móvil, Ferrandis | 1172 → 907 | +0,13 | +1,14 |
| Ordenador, Sant Tomàs | 2643 → 2186 | +0,52 | +3,87 |
| Ordenador, Torre | sin medir | −0,71 | +4,69 |
| Ordenador, Ferrandis | sin medir | −0,69 | +4,67 |

Hacía falta ahorrar 0,5 ms en móvil. Medido con `gasto.mjs` y el ordenador cargado (entre 56 y 78); en un iPhone no se ha probado.

## Memoria en el iPhone

El 28 de diciembre los informes de iOS dieron tres cierres por `per-process-limit`, los tres con la página en 2.048 MB justos: dos cargando o recién cargado, uno a los 49 s. Ese es el tope de Safari en el iPhone 15 Pro Max.

Safari casi no recoge la basura mientras el juego está ocupado, y al cargar el hilo no paraba. Lo que se ha hecho, casi todo solo en el teléfono:

- **Pausas en la carga** (`src/porPartes.js`). Entre etapa y etapa se da un respiro al navegador. Forzar la recogida pidiendo memoria no mejora nada que se pueda medir: comparado dos veces con la pausa simple y con nada.
- **El suelo lejano, comprimido desde que se monta** (`src/guardado.js`). Antes se guardaba ya jugando.
- **Tablas seguidas en vez de fichas sueltas**: el suelo mientras se monta (`src/sueloJunto.js`), las piezas repetidas (`src/art.js`), el índice de edificios (`src/geo.js`) y los objetos que se tumban (`src/interaction.js`).
- **Lo que solo sirve para montar se tira al acabar** (`src/sueltaPlano.js`): los obstáculos del plano y las caras medidas. Son 46 MB. Después de cargar, esas listas están vacías: quien las necesite jugando tiene que hacer su índice antes.

Página de Safari en el simulador, quieta en la salida. Una pasada de cada; entre dos iguales hay hasta 70 MB de diferencia.

| | Hasta poder jugar | Pico, con los 35 s siguientes |
|---|---|---|
| Antes (`e798d199`) | 1.326 MB | 1.377 MB |
| Después (`c9a067ca`) | 987 MB | 1.072 MB |

Quieta no sigue subiendo: 1.158 MB al minuto, 1.183 a los tres y 1.184 a los cinco (`b13fcdd9`). Una subida anterior a 1.314 MB no se ha repetido.

Lo que sube es recorrer la ciudad. Cuatro minutos por Sant Tomàs, Castelló, Heliòpolis y Montornès, una pasada de cada:

| | Hasta poder jugar | Máximo del recorrido | Al acabar |
|---|---|---|---|
| Publicada (`7061bba6`) | 1.285 MB | 1.898 MB | 1.869 MB, subiendo |
| `b13fcdd9` | 1.022 MB | 1.451 MB | 1.303 MB |

Probado y retirado, porque no baja el máximo: soltar la copia del suelo ya subido a la gráfica. 1.378, 1.442 y 1.445 MB en tres recorridos; son 15 o 20 MB.

Lo que queda está muy repartido: unos seis millones de piezas vivas, sobre todo puntos `[x, z]` sueltos de más de veinte dueños distintos.

### Las mallas de los edificios sueltan su copia

Solo en el teléfono (`src/copias.js`). Los colores y las normales, nada más subir a la gráfica; los puntos, cuando las fachadas y los locales ya los han mirado. La lista en la que se esconden trozos se queda. `?copias=si` no suelta nada, para comparar.

El mismo recorrido de cuatro minutos en Safari, con la misma compilación:

| | Media | Pico |
|---|---|---|
| Sin soltar, dos pasadas | 1.228 y 1.215 MB | 1.372 y 1.350 MB |
| Soltando, tres pasadas | 1.203, 1.191 y 1.200 MB | 1.341, 1.358 y 1.307 MB |

Son unos 25 MB de media. El pico no baja con claridad: las pasadas se pisan.

Si se pierde la gráfica, los sectores se vuelven a levantar detrás del velo. Probado en Chrome móvil: perderla, recuperarla, pedalear, tocar la pantalla y viajar a cuatro sitios. Quedan los mismos sectores y triángulos que sin soltar copias, y la foto cambia lo mismo (13,7 y 13,6 % de los puntos: la cámara, las nubes, las hojas y la gente). En un iPhone no se ha probado.

### Fichas de fachada y tabla de caras

- **Fichas de fachada, solo en el teléfono** (`fichasPorSector`, en `piloto/sectores.js`). Cada fachada de un sector cargado dejaba una ficha para toda la partida. Ahora se sueltan al retirarse el sector y se apuntan otra vez al volver. Se queda la ficha de una casa que aún esconde trozos de una malla puesta.
- **Caras medidas, en tablas de números** (`src/parcelasA/registro.js`), en teléfono y en ordenador. Cada edificio saca las suyas cuando las pide. Un intento anterior se retiró porque no bajaba el máximo; aquel no llevaba lo de las fichas.

Safari del simulador. «Antes» es `integracion/tercera`; «ahora» lleva también lo de las mallas. No está medido cada cambio por su lado.

| | Media | Pico |
|---|---|---|
| Cuatro minutos, antes, dos pasadas | 1.240 y 1.190 MB | 1.419 y 1.440 MB |
| Cuatro minutos, ahora, dos pasadas | 1.178 y 1.151 MB | 1.359 y 1.296 MB |
| Diez minutos por veinte paradas, antes | 1.321 MB | 1.626 MB |
| Diez minutos por veinte paradas, ahora | 1.202 MB | 1.466 MB |

De diez minutos hay una sola pasada de cada, y la de antes lleva una unión más de `tercera`. Las fichas llegaban a 57.036 y ahora no pasan de 8.810 en ninguna parada. En los dos últimos minutos la media baja de 1.431 a 1.234 MB.

La carga en Chrome móvil no cambia: 11,4 y 10,4 s antes, 10,7 y 10,8 ahora, alternando.

Ida y vuelta dos veces por Sant Tomàs, Castelló y Heliòpolis: al volver están las mismas casas, se ven las mismas y esconden en total los mismos trozos que en `tercera` al volver. En Sant Tomàs ocho casas se reparten de otra forma 255 trozos, con el mismo total. En las fotos no se ve diferencia. `faltas.mjs movil`, veinte sitios de Sant Tomàs y Castelló: ninguna falta. No se ha medido cuánto tarda en montarse una fachada al sacar las caras de la tabla.

### Los bloques de números

Quién tiene los bloques de números, en Chrome móvil con `a0af086b`. En total son 324 MB recién cargado y 320 a los diez minutos, tras veinte paradas.

| Dueño | Recién cargado | A los diez minutos | ¿Se relee? |
|---|---|---|---|
| Suelo y calles puestos | 73 MB | 52 MB | Sí: al acabar cada calle y al guardarlos |
| Texturas de datos | 42 MB | 42 MB | Las fijas, nunca; escaparates y rótulos se reescriben a trozos |
| Suelo lejano, comprimido | 28 MB | 34 MB | Sí, es la única copia |
| Piezas repetidas | 30 MB | 30 MB | Los colores, nunca; las posturas, al acabar una calle |
| Caras medidas | 21 MB | 21 MB | La mitad era el archivo de origen, que no se releía |
| Edificios por sectores | 13 MB | 20 MB | Sí, por las fachadas y los locales |
| Índices de edificios | 19 MB | 18 MB | Sí, salvo uno de 1,6 MB |
| Otras mallas sueltas | 19 MB | 17 MB | Sin separar |
| Montes, arena y mallas de kilómetros | 14 MB | 14 MB | La arena, solo para subirla; los montes, sin separar |
| Cierres y jardines de fincas | 8 MB | 7 MB | Solo mientras se montan las fachadas |

Se ha quitado, en teléfono y en ordenador:

- **El archivo de las caras** (`src/parcelasA/tabla.js`), unos 10 MB que se quedaban sujetos sin querer.
- **Las texturas fijas, tras subirlas** (`src/unaSubida.js`): relieve de los suelos, fondo del mar y arena, unos 11 MB en el teléfono. Si se pierde la gráfica, se calculan otra vez.
- **El índice de cierres del plano** (`src/viario/plan.js`), 1,6 MB que solo sirven para trazar.

**En Safari no se nota.** Estas medidas llevan también las piezas apretadas, que luego se han quitado:

| | Media | Pico |
|---|---|---|
| Cuatro minutos, antes, dos pasadas | 1.168 y 1.147 MB | 1.363 y 1.307 MB |
| Cuatro minutos, ahora, dos pasadas | 1.117 y 1.155 MB | 1.254 y 1.319 MB |
| Diez minutos, antes, dos pasadas | 1.196 y 1.221 MB | 1.490 y 1.491 MB |
| Diez minutos, ahora, dos pasadas | 1.209 y 1.220 MB | 1.491 y 1.555 MB |

Los bloques bajan algo de media, de 260 a 243 MB en la última pareja, pero el total no. La carga en Chrome móvil no cambia: 14,0 y 14,3 s antes, 14,4 y 15,1 ahora, con el ordenador muy cargado; en otra tanda más tranquila, 10,4 y 11,9 antes, 10,2 y 12,3 ahora.

Perder y recuperar la gráfica en Chrome móvil da lo mismo que en `tercera`: la foto cambia un 12,5 % de los puntos en las dos. En las dos también, el pavimento de Sant Tomàs sale menos nítido después y no se recupera al viajar y volver. Corregido luego: ver «Al recuperar la gráfica».

Probado y retirado: guardar de las piezas repetidas solo los números que cambian. Ahorraba 6 MB recién cargado y 8 tras cuatro barrios.

En Heliòpolis, seis calles comparadas en Chrome móvil: las mismas mallas, piezas y triángulos. `faltas.mjs` no cubre el barrio, porque ninguna de sus 54 calles tiene lista de lo visible.

### De quién es la memoria en Safari

Medido el 29 de diciembre sobre `284ed117` con el inspector web del simulador, que da la lista de objetos con su nombre. Una pasada de cada, con la basura recogida: la página ocupaba 1.164 MB recién cargada y 1.245 a los diez minutos.

| Dueño | Recién cargado | A los diez minutos |
|---|---|---|
| Bloques de números (tabla de arriba) | 262 MB | 230 MB |
| Código compilado y sus datos | 180–250 MB | 225 MB |
| Mallas y materiales de la escena, sin sus bloques | sin separar | 67 MB |
| Mapa y plano de la ciudad | 62 MB | 62 MB |
| Fachadas del acabado | sin separar | 22 MB |
| Simulación y red de calles | 17 MB | 17 MB |
| Trabajador que levanta los edificios | 32 MB | 13 MB |
| Programa principal, sin compilar | 11 MB | 11 MB |
| Caras medidas | 9 MB | 9 MB |
| Frentes de los edificios | 9 MB | 9 MB |

No suma el total. Lo demás son huecos entre objetos (unos 110 MB), memoria propia del navegador (otros 110), cosas pequeñas y una parte que Safari no enseña.

- **El código compilado** es lo que baja la página cuando el sistema pide a Safari que suelte lo prescindible. Con el compilador apagado baja solo 19 MB. La mitad de lo que se ve son más de 240 funciones. Una página no puede pedir que se suelte.
- **Soltarlo una vez a los 15 segundos** deja el recorrido de diez minutos en 1.031 MB de media y 1.319 de pico, frente a 1.135 y 1.442. Una pasada de cada.
- **El primer minuto de juego** sube más que la carga: de unos 746 MB a 1.137.
- **El trabajador** guarda 8 MB de objetos. Se puede cerrar y volver a abrir: atiende los encargos sin errores. Si se cierra sin reabrirlo, los hace el hilo del juego. En marcha tiene encargos casi siempre, así que cerrarlo no baja el pico.
- **Los lienzos normales** no están en la página, sino en el proceso de la gráfica. Los de `willReadFrequently`, sí.

Probado en copias y descartado:

- **Todas las fachadas montadas de fábrica**, como en Castelló: media de 1.190 MB y pico de 1.475, igual que sin ellas. Además son 361 MB de archivos en vez de 2,5.
- **El programa en un archivo aparte:** 12 MB menos. No está hecho.

### Diez minutos seguidos

Una pasada de `429faae8`: el pico acumulado fue de 1.382, 1.403, 1.421 y 1.468 MB al acabar cada vuelta. Los objetos vivos casi no crecen desde el minuto cuatro (429 y 435 MB). Lo demás sube y baja en dientes de sierra, también parado. Lo más probable es que sea basura sin recoger; WebKit no dice qué hay dentro.

Por su código, WebKit deja crecer la memoria en proporción a lo que sigue vivo. De ahí que convenga más tener menos cosas vivas que fabricar menos basura.

### Un fallo de Safari al montar fachadas

Al recorrer la ciudad, Safari da a veces `undefined is not a function` al leer una lista correcta en `alzado.js` o `relieve.js`, y desde ahí esa función falla siempre. Pasa con `for(const [a,b=1] of lista)`. Al compilar, `scripts/programa.mjs` escribe esos bucles por posiciones. Con el arreglo no ha salido en los dos recorridos hechos; antes salió en tres de cuatro. Un cuadro que falla tampoco para ya el juego.

El simulador se queda corto: donde marcaba 1.500 MB, el iPhone pasaba de 2.048. Falta verlo en el teléfono.

## Al recuperar la gráfica

Si el teléfono quita la gráfica y la devuelve, el juego tiene que volver como estaba. Fallaban cuatro cosas:

| Qué se veía | Causa | Arreglo |
|---|---|---|
| Pavimento menos nítido el resto de la partida | `main.js` pasaba siempre a Máxima estabilidad: de 526 × 1139 puntos a 390 × 844 | Se conserva la calidad. Solo baja si se pierde dos veces en diez minutos jugando (`perdidas` en `src/graficaNueva.js`) |
| Cristales oscuros, también tras andar | El reflejo de la calle se pinta una vez en la gráfica y volvía vacío | `tramo.js` y `locales/indice.js` lo hacen de nuevo |
| Sin montes al fondo, en Heliòpolis y Montornés | `llamadas.js` guardaba la orden de dibujar varios trozos de la gráfica perdida: no dibujaba ni avisaba. La usan las mallas de kilómetros | Se pide otra vez |
| Sombra lejana vacía un momento, en ordenador (visto en el código, no en foto) | Solo se rehacía la cercana | `restored` rehace las dos |

Mirado en Chrome con perfil móvil, en Sant Tomàs, el paseo, Heliòpolis y Montornés, de frente y de lado: antes de perderla, al volver y tras andar 70 m y regresar. Los mismos puntos en pantalla, y el reflejo y los montes en su sitio. Entre foto y foto cambia de 0 a 1,3 % de los puntos. En el paseo, de lado, un 5 % muy suave: el reflejo nuevo se hace donde está el jugador, y el primero se hizo donde empezó. En ordenador, Sant Tomàs y Montornés cambian de 0 a 2,2 %.

En Sant Tomàs sale a veces un 9 %: es la imagen con un punto más de ancho (527 en vez de 526). Three redondea distinto según lo último que haya hecho. No se nota.

Falta verlo en un iPhone.

## Los reflejos de los cristales

- **El jugador no sale.** En móvil el reflejo se hace una vez, desde la cámara, y llevaba delante al ciclista: oscurecía los escaparates de Sant Tomàs. Ahora se hace sin él, sin su vehículo y sin nada de lo que se mueve (`sinVivos`). En ordenador salía su sombra en el suelo: el reflejo lee ahora el mapa de sombras de lejos, donde el jugador no está (`sinSombraLejana`).
- **Sin saltos al acercarse.** En ordenador, los cristales a menos de 16 m cambiaban de golpe cada 2,5 m. Ahora la vista nueva se funde con la anterior en 0,6 s, o en 0,2 s si se va deprisa, sobre la misma textura (`src/fundido.js`). No hay texturas nuevas. En móvil el reflejo no cambia al andar.

Mirado en Sant Tomàs, el paseo y Heliòpolis, de 44 a 4 m de una fachada, metro a metro, con el ciclista quieto en cada uno. En Sant Tomàs, en ordenador, lo más que cambia de un cuadro al siguiente:

| Metros | Antes | Ahora |
|---|---|---|
| 41 | 0,88 % | 0,12 % |
| 26 | 1,53 % | 0,09 % |
| 10 | 0,81 % | 0 |
| 7 | 1,48 % | 0,76 % |
| 4 | 5,14 % | 0 |

A 7 m queda el tono de la copa del árbol, que no es un reflejo.

## Lo que cambiaba de golpe al acercarse

- **Sombra que se encogía (ordenador).** Al quedar la cámara detrás de una fachada, esa fachada se quitaba también del mapa de sombras: su cornisa dejaba de dar sombra y el borde saltaba. Ahora sigue en él mientras su sombra pueda verse a menos de 70 m (`daSombra`, en `tramo.js`). Las sombras siguen siendo las nueve de siempre. En móvil el sol no da sombra, así que no pasaba.
- **Molduras.** La versión ligera recortaba el vuelo al 80 %, y al llegar la de cerca crecían. Ahora usa los cuatro puntos del perfil que menos lo deforman (`resume`, en `piezas.js`): mismo vuelo, mismas caras. Pasaba en todas las fachadas con cornisa, no solo en Heliòpolis.
- **Ventanas encendidas (ordenador).** En la versión ligera no tienen cuarto detrás: de día les daba el sol y salían de color crema, y de cerca oscuras. Ahora se oscurecen de día (`lejana`, en `piezas.js`); de noche alumbran igual. Son una de cada tres.
- **Colores en el móvil.** Es lo que más se veía: al pasar de la fachada sencilla a la de volumen, las puertas iban de casi negras a claras, los cristales de azul a crema, las mallorquinas blancas a marrones, el ladrillo de rojo a rosado, y salían recercos del color de las fajas que nadie había apuntado. Todo se acerca ahora a la sencilla.
- **Casas sin paredes en los cristales.** En ordenador la vista de los cristales dibuja también las fachadas en volumen. En móvil vuelven las antiguas mientras se hace la vista. No hay texturas ni memoria nuevas: en móvil se vuelven a subir, una vez, 0,6 MB de búferes que ya estaban.

Lo que cambia de un cuadro al siguiente, andando metro a metro hacia una fachada, en parte de la pantalla:

| Sitio | Metros | Antes | Ahora |
|---|---|---|---|
| Sant Tomàs, ordenador (sombra) | 31 | 2,27 % | menos de 0,15 % |
| | 30 | 4,16 % | 0,58 % |
| | 29 | 1,60 % | 0,67 % |
| | 23 | 1,91 % | menos de 0,15 % |
| Casco, Carrer dels Dolors, ordenador (cornisa) | 11 | 3,27 % | menos de 0,15 % |
| | 10 | 5,12 % | 0,24 % |
| Heliòpolis, ordenador (cornisa y ventanales) | 78 | 7,46 % | 0,34 % |
| | 36 | 2,92 % | 1,57 % |
| | 8 | 5,43 % | 0,49 % |
| Paseo, ordenador | el peor | 0,48 % | 0,56 % |
| Paseo, móvil (colores de la casa) | 33 | 6,64 % | menos de 0,15 % |
| | 31 | menos de 0,15 % | 1,34 % |

El metro exacto en que una casa cambia de versión varía de una pasada a otra. Por eso se ha comparado también cada fachada consigo misma, con la cámara quieta:

| Diferencia media | Antes | Ahora |
|---|---|---|
| Ligera y de cerca, ordenador, 26 fachadas (puntos que cambian) | 4,4 % | 3,4 % |
| De ellas, en Heliòpolis (7) | 4,6 % | 2,7 % |
| Sencilla y de volumen, móvil, 131 fachadas (puntos que cambian) | 23,5 % | 20,5 % |
| Tono de puertas y ventanas en el móvil, sobre 255 | 20,7 | 16,5 |

Las dos versiones del móvil siguen siendo dos dibujos distintos: baja el salto de color, no desaparece.

### Las puertas de la lámina

La casilla `portal` de `src/parcelasA/azulejos.js` era de madera oscura y encima se teñía con el color apuntado: las puertas marrones (14.631) salían negras y las claras (2.426), marrones. Ahora la madera es muy clara y cada una sale con el suyo. La de arco no se toca, que ya se veía bien: lo que sobraba era el oscurecido que llevaba la de volumen en el móvil, y se ha quitado.

Salto de claridad de una versión a la otra, sobre 255, en las puertas rectas que se ven enteras o en parte:

| Puertas | Móvil, antes | Móvil, ahora | Ordenador, antes | Ordenador, ahora |
|---|---|---|---|---|
| Oscuras (23 y 32) | 28,6 | 20,4 | 21,0 | 15,7 |
| Claras (7 y 4) | 8,1 | 7,3 | 4,7 | 13,7 |
| Sin color (3 y 6) | 6,4 | 15,2 | 7,3 | 19,7 |

En las claras y las sin color el salto sube en ordenador: antes las dos versiones eran igual de oscuras. Mirado en Montornés, Heliòpolis sur y Montemolino de día, y en las dos primeras de noche, en móvil y en ordenador: de día las puertas se leen, algo granates; de noche no cambia nada. En El Refugi las vistas cayeron sobre el terreno y no enseñan ninguna puerta.

Estimado: los tonos de puertas, cristales y ladrillo en el móvil están ajustados a ojo sobre 131 fachadas de siete calles, no sobre fotos de cada casa.

Pendiente:

- Las persianas de madera de la lámina antigua siguen más oscuras que las de volumen.
- Las 82 puertas rectas sin color apuntado (casi todas en el casco) salían de madera oscura y ahora salen de madera clara, en las dos versiones. Falta darles color; el que se usa por defecto está en `src/parcelasA/relieve.js`.
- El zócalo de piedra cambia de dibujo, y la madera de lamas sigue algo más clara en volumen.
- La copa de algún árbol y el interior de los locales lejanos cambian un poco al acercarse.
- En móvil, el reflejo es el de donde se empezó o de la última hora de luz, no el de la calle por la que se va.

## Estimado

- El freno del procesador imita a un teléfono: no es un teléfono. El informe del iPhone es de una versión sin estos cambios y no separa procesador y gráfica.
- Que Safari tenga la página al 75 % se deduce de las medidas (430 de 573); no está confirmado.

## Pendiente

- Contra `cf5a4a10`, el procesador del móvil gasta de 0,6 a 1,25 ms más por cuadro a freno 4.
- En los primeros 15 segundos se pierden de 3 a 7 cuadros más que en `cf5a4a10`, aunque el tirón más largo baja de unos 425 a entre 239 y 301 ms.
- Memoria: el objetivo es quedar por debajo de 1.000 MB en el simulador también después de cargar. El pico va por 1.250–1.560. Los bloques de números ya no son el camino: suman unos 250 MB, frente a unos 800 de objetos y demás memoria del programa. Las mallas del suelo y las calles (de 53 a 69 MB) siguen en la página por si el teléfono pierde la gráfica: no hay quien las rehaga.
- La primera vez que salen los rótulos `kinesis` hay un parón de 46–82 ms a freno 4.
- La lámina de escaparates lejanos pierde algo de detalle. A 30 y 60 m no se aprecia; en una calle con muchas tiendas juntas no se ha mirado.

## Fotos

Sin recorte (antes) y con él (después), en el mismo instante y en Alta: `creus`, `colon`, `ilustracio`, `ferrandis-94-noche`, `ferrandis-110` y `ferrandis-186`. Tienen que verse iguales.

## Cómo se mide

`scripts/acabado/movil.mjs [freno]`, `alterna.mjs`, `relevo.mjs`, `gasto.mjs`, `marcha.mjs`, `memoria.mjs movil`, `oculto.mjs` y `faltas.mjs`.
