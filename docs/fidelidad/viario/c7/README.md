# Viario C7 · Vila-roig, Estellés, las pistas y la salida de Baladres

[Comparar en el juego](comparar.html) · [Fotos de calle y encuadres](calle.md) · [Recorridos](recorridos.md) · [Cómo leer las mediciones](../metodo.md) · [Mapa de las 167 casillas](../../alcance.png)

La referencia anterior corresponde a `617c242`, con las secciones de C6. Hay 26 ejes con sección propia en C7, unos 2084 m dentro de la selección, 4 pasos, 102 plazas estimadas con 56 coches y 164 elementos colocados. [Secciones](secciones.csv) y [posiciones](mobiliario.csv).

## Casillas

| Casilla | Alcance | Eje (m) | Pasos | Plazas | Coches | Accesos | Sin sección (m) | Red a pie (m) | Vistas del juego |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| `-4,-8` | sección | 338 | 1 | 13 | 2 | 0 | 0 | 746 | camino-vila, cruce-via, juan-carlos, camino-tierra, ferrocarril, costado-via, holanda, holanda-alta, radio-alta, estelles, acceso-senda |
| `-3,-8` | sección | 841 | 0 | 54 | 32 | 8 | 0 | 87 | dinamarca, radio-cruce, suecia, suecia-norte, gozalbo, noruega, radio-castello, estelles-muro, estelles-radio, korinto, korinto-curva, sardana |
| `-2,-8` | sección | 628 | 3 | 9 | 6 | 0 | 0 | 97 | vistabella, rambla, radio-este, avenida, tenis, barcelona, rambla-mar, baladres-ceda, puig, micalet |
| `-1,-8` | sección | 277 | 0 | 26 | 16 | 0 | 0 | 181 | baladres, conde-bau, giro-bau, salida, baladres-playa, pasarela, paseig, villas |
| `0,-8` | sin calzada | 0 | 0 | 0 | 0 | 0 | 0 | 0 | voramar |

[Inventario por celda](casillas.csv). Los metros se redondean por casilla. La columna de red a pie incluye los caminos de partida. «Parcial» se mantiene cuando quedan vías rodadas sin sección, incluidos los servicios privados. «Sin calzada» describe la red rodada de la selección.

## Lectura del lugar y decisiones

