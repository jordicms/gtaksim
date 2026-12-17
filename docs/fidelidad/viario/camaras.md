# Las 52 cámaras de control

[Abrir el comparador](comparacion.html) · [Mediciones de las 104 parejas](camaras.csv) · [Fuentes reales](fuentes.md) · [Pruebas](pruebas.md)

Cada enlace de la tabla abre una de las **36 posiciones seleccionadas**. En cada posición hay dos pares independientes, en Alta y Eco. Los otros 16 puntos se incluyen en el control de cobertura y de coste. Se han guardado en la rama las imágenes de las 36 posiciones elegidas, convertidas a WebP sin recorte ni retoque. El comparador funciona desde disco. Solamente el enlace voluntario a Street View necesita conexión.

## Protocolo común

1. Compilar la base local `38723bf` y guardar sus capturas **antes de editarla**. Repetir con la versión de calles. La escena en ambas es el juego habitual con los gráficos mejorados y las texturas KTX2. Los elementos de laboratorio quedan fuera.
2. En una copia temporal de la compilación, [la sonda de diagnóstico](../../../src/graphics/diagnostics/probe.js) sustituye la lista de escenas de prueba por estas cámaras. La simulación se detiene durante la captura, se reinicia su reloj de tráfico y se sitúa al jugador a pie con el coche en −990 / 0. Se captura el lienzo 3D sin interfaz. El comparador contrasta geometría y presentación. La continuidad del recorrido se comprueba por separado en el juego íntegro.
3. Cámara en primera persona, modo 3. Hora del juego **15:43**. El rumbo de tabla es geográfico en sentido horario desde el norte, igual al ángulo local en grados más 49°. El CSV conserva el ángulo local en radianes y el ajuste vertical de cámara `lift`, −1,24 salvo −0,215 en la vista hacia la torre. La coordenada Y es la del ojo en el mundo del juego, obtenida de la matriz de cámara. Se repite en la segunda toma aunque se haya elevado la acera en ese punto. El juego jugable conserva su altura de pisada normal.
4. Chrome con WebGL 2 y relación de píxeles 1. Alta a 1280 × 720, Eco a 844 × 390 con entrada táctil emulada. Se espera a que finalicen la cola de sectores, los materiales y los modelos, y se dejan pasar 20 fotogramas antes de leer el lienzo. La proyección de Eco es más ancha. Se compara cada modo con su propio perfil.
5. Validar identificador, posición, reloj, velocidad, perfil, resolución, carga de modelos y los 32 coeficientes de las matrices de mundo y proyección. La diferencia máxima absoluta entre dos coeficientes correspondientes fue inferior a 2 × 10⁻¹⁶. En las 104 parejas el punto estaba libre a nivel de calle con radio 0,34 m en las dos versiones.

## Lectura de las referencias

La última columna indica **vista real, separación aproximada en planta y rumbo de la foto**. No presupone coincidencia de lente o altura con el vehículo de captura. Algunos puntos son contravistas del mismo cruce. Las esferas de usuario de la costa son especialmente aproximadas. El enlace a la imagen real, su antigüedad y qué respalda están en [fuentes.md](fuentes.md). «—» significa que no se seleccionó esa posición para la galería.

