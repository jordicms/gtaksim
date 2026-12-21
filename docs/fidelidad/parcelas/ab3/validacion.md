# Comprobación de parcelas · A y B3

[Guía de la ronda](README.md) · [Sin pistas](comparar.html#prueba) · [Selección de vistas](comparar.html#a1-enlacecreus/breve) · [Accesos y avisos para viario](viario.md)

Base local `5d29e3a`. El [cierre selectivo de A](a.md) quedó separado en `4b6507e`. La versión jugable de A y B3 empleada en las comparaciones es `7257222`. Los controles se ejecutan desde la raíz de esta copia con las dependencias de la versión integrada.

## Qué se recorrió

La cámara del comparador se coloca directamente para repetir el encuadre. Los recorridos siguientes se hicieron aparte en la simulación del juego. A pie se fija el inicio de cada prueba y se camina de ida y vuelta sin recolocar al personaje durante el trayecto. Se comprueba cada paso contra la trayectoria prevista.

| Casilla | Idas y vueltas | Metros, ida y vuelta | Pasos simulados | Umbrales de parcela |
|---|---:|---:|---:|---:|
| [B3.1](b31.md) | 10 | 775,94 | 5 130 | 9 |
| [B3.2](b32.md) | 18 | 3 466,82 | 22 884 | 65 |
| [B3.3](b33.md) | 23 | 2 985,86 | 19 752 | 79 |
| [B3.4](b34.md) | 26 | 2 956,94 | 19 596 | 56 |
| **B3** | **77** | **10 185,56** | **67 362** | **209** |

- **Puertas y jardines.** Se prueba el acercamiento peatonal y se comprueba que las 208 puertas cerradas detienen el movimiento. La [entrada del patio de Las Vegas](comparar.html#34-courtgate) permanece abierta. Se distinguen las 15 pendientes de sótano y el espacio disponible para maniobrar delante de las hojas. Hay [tres aproximaciones perpendiculares comprometidas por coches en Jaume I](b33.md#tres-aparcamientos-que-revisar-con-viario).
- **Remates.** Se ensayan pequeños rodeos en U en 59 extremos que no coinciden con otro cierre medido ni con una boca abierta ni con el borde de B3. Se puede rodear la red de tenis en dos puntos, los setos interiores de los conjuntos de Las Vegas en cinco y los finales de los pasajes de garajes de Martí en cuatro. La prueba cubre ese entorno inmediato. No equivale a explorar todas las trayectorias posibles del mapa.
- **Aceras.** La comprobación de viario da 2 081 m transitables, siete puntos ocupados, siete pasos libres y 19 aceras continuas en el límite. Se amplió a 27 564 secciones, incluidas las bandas estrechas. Persisten los mismos cuatro intervalos de Pérez Bayer. En la unión de Jaume I con A, la prueba de viario indica una interrupción. Se [pasó andando en ambos sentidos por detrás de la farola](viario.md#paso-junto-a-la-farola-de-jaume-i). [Posiciones, anchos y límites de la comprobación](viario.md#diferencias-de-planta-y-recorrido-a-pie).
- **Comercios.** El recorrido de viario llega a [los siete locales de B3](b31.md#las-siete-llegadas-comerciales-de-b3), con ruta máxima de 1 062,67 m. La comprobación de accesos de A y su junta con B3 cubre 180 aproximaciones y 18 idas y vueltas seleccionadas, entre ellas las entradas de Consum y la Estació. Los siete locales están incluidos en el ámbito de las dos comprobaciones.
- **Maniobras.** Los cuatro modelos recorren el patio, el ramal de Europa y los giros de Escoin con la física del juego. En Escoin norte se prueban los dos sentidos del pasaje, con un coche a la vez. Se completaron 36 trayectos con obstáculos fijos y sin tráfico, 1 008,13 m en 17 865 pasos de simulación.
- **Rutas de viario.** Se usa Rapier con los cuatro modelos y 26 rutas, limitando el tráfico de paso para aislar las colisiones. Los 104 trayectos coinciden con la base. Las distancias impresas por trayecto, redondeadas al centímetro, suman 29 053,95 m. Se mantiene el [roce sin daño del GT con un peatón en A6](viario.md#dónde-se-produce-el-roce-de-escoin) que [ya registraba la base](../../viario-b3/README.md). La [prueba aparte del fallo conocido de aparcamiento](viario.md#aparcamiento-entre-pérez-bayer-y-el-clot) reproduce el mismo contacto entre vehículos en ambas versiones.
- **Tráfico ambiental.** Hay tráfico en 45 vías y peatones que cruzan los siete pasos. El análisis de 18 028 posiciones de las guías detecta diferencias respecto a la base en [tres ramales con anchura genérica](viario.md#tráfico-en-los-tres-ramales-sin-sección). En dos de ellos se ven cambios de sentido anticipados al ejecutar la simulación. Se entregan las [coordenadas de las esperas largas](viario.md#esperas-en-los-cruces) para revisar las prioridades.
- **Bordes públicos.** La comparación con la base suma 53 678 perfiles de acera entre ambos lados de la calle, 32 138 en A y 21 540 en B3. Se comprobaron los bordes de calzada y acera, los huecos, los vados, los pasos, el estacionamiento y los obstáculos de viario. Para repetirla se usa [el contraste de trazados](viario.md#reproducción).
- **Centro y torre.** El recorrido de integración desde el centro hasta el Torreón cubre 1 791,88 m a pie y 1 744,65 m en coche. En A se mantienen el acceso de Canadá, el reparto de locales de Sapa, las cancelas de Artola y los escalones de la Corte.

## Recorridos entre casillas

Para comprobar también lo que queda entre el final de una prueba y el principio de otra, [paseos-b3.mjs](../../../../scripts/parcelas-a/paseos-b3.mjs) admite la opción `enlaces`. Los 20 trayectos de esta segunda serie se recorren de ida y vuelta con el mismo personaje. Suman 974,97 m y 6 464 pasos de simulación. En total se hicieron 97 idas y vueltas, 11 160,52 m y 73 826 pasos de simulación. Se suman las distancias antes de redondearlas. Cuentan los tramos compartidos cada vez que el personaje pasa por ellos.

| Dónde | Idas y vueltas | Metros | Puntos que se comprueban |
|---|---:|---:|---|
| B3.1 y paso a B3.2 | 6 | 681,06 | [Pérez Bayer hasta Estafeta](comparar.html#31-rebost), [parra del Clot](comparar.html#31-parra), giro del campo y las dos aproximaciones a la escuela desde [Borriana](comparar.html#31-borriana) y [Asín Osés](comparar.html#32-esc). |
| B3.2 y B3.3 | 8 | 180,10 | Los dos lados al llegar a Oceania por [Alacant](comparar.html#33-setos), [Borriana](comparar.html#32-co4), [Asín Osés](comparar.html#32-co2) y [Martí](comparar.html#33-co6). Los ocho trayectos cruzan X = −540. |
| B3.3 y B3.4 | 6 | 113,81 | Los dos lados de [Amèrica](comparar.html#34-americac), [Europa](comparar.html#34-casa8) y [Las Vegas](comparar.html#34-cortec) en las bocas de Àfrica. |

En Pérez Bayer se llega al extremo de la casilla por la acera ancha del lado de los edificios. Los coches y el mobiliario impiden seguir siempre por el centro de esa acera. La franja del mercado al otro lado de la calzada conserva los cuatro estrechamientos. En el Clot se recorrió la acera junto a la finca y se comprobó la vista desde el carril junto al mercado. [Cotas y diferencia de orientación del Clot](viario.md#diferencias-de-planta-y-recorrido-a-pie). Las uniones en las bocacalles comprueban que las parcelas no cierran el paso. No todas tienen un paso de peatones pintado.

## De las fuentes a la fachada

Las cuatro fichas contienen 385 orientaciones de Street View en 185 posiciones distintas. Hay 325 de noviembre de 2024 y 60 anteriores. La fecha corresponde a la vista consultada. Hay 130 enlaces diferentes a fichas de Catastro. Al contar las fincas que aparecen en dos casillas, suman 136 consultas en las tablas. Una consulta, F6253, no devolvió foto. Para el fondo de la pista se han mantenido las [reservas de Oceania](b33.md).

Se cruzaron las claves usadas en los 1 162 alzados, los 444 tramos de lindero y las 321 retiradas de cerramientos genéricos con los cuatro inventarios. Las 326 claves distintas se encuentran en las fichas. El control de las comparativas comprueba también que las 783 referencias de las imágenes de B3 llevan al mismo enlace y, para las vistas de calle, muestran el mismo mes. La existencia de una referencia no acredita cada medida. En las fichas de [B3.1](b31.md), [B3.2](b32.md), [B3.3](b33.md) y [B3.4](b34.md) se separan los rasgos visibles de lo estimado y lo pendiente.

## Entrada al juego

Se abrió el archivo local `Brisa.html` sin conexión, con la interfaz y la selección de calidad del juego. En las tres llegadas se retiró la portada, quedó activa la vista 3D con gráficos mejorados y se comprobó la calle. No hubo errores de JavaScript, pérdida de contexto ni errores de WebGL en estos arranques.

| Probar el punto | Perfil y lienzo del juego | Qué se ve al empezar |
|---|---|---|
| [Borriana a pie](../../../../Brisa.html?vista=calle-carrer-de-borriana) | Alta, 1 376 × 774 | [El personaje aparece en la acera, junto a la hoja oscura](llegadas/entrada-borriana.jpg) |
| [El Clot a pie](../../../../Brisa.html?vista=calle-carrer-del-clot) | Eco, 844 × 390 | [Se ve la torre de servicio desde la malla de la parra](llegadas/entrada-clot.jpg) |
| [Europa en coche](../../../../Brisa.html?punto=-382.34,-313.57) | Alta, 1 376 × 774 | [El coche apunta al vuelo de vidrio y al seto de las casas](llegadas/entrada-europa.jpg) |

En el Clot se simuló la entrada táctil con densidad 2 en Chromium. La captura de pantalla incluye los mandos y mide 1 688 × 780. El espacio de dibujo 3D mide 844 × 390. Estas tres capturas de partida sirven para revisar la llegada y se guardan aparte de las comparativas. No se midieron reinicios, temperatura ni velocidad de dibujo en un dispositivo físico.

## Comparación visual

Se guardan 321 puntos. Hay 278 a la altura de los ojos, nueve a pie en tercera persona y 34 desde el coche. El mismo punto tiene dos tomas en Alta y dos en Eco. Son 642 parejas y 1 284 imágenes. La posición, orientación, hora, modo, inclinación, campo de visión, resolución y cantidad de sectores cargados se contrastan por pareja antes de exportar. Los enlaces a cada referencia aparecen debajo de la imagen. Se repite la cámara del juego entre el antes y el después. Una referencia de calle puede corresponder a otra posición desde la que se aprecia la misma finca. En [Borriana](comparar.html#31-encoche) se usó una vista oblicua desde el otro lado del mercado porque las tomas de la misma acera son anteriores a las casas. Se comprobó la lectura sin red de las 1 284 imágenes.

- **Reconocimiento.** [Sin pistas](comparar.html#prueba) presenta 16 vistas de A y B3 sin indicar la calle. Se probó el visor sin conexión en Chromium con ventanas de 1 376 × 874, 375 × 780, 320 × 620 y 844 × 390. En las cuatro se verificaron las 16 preguntas, su respuesta, la ocultación al avanzar, el selector de calidad y la recarga. También se ensayaron el teclado, los controles táctiles y el separador. Queda por medir el reconocimiento con personas que conozcan las calles.
- **[Plano de accesos y pasajes](margenes.html).** Se probaron los siete puntos y los tres botones de posición de cada uno sin conexión en Chromium, en los cuatro tamaños anteriores y a 1 024 × 770. Se verificaron la selección táctil, el teclado, el encuadre del tramo entero, la vuelta a la posición inicial, la recarga y el paso de Pinos al comparador y de vuelta al mismo portón. Los datos se pueden [regenerar y cotejar](viario.md#reproducción). Tanto el plano como las fotografías del comparador quedan fuera del juego.
- **Enlaces al juego.** Se comprobó la llegada a pie de los 12 destinos distintos enlazados en la guía y las fichas. Para las 34 vistas en coche, la proyección sobre el carril del juego conserva la orientación y difiere como máximo 4,81 mm de la posición de captura. Cada coche se dejó quieto tres segundos a 30 pasos de simulación por segundo. No hubo solapes con coches aparcados, contactos con el tráfico, daños ni desplazamientos de un centímetro o más.

### Volver a tomar las imágenes

[Repetir las vistas](../../../../scripts/parcelas-a/repetir-vistas.mjs) usa el juego compilado en el directorio desde donde se ejecuta y las cámaras incluidas con el guion. Hace falta Chrome o la ruta de un ejecutable de Chromium en `BRISA_CHROME`. La prueba se hizo con Chromium para ejecución sin ventana y Metal. No necesita red.

1. Ejecuta `npm run build` en la copia que quieras fotografiar. El guion se detiene si el paquete de `Brisa.html` no coincide con el código local.
2. Para una revisión rápida, ejecuta `node scripts/parcelas-a/repetir-vistas.mjs 31-piscina 33-eu2`. Usa los identificadores de los enlaces del comparador, sin el sufijo `-eco`. Cada vista se toma en ambas calidades.
3. Para contrastar recuentos, ejecuta `node scripts/parcelas-a/repetir-vistas.mjs --serie 31-estacio 31-piscina 31-encoche`. Se recorre la serie original de 26 puntos del barrio y solo se guardan esos tres. Para otra versión, entra en la raíz de la otra copia compilada y usa la ruta absoluta de este mismo guion. `--todas` recorre las nueve series completas.
4. La primera línea de salida indica una carpeta temporal nueva. Por cada toma hay un JPEG y un JSON con la cámara y la terna de triángulos, llamadas y sectores. El guion comprueba el encuadre antes de guardar. Usa una página temporal que se retira al terminar. No sobrescribe la galería ni las compilaciones.

El campo `arrival` de [vistas.js](vistas.js) conserva el punto que recibe el juego **antes** de colocarlo en el carril y la hora de arranque. Las coordenadas `xz` se miden una vez colocado el jugador. Al reconstruir las 321 llegadas en Node se obtuvo la misma posición y una diferencia angular máxima inferior a 3 × 10⁻¹⁶ radianes.

Para una comprobación independiente se repitieron ocho cámaras desde las dos compilaciones en Alta y Eco. Las 32 tomas coincidieron en posición y orientación. El orden de paso importa para el rendimiento. En la revisión rápida de Pérez Bayer 13, tras salir de Tamarindos, quedaron cargados 47 sectores en Alta. En la serie original son 46. La opción `--serie` repite las paradas previas, el orden de las calidades y la separación en grupos de hasta 43 imágenes por perfil.

Se repitió la serie de B3.1 desde ambas copias. Para [la Estació](comparar.html#31-estacio), [Pérez Bayer 13](comparar.html#31-piscina) y [Borriana desde el coche](comparar.html#31-encoche) coincidieron los sectores, las llamadas y los triángulos. Los 12 JPEG obtenidos resultaron idénticos byte a byte a las capturas correspondientes antes de convertirlas a WebP. Es una comprobación en el mismo equipo.

Tras el ajuste de [las dos medianeras de Martí](b32.md#accesos-y-viario) se volvieron a tomar las 321 vistas de la entrega en ambas calidades siguiendo todas las series. Las 642 reprodujeron la cámara guardada. Frente a la revisión anterior `8d72bd6` coincidieron los sectores, las llamadas y los triángulos en cada toma. Se conservaron los 628 archivos cuya captura JPEG era idéntica y se actualizaron los 14 restantes. En la [vista desde el coche](comparar.html#32-co3) se puede seguir la línea de las lamas junto a la acera, a la izquierda.

### Coste por encuadre

Los recuentos se refieren a la escena completa. Cada cifra es la diferencia entre final y base, medida por pareja. La última columna es la mediana de los porcentajes individuales. Una misma finca puede aparecer desde varios puntos. Estas medidas describen el coste de dibujo en esos encuadres y no equivalen a fotogramas por segundo.

| Zona | Calidad | Puntos | Llamadas, mediana | Mayor aumento de llamadas | Triángulos, mediana | Variación relativa, mediana |
|---|---|---:|---:|---:|---:|---:|
| A | Alta | 34 | +10 | +27 | +128 091 | +4,99 % |
| A | Eco | 34 | +3 | +18 | +57 411 | +4,44 % |
| B3.1 | Alta | 26 | +7 | +35 | +100 683 | +5,77 % |
| B3.1 | Eco | 26 | +5 | +12 | +49 602 | +4,97 % |
| B3.2 | Alta | 58 | +7 | +43 | +241 462 | +11,65 % |
| B3.2 | Eco | 58 | +7 | +29 | +115 874 | +9,92 % |
| B3.3 | Alta | 81 | +4 | +36 | +365 372 | +16,40 % |
| B3.3 | Eco | 81 | +3 | +31 | +187 731 | +16,71 % |
| B3.4 | Alta | 122 | +4 | +50 | +297 929 | +12,89 % |
| B3.4 | Eco | 122 | +3 | +34 | +160 271 | +12,64 % |
| B3 | Alta | 287 | +5 | +50 | +302 440 | +13,02 % |
| B3 | Eco | 287 | +4 | +34 | +154 992 | +13,09 % |

Los 287 puntos de B3 incluyen los dos lados de las calles, las bocacalles y vistas de control de los jardines. En la mediana de estos encuadres se añaden cinco llamadas de dibujo en Alta y cuatro en Eco. El incremento de triángulos es mayor en B3.3, donde coinciden los jardines y las torres. Los totales de A incluyen lo que se ve ahora de B3 desde el borde de A. La [ficha de A](a.md#control-de-la-intervención) separa el coste del primer cierre.

### Dónde sube más el coste de dibujo

- En Alta, el mayor aumento de llamadas está en [Amèrica, las tres palmeras](comparar.html#34-seto). Son 574 frente a 524 con 48 sectores. En Eco se da en [la esquina de Las Vegas con Àfrica](comparar.html#34-lacurva-eco), 231 frente a 197 con 23 sectores.
- El mayor incremento de triángulos está en [Europa con Àfrica](comparar.html#33-salida) en Alta, de 2 368 625 a 2 878 566. En Eco está en [la terraza de vidrio de Europa](comparar.html#33-geo-eco), de 1 422 484 a 1 695 217. Son buenas posiciones para contrastar en teléfono porque hay chalés, jardines y torres en una misma vista.

## Geometría residente

Medición de los búferes de geometría en MiB con la escena pequeña de Node en las mismas diez paradas. Cada parada termina sin sectores pendientes. Se repite el itinerario y se comprueba la igualdad de las dos vueltas. Los puntos de B3 son (−831, −248), (−631, −261), (−458, −251) y (−295, −250). Para Consum y Tamarindos se usan (−392, −69) y (−29, −177).

| Posición | Sectores | Base | Tras A | Tras B3 | Diferencia con base | Materiales de base → final |
|---|---:|---:|---:|---:|---:|---:|
| Centro | 20 | 149,24 | 148,05 | 150,31 | +1,07 | 1006 → 997 |
| Torreón | 18 | 181,22 | 177,11 | 172,77 | −8,45 | 990 → 970 |
| Gran Avinguda 217 | 22 | 131,24 | 131,24 | 131,24 | 0,00 | 1010 → 1010 |
| Voramar | 18 | 124,34 | 124,34 | 124,34 | 0,00 | 961 → 961 |
| B3.1 | 22 | 169,09 | 166,30 | 170,04 | +0,95 | 1025 → 1014 |
| B3.2 | 23 | 187,44 | 183,25 | 189,03 | +1,59 | 1050 → 1035 |
| B3.3 | 24 | 205,29 | 199,31 | 202,54 | −2,75 | 1072 → 1052 |
| B3.4 | 23 | 207,89 | 201,35 | 201,02 | −6,87 | 1054 → 1034 |
| Consum | 24 | 212,39 | 205,50 | 204,69 | −7,70 | 1074 → 1042 |
| Tamarindos | 22 | 195,88 | 190,17 | 186,84 | −9,04 | 1025 → 1004 |

- La geometría inicial es de 116,86 MiB. Se conservan 79 lienzos iniciales, equivalentes a 137,63 MiB si se cuentan cuatro bytes por píxel. Las fotos y los WebP del comparador quedan fuera del juego. Los cierres usan los atlas existentes.
- La mayor subida en geometría es de 1,59 MiB en B3.2, un 0,85 % respecto a la base. En B3.3 y B3.4 baja 2,75 y 6,87 MiB respectivamente. Se han agrupado vértices coincidentes y compactado normales y colores en las tres mallas de cerramientos. Los valores que exceden el intervalo se mantienen en coma flotante. Se omiten caras interiores de tramos continuos. Las palmeras comparten la copa y se reutilizan las formas de los troncos, las ramas y las macetas.
- En la prueba final se crearon 254 sectores y se liberaron 254 al cerrar la escena. Las tres mallas de cierres reutilizan un material cada una mientras se descargan y cargan los barrios. En las cuatro paradas de B3 se cuentan entre 11 y 20 materiales activos menos que en la base. Estas cifras no miden el consumo total del navegador ni el de la GPU, ni permiten concluir nada sobre los reinicios en un teléfono físico.

## Tamaño del juego local

El archivo de juego sin conexión pasa de 17 678 926 a 18 069 920 bytes. La diferencia es de 381,83 KiB, un 2,21 %. Al comprimir ambos archivos en local con gzip de nivel 6 se obtienen 11 048 158 y 11 225 752 bytes, respectivamente. Esta segunda cifra sirve como referencia de compresión, sin medir una descarga. El juego no incluye las imágenes, los enlaces ni los metadatos de la galería.

## Reproducción

```sh
node --test --test-concurrency=1 test/medianeras.test.mjs test/parcelas-b3.test.mjs test/parcelas-paneles.test.mjs test/viario-b3.test.mjs
node scripts/parcelas-a/accesos.mjs
node scripts/parcelas-a/paseos-b3.mjs
node scripts/parcelas-a/paseos-b3.mjs enlaces
node scripts/parcelas-a/coches-b3.mjs
node scripts/parcelas-a/extremos-b3.mjs
node scripts/parcelas-a/aceras-b3.mjs
node scripts/parcelas-a/franjas-b3.mjs
node scripts/parcelas-a/pasajes-b3.mjs --trafico
node scripts/fidelidad/recorridos.mjs b3
node scripts/fidelidad/recorridos.mjs b3 --comercios
node scripts/fidelidad/recorridos.mjs b3 --pie --huecos
node scripts/fidelidad/recorridos.mjs b3 --trafico
node scripts/rutas-integracion.mjs --pie
node scripts/rutas-integracion.mjs
node --expose-gc scripts/parcelas-a/memoria.mjs --compartidos
node scripts/parcelas-a/comparativas.mjs --jugar
npm run check
```

Para repetir solo una casilla, por ejemplo la de Oceania, se puede usar `node scripts/parcelas-a/paseos-b3.mjs B3.3`. Para medir la base se emplea el mismo archivo `memoria.mjs` dentro de una copia local de `5d29e3a` con las mismas dependencias y recursos, sin la opción `--compartidos`. En la rama de trabajo, `--jugar` comprueba las claves de fuentes del modelo y las llegadas con la simulación del juego. La opción `--compartidos` controla la reutilización de materiales durante las dos vueltas. Las pruebas específicas del cierre A se detallan [en su ficha](a.md#control-de-la-intervención).

## Resultado de las pruebas

**`npm run check` pasó en local con 933 pruebas correctas**, cero fallos, cero canceladas, cero omitidas y cero pendientes. La compilación previa del mismo comando generó 440 sectores con detalles. Se usaron Node 23.10.0 y npm 11.6.2.

Las pruebas específicas están incluidas en esa cifra. Cubren las 30 comprobaciones de parcelas de B3, las ocho de paneles y la convivencia con el viario de A y B3, Artola y Voramar, las referencias comerciales, las medianeras, las familias de edificios, las azoteas, las balconadas y las llegadas a pie. Las distancias, observaciones de tráfico, medidas de memoria, lecturas de imágenes y arranques de navegador del informe son comprobaciones adicionales.