Las referencias V1–V42 corresponden a los [encuadres de calle](calle.md). He usado el [plano del municipio, hoja 2](https://turismo.benicassim.es/wp-content/uploads/2021/04/PLANO_BENICASSIM_2021.pdf#page=2) para situar las vías cortas y el recinto deportivo. La ortofoto permite contrastar huellas, coches y cruces. Las anchuras de losetas, radios, frentes de bordillo y longitudes de vados son estimaciones, con el detalle por eje en los CSV.

- **Vila-roig y antigua plataforma ferroviaria.** En V4–V8 se distingue la llegada entre pretiles, la transición a valla y las dos franjas de cruce. Una es la cebra, la otra son dos filas de cuadrados para bicicletas. Continúa la Vía Verde, separada del ramal sin salida, y se diferencia la tierra del aparcamiento y la acera de paños claros. El acceso lateral de V8 se excluye del tráfico general.
- **Estellés.** En V1–V3 y V20 se reconoce el cierre por las dos caras. El nudo del corte es `−506,60, −1352,60`. El PNOA muestra el paño en diagonal respecto de la calzada. El hueco inferior está enrejado. El obstáculo ocupa 8,62 × 0,25 m, también en la simulación. El GPS rodea el muro en los dos sentidos. V19 confirma la cancela de otro servicio privado. Las anchuras de las calles compartidas Puig y Sardana se han ajustado al hueco entre linderos. El peatón utiliza un margen sin acera ficticia.
- **Holanda, Dinamarca, Suècia, Ràdio Castelló y pistas.** V9–V18 y V21–V23 incluyen imágenes antiguas. Los coches del vuelo de 2024 ayudan a situar el cordón. La corrección lateral del eje, de hasta cerca de un metro, vuelve a los nudos comunes. Quedan libres el triángulo de giro, los pasos entre calles y los frentes de acceso detectados. En la Rambla, V17 muestra la inflexión de la senda verde entre gravas y dos grupos de dos y tres pilonas. V40 sitúa la grava del Micalet fuera del club.
- **Barcelona y Baladres.** V24–V32 permiten distinguir los tramos de eje continuo, la reserva amarilla junto a la farmacia, el STOP a la salida de Ràdio, las bandas rojas, los alcorques y los tres semáforos. El paso sobre Baladres sigue en diagonal la acera de Barcelona. El tráfico se coloca en el carril del giro antes del nudo. Los 46 s de ciclo son del juego. El [itinerario adaptado](https://www.elperiodic.com/benicassim/benicassim-crea-itinerario-adaptado-desde-calle-santo-tomas-hasta-playa-voramar_407874) documenta los rebajes y el [acta municipal, p. 91](https://ayto.benicassim.es/wp-content/uploads/2021/11/pleno_29-de-enero-de-2021.pdf#page=91) recoge trabajos en Baladres en 2019 y en la acera del 9A en 2020.
- **Conde Bau y llegada a la arena.** V33–V39 sitúan las jardineras, reservas con aspas, aparcamiento, plazas de movilidad reducida y zonas de transferencia rayadas. Se estiman cinco plazas reservadas, sin coches generados. El [acceso frente a Baladres](https://castellonaldia.elmundo.es/comarcas/plana-alta/benicassim-estrenara-en-verano-unas-playas-mas-inclusion-LB26141695) y el [encuentro con Pilar Coloma](https://ayto.benicassim.es/noticia/vuelve-la-belle-epoque-al-paseo-pilar-coloma-de-benicassim-este-fin-de-semana/) sirven para comprobar la continuidad del recorrido. En V41–V42 se ven los paños claros, el despiece gris, el muro bajo y el banco azul.

## Encuentros y límites

En Conde Bau se ha retirado el borde posterior 41 cm en dos tramos. El primero va de `−145,77, −1277,56` a `−144,95, −1296,65` y el segundo de `−128,58, −1386,23` a `−128,11, −1392,18`. Desaparece la invasión de hasta 34 cm sobre las huellas. Persisten contactos con parcelas, entre ellas la del propio corredor ferroviario. Una distancia catastral de cero en ese corredor no demuestra que haya una fachada en el eje. Se mantienen los cerramientos privados.

Las pendientes medias se aproximan en Estellés (−0,82 % en juego y −0,75 % en MDT05) y en el tramo central de Ràdio (+1,59 % y +1,39 %). En los 47,78 m de Vila-roig hasta el límite oeste difieren incluso de signo (+3,96 % y −4,19 %). Queda pendiente comprobar las cotas de la trinchera y su borde. El MDT de 5 m no distingue con seguridad esos niveles y mover el terreno afectaría a las parcelas. No se han inferido vados ni arbolado público por encima de muros del club o a partir de una foto de una calle contigua.

[Puertas y cotas](accesos.csv) · [Contactos con parcelas y huellas](lindes.csv) · [Pendientes y control con el MDT05](cotas.csv) · [Pasadas del PNOA](../ortofotos.md).

## Comprobación jugable

84 recorridos con cuatro modelos, 12294.01 m en total. 848.33 m caminados con el personaje. 16 vías con tráfico. 4 de 4 pasos cruzados por peatones. La espera máxima registrada entre 8 observaciones es de 38.3 s. [Itinerarios, velocidades y puntos de observación](../../../../scripts/viario-c7/recorridos.json).

Superadas 74 pruebas de continuidad, Voramar, C4, Pinarlandia, centro y Villas. Los tres primeros ensayos de los laterales de Vila-roig mostraron roces sin daños con peatones en torno a `−666,26, −1247,95` y `−662,90, −1252,39`. La circulación peatonal automática se había extendido por el lado sin acera junto a los pretiles. Ahora se generan los dos itinerarios exteriores y se mantiene el cruce transversal. Se comprobó expresamente que los ocho recorridos de los laterales terminan sin contacto. También se ensayaron de nuevo los giros de Baladres, Ràdio, las calles de las pistas y los callejones tras el ajuste de bordes y líneas de peatones. La tabla conserva el último intento por itinerario y coche, con los mismos criterios de colisión que en los lotes anteriores.

Los 48 puntos ocupados en el barrido de aceras son muestras del ancho reducido frente a obstáculos y aparcamiento. Se han contrastado los cuatro pasos, once continuidades en límite de lote y la llegada a cuatro comercios. La demora mayor de la última pasada se dio en Barcelona, en el contacto con C6. Las colas varían con las llegadas y los semáforos. No se certifica accesibilidad universal.

## Coste en las mismas cámaras

| Perfil | Fase | Vistas | Llamadas | Triángulos | Geometría (MiB) | Mediana (ms) | P95 (ms) | Libres a pie |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Alta | antes | 42 | 331 | 1118746.5 | 147.44 | 16.7 | 16.75 | 42 |
| Alta | después | 42 | 344.5 | 1261922.5 | 151.25 | 16.7 | 16.8 | 42 |
| Eco | antes | 42 | 165 | 734519 | 137.5 | 16.7 | 16.7 | 42 |
| Eco | después | 42 | 168 | 797811 | 141.28 | 16.7 | 16.8 | 42 |

Medianas entre vistas, incluida la de sus percentiles 95. Muestras breves con cámara fija a 1280 × 720 en Alta y 844 × 390 en Eco táctil. La carga del equipo varió entre tomas. [Mediciones](mediciones.csv) · [Matrices, hora, proyección y fotogramas](lecturas.json) · [Cámaras](camaras.json).

Las cinco pruebas específicas de `test/viario-voramar.test.mjs` comprueban el cierre y el rodeo de Estellés, el reparto de giros y semáforos, las reservas y el paso a la playa, las sendas y la trayectoria de los cuatro coches por los chaflanes. El nombre interno de la cámara `baladres-ceda` se conserva para poder comparar la misma posición. La regulación comprobada allí es semafórica. Otra prueba específica verifica que las líneas de paseo junto a los pretiles quedan fuera de las tres calzadas.

## Revisión conjunta al cerrar C

La base del paño de Estellés se ha ajustado a X −506,48, Z −1353,01 m y a la dirección estimada del borde claro. El cierre deja libre toda la acera de la parcela 1567, frente 2875. Se comprobaron los 8,62 m de extremo a extremo cada 5,2 cm y el paso por delante de la finca cada 12 cm. La red de tráfico conserva los mismos puntos de corte. Se conservan las cámaras y las vistas de partida. Las capturas posteriores y el inventario se han vuelto a obtener con C9 activo. Los recorridos corresponden al ensayo del sublote.
