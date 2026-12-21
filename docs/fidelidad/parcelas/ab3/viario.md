# B3 · Encuentros entre fincas y viario

[Volver a la guía](README.md) · [Plano de los siete puntos](margenes.html) · [Umbrales privados](umbrales-b3.csv) · [Rampas privadas](rampas-b3.csv) · [Anchuras junto al cierre](franjas-b3.csv) · [Inventario público de partida](viario-b3.csv) · [Comprobaciones](#reproducción)

**Para el agente de viario.** Se mantienen las coordenadas de las 18 secciones, los siete pasos, las 29 plazas y las 30 referencias de entrada con sus diez rebajes en B3. Se compararon con `5d29e3a` también los 42 tramos, 29 pasos, 173 plazas y 25 referencias de A, los 1 854 vehículos estacionados del mapa y 544 obstáculos asociados al viario. No se ha movido ninguno. Los ajustes descritos afectan al lado privado.

X y Z son coordenadas locales en metros. Las luces, los retranqueos y los solapes describen el juego. La cantidad de decimales permite reproducir las comprobaciones y no expresa precisión de levantamiento. Una hoja visible, una referencia de entrada heredada y un vado no son intercambiables. Las incidencias piden contrastar el uso real de cada entrada.

## Comprobar el espacio en planta

El [plano interactivo](margenes.html) funciona sin conexión. Elige un punto y mueve el círculo con el deslizador o toca el plano. Se pueden copiar las coordenadas del centro. Cada cuadrado mide un metro de lado y el dibujo gira con la calle. «Ver la calle» lleva a una cámara del entorno en el comparador. En la farola muestra la llegada desde B3.3, a unos 20 m del poste.

- En el [pasaje norte de Escoin](margenes.html#24883332), el [giro sur](margenes.html#24883320) y el [fondo de Europa](margenes.html#24883392), alterna las guías laterales y el eje. Se comprueba un círculo de 84 cm de radio cada 5 cm como máximo, hasta los extremos del tramo. Cada guía dista 1,034 m del eje. El color indica si el círculo cabe en esa posición. El eje sirve de referencia. El [recuento de tráfico](#tráfico-en-los-tres-ramales-sin-sección) se hace por separado sobre las rutas del juego, con muestras cada 25 cm y una observación en movimiento.
- En Jaume I, compara el [marco gris](margenes.html#jaume-marco), los [pinos](margenes.html#jaume-pinos) y las [mallorquinas](margenes.html#jaume-mallorquinas). Desplaza el ancho de prueba de 2,252 m entre las jambas. Las líneas blancas muestran la proyección perpendicular al portón. El dato «Falta como mínimo» corresponde a la posición más favorable.
- En la [farola de A5](margenes.html#farola), cambia de 85 cm a 1,05 m desde el bordillo para ver por dónde pasó el personaje de 32 cm de radio. El plano solo comprueba el círculo contra obstáculos. La [ida y vuelta a pie](#paso-junto-a-la-farola-de-jaume-i) ensaya el trayecto completo.

## Prioridades

1. **Jaume I, vía 467794289.** Tres coches interceptan la aproximación perpendicular a portones anchos. En [B3.3](b33.md#tres-aparcamientos-que-revisar-con-viario) se localizan en imagen. Entre la línea del portón y la calzada el mayor hueco lateral continuo en proyección es inferior a los 2,252 m del diámetro de prueba. En las otras siete coincidencias se trata de portillos. Se llega caminando a todas las hojas.
2. **Europa, Amèrica y Àfrica.** En CP 1340 el rebaje asociado a BU 1249 queda a 15,22 m del acceso de coche junto a BU 1247. En CP 1183 el punto de BU 564 corresponde al lado de Àfrica, donde solo se ve un portillo. La cochera abre en Amèrica (−371,61 / −341,50, luz 3,91). Las entradas completas de BU 943 dan a Amèrica. El cierre de Las Vegas no se interrumpe en (−253,78 / −240,36). En CP 1181 la cara a Europa es continua. Hay una hoja ancha en Jaume I (−447,04 / −330,62, luz 3,91) y otra de 2,27 m junto a ella.
3. **Escoin y Europa.** El tráfico ambiental cambia de sentido antes de su objetivo en el pasaje norte de Escoin y ante las dos puertas del fondo de Europa. En el giro sur de Escoin la guía llega demasiado cerca de la linde de CP 1155. Ver [posiciones, márgenes y pruebas con tráfico](#tráfico-en-los-tres-ramales-sin-sección).
4. **Escoin y Terramar.** Aclarar si siguen existiendo los cierres transversales que muestran las vistas de 2024 y 2018. Se conservan las bocas tal como circula el juego. No se instala una puerta privada sobre un eje compartido.
5. **Entradas de varios metros sin correspondencia directa.** Las 15 rampas de garaje, los portones a patios comunes y las hojas junto a pasos interiores figuran en el CSV privado. La longitud de una puerta por sí sola no acredita el uso por vehículos ni la existencia de un rebaje.

| Portón | Centro X / Z | Luz | Vehículo X / Z | Intersección | Mayor paso recto |
|---|---|---:|---|---:|---:|
| [Marco gris](comparar.html#33-balcon) | −458,05 / −200,18 | 4,38 | −455,09 / −202,39 | 2,29 | 2,09 |
| [Pinos](comparar.html#33-pinos) | −442,23 / −218,65 | 4,12 | −445,66 / −220,38 | 2,82 | 1,29 |
| [Mallorquinas](comparar.html#33-escalon) | −442,29 / −268,24 | 3,51 | −445,50 / −265,66 | 1,43 | 2,08 |

El ensayo proyecta el polígono del vehículo aparcado en el sistema local de la boca, hasta el eje de la vía cercana o la franja exterior de ensayo. No calcula una trayectoria curva ni mide la distancia de frenado. El coche del marco gris afecta también al punto de aproximación a 1,36 m del cierre.

## Pasos que deben mantenerse libres

| Zona | Puntos X / Z y medida | Estado y evidencia |
|---|---|---|
| Las Vegas frente a Àfrica, 24034795 | Boca −351,75 / −239,33, luz 3,91 m. Corredera lateral −350,22 / −235,43, luz 4,21 m. | [34ev y 34ex](comparar.html#34-courtgate). El acceso es de frente. La corredera entre fincas debe quedar a un lado. El portillo con arco de poniente queda en −360,37 / −239,88. |
| Las Vegas junto al 5, 24034631 | Centro −307,00 / −236,15. Hay 4,06 m entre las esquinas de los cierres y 3,32 m de calzada de juego. | [34em](comparar.html#34-boca), noviembre de 2024, 40.0508196 N, 0.0694113 E. Verja blanca en la foto. No se une al portillo blanco del conjunto ni al marrón del 5. Confirmar régimen de acceso y continuidad de la calle. |
| Mossén Escoin, 24883320 y 24883332 | Giro sur −311,70 / −204,60 → −295,70 / −210,20 → −292,70 / −203,40. Pasaje al norte −317,17 / −240,68 → −314,67 / −282,26. | [Patio](comparar.html#34-ramalsur) y [pasaje](comparar.html#34-paso). Se prueban ambas bocas. En el norte se recorre el paso a pie y se verifica el espacio para un coche centrado, sin dar por confirmado el uso rodado. |
| Europa, 24883392 | −210,61 / −302,34 → −211,50 / −280,57. Separación entre esquinas del fondo de 5,42 m. El juego asigna 4,40 m a la vía. | En [34cr](comparar.html#34-ramal) solo se ve desde la boca. No prolongar la vía más allá de las dos hojas del fondo. |
| Martí y Doloretes | Ejes −600,87 / −205,82 → −601,74 / −185,45 y −576,66 / −204,78 → −577,39 / −186,84 libres con radio 1,126 m. | [B3.2](b32.md#accesos-y-viario). El vestíbulo de la escuela se alcanza hasta −685,77 / −272,96. No confundir los portillos interiores de CP 6226 con bajadas a garaje. |
| Terramar, 24739059 | Eje en Z ≈ −307,80. Borriana a Z ≈ −299,45. Separación 8,35 m. | [32bh](comparar.html#32-terr), julio de 2018. Hace falta foto actual y delimitar el espacio junto al testero de celosía. |

## Del inventario de fincas a los 30 puntos del viario

En B3 hay 31 jardines donde ha cambiado el cierre privado y se conserva la referencia previa para el bordillo. Son 31 ejes heredados, distintos de las 209 bocas modeladas en esta ronda. [rowGardens.js](../../../../src/rowGardens.js) aparta las referencias heredadas de los jardines dibujados y de las puertas medidas de A. El único cambio de conexión en [survey.js](../../../../src/survey.js) es entregar al viario la lista `streetSide` en su orden original. El agente de viario puede contrastar la linde con la tabla siguiente sin volver a generar los jardines automáticos.

De las 31 referencias, 29 aparecen en los tramos públicos de B3. Quedan fuera las dos de Terramar en la vía 24739059. La de BU 22364 es (−704,629 / −341,551), de 3,21 m. La de BU 22384 es (−697,048 / −348,637), de 2,80 m. El trigésimo punto público procede de BU 22175, la curva de la Estació que continúa desde A. Por eso se comparan 30 referencias de calle, de las que diez tienen rebaje.

Cada fila contrasta la puerta que recibió el juego con los huecos reconstruidos en ese tramo. La columna de partida es el punto de puerta que usó viario. El CSV público añade el centro de su proyección en el bordillo. **R** indica rebaje existente. Los números después del punto medio son anchos. Los casos con dos hojas o cambio de calle requieren revisión individual. Los identificadores en la cuarta columna sirven para encontrar las filas del CSV privado.

| Vía | BU / CP | X / Z de partida · m | Tramo privado y bocas X / Z · m | Lectura |
|---:|---|---|---|---|
| 24034795 | 118 / 1096 | −430,99 / −244,08 · 1,24 | `vegas-arco` −431,16 / −244,34 · 1,24 | Portillo a unos 0,31 m. Hay otro acceso en Las Vegas. |
| 467794289 | 120 / 1096 | −442,61 / −209,41 · 1,24 | `jaume-cipres` −442,56 / −211,86 · 1,15 | Portillo del ciprés. Véase el solape con el coche aparcado. |
| 23995891 | 557 / 1181 | −435,70 / −319,99 · 1,28 | `europa-seto` sin hueco | Sin puerta visible en Europa. El acceso se ve en Jaume I. |
| 24034796 | 563 / 1182 | −399,43 / −342,91 · 1,24 | `america-rombos` −398,89 / −343,08 · 1,11<br>−404,02 / −343,38 · 3,72 | Portillo y cochera distintos. Comprobar el frente de la segunda. |
| 24034798 | 564 / 1183 | −349,99 / −326,61 · 2,80 **R** | `africa-teja` −348,55 / −333,45 · 1,24 | El paso de Àfrica es estrecho. La entrada ancha abre en Amèrica. |
| 24034795 | 943 / 1282 | −253,78 / −240,36 · 1,28 | `america-antracita` −260,58 / −257,55 · 3,49<br>−260,83 / −253,99 · 1,12 | El frente de Las Vegas es continuo. Ambas hojas abren en Amèrica. |
| 24034795 | 977 / 1292 | −181,34 / −235,51 · 1,24 | `vegas-dos` −183,66 / −235,21 · 2,43 | Hueco de 2,43 m. Confirmar uso antes de interpretar el umbral. |
| 24034795 | 980 / 1293 | −192,86 / −236,29 · 2,80 **R** | `vegas-cuatro` −187,30 / −235,41 · 2,83 | El portón pardo del 4 queda más al este. Revisar la coincidencia del vado. |
| 24034795 | 981 / 1294 | −197,92 / −236,63 · 2,80 **R** | `vegas-seis` −197,29 / −236,01 · 2,80 | Comprobar el eje del 6 en la pareja simétrica. |
| 24034795 | 983 / 1295 | −210,72 / −237,50 · 2,80 **R** | `vegas-ocho` −212,29 / −236,84 · 3,61 | Centro desplazado hacia el 10 y mayor anchura. |
| 23995891 | 991 / 1297 | −297,40 / −311,70 · 1,24 | `europa-tres-pilares` −301,55 / −311,35 · 3,46<br>−296,00 / −311,00 · 1,18 | Dos accesos bajo marquesinas de teja. Revisar la entrada rodada. |
| 24034796 | 992 / 1297 | −291,49 / −335,72 · 3,21 **R** | `america-teja` −296,81 / −336,83 · 3,73 | Portón trasero cerca de la obra. El eje actual cae sobre la reja. |
| 24034796 | 1010 / 1303 | −425,77 / −352,94 · 1,24 | `america-arcos` −441,70 / −353,39 · 1,19<br>−422,54 / −352,09 · 3,27 | La hoja de coche queda al final del frente rosa. |
| 24034796 | 1225 / 1335 | −255,76 / −327,62 · 1,24 | `america-ondas` −256,01 / −328,17 · 3,52 | Rampa de garaje, distinta del portillo entre macetas. |
| 24034796 | 1243 / 1339 | −301,42 / −344,50 · 1,24 | `america-bajada` −298,81 / −343,73 · 4,38 | La rampa empieza tras la corredera. Mantener el murete bajo la reja anexa. |
| 23995891 | 1247 / 1340 | −219,43 / −306,97 · 1,24 | `europa-salmon` −224,53 / −306,68 · 3,36<br>−218,73 / −306,34 · 1,18 | El punto heredado es cercano al portillo. La entrada ancha queda a su lado. |
| 23995891 | 1249 / 1340 | −209,31 / −306,38 · 3,21 **R** | `europa-datileras` sin hueco | Seto continuo en este punto. Véase la otra entrada en 1247. |
| 24034796 | 1251 / 1341 | −283,74 / −343,29 · 1,24 | `america-corten` −288,48 / −343,03 · 4,57<br>−269,30 / −341,76 · 1,21 | La puerta peatonal está oculta entre listones. Entrada rodada en el otro extremo. |
| 69908686 | 22175 / 6190 | −793,12 / −181,43 · 3,47 **R** | `pinas` −793,12 / −181,43 · 3,47 | Cierre de A conservado en la curva de la Estació. |
| 24003245 | 22229 / 6196 | −548,07 / −336,81 · 1,28 | `alacant-piedra` −547,97 / −338,02 · 1,07<br>−556,81 / −338,58 · 3,09 | El portillo queda en la misma alineación que la puerta ancha. |
| 467794289 | 22291 / 6202 | −463,67 / −342,44 · 2,80 **R** | `jaume-cristal` −461,78 / −319,75 · 1,62<br>−464,12 / −349,12 · 3,79 | Verificar el vado del chalé acristalado frente al acceso más próximo al cruce. |
| 24003241 | 22427 / 6226 | −594,08 / −202,04 · 1,24 | `marti-paso2-seto` −579,80 / −193,74 · 1,09 | Hoja interior junto al paso. No prolongar el bordillo hasta ella. |
| 24003241 | 22434 / 6226 | −570,88 / −200,81 · 1,24 | `marti-parra` −564,70 / −200,73 · 1,09 | Portillo bajo la parra. Se conserva el acceso interior del conjunto. |
| 24003241 | 22440 / 6226 | −544,83 / −199,44 · 1,24 | `marti-ocre` −554,41 / −200,21 · 1,18 | La puerta ocre aparece antes del giro a Oceania. |
| 467794289 | 22524 / 6253 | −458,63 / −282,53 · 1,24 | `jaume-sola` −458,34 / −282,80 · 0,99<br>−458,62 / −285,82 · 3,75 | Distinguir la puerta de la casa aislada y el acceso de vehículo. |
| 24003243 | 22534 / 6253 | −511,38 / −311,99 · 2,80 **R** | `oceania-roja` −511,82 / −315,28 · 2,79<br>−512,30 / −308,29 · 1,04 | La hoja ancha queda hacia Alacant, antes del portillo. |
| 24003243 | 22537 / 6253 | −512,76 / −296,68 · 1,28 | `oceania-clara` −512,68 / −302,69 · 1,04<br>−512,87 / −299,81 · 3,75 | Revisar el centro de la entrada de la casa clara. |
| 24003243 | 22541 / 6253 | −514,62 / −272,73 · 1,28 | `oceania-balaustre` −514,56 / −274,93 · 3,52<br>−514,96 / −269,22 · 1,04 | Diferenciar el paso del coche del portillo junto a los balaustres. |
| 24003243 | 22543 / 6253 | −515,74 / −257,59 · 2,80 **R** | `oceania-hierro` −515,36 / −263,48 · 1,04<br>−515,82 / −257,33 · 3,34 | La boca de coche conserva el eje aproximado. Contrastar la anchura. |
| 23972443 | 22571 / 6261 | −575,73 / −251,60 · 1,28 | `asin-7` −579,69 / −251,93 · 1,11<br>−582,75 / −252,11 · 3,67 | Bajada a sótano junto a la entrada entre pilares de ladrillo. |

## Diferencias de planta y recorrido a pie

Se ha usado la línea interior del pavimento que ya estaba en el juego. Donde una planta catastral se solapaba con él se ha retirado el elemento privado. No se asigna a Catastro el ancho resultante.

| Frente | Decisión de esta ronda |
|---|---|
| Borriana con Lleida, 317109207 y 24003246 | El vértice de CP 6192 en −648,90 / −296,50 cae en el encuentro. Se mantiene la esquina detrás del borde, desde −653,63 / −304,54 hasta −649,81 / −307,82 según 32bj y PNOA. Frente a ella se ajusta la curva de CP 6196 en −643,07 / −306,58 y −642,21 / −305,22 para el barrido del Pinar sin invadir la piscina. |
| Borriana y Terramar | Retranqueo de la celosía hasta −706,10 / −302,21. El seto de CP 6221 termina en −669,68 / −300,36. Se gana entre 0,76 y 1,06 m frente a la linde catastral del seto. La valla de la escuela termina en −722,19 / −296,51. |
| Martí, 24003241 | Al norte, el centro de las cuatro entradas de sótano se retira entre 0,49 y 0,54 m con el arranque de las pendientes. Se liberan los puntos −599,80 / −210,54 y −606,82 / −210,70 sin cambiar la acera de 1,60 m. El seto 2862 empieza en −625,769 / −212,599 y el tabique 2861 en −606,972 / −211,599, detrás del frente de las rampas. Se han recortado desde −625,8 / −212 y −607 / −211. |
| Tirant en la unión con A, 24002847 | En el lado −1 hay 2,82 m entre eje y trasdós, con 1,32 m de acera. Los cierres dejan una franja sin pavimentar en la base. Desde el portillo (−697,76 / −208,68) hasta el borde (−696,10 / −208,76) hay 1,66 m. Desde la doble hoja (−699,63 / −221,08) hasta (−697,83 / −221,36) hay 1,83 m. En 32bs y 32bu el pavimento llega al zócalo. Revisar la sección y la posición del eje antes de proponer un vado. |
| Oceania, 24003243 | Entre Asín y Martí el costado del solar sigue CP 6262. Desde (−527,10 / −242,80) al borde (−525,76 / −242,64) quedan 1,35 m. En el giro de (−529,60 / −211,40) quedan 0,11 m. Distancias perpendiculares al eje, con 4,08 m de trasdós en el lado +1. Conservar la esquina y el paso por delante de la malla. |
| Amèrica, 24034796 | De −444,70 / −353,60 a −349,50 / −347,16, corrección de hasta 0,26 m. Del giro de Àfrica hasta la caseta, hasta 0,90 m. En la curva pequeña de la piscina, la cerca de CP 1297 se separa hasta 1,17 m de la poligonal de partida para respetar el eje y el paso estrecho. En −349,80 / −346,74 vuelve a caber el observador del recorrido. |
| Europa, 23995891 | Franja de 0,70 m. Ajustes de hasta 0,32 m junto a CP 1332 y 1340 y 0,16 m en la llegada a la curva de CP 1297. |
| Las Vegas, 24034795 | A la altura del número 1, la cara de la malla se desplaza entre 0,09 y 0,59 m hacia el jardín. La acera de 1 m mantiene el ancho hasta X = −180. El punto −180,44 / −228,41 está libre. |

**Clot, vía 71810138.** La [descripción de los dos lados de viario](../../viario-b3/README.md) invierte este y oeste respecto a la [sección del juego](../../../../src/viario/b3/secciones.js). Para identificar la acera, a 51 m desde el comienzo del eje (X −811,0 / Z −246,2) el lado +1 va de 1,60 a 6,60 m del eje. Su centro está en −806,9 / −246,5, hacia [la parra](comparar.html#31-parra). Es el costado de mayor X. El lado −1 termina en el borde de calzada, a 1,60 m hacia el [aparcamiento del mercado](comparar.html#31-coches). No hay dos aceras en esta sección. Se conserva la geometría y queda anotada la diferencia de orientación del texto.

### Dónde termina la acera junto a cada finca

En [franjas-b3.csv](franjas-b3.csv) se localiza el máximo de cada paño que corta la franja teórica del pavimento. El [barrido](../../../../scripts/parcelas-a/franjas-b3.mjs) recorre ambas manos cada 5 cm, fuera de las bocacalles. En cada sección toma el primer sólido de las fincas de B3 o de sus medianeras, desde el bordillo hacia el interior. Se guardan 25 máximos, seis inferiores a 5 cm. En un chaflán pueden figurar dos paños contiguos. El pavimento puede prolongarse bajo el murete sin impedir el paso por el centro.

| Vía y lado | Paño de control en X / Z | Ancho de la franja | Del bordillo al cierre | Diferencia |
|---|---|---:|---:|---:|
| Asín 23972443, −1 | Patio de Doloretes −720,445 / −270,809 | 4,50 m | 3,406 m | 1,094 m |
| Asín 23972443, +1 | Campo del Clot −796,800 / −264,900 | 1,50 m | 1,119 m | 0,381 m |
| Asín 23972443, +1 | Chalé de esquina −690,598 / −259,000 | 1,50 m | 1,388 m | 0,112 m |
| Borriana 317109207, +1 | Malla ante el solar −723,342 / −302,703 | 1,45 m | 1,131 m | 0,319 m |
| Tirant 24002847, +1 | Giro de Martí −688,400 / −201,304 | 1,18 m | 1,016 m | 0,164 m |
| Oceania 24003243, +1 | Palmeras −522,562 / −359,702 | 2,48 m | 2,240 m | 0,240 m |
| Jaume I 467794289, −1 | Jardín de CP 6224 −456,700 / −225,903 | 2,19 m | 1,476 m | 0,714 m |
| Jaume I 467794289, −1 | Paño de CP 6253 −456,700 / −265,099 | 2,19 m | 1,441 m | 0,749 m |

**Primero conviene contrastar dos encuentros.** En Asín el cambio del ancho del paseo se produce en s = 92 m, aproximadamente 1,2 m después de la esquina de la escuela. Confirmar la posición del quiebro del pavimento frente a [Doloretes](comparar.html#32-esc). En Jaume I las parcelas 6203, 6223, 6224 y 6253 conservan las esquinas de Catastro y las entradas que se ven en 33x–33af. El desplazamiento llega a 75 cm en el lado de poniente. Hay que comprobar el borde real junto al aparcamiento antes de mover el murete, el seto o un portón. Los [tres portones comprometidos por vehículos](b33.md#tres-aparcamientos-que-revisar-con-viario) se midieron aparte.

El CSV da la progresiva en metros desde el primer punto del tramo, el lado según su sentido, la distancia desde el bordillo hasta el primer cierre y la diferencia con el ancho de proyecto. Incluye la posición del contacto, la cota del suelo allí y la posición del borde interior teórico de la acera. Ignora los recortes menores de 1 mm y no descuenta coches ni mobiliario. La simulación peatonal sí los incluye.

### Pruebas de paso

**Comprobación de las aceras.** La sonda toma una muestra longitudinal cada 12,5 cm en los dos lados con acera, fuera de las bocas. Prueba el centro con el radio de colisión del jugador. Si está ocupado, busca paso dentro del mismo ancho. En las franjas de 60 cm solo ensaya la línea central. No certifica accesibilidad normativa. En 27 564 secciones hay 288 centros ocupados frente a 292 en la base. La diferencia se concentra en Martí, lado −1. En las dos versiones quedan 157 secciones sin alternativa dentro de la franja.

En la prueba de viario con paso de 0,50 m, Martí recupera la muestra de s = 86,50 m en (−606,82 / −210,70). Los siete puntos restantes están en el lado +1 de Pérez Bayer, a 8,5 m, entre 16 y 16,5 m, entre 22,5 y 23 m y entre 30,5 y 31 m desde el inicio. Coinciden con cuatro piezas del mobiliario del paseo, identificadas por `bayer`. En esas siete secciones se puede pasar con el centro del personaje a 0,33–0,91 m del bordillo. Son distintas de las cuatro estrecheces de la acera de enfrente.

Los 157 puntos se concentran en cuatro intervalos preexistentes del lado −1 de Pérez Bayer, vía 316359130. En esa banda de 60 cm no cabe el diámetro de 64 cm del personaje. Los intervalos son −849,99 / −312,36 → −849,53 / −307,64, −848,90 / −301,05 → −848,46 / −296,45, −847,21 / −283,76 → −846,72 / −278,65 y −844,02 / −250,40 → −843,58 / −245,80.

### Paso junto a la farola de Jaume I

Al cruzar de B3.3 a A5, la prueba de empalme señala tres muestras en X ≈ −446,18 y Z entre −174,28 y −173,78. En [el informe de viario](../../viario-b3/README.md) figura como acera oeste ocupada. Comprobada la geometría, el aviso corresponde al **lado +1, levante, junto a CP 1096**. El eje está en −451,832 / −174,260. La [farola de dos brazos](../../../../src/viario/sites.js) está en −445,957 / −174,023.

La acera tiene 1,40 m, la base de colisión mide 26 cm y su centro está a 57 cm del bordillo. Quedan 70 cm por detrás. El muestreo habitual empieza a 35 cm del bordillo y avanza de 25 en 25 cm. Su último intento cae a 85 cm. Se recorrió por detrás del poste, a 1,05 m del bordillo, **sin pisar la calzada**. Con un radio de 34 cm se pasa y con 35,5 cm se produce un contacto. En el límite de 35 cm influye el redondeo de los puntos. El personaje tiene un radio de 32 cm.

El [recorrido de B3.3 hacia A5](../../../../scripts/parcelas-a/paseos-b3.mjs) prolonga la llegada por −445,286 / −178,744 → −445,477 / −174,004 → −445,690 / −168,744, con regreso por los mismos puntos. En la base y en la entrega se han recorrido los 160,10 m de ida y vuelta en 1 060 pasos de simulación. El margen para maniobrar junto al poste es de apenas 3 cm a cada lado. Se conserva el aviso del programa de viario para que se pueda contrastar el ancho útil.

## Tráfico en los tres ramales sin sección

En [B3.4](b34.md#tramos-que-se-pueden-recorrer) quedan tres ramales con el ancho genérico de 4,40 m, señalados como pendientes en [la revisión del viario](../../viario-b3/README.md). Con las lindes reconstruidas, un coche del tráfico ambiental que siga el carril desplazado 1,034 m del eje puede quedarse sin el radio de 0,84 m de la simulación. Para esos dos carriles se necesitarían 3,748 m libres y bien centrados. El jugador puede seguir otra trayectoria.

La [sonda de los ramales](../../../../scripts/parcelas-a/pasajes-b3.mjs) compara la guía de cada sentido con los obstáculos fijos cada 25 cm. En ambas copias se obtienen 18 028 muestras en 289 aristas de 46 vías. En `5d29e3a` todas tienen espacio. En la entrega siguen libres las 18 vías con sección de B3. Las 350 muestras sin margen se concentran en los tres ramales. Son puntos consecutivos de las guías, varios de ellos en los fondos de saco. La tabla separa ese recuento de las vueltas observadas con tráfico.

| Ramal | Muestras sin margen | Radio libre mínimo en el eje | Observación de tráfico en la entrega |
|---|---:|---:|---|
| Escoin, giro sur 24883320 | 23 en un sentido | 1,320 m | Un coche, vuelta al final. No hubo inversión anticipada. |
| Escoin, pasaje norte 24883332 | 159 y 163 | 1,343 m | 17 coches, 18 cambios de sentido antes de llegar al siguiente punto de guía. |
| Europa, fondo 24883392 | 2 y 3 | 2,005 m | Siete coches, seis inversiones junto a las puertas del fondo. |

El radio de la tabla se comprueba por el centro cada 10 cm como máximo. En los dos fondos de saco se dejan 2,60 m para la parte del coche por delante del centro. Se han probado además los cuatro modelos del juego, con física, sin tráfico de paso. En Escoin norte se ensayan por separado la entrada y la salida con el coche ya orientado. La prueba confirma el espacio para un coche centrado. Quedan por confirmar el uso real del paso y la maniobra de vuelta.

- **[Giro sur de Escoin](comparar.html#34-ramalsur).** La traza lateral falla de −300,289 / −209,689 a −305,480 / −207,872. La esquina de CP 1155 en −304,50 / −208,80 queda a 1,586 m del eje. En el otro lado, la linde de CP 1152 deja más de 2,30 m a esa altura. Faltan 29 cm en la primera mano para la guía genérica. Comprobar la posición del carril antes de retranquear el muro curvo. La posible cancela de 34em en la boca de Las Vegas es otra cuestión.
- **[Pasaje norte de Escoin](comparar.html#34-paso).** Desde −314,60 / −282,70 hasta −317,20 / −240,50. Entre CP 1167, 1168 y 1171 por un lado y CP 1175–1177 por el otro el ancho pasa de 2,95 m a 2 m del fondo a 3,02 m a mitad de camino y 3,14 m al acercarse a la boca. Se midió en las progresivas 2, 20 y 38 m. Se conservan las pantallas y el jardín de la piscina. Las [vistas 34bo a 34bs](fuentes-34.md) son de julio de 2013 y están parcialmente difuminadas. Confirmar con imagen reciente si admite vehículos. Si procede el acceso, ensayar un solo coche centrado y comprobar la prioridad en la boca. En las observaciones el vehículo invierte el sentido en torno a X −316,5 y Z −243 a −244, a 10,33–11,58 m del siguiente punto de guía.
- **[Ramal de Europa](comparar.html#34-ramal).** Del extremo −211,50 / −279,70 a −210,60 / −302,40. Las dos puertas de CP 1285 y 1286 están en la foto de noviembre de 2024, tomada desde la boca. La anchura entre esquinas es 5,42 m en el fondo. Es distinta de los 4,40 m de la sección genérica. El problema se concentra en los últimos 75 cm de las guías. El tráfico cambia de sentido a 0,86–1,11 m de su objetivo, en torno a −212,49 / −280,70. Conviene comprobar dónde debe terminar la guía de entrada. En la prueba con el coche del jugador el destino está en −211,55 / −282,75.

Para la observación dinámica se usan las siete posiciones y los 95 segundos por posición del guion de viario. Se compara la distancia al destino con su desplazamiento de carril, usando el umbral de 72 cm del juego. En `5d29e3a` se observan 1, 11 y 8 vueltas al final de las respectivas guías y ninguna anticipada. En la entrega las 24 inversiones anticipadas ocurren sin avance en ese instante. No se detectaron centros de vehículos dentro de los obstáculos con el radio de la simulación. La población cambia entre versiones. Este recuento describe una ejecución y puede variar si cambian los recorridos o el tráfico.

### Esperas en los cruces

La espera máxima de Tirant se repite en la referencia y en la entrega. Con el observador en −700,18 / −260,22, un coche se queda en −700,47 / −256,48 durante 81,25 s. Al comprobar obstáculos fijos con el radio del juego, hay al menos 4,35 m libres alrededor de su centro.

En el cruce de Lleida y Borriana se observa una cola de cinco vehículos en la entrega. A los 90 s, el coche parado en −645,942 / −293,677 tiene otro a 4,08 m, transversal en −648,531 / −296,828. El primero tiene 7,45 m de radio libre de obstáculos fijos y espacio delante hasta 5 m en las muestras del juego. En esa visita desde Martí (−599,80 / −210,54), la espera máxima cambia de 0,95 s en la base a 81,70 s en la entrega. El máximo de la base se registró en Asín. El de la entrega se registró en Lleida. Las secuencias de tráfico difieren, sin solape del coche con el cerramiento de la piscina. Revisar la cesión en torno al nudo −646,10 / −295,70.

### Dónde se produce el roce de Escoin

En la secuencia completa, el GT roza a un peatón en `EscoinDestino`. Sucede en **A6**, todavía a 11,60 m del límite Z = −180. El centro del coche está en X −316,206 / Z −168,399 y el peatón en −317,053 / −168,316. El brazo de la [vía 24034631](../../../../src/viario/sections.js) tiene 3,32 m de ancho, sin acera separada en ese tramo. La distancia lateral al centro del GT es de 0,83 m y la detección de peatones usa un semiancho de 0,94 m más 0,23 m de margen. El daño registrado es cero.

Para localizarlo se observaron las posiciones al activarse [la reacción del peatón](../../../../src/interaction.js), manteniendo las cuatro rutas anteriores, en el mismo orden y con los cuatro coches. En la copia de referencia y en la entrega el guion ordinario registra un roce en 70,15 m. Al ejecutar solo `--solo=EscoinDestino` en la rama de parcelas, el GT recorre 70,16 m sin el roce. Hay que mantener el orden para repetir el encuentro. Esta incidencia es distinta de la duda sobre la cancela [en la otra boca de Escoin, junto a Las Vegas](b34.md).

## Aparcamiento entre Pérez Bayer y el Clot

**Contacto heredado, fuera de las 26 rutas ordinarias.** Al ejecutar `node scripts/fidelidad/recorridos.mjs b3 --conocidos` en `5d29e3a` y en la rama de parcelas, el GT completa 101,86 m y el Pinar entra en contacto en X −837,61 / Z −286,11 en ambas versiones. El programa de reproducción se detiene en ese punto. Es el caso `AparcamientoBayerClot` del [guion de viario](../../../../scripts/viario-b3/recorridos.json).

El Pinar mide 4,892 × 1,960 m en la prueba de colisión. El giro por la vía de servicio 316359140 lo acerca al Cala aparcado en −833,335 / −284,220, registro 558 contando desde cero en la lista de estacionados. La caja del Cala mide 4,112 × 1,760 m. La lectura del instante de contacto en [la simulación de vehículos](../../../../src/streetContacts.js) sitúa los centros a 4,65 m antes de la corrección de la posición. Es el único otro vehículo en un radio de 6 m. Revisar la trayectoria de giro respecto a esa plaza. Se conservan el estacionamiento y los bordillos.

## Desniveles en el límite de propiedad

Las cotas Y son alturas locales del modelo, en metros. Las bocas van de 1,601 a 16,526 m. El mayor desnivel entre jambas se da en el cierre de sombra de Tirant, CP 6246, vista 32aw. La boca mide 5,715 m y se centra en X −729,488 y Z −260,926. De izquierda a derecha desde la calle, el terreno pasa de 12,360 a 12,579 m. En la de las palmeras de Borriana, CP 6231, el cambio es de 0,128 m en 3,860 m de ancho. Para cualquier ajuste del encuentro conviene comprobar los extremos, además del punto medio.

Las 15 bajadas a garaje comienzan entre 0,402 y 0,584 m dentro de la finca. Las puertas interiores quedan a 6,242–13,212 m del frente. La diferencia de cota del pavimento entre el arranque y el pie de la pendiente va de 1,629 a 2,187 m. Son accesos privados con cierre. El viario no se ha recortado para alojar estas rampas.

## Reproducción

Para confrontar dos copias locales, [contraste-viario.mjs](../../../../scripts/parcelas-a/contraste-viario.mjs) recibe la carpeta del juego de partida con sus dependencias. Se ha probado con `5d29e3a`. Además de los ejes, los encuentros, las plazas y los vehículos, comprueba los dos bordes de cada acera como máximo cada 25 cm. Coinciden los 32 138 perfiles de A y los 21 540 de B3. Una diferencia en un registro o en la longitud de una serie detiene la comparación.

```sh
node scripts/parcelas-a/contraste-viario.mjs /ruta/al/juego-de-5d29e3a
```

Desde la raíz del worktree, la sonda de puertas solo lee los datos. La primera salida contiene los 209 umbrales de la intervención, incluida la entrada sin hoja de Las Vegas. La segunda recoge las 30 referencias del viario, entre ellas la curva de la Estació que continuaba desde A. La tercera mide el pavimento de las rampas. Los números de BU y CP son índices en este mapa.

```sh
node scripts/parcelas-a/enlaces-b3.mjs
node scripts/parcelas-a/enlaces-b3.mjs --viario
node scripts/parcelas-a/enlaces-b3.mjs --rampas
node scripts/parcelas-a/aceras-b3.mjs
node scripts/parcelas-a/franjas-b3.mjs
node scripts/parcelas-a/pasajes-b3.mjs --trafico
node scripts/parcelas-a/pasajes-b3.mjs --trafico /ruta/al/juego-de-5d29e3a
node scripts/fidelidad/recorridos.mjs b3 --pie --huecos
```

El [generador del plano](../../../../scripts/parcelas-a/margenes-b3.mjs) usa las colisiones del juego y las columnas de luz, posición y solape de [umbrales-b3.csv](umbrales-b3.csv). Verifica las tres proyecciones de los coches y el paso por detrás de la farola. Para comprobar los datos sin cambiar la entrega, desde la raíz del juego se puede ejecutar lo siguiente.

```sh
node scripts/parcelas-a/margenes-b3.mjs > /tmp/margenes-b3.js
cmp /tmp/margenes-b3.js docs/fidelidad/parcelas/ab3/margenes.js
```

- En [umbrales-b3.csv](umbrales-b3.csv), `X_boca` y `Z_boca` son el centro del hueco sobre la cara exterior. `X_hoja` y `Z_hoja` incorporan el retranqueo y quedan vacíos en la boca abierta. `rampa` identifica una bajada a sótano. `via_proxima` busca un eje delante del hueco, entre 1 y 16 m sobre la normal. Sirve para localizar la finca y puede faltar en patios o laterales. `BU_asociada_al_tramo` pertenece al tramo entero. `solape` y `paso_recto` solo se rellenan si un vehículo estacionado interfiere en la proyección.
- En la misma tabla, `Y_boca` y `Y_suelo_hoja` miden el terreno en el centro y bajo la hoja. Las ternas X, Z, Y de izquierda y derecha corresponden a los extremos del hueco visto desde fuera sobre la cara exterior.
- En [rampas-b3.csv](rampas-b3.csv), `inicio` y `fondo` miden profundidad perpendicular al lindero. X y Z incluyen el desplazamiento lateral de las rampas oblicuas. Y se toma sobre la superficie de la primera y la última pieza del pavimento. El desnivel es positivo en sentido de bajada.
- En [viario-b3.csv](viario-b3.csv), `rebaje` reproduce la decisión de [curbs.js](../../../../src/viario/curbs.js). Se usa el ancho heredado de al menos 2,40 m fuera de una boca. Para las pruebas de finca se eligieron 101 huecos de más de 2,65 m. Entre ambos valores quedan el de CP 1292 en Las Vegas (2,433 m) y la doble hoja del campo de CP 6248 en Tirant (2,467 m). Las fotos de Tirant no permiten deducir un vado. Las dos columnas Y de este inventario miden el suelo bajo la puerta y el bordillo. El resalto del bordillo se calcula aparte.
