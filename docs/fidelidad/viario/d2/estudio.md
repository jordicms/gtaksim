# D2 · Estudio previo

[Resultado aplicado](README.md). Este texto recoge la propuesta y las medidas sobre `02aa7ef`, antes de construir el lote. Las 112 imágenes de aquella base están en la carpeta `partida` y se abren desde las vistas.

**Propuesta para después de integrar D1.** Ocho casillas contiguas de D. El juego conserva el viario que había aquí. Los estudios, las medidas y las imágenes de esta carpeta quedan fuera de la compilación. El [inventario de avance](../avance.json) se mantiene en **98 de 167** en la candidata. Siguen pendientes 42 de D y 27 de E.

Abrir las 56 vistas en Alta y Eco · [Fotos de calle](calle.md) · [Fuentes y método](lecturas.md) · [Aquarama y la bajada a la playa](accesos.md) · Probar D1


## Por qué este bloque

Propongo enlazar **−6,4** con **−7,5 · −6,5 · −5,5 · −4,5 · −3,5 · −2,5 · −1,5**. El primer tramo prolonga el lateral del recinto de D1 hasta la T de Tauro. Por la derecha del plano se llega al paseo y por el lateral se sigue hasta el acceso de Aquarama. La selección cubre el cruce ciclista completo, la glorieta de Jaume I y la salida a pie a la playa. Las ocho casillas figuran en la selección de Jordi y se tocan por lados.

Se compararon [cuatro grupos de ocho casillas](controles.json) sobre [18 rutas del GPS](gps.csv). La tabla cuenta los metros **dentro de cada propuesta** desde la salida 12 de D1. Los trayectos completos son de 1.086,61 m hasta Frares junto al mar y 413,67 m hasta el coche en Aquarama. Desde la avenida de Castelló se recorren 1.392,65 y 719,72 m, con los mismos metros cubiertos que en la tabla para cada opción.

| Selección | Hacia la playa | Hacia Aquarama | Qué deja fuera |
|---|---:|---:|---|
| **Frares** | **1.079,96 m** | **375,29 m** | La parte interior del aparcamiento en la fila 6 y el primer tramo ya en D1. |
| Casco | 183,68 m | 0 m | Tauro, el acceso norte del parque y la conexión final con Ferrandis. |
| Enlace y aparcamiento | 692,00 m | 407,03 m | La glorieta de Jaume I, la calle de sentido único y la salida al mar. |
| Ferrocarril | 405,22 m | 209,48 m | La continuidad por el lateral al salir de D1 y el último tramo de Frares. |

Hay otras prioridades posibles. Desde la N-340 hasta el parque, la opción del enlace cubre 785,44 m frente a 407,46 m. Desde Ferrocarril hacia la playa, la opción del casco cubre 622,14 m frente a 396,95 m. La elección de Frares conserva el recorrido largo desde Castelló y la bifurcación de Tauro en el mismo bloque.

La referencia de coche junto al mar es (−161,02, 1030,74), en el eje 24018662 antes del STOP. Los **1.427,53 m del regreso** a la salida 12 incluyen 989,59 m dentro de la propuesta. Desde Jaume I, Frares es de sentido único hacia la playa. La vuelta sale a Ferrandis y usa el carrer els Terrers por −1,6, −2,6 y −3,6. Mantener ese rodeo como control externo. La aproximación desde la N-340 también sale del bloque por −7,4.

## Ficha de cada casilla

La [tabla de casillas](casillas.csv) suma **6.006,41 m de ejes**, incluidos los auxiliares e interiores. Los 95 ejes se dividen en [123 fragmentos](ejes.csv). El total de cada casilla coincide al metro con `sectores.json`. Se suma antes de redondear las ocho longitudes, lo que explica un centímetro de diferencia con la tabla. En las fichas, las referencias V remiten a [fotos fechadas](calle.md) y los números de corte a [las 69 secciones](secciones.csv). Los anchos son estimaciones en planta de la banda indicada. Las fotos documentan el aspecto y los encuentros. Las pendientes del apartado siguiente proceden del motor.