| A | Cámara | Encuadre | X / Z (m) | Y (m) | Rumbo | Foto de contexto |
|---|---|---|---|---:|---:|---|
| 1 | [constitucio](comparacion.html#constitucio/Alta/par) | Sant Tomàs · acceso a la Constitució | -970,10 / -266,00 | 22,208 | 216,6° | V01 · 6 m · 217° |
| 1 | [creus](comparacion.html#creus/Alta/par) | Sant Tomàs · les Creus y Els Dolors | -974,30 / -235,10 | 22,278 | 57,8° | V02 · 5 m · 58° |
| 1 | plaza | La Constitució · salida por les Creus | -912,20 / -224,90 | 20,398 | 334,5° | — |
| 1 | [trinquet](comparacion.html#trinquet/Alta/par) | Sant Tomàs · Trinquet | -964,00 / -339,00 | 22,030 | 228,1° | V04 · 7 m · 223° |
| 1 | [font](comparacion.html#font/Alta/par) | Salida a Metge Segarra | -985,60 / -265,80 | 22,727 | 320,0° | V05 · 6 m · 322° |
| 1 | iglesia | Sant Tomàs · iglesia hacia el sur | -972,20 / -262,30 | 22,271 | 218,8° | — |
| 1 | [boca-dolors](comparacion.html#boca-dolors/Alta/par) | Sant Tomàs · entrada de Els Dolors | -975,45 / -228,20 | 22,296 | 286,4° | V03 · 1 m · 286° |
| 2 | dolors | Els Dolors · plaza y cruce | -1038,10 / -164,30 | 24,029 | 255,6° | — |
| 2 | [dolors-baja](comparacion.html#dolors-baja/Alta/par) | Els Dolors · hacia Secretari Chornet | -1062,40 / -83,30 | 24,700 | 241,7° | V07 · 4 m · 239° |
| 2 | [pau](comparacion.html#pau/Alta/par) | Sant Tomàs · la Pau y Bad Salzdetfurth | -980,70 / -148,00 | 22,484 | 230,2° | V08 · 1 m · 225° |
| 2 | [dolors-plaza](comparacion.html#dolors-plaza/Alta/par) | Plaça dels Dolors · contrasentido a pie | -1055,48 / -118,70 | 24,452 | 63,9° | V09 · 3 m · 53° |
| 2 | [barbera](comparacion.html#barbera/Alta/par) | Josep Barberà i Ceprià · hacia Estació | -975,58 / -81,13 | 23,063 | 142,4° | V46 · 13 m · 162° |
| 2 | chornet | Secretari Chornet · hacia Sant Tomàs | -912,55 / -17,80 | 22,630 | 324,8° | — |
| 2 | bayer | Bayer y la Pau | -908,80 / -128,80 | 20,776 | 142,2° | — |
| 3 | estatut | L’Estatut · salida a Bayer | -899,90 / -111,50 | 20,717 | 51,9° | — |
| 3 | estacio | Plaça de l’Estació · salida de la Pau | -858,60 / -124,05 | 19,564 | 152,7° | — |
| 3 | moll | Plaça de l’Estació · Moll del Raïm | -817,38 / -110,33 | 18,619 | 118,9° | — |
| 3 | [esquina](comparacion.html#esquina/Alta/par) | Torre Sant Vicent · Mossén Elíes | -738,00 / -90,16 | 16,705 | 327,6° | V13 · 4 m · 325° |
| 3 | [estacio-sur](comparacion.html#estacio-sur/Alta/par) | Plaça de l’Estació · cruce de Miquel Peris | -811,80 / -49,10 | 19,410 | 42,1° | V12 · 12 m · 43° |
| 3 | [anden](comparacion.html#anden/Alta/par) | Plaça de l’Estació · desde las terrazas | -853,80 / -138,50 | 19,310 | 216,5° | V10 · 2 m · 217° |
| 3 | [vial](comparacion.html#vial/Alta/par) | Plaça de l’Estació · pasos y aparcamiento | -816,23 / -93,30 | 18,784 | 39,3° | V11 · 11 m · 40° |
| 3 | poliesportiu | Eje peatonal y ciclista de la piscina | -728,00 / -87,29 | 16,476 | 142,3° | — |
| 4 | [tirant](comparacion.html#tirant/Alta/par) | Torre Sant Vicent · Tirant lo Blanc | -675,00 / -87,00 | 15,195 | 324,2° | V14 · 1 m · 324° |
| 4 | [torre-inicio](comparacion.html#torre-inicio/Alta/par) | Torre Sant Vicent · hacia la playa | -661,00 / -83,75 | 14,833 | 139,8° | V15 · 12 m · 143° |
| 4 | [tramuntana](comparacion.html#tramuntana/Alta/par) | Torre Sant Vicent · Tramuntana | -554,10 / -80,80 | 12,374 | 143,4° | V16 · 18 m · 322° |
| 4 | [joaquin](comparacion.html#joaquin/Alta/par) | Final de Joaquín Ibáñez García | -596,00 / -140,00 | 11,158 | 322,5° | V36 · 7 m · 316° |
| 5 | [jaume](comparacion.html#jaume/Alta/par) | Gran Avinguda Jaume I · desde el sur | -453,30 / -49,30 | 9,696 | 44,4° | V17 · 9 m · 43° |
| 5 | [jaume-eje](comparacion.html#jaume-eje/Alta/par) | Torre Sant Vicent · cruce de Gran Avinguda | -432,30 / -74,70 | 9,367 | 322,5° | V19 · 5 m · 317° |
| 5 | [jaume-vuelta](comparacion.html#jaume-vuelta/Alta/par) | Gran Avinguda Jaume I · desde el norte | -456,80 / -97,15 | 10,156 | 226,5° | V18 · 3 m · 228° |
| 5 | [parada](comparacion.html#parada/Alta/par) | Gran Avinguda · parada de autobús | -453,62 / -137,95 | 7,479 | 49,9° | V54 · 12 m · 45° |
| 5 | jaume-pie | Gran Avinguda · espera peatonal | -465,90 / -69,43 | 10,229 | 151,4° | — |
| 6 | [escoin](comparacion.html#escoin/Alta/par) | Torre Sant Vicent · Mossén Escoin | -312,50 / -68,00 | 6,129 | 322,3° | V21 · 7 m · 322° |
| 6 | bartolo | Torre Sant Vicent · Frai Bartolo | -304,50 / -64,70 | 5,933 | 141,2° | — |
| 6 | [corte](comparacion.html#corte/Alta/par) | Torre Sant Vicent · llegada a la Corte | -196,90 / -59,60 | 4,336 | 138,1° | V23 · 4 m · 142° |
| 6 | [giro](comparacion.html#giro/Alta/par) | La Corte · hacia Torre Sant Vicent | -181,20 / -45,50 | 4,151 | 46,1° | V24 · 0 m · 50° |
| 7 | [paseo](comparacion.html#paseo/Alta/par) | Torre Sant Vicent · tramo peatonal | -157,00 / -57,70 | 3,972 | 141,8° | V26 · 4 m · 142° |
| 7 | [peatonal](comparacion.html#peatonal/Alta/par) | Torre Sant Vicent · al paseo | -89,10 / -53,25 | 3,349 | 141,9° | V27 · 1 m · 143° |
| 7 | [bernat](comparacion.html#bernat/Alta/par) | Ferrandis Salvador · encuentro con Bernat Artola | -16,30 / -64,00 | 2,752 | 227,2° | V28 · 3 m · 225° |
| 7 | [corte-norte](comparacion.html#corte-norte/Alta/par) | La Corte · parada y aparcamiento | -177,30 / -76,80 | 4,174 | 55,6° | V25 · 2 m · 58° |
| 7 | frente | Paso desde la Corte al paseo | -172,40 / -58,63 | 4,113 | 143,0° | — |
| 7 | [pouet](comparacion.html#pouet/Alta/par) | Paso El Pouet | -26,90 / -12,56 | 2,600 | 321,1° | V29 · 3 m · 325° |
| 7 | mar | Plaza peatonal · Torre Sant Vicent | -33,00 / -50,09 | 2,835 | 141,9° | — |
| 8 | [rotonda](comparacion.html#rotonda/Alta/par) | Ferrandis Salvador · rotonda del Torreón | -78,90 / 170,10 | 2,484 | 79,7° | V35 · 9 m · 77° |
| 8 | rotonda-pie | Glorieta · llegada del paseo | -60,05 / 136,50 | 2,396 | 252,9° | — |
| 8 | parque | Ferrandis Salvador · hacia la torre | -32,13 / 49,50 | 2,329 | 75,6° | — |
| 8 | [rotonda-retorno](comparacion.html#rotonda-retorno/Alta/par) | Giro de salida hacia Farcha | -68,10 / 148,41 | 2,421 | 278,9° | V31 · 6 m · 260° |
| 8 | [farcha-pie](comparacion.html#farcha-pie/Alta/par) | Ferrandis Salvador · llegada de Farcha | -51,20 / 110,61 | 2,338 | 75,4° | V32 · 4 m · 75° |
| 9 | [torre](comparacion.html#torre/Alta/par) | Tarima · torre de Sant Vicent | 15,20 / 21,00 | 1,840 | 359,7° | V33 · 6 m · 0° |
| 9 | [playa](comparacion.html#playa/Alta/par) | Paseo · acceso a la arena | 3,60 / 36,20 | 1,889 | 90,3° | V33 · 15 m · 0° |
| 9 | arenal | Acceso a la playa junto a la torre | 1,25 / 124,50 | 1,675 | 124,1° | — |
| 9 | [parque-tarima](comparacion.html#parque-tarima/Alta/par) | Tarima del parque y salida hacia la torre | 0,80 / 133,70 | 1,704 | 46,0° | V61 · 44 m · 10° |
| 9 | [playa-sur](comparacion.html#playa-sur/Alta/par) | Desde el acceso sur hacia la plaza | 6,90 / 110,15 | 1,660 | 24,5° | V34 · 34 m · 124° |

Los puntos comunes son **constitucio** (iglesia y acceso a la Constitució), **dolors-plaza**, **anden** y **vial** (Estació), **jaume-eje**, **corte** y **giro**, **rotonda** y **torre**. La plaza de la Constitució se comunica por el entorno de les Creus. No se crea una intersección directa nueva con Sant Tomàs. La cámara **torre** mira al monumento desde la zona de la pasarela.
