# Viario C9 · Voramar, Pontazgo, la Pedrera y Termalisme

[Comparar en el juego](comparar.html) · [Fotos de calle y encuadres](calle.md) · [Recorridos](recorridos.md) · [Cómo leer las mediciones](../metodo.md) · [Mapa de las 167 casillas](../../alcance.png)

La referencia anterior corresponde a `bfb4ce0`, con los empalmes de Villa Elisa y la Vía Verde de C8. Hay 21 ejes con sección propia en C9, unos 1170 m dentro de la selección, 7 pasos, 70 plazas estimadas con 39 coches y 102 elementos colocados. [Secciones](secciones.csv) y [posiciones](mobiliario.csv).

## Casillas

| Casilla | Alcance | Eje (m) | Pasos | Plazas | Coches | Accesos | Sin sección (m) | Red a pie (m) | Vistas del juego |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| `-3,-10` | sin calzada | 0 | 0 | 0 | 0 | 0 | 0 | 188 | campo-oeste, camino-medio |
| `-2,-10` | sin calzada | 0 | 0 | 0 | 0 | 0 | 0 | 576 | via-seca, via-arbolada, plataforma, camino-del-monte |
| `-1,-10` | sección | 294 | 3 | 13 | 6 | 3 | 0 | 971 | pista, separacion, aparcamiento-pista, origen-barcelona, villa-elisa, arboleda, hacia-elisa, voramar, acera, paseo, plaza, aparcamiento, frente-hotel, llegada, salida, cebra-hotel, barcelona, hacia-oropesa, enlace, verde |
| `0,-10` | sección | 186 | 3 | 0 | 0 | 0 | 0 | 47 | retorno, puente, paso-inferior, travesia, mar |
| `-3,-11` | parcial | 0 | 0 | 0 | 0 | 0 | 909 | 577 | camino-alto, flanco-camping |
| `-2,-11` | parcial | 0 | 0 | 0 | 0 | 0 | 960 | 432 | colada, ascenso |
| `-1,-11` | parcial | 307 | 0 | 3 | 3 | 1 | 386 | 182 | camping, entrada-azahar, pedrera, giro-pedrera, final-pedrera, ramal-gurugu, fondo, paella, gurugu, ladera, calle-alta, puertas |
| `0,-11` | sección | 383 | 1 | 54 | 30 | 0 | 0 | 171 | isleta, curva, bolsa, trepada, palasiet, clinica, via-verde, puerto |

[Inventario por celda](casillas.csv). Los metros se redondean por casilla. La columna de red a pie incluye los caminos de partida. «Parcial» se mantiene cuando quedan vías rodadas sin sección, incluidos los servicios privados. «Sin calzada» describe la red rodada de la selección.

## Lectura del lugar y decisiones