| Casilla · longitud | Referencias y escenas de partida | Intervención que se propone comprobar |
|---|---|---|
| **−6,4** · 336,60 m | V1–5, V15, V24–25 · cortes 1–4, 15, 23–24 · empalme y Tauro | Pasar de cordón a bionda en la curva, con rodadura de 7,2 a 7,4 m y luego 6,7 m. Despejar Morales y Caravanas. El STOP y la cebra cortan la boca de Frares. No hay paso recto a Repsol. |
| **−7,5** · 939,29 m | V8–17 · cortes 7–8, 16–22 · gasolinera, N-340 y puerta | Separar los 7,2–7,3 m del tronco, arcenes y cuñas de incorporación del lateral de 5,1–5,4 m. Mantener ceda, flechas, malla y cipreses. Verificar los surtidores y el camino oculto antes de abrir accesos. |
| **−6,5** · 640,24 m | V6–11, V25 · cortes 5–6, 9–14, 25 · Buddha y aparcamiento | Distinguir la acera que termina junto al poste, la maniobra de la sala y el vial de la explanada, que pasa de 5,9 a 4,2 m. Conservar ambas llegadas al parque. Corroborar el cierre de 297971756 y la vista de 2018. |
| **−5,5** · 610,03 m | V25–34 · cortes 26–29, 31, 36–37 · bolera, bandas y paso bici | Calzada de 6,9–7,3 m. Dar continuidad a la acera de hormigón en el lado de los locales y a la cuneta opuesta. Distinguir la explanada de grava y los dos pares de bandas blancas de los pasos de peatones. |
| **−4,5** · 771,46 m | V29–40 · cortes 30, 32–35, 38–40, 43 · STOP ciclista, isleta y rejilla | Resolver el carril de coche de 3,1–3,7 m y la bici verde de doble sentido de 2,9–3,1 m con radios distintos. Conservar las dos detenciones, la marca de 30, balizas e isleta. Tras el cruce hay 6,1–6,2 m de rodadura, alcorques y cordones. El ceda de Quatre Vents y la rejilla preceden a la cebra. |
| **−3,5** · 1.115,74 m | V39–54 · cortes 41–42, 44–56, 61 · Albacete, mediana, glorieta y Sufera | Mantener el desfase entre bocas de Albacete, el refugio, los dos ramales de 3,6 y 3,7 m, el seto de la glorieta y las cebras de Jaume I. El anillo de 7,4–7,7 m requiere comprobar las marcas. Confirmar sentido de Albacete sur y prioridad del callejón de Sant Pasqual. Sufera sale hacia el mar. |
| **−2,5** · 901,19 m | V54–62 · cortes 57–59, 62 · Lluís Vives, horno y garajes | Carril de unos 3,5 m entre dos bandas de estacionamiento. Cortar el cordón en vados, jardineras, accesos y la cebra del horno. Verificar aceras de 1,2–1,4 m y puertas frente a Vives. Los ejes interiores requieren contraste con arquitectura. |
| **−1,5** · 691,85 m | V63–72 · cortes 60, 63–69 · STOP, parada y bajada | Encajar el giro en T, la plataforma del autobús y el paso desplazado. Rodadura de 6,0–6,3 m en Ferrandis y bici roja de unos 2,2 m por detrás de la parada. Enlazar la acera del mar con el pasillo estrecho, la escalera y la pasarela existente. |

## Punto de integración previo

Antes de sustituir las imágenes de partida, repetir la [comprobación de continuidad](../../../../scripts/viario-d1/continuidad-abc.mjs) con la nueva base. El 21 de diciembre se amplió la [comparación de D1](../d1/integracion.md#comparación-con-el-trabajo-paralelo) a una copia aislada de arquitectura B4 `cf0bc47`. El resultado coincide byte a byte con [el control de A–C](../d1/continuidad-abc.csv) en los 15 bloques, con 331 tramos y 250.396 muestras laterales. El único fichero común de código de las dos ramas sigue siendo [survey.js](../../../../src/survey.js). Mantener las referencias de arquitectura a `streetSide` y los ajustes de acera y aproximación de D1.

La revisión móvil `540eed8` comparte [main.js](../../../../src/main.js) con D1. Comparando cada rama desde su base, los avisos móviles modifican el registro en `keepOnDevice` y la gestión de errores de `boot`. D1 solo consulta el nombre del paso inferior en `hud`. Conservar las tres intervenciones. Se han cotejado revisiones separadas. Queda por probar su ejecución conjunta en el siguiente punto de integración.

## Orden propuesto tras la integración

1. **Fijar los encuentros.** Volver a medir los [27 cruces internos y 51 exteriores](empalmes.csv) sobre el código que se vaya a integrar. Arrancar en 586083763, (−1057,17, 720,00), a 28,288 m en el juego. D1 llega con 6,94 m de [calzada](../d1/secciones.csv) y ya están probados [los dos lados](../d1/empalmes.csv). Enlazar hacia el corte 1 sin escalón. Usar el reparto por posición de [los lotes](../../../../src/viario/lots.js), en particular en 24004567, que sale y vuelve a entrar, y en los tres cruces de la pista ciclista por X = −720.
2. **Resolver las rasantes antes de pintar.** Mantener el lateral y la N-340 independientes. En la puerta del parque estudiar los [tres saltos de terreno](lecturas.md#relieve). En Frares prever cotas comunes para boca, cebra, bici y aceras. Las [lecturas de la candidata](cotas.csv) detectan un 21,44 % longitudinal local en 24035564 junto a (−703,29, 933,80) y un −22,05 % en 827671953 junto a (−710,07, 933,95). En la bolera aparece un 14,69 % transversal sobre 3,30 m en (−779,82, 932,53). Son puntos concretos del relieve **actual del juego**. Contrastar cada desnivel con los puntos próximos del MDT, los accesos y una medición local antes de decidir una rasante. No elevar el paseo al valor bruto del MDT ni desplazar el bancal de la bolera.
3. **Probar el cruce entero de Ferrocarril y la glorieta.** Comparar la posición de las ruedas y la trayectoria de los coches con la pista 827671953 y las líneas de detención. La bicicleta y la calzada cambian de dirección en puntos distintos. La [futura ampliación y el anuncio de un badén](lecturas.md#fuentes-y-vigencia) requieren una comprobación de obra terminada. Verificar el giro prohibido de Frares a Sufera y el obligatorio a la derecha desde Sufera. El retorno por Els Terrers se ensaya también fuera del bloque.
4. **Proteger los destinos y las fincas.** Los [diez controles comerciales](llegadas.csv) suman 264,13 m a pie desde las paradas del GPS. El espacio de Kristal y El Barko ya tiene 15 posiciones en [ocio.js](../../../../src/ocio.js). Reservar las entradas de ambos sin duplicar plazas. Mas dels Frares y Gorilla Box comparten parada de coche en (−530,77, 999,79). Este último continúa 146,55 m a pie y sale del bloque. En Forn García, la ficha en (−222,60, 1026,35) y el encuadre de llegada en (−223,96, 1034,88) están en aceras opuestas. Verificar la cebra y ambas aceras antes de reservar mobiliario. Tratar con arquitectura los [diez tramos auxiliares con contacto](contactos.csv) y dejar fuera de la calle pública los interiores sin acceso acreditado.
5. **Terminar la transición de Ferrandis.** La [sección urbana](../../../../src/survey.js) ya conoce la boca en Z = 1030,7 y la cebra en 1039,3. [Els Terrers](../../../../src/terrers.js) reconoce tramos de la avenida desde esa cebra y toma 1045 como inicio del ámbito. Comprobar la [superficie de la avenida](../../../../src/terrersRoad.js) y la [madera](../../../../src/boardwalks.js) antes de colocar ninguna pieza. Medir el quiebro, las alturas y el pasamanos de [la salida a la playa](accesos.md#del-stop-de-frares-a-la-madera). Mantener un solo paso, una sola superficie transitable y los cerramientos reales.

## Qué repetir antes de dar D2 por bueno

- Usar las [56 cámaras](camaras.json) y la [posición real de cada captura](capturas.json) para registrar de nuevo la base tras la integración y después comparar a la misma hora, con Alta y Eco. Conservar por separado estas 112 imágenes de referencia de `02aa7ef`.
- Verificar las 18 trazas GPS, conducción con los cuatro vehículos y física activa en los cambios de rasante, las detenciones en cada brazo, el tráfico cruzado, el paso en ambos sentidos por las cebras y los regresos. Las 33.527 muestras libres en ejes de coche solo comprueban un disco centrado. Falta ensayar cada giro con el coche completo.
- Repetir las diez llegadas, los 25 destinos que comparten aparcamiento y la [prueba del corte de Aquarama](accesos.md#qué-ocurre-al-cerrar-el-acceso). Verificar vados, aceras, los 62,10 m a pie hasta la madera y el regreso, con todos los obstáculos. Medir los tres cortes sin ancho fiable y documentar lo que siga sin poder acreditarse.
- Repetir las [pruebas de D1](../d1/pruebas.md), controles A–C y `npm run check` en la futura candidata. No sumar casillas por haber medido la geometría. **D2 termina aquí como estudio.**