El [plano turístico del municipio](https://turismo.benicassim.es/wp-content/uploads/2024/04/guia_servicios_beni_2020.pdf#page=12) permite situar el final de las Villas. La [ficha del aparcamiento de Pontazgo](https://turismo.benicassim.es/donde-esta-benicassim/) y la [información de Azahar](https://www.azaharcamping.com/about-1) confirman accesos. Las medidas en el motor son estimaciones al superponer el PNOA de 2024, las parcelas y las 46 vistas enlazadas. Las coordenadas con decimales identifican puntos de juego, sin precisión topográfica equivalente.

- **Villa Elisa y hotel.** V1–11 y V45–46. Continúan los 6,55 m de Barcelona desde C8 y los plátanos en ambas aceras. Las dos bocas de Pilar Coloma tienen funciones distintas. Se entra por la más cercana a las Villas. La salida curva, de 3,52 m, tiene STOP antes de Barcelona. Las marcas de espera quedan detrás del paso. El acceso a la playa es de doble sentido con coches en batería hacia la arena y en línea hacia las villas. Se deja el hueco peatonal entre pretiles y la base de los ocho peldaños existentes. La posición temporal de maceteros y obras de la entrada no se ha fijado como obstáculo permanente.
- **Carretera de Orpesa.** V12–19. El paso de Barcelona y el de salida del hotel desembocan en el mismo refugio. El siguiente par protege la entrada al puente. Se separan las dos bocas por las que se llega desde la costa. Después de la bifurcación, línea longitudinal continua, señal de 50, prohibición de adelantar, bordes blancos y solo una acera utilizable en el tramo alto. Sobre la playa cambia la defensa de barandilla a mampostería. Se retira aquí la alineación genérica de palmeras y bancos. Los extremos de la elevación se funden con la rasante anterior.
- **Pontazgo.** V20–24 y V44. El [plan parcial municipal, p. 198](https://ayto.benicassim.es/wp-content/uploads/2023/08/Plan-Parcial-Pontazgo-marzo23_fdo-1.pdf#page=198) identifica los pasillos superiores como de mantenimiento. Se conserva la estructura ferroviaria del juego. La carretera pasa por debajo. La [Vía Verde](https://turismo.benicassim.es/wp-content/uploads/2024/04/folleto_via_verde_castellano.pdf#page=1) tiene plataforma propia y cruza en dos bandas de color con cuadrados blancos, sin una cebra superpuesta. Hay espera lateral en el ensanche de la vía verde. Los dos ramales de la Pedrera están separados. Al salir del puente, los coches mantienen la prioridad que ya han adquirido hasta abandonar el último nudo del mismo cruce.
- **Termalisme y Palasiet.** V25–31. La calle mide unos 4,34 m entre coches y bordillo, sin raya central. La hilera hacia la montaña se interrumpe en las entradas. El aparcamiento en U tiene pasillo de 4,96 m entre las filas, entrada por abajo y salida por arriba. Se mantiene la aproximación a pie al balneario y la clínica.
- **La Pedrera, Gurugú y Azahar.** V32–43. Se distinguen el zócalo de la subida, la interrupción ante el sendero, la isla y los ramales estrechos. La puerta de malla y la señal de V40–41 están en torno a `−74,2 / −1873,3`. El GPS de la red pública termina en ella y deja de acortar trayectos por el interior. Se mantiene abierta la geometría existente de la puerta, sin tocar su propiedad. En las cuatro casillas occidentales hay once trazas de firme natural en el conjunto de C9. Su recorrido se ha tomado de la red y de los claros visibles. El dosel y el cerramiento impiden confirmar la anchura de cada senda. No se asignan aceras ni tráfico a esas pistas.

## Encuentros y límites

- Las entradas de los siete locales mantienen llegada peatonal. Las cuatro puertas modeladas junto a estos ejes miden 1,24 m en el inventario del juego. Son peatonales. El CSV da la posición de cada proyección y su resalto. No se añaden vados de vehículos por la mera existencia de una puerta.
- Quedan 24 coincidencias con la capa de parcelas y ninguna con la huella de un edificio en el muestreo. Revisar especialmente la batería de la playa a la altura de `−16,51 / −1696,01` (4,88 m), el margen derecho de Termalisme en `65,11 / −1857,99` (0,28 m) y la Pedrera donde el Catastro cubre incluso el eje. Se mantienen los cierres. Los 2.255 m sin sección se refieren a servicios y redes interiores del camping y de Gurugú. Se conservan a escala de partida, fuera del inventario de calle pública.
- La subida de la Pedrera sigue comprimida, con una pendiente media del 2,77 % frente al 5,88 % que sugiere el MDT05. En Termalisme el perfil del motor se aplana e incluso invierte el signo de la pendiente media entre extremos (+0,10 % frente a −3,07 % en sentido al puente). El último tramo acompaña la fachada, el patio y las puertas de Palasiet y sale de la selección. Elevar solo la calzada dejaría un escalón frente al Club. Se deja este ajuste pendiente de la rasante compartida con parcelas. Sobre el mar se recuperan hasta 1,86 m de desnivel local. Los valores absolutos del MDT05 no se trasladan a la arena del juego.
- Puntos comunes de código. La corrección del talud se aplica en `geo.js` y la reserva del pretil evita vegetación superpuesta en `region.js`. Las tablas de C9 aportan el extremo de la bifurcación a la prioridad en `viario/traffic.js`. El atlas de señales añade pictogramas. No se modifican la presentación de los comercios ni las fachadas.

[Puertas y cotas](accesos.csv) · [Contactos con parcelas y huellas](lindes.csv) · [Pendientes y control con el MDT05](cotas.csv) · [Pasadas del PNOA](../ortofotos.md).

## Comprobación jugable

84 recorridos con cuatro modelos, 23425.01 m en total. 2201.29 m caminados con el personaje. 15 vías con tráfico. 7 de 7 pasos cruzados por peatones. La espera máxima registrada entre 10 observaciones es de 33.1 s. [Itinerarios, velocidades y puntos de observación](../../../../scripts/viario-c9/recorridos.json).

Los 84 ensayos de conducción terminaron sin daños. En la primera pasada, con las tangencias aún sin corregir, habían fallado 29. Los doce itinerarios a pie suman 2201,29 m. Se probaron también los siete destinos, las aceras a intervalos de 25 cm y las dos uniones peatonales con C8. La espera máxima del tráfico bajó de 92,1 s en un ensayo intermedio a 33,1 s en la serie registrada. Es un máximo de esta muestra, no una cota general.

La prueba de seguimiento del GPS mantiene el acelerador sin ceder el paso al peatón. En la bifurcación de la Vía Verde hubo siete roces sin daños con un peatón en movimiento. Se conservan en la tabla. Antes de retrasar la espera había además cuatro roces con el peatón parado al llegar desde el hotel. El nuevo punto queda a más de 2,21 m de la trayectoria de salida del puente. Una segunda prueba con los mismos vehículos y cesión en la cebra terminó los doce trayectos sin contacto.

La verificación del conjunto detectó una plaza delante de la salida peatonal del hotel, otra en el acceso a la clínica y un paso cerrado en la balaustrada. Se reservaron los itinerarios, se recortó el extremo del murete de asiento y se dejó un hueco útil de unos 2 m hacia la terraza. La luz exacta de ese hueco es una estimación. Se mantuvieron intactos el álbum, los viajes, los puntos del directorio y las rutas de los comercios. Se han vuelto a obtener las capturas con esas correcciones.

## Coste en las mismas cámaras

| Perfil | Fase | Vistas | Llamadas | Triángulos | Geometría (MiB) | Mediana (ms) | P95 (ms) | Libres a pie |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Alta | antes | 55 | 253 | 1147244 | 143.07 | 16.7 | 16.7 | 55 |
| Alta | después | 55 | 267 | 1294188 | 144.26 | 16.7 | 16.8 | 55 |
| Eco | antes | 55 | 123 | 803778 | 135.07 | 16.7 | 16.8 | 55 |
| Eco | después | 55 | 139 | 866875 | 136.42 | 16.7 | 16.8 | 55 |

Medianas entre vistas, incluida la de sus percentiles 95. Muestras breves con cámara fija a 1280 × 720 en Alta y 844 × 390 en Eco táctil. La carga del equipo varió entre tomas. [Mediciones](mediciones.csv) · [Matrices, hora, proyección y fotogramas](lecturas.json) · [Cámaras](camaras.json).

## Segunda pasada con prioridad al peatón

Para repetirla, ejecutar `node scripts/fidelidad/recorridos.mjs c9 --ceder=71810132 --solo=OropesaACamping` y cambiar el nombre por los otros dos itinerarios. La opción de prueba permite frenar antes de llegar si hay alguien cruzando o a punto de entrar. La dirección, los vehículos, el tiempo límite y las tolerancias se mantienen. En la salida desde el hotel el peatón seguía en su punto de espera y no hizo falta frenar.

| Trayecto | Coche | Freno (s) | Distancia (m) | Máximo al GPS (m) | Contactos |
|---|---|---:|---:|---:|---:|
| HotelAPedrera | gt | 0.00 | 283.51 | 1.61 | 0 |
| HotelAPedrera | pinar | 0.00 | 283.62 | 1.84 | 0 |
| HotelAPedrera | cala | 0.00 | 283.28 | 1.17 | 0 |
| HotelAPedrera | serra | 0.00 | 283.50 | 1.62 | 0 |
| OropesaACamping | gt | 5.92 | 279.03 | 1.59 | 0 |
| OropesaACamping | pinar | 5.67 | 279.18 | 1.88 | 0 |
| OropesaACamping | cala | 5.15 | 278.64 | 1.16 | 0 |
| OropesaACamping | serra | 5.93 | 279.02 | 1.64 | 0 |
| PalasietAAzahar | gt | 5.03 | 282.42 | 0.80 | 0 |
| PalasietAAzahar | pinar | 4.67 | 282.50 | 0.80 | 0 |
| PalasietAAzahar | cala | 4.87 | 281.91 | 0.80 | 0 |
| PalasietAAzahar | serra | 4.93 | 282.41 | 0.80 | 0 |
