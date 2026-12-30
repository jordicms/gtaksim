# Brisa · Plan de trabajo

El objetivo es poder reconocer Benicàssim conduciendo o caminando y mantener el juego fluido mientras se cargan los barrios. La etiqueta `v0.11.0` conserva la entrega de referencia. Los archivos HTML y la carpeta web se reconstruyen con `npm run build`.

**Ahora mismo** la ciudad está cerrada desde el 30 de diciembre de 2026 (`e75c3a67`). Lo que viene después está en [Pendiente](#pendiente-a-30-de-diciembre-de-2026).

## Prioridades de desarrollo

La lista conserva la numeración acordada tras la iteración 4. **Los puntos 6, 7 y 8 corresponden al casco urbano, la montaña y los gráficos.** Se trabajaron juntos en la [iteración 5](#iteración-5--centro-montaña-y-gráficos--14-de-diciembre-de-2026). Las iteraciones identifican entregas sucesivas. Una entrega puede avanzar varias prioridades.

| Prioridad | Disponible en el juego | Trabajo pendiente | [Áreas técnicas](#objetivos-por-área) |
|---|---|---|---|
| 1 · Físicas | Simulación 3D en Mohino y [contactos opcionales](README.md#contactos-experimentales-en-paseo-libre) entre coches en paseo libre. | Validar la activación general de Rapier y ampliar la simulación del vehículo fuera de Mohino. | 7, 8, 10 |
| 2 · Rendimiento | Recorridos largos, carga por sectores y [comparación de motores](README.md#medir-este-dispositivo) con informe local. | Medir en teléfonos físicos y contrastar el consumo durante varias vueltas. | 10 |
| 3 · Tráfico | Prioridades, peatones, maniobras, [desvíos y asistencia](README.md#desvíos-y-calles-bloqueadas). | Ampliar la cobertura de cruces y de colas mixtas con vehículos de distintas dimensiones. | 7 |
| 4 · Vehículos | Cuatro modelos con daños en carrocería, motor y dirección. Suspensión de prueba en Mohino. | Afinar el comportamiento de cada modelo en pendientes y después de un impacto. | 8 |
| 5 · Costa | [4,46 km en coche y 1,87 km a pie](README.md#de-la-ratlla-a-voramar) entre la Ratlla y Voramar. [1,71 km más hasta el aeroclub](README.md#de-la-ratlla-al-aeródromo-del-grau). | Contrastar fincas, accesos y mobiliario estacional fuera de los puntos documentados. | 4 |
| 6 · Casco urbano | Callejero de 79 calles y plazas, [550 comercios y servicios](COMERCIOS.md) en el municipio y edificios singulares. | Revisar las manzanas restantes con referencias fechadas. | 5 |
| 7 · Montaña | Ocho ejes del interior y [subida al Bartolo](README.md#cronoescalada) con doce controles. | Afinar desmontes, accesos laterales, pendientes y peraltes. | 6, 8 |
| 8 · Gráficos | [Luz, sombras y reflejos](README.md#luz-y-paisaje), arbolado, agua, arena y [materiales fotográficos](MATERIALES.md). | Revisar transiciones de detalle y solapes de vegetación en ambas calidades. | 2, 3, 10 |
| 9 · Jugabilidad | [Diez misiones](README.md#qué-hacer-en-brisa), tres interiores, conversaciones, fotografía y retos de oro. | Extender los recorridos con tráfico a más situaciones de partida. | 9 |
| 10 · Mundo abierto | [Garaje](README.md#garaje), [avioneta](README.md#pilotar-la-avioneta), interacción a pie, mobiliario, cambios de hora y averías. | Ampliar las interacciones del paseo libre y las reacciones de otros personajes. | 7, 8, 9 |

**Validación de cada entrega.** El área técnica 1, repositorio, se aplica a todas las prioridades. Consulta [cómo repetir las pruebas y publicar](#repetir-y-publicar), los [criterios técnicos](#objetivos-por-área) y los [límites de la recreación](#cobertura-pendiente).

### Pendiente, a 30 de diciembre de 2026

El 61 % de lo construido tiene el acabado completo y el 38 %, el ligero, que es el elegido para las zonas menos transitadas; el 1 % restante no se ve desde la calle. Lo que queda se ordena en tres fases. **La 1 está cerrada.** Las misiones actuales quedan aparcadas: se probarán otras ideas de juego sobre la base.

#### Fase 1 · Cerrar la ciudad

| | Trabajo | Estado |
|---|---|---|
| 1 | Publicar la ronda de comparación con la ciudad real: Pont de Ferro, túnel del tren, N-340, Torre, Jaume I, Barcelona, paseo y urbanizaciones | Publicada el 28 de diciembre (`621fb3db`) |
| 2 | Rotondas, enlaces y pasos de la autopista: siete rotondas con lo que distingue a cada una, la vía del tren por encima de los caminos y barandillas de los puentes | Hecho. El talud abierto de la AP-7 sobre la N-340 y Juvellús sigue como muro: falta una foto desde la calzada |
| 3 | Urbanizaciones: segunda comparación de Montornés, Les Palmes, Montemolino, El Refugi, La Bartola y Termalisme | Hecho |
| 4 | Casco, villas y paseo. [Lista calle por calle](docs/fidelidad/por-cerrar.md), con las diferencias que se aceptan | Hecho |
| 5 | Edificios que seguían con el dibujo antiguo | Hecho. Queda el 1 %, que no se ve desde la calle |
| 6 | Listas de lo que no se ve: 138 calles | Hecho |
| 7 | Fluidez al llegar a un sitio y en el paseo largo | Memoria del iPhone rebajada. Las medidas de fluidez están en pausa |
| 8 | **Probarla en un teléfono real** | Hecho: el usuario probó la versión de cierre el 30 de diciembre y aguantó muy bien |

**Se da por cerrada cuando** cada zona ha pasado dos comparaciones con la ciudad real y no le quedan diferencias seguras, pasan `npm run check` y los ocho recorridos, y se juegan 20 minutos seguidos en un iPhone y en un Android sin reinicio.

#### Fluidez: qué queda por probar

Repaso del 27 de diciembre de 2026, por orden de lo que se espera ganar. Son candidatos: cada uno se mide antes de quedarse.

| | Idea | Situación | Qué ayudaría |
|---|---|---|---|
| 1 | Trazado de calles ya calculado | **Medido; entra en la próxima versión.** Se puede jugar a los 29,9 s en vez de a los 35,7 en modo móvil, y a los 8,7 en vez de a los 10,2 en ordenador, sin contar la descarga. Añade 51 KB y el resultado es idéntico | Arranque |
| 2 | Fachadas ya montadas por zona | Hecho en Castelló: la calle termina de aparecer a los 8,0 s en vez de a los 11,1; en marcha va igual. No se amplía: en Heliòpolis serían 111 MB | Llegada a un sitio |
| 3 | Ciudad sin tráfico | Hecho; vuelve con `?trafico`. Ahorra poco: de 0,1 a 0,2 ms de unos 3,5 por cuadro en móvil, y nada claro en Heliòpolis | Procesador del móvil |
| 4 | Árboles y casas lejanos como láminas | Hay versiones ligeras: el árbol lejano lleva 494 triángulos | Ordenador y vuelo |
| 5 | Sombra de rincones y aleros ya calculada | **La más prometedora en ordenador**, donde la gráfica tarda unas tres veces más que el juego. Hoy se calcula en cada cuadro, en ordenador y en Alta | Gráfica del ordenador |
| 6 | Menos órdenes por dibujo | Las láminas grandes ya existen. Se estimaron 350 órdenes menos de 1.400, con riesgo | Procesador |
| 7 | Sombras ya calculadas por momento del día | La hora ya no corre sola y solo hay nueve luces, así que el sol no obliga a rehacer sombras. Falta guardarlas hechas, empezando por las lejanas, si caben en la memoria del móvil. Un juego que quiera horas de verdad pone `s.reloj` | Gráfica y procesador |

No compensan ahora: un mapa de choques (los choques cuestan unos 0,07 ms por cuadro y ya van por casillas de 40 m), más KTX2 (el móvil ya aprieta los rótulos) ni Draco (reduce la descarga, no el trabajo por cuadro). Las sombras de lo que no se mueve ya se guardan y se reutilizan.

#### Más adelante: WebGPU y varios hilos

Son dos cosas distintas y se prueban por separado, con la base ya cerrada.

| | Idea | Qué se sabe | Cuándo |
|---|---|---|---|
| 1 | Llevar el dibujo a otro hilo | No hace falta WebGPU: un trabajador puede dibujar en el lienzo también con WebGL. Los mandos, los menús y los rótulos tendrían que hablar con él por mensajes | Al separar la base del juego, porque pide la misma frontera |
| 2 | WebGPU | Cambiar solo de motor no ayudó. En el ordenador, el procesador pasó de 4,5 a 7,0 ms por cuadro. En el iPhone la misma calle fija bajó de 5,5 a 3,8 ms, pero las dos versiones iban a 60. Hay que reescribir los sombreadores propios | Cuando haya un motivo que WebGL no cubra |
| 3 | Que la tarjeta decida qué se ve | Es lo que sí aporta WebGPU: descartar lo tapado y lanzar los dibujos sin pasar por el procesador. Quitaría además las listas de lo que no se ve, que hoy se calculan calle a calle | Primera prueba si se retoma WebGPU, en una calle |

Vulkan y Metal ya se usan con WebGL en muchos equipos: el navegador traduce por debajo. WebGPU no reparte el trabajo entre hilos por sí solo.

#### Fase 2 · Convertir la ciudad en una base

Hoy todo está en un solo programa. La mayor parte de la ciudad ya no sabe nada de las misiones: de 2.698 archivos, 14 leen su estado. Lo que hay que separar está sobre todo en `src/sim.js` y `src/main.js`.

| | Trabajo | Hecho cuando |
|---|---|---|
| 1 | Separar tres partes: **ciudad** (mapa, edificios, suelo, luz, hora), **movimiento** (a pie, bici, coche, tráfico, choques, cámara y mandos) y **juego** (misiones, dinero, textos y menús) | Una prueba falla si la ciudad o el movimiento usan algo del juego |
| 2 | Una entrada única para los juegos: arrancar, colocar al jugador, poner objetos y personajes, saber dónde está y qué toca, y pintar una ruta | Un paseo libre funciona usando solo esa entrada |
| 3 | Sitios con nombre fijo («estacion», «voramar», «torre») y no por coordenadas | Hecho en los [sectores](docs/sectores.md). Falta en `src/ciudad.js` |
| 4 | Versiones numeradas, lista de cambios y una prueba que cada juego pasa contra la versión nueva | Se publica la base 1.0 |
| 5 | Llevar la base a un repositorio nuevo. Las fotos ya no están, pero el historial de este sigue pesando 1,6 GB | Un juego nuevo se descarga solo lo que usa, unos 80 MB |
| 6 | Revisar licencias y créditos: OpenStreetMap, Catastro, modelos de coches y nombres de comercios reales | Cada juego muestra los créditos que le tocan |

Para otros motores están los [sectores](docs/sectores.md): diez trozos de ciudad con sitios reconocibles y uno con lo que queda entre ellos, en GLB y con una ficha de juego. Falta usarlos en un juego de verdad y abrirlos en Unity, Godot y Unreal.

La base conserva un **paseo libre** sencillo. Sirve para enseñarla y para probar cada cambio.

#### Fase 3 · Probar ideas de juego

Uno o dos prototipos pequeños y distintos entre sí, cada uno en su proyecto. Si se hacen sin tocar la base, la separación está bien. De ahí sale la plantilla para empezar los siguientes.

Las diez misiones de ahora no pasan a la base. Se quedan en el historial, con su [plan](docs/primera-version.md), por si alguna idea sirve.

## Iteración 67 · Rellanos y patios · 17 de diciembre de 2026

- [Las hileras de Ribera y Murillo](README.md#casas-y-manzanas) reúnen 25 casas repartidas en 101 volúmenes del Catastro. La cubierta de cada casa une la planta principal y el cuerpo posterior sin cambiar la huella de ninguno. Las nueve escaleras exteriores y los 23 cierres nuevos respetan la franja de paso junto a la calle.
- En otros 996 volúmenes se han ajustado 1.585 paredes a la altura de los tejados vecinos. Quedan 5.831 huecos visibles y se omiten 2.497. Los 168 edificios de 53 grupos comparten carpintería. Se ha comprobado el resultado con las fachadas en orden inverso.
- **Casas** añade 24 paradas y llega a 199. La guía reúne 1.471 destinos. **Brisa-Rellanos.html** compara 34 vistas del juego. En las 24 nuevas paradas se ha comprobado el regreso a pie hasta el coche.
- En esas 24 vistas, tres de ellas elevadas, los triángulos visibles de la escena base pasan de 598.042 a 611.457 de media en Eco y de 759.942 a 777.615 en Alta. En ambos casos se dibujan dos mallas más de media. El cálculo excluye reflejos y sombras.

## Iteración 66 · Galerías y balcones · 17 de diciembre de 2026

- [Las galerías](README.md#casas-y-manzanas) de 67 conjuntos de bloques aprovechan seis referencias. Los 383 volúmenes del Catastro comparten acabado por conjunto y las torres de planta repetida conservan la misma barandilla. Las 126 galerías aportan 1.755 huecos entre balcones y cristaleras.
- El bloque verde de Sant Roc dobla las cuatro esquinas con las terrazas. Las dos torres de les Barraques repiten los extremos curvos y los arcos. Las dos fachadas largas del paseo combinan toldos rojos y cristaleras blancas.
- Los suelos, las barandillas, el fondo de la galería y los arcos conservan su profundidad en la vista lejana. Los montantes, las persianas y los toldos se dibujan de cerca.
- **Casas** añade 22 paradas para un total de 175. La guía reúne 1.447 destinos. **Brisa-Balconadas.html** compara 32 pares de imágenes del juego. En las 22 paradas se ha comprobado el regreso a pie hasta el coche.
- En esas 22 vistas a pie, la media de triángulos visibles de la escena base pasa de 707.230 a 723.460 en Eco y de 918.911 a 937.283 en Alta. La media de mallas sube en una en cada calidad. La medición excluye sombras y reflejos.

## Iteración 65 · Tapias y setos · 17 de diciembre de 2026

- [Sant Roc](README.md#casas-y-manzanas) tiene cinco jardines con entradas a pie. Tres parejas de viviendas comparten cumbrera. Se repiten los porches, la piedra, el ladrillo, las celosías de tres huecos y las lamas. Cambian los toldos, la vegetación y los portones. La recreación de la calle combina las fotos de 2013 con las piscinas del plano catastral y las huellas de las pistas en la ortofoto.
- En 2.468 parcelas se han separado 3.934 tramos de lindero, unos 67,8 km en total. De ellos, 1.804 llevan seto. La simulación y las vistas de cerca y de lejos utilizan las mismas líneas. Se ha comprobado el paso al porche en los 1.020 jardines con portón, los cinco de Sant Roc y la vuelta a pie al coche en las 46 llegadas cercanas a un cierre o al borde de una piscina.
- **Casas** añade 22 paradas para un total de 153. La guía reúne 1.425 destinos. Se ha desplazado la llegada de **Desde Sant Roc** para despejar un pilar nuevo y se conserva la posición del coche. **Brisa-Medianeras.html** compara 32 pares de imágenes.
- En las [26 cámaras de calle](README.md#casas-y-manzanas), la media de triángulos pasa de 634.349 a 647.269 en Eco y de 811.638 a 827.690 en Alta. Las medias de mallas de la escena base pasan de 240 a 243 y de 326 a 330. Las pendientes suaves permiten reutilizar un paño de hasta 15,6 m.

## Iteración 64 · Patios y piscinas · 17 de diciembre de 2026

- [Patios y piscinas](README.md#casas-y-manzanas) separa 5.981 paños de suelo dentro de 2.694 parcelas. Los cinco acabados y sus límites se estiman con las ortofotos. Las piscinas conservan la planta del Catastro.
- Alrededor de 2.330 piscinas se ha añadido pavimento. Las 584 terrazas elevadas tienen juntas entre las baldosas, bordes y desniveles. Hay 579 escaleras, 210 tumbonas y 39 sombrillas. La posición del mobiliario es una recreación. Se ha comprobado el paso junto a las tumbonas y la separación de las terrazas contiguas.
- **Casas** añade 18 paradas para un total de 131. **Brisa-Solados.html** compara 30 pares de imágenes. La guía reúne 1.403 destinos. Se ha desplazado la llegada a pie de Terramar 3,4 m para dejar libre el encuadre junto a la piscina.
- En las [26 cámaras de calle](README.md#casas-y-manzanas), el promedio de triángulos pasa de 632.007 a 634.349 en Eco y de 807.759 a 811.638 en Alta. Las medias de mallas pasan de 238 a 240 y de 321 a 326. Son conteos de la escena base.

## Iteración 63 · Tejados y azoteas · 17 de diciembre de 2026

- [798 cubiertas](README.md#casas-y-manzanas) conservan su perfil de cerca y de lejos. Entre ellas hay 212 viviendas en 72 grupos. El análisis compara los colores y las zonas de luz de las 33 ortofotos del PNOA ya utilizadas para el mapa.
- En el 25 d’Abril, Teresa Tárrega García y Ramón Muntaner se repiten 43 piezas de azotea. Sus formas son interpretaciones de la imagen aérea. Los establecimientos, los portales con placa y los conjuntos ajustados a mano mantienen su diseño.
- A pie en paseo libre se puede elevar la cámara en **Vista alta** con la palanca derecha o el ratón. **Casas** tiene 113 paradas. La guía reúne 1.385 destinos y **Brisa-Tejados.html** compara 26 pares de imágenes del juego.
- En las mismas [26 cámaras de calle](README.md#casas-y-manzanas), el promedio de triángulos visibles pasa de 630.905 a 632.007 en Eco y de 805.931 a 807.759 en Alta. La media de mallas se mantiene en 238 y 321. Esta prueba solo cuenta la geometría de la escena base.

## Iteración 62 · Porches y portones · 17 de diciembre de 2026

- Doce referencias de calle han servido para ajustar [43 casas de cuatro conjuntos](README.md#casas-y-manzanas). Los arcos, las escaleras y los miradores siguen el contorno de cada vivienda. Hay 34 placas de portal, dos celosías caladas y piedra con relieve.
- Las rampas de Ramón y Cajal bajan bajo la acera. Los tabiques respetan las nueve entradas. La esquina de Machado continúa por Sant Joan de Moró. El total pasa a 1.020 jardines sobre 684 parcelas.
- **Casas** suma 20 vistas, cinco con la cámara alta. La guía reúne 1.367 destinos y **Brisa-Portones.html** permite comparar 28 pares de imágenes del juego.

## Iteración 61 · De la acera al porche · 17 de diciembre de 2026

- Los [jardines delanteros](README.md#casas-y-manzanas) de 1.017 casas comparten ocho tipos de cerramiento. Las 1.697 separaciones laterales siguen la pendiente y se unen en el lindero. El generador comprueba el espacio de paseo, las placas y el acceso a los comercios antes de colocar una tapia.
- En 134 grupos de casas contiguas se repiten la estructura y los materiales. El dibujo de las celosías se conserva a distancia. En 26 vistas, el aumento medio de triángulos visibles en Eco respecto a `1f21ac8` ha pasado del 14 % al 6 % al simplificar las piezas lejanas.
- La guía tiene 1.347 destinos. Las 20 vistas nuevas están en **Casas**. **Brisa-Parcelas.html** compara 29 pares de imágenes del juego.

## Iteración 60 · Hileras, patios y porches · 17 de diciembre de 2026

- Las [familias de viviendas](README.md#casas-y-manzanas) se extienden a 5.607 paredes laterales o traseras y a 4.396 paños de anexos. Se comprueba cada hueco por planta para que un porche no oculte las ventanas de arriba. Los balcones conservan volumen a distancia.
- Las nueve vistas de calle de Cremaller, Pablo Sarasate y Miguel Delibes permiten distinguir tres tipos de cierres en 42 casas. Las hileras comparten piezas y materiales. Cambian los jardines y los acabados de cada portal.
- Hay 21 vistas más en **Casas** y 1.327 destinos en la guía. Se han probado las diez salidas de los coches de Sarasate y Delibes con los dos motores de físicas y el toque directo en ambas calles.

## Iteración 59 · De la galería del club a Riu Ebre · 17 de diciembre de 2026

- Las [vistas 910 a 927](COMERCIOS.md#montornés-y-riu-ebre) completan la revisión gráfica de los dos últimos destinos del directorio. La [ruta de Montornés](README.md#entre-ample-y-riu-ebre) añade 18 vistas de montaña y siete de casas. La guía reúne 1.306 destinos.
- La piscina y el patio están por debajo de la entrada del club. Los dos accesos llegan a la misma cota, con las mesas apoyadas en el suelo del porche. Las cinco pistas comparten las marcas y las redes con el resto del municipio. Las mallas de protección se agrupan en una sola pieza.
- Las dos casas gemelas se ajustan a sus propias huellas. Los suelos, el ladrillo y la teja reutilizan los materiales con relieve. En el centro y en Frares, 19 volúmenes recuperan los acabados que quedaban fuera del filtro geográfico anterior.
- Se han probado las 27 llegadas a pie y las 11 plazas de coche con ambos motores de físicas. El contraste con las vistas desde el aire permite revisar las cubiertas y el paso entre las parcelas.

## Iteración 58 · Tres terrazas en la montaña · 17 de diciembre de 2026

- Las [vistas 898 a 909](COMERCIOS.md#las-tres-terrazas-del-desert) orientan las cancelas y los patios. [La ruta a pie](README.md#tres-terrazas-en-la-montaña) conecta los aparcamientos con la galería del Desierto, el porche de Bruno y los dos comedores exteriores de El Refugio. Hay 1.281 destinos en la guía.
- Los pinos, las mesas y los pretiles comparten modelos. El suelo usa piedra irregular o barro cocido, con relieve. El frente de Bruno se apoya en una terraza por debajo de la carretera. En El Refugio se suben seis escalones y las placas del tejado se ven también a distancia.
- Se han probado los pasos a pie, las vistas a dos niveles de detalle y la salida de los 17 coches con ambas físicas. En Borriana los conductores pueden hacer sitio para terminar un giro si el jugador se ha detenido en la entrada y el espacio de atrás está libre. Las cinco misiones originales se han repetido con tráfico y los dos retos de oro han terminado sin daños.

## Iteración 57 · Aquarama · 17 de diciembre de 2026

- El número 8 y el directorio comparten la [llegada por las taquillas](README.md#aquarama). Las [vistas 894 a 897](COMERCIOS.md#aquarama) sitúan la galería del sol y los dos aparcamientos. Los pabellones repiten las contraventanas y las rejillas según la longitud de cada pared.
- El plano de la entrada usa los caminos y los vasos del juego. Las nueve piscinas, los canales de Dunas Surf y la torre de Space Shot se pueden recorrer por fuera. Los 27 canales y tubos se dibujan en una sola malla. Los bañistas siguen la ola hasta que se disipa en la orilla.
- Las pruebas comprueban las alturas, los cruces de los toboganes, los árboles, los dos niveles de los tejados, los seis pasos peatonales, la conversación con un toque y la salida de 17 coches con ambas físicas. La guía reúne 1.258 destinos, con 24 vistas nuevas del parque.

## Iteración 56 · El patio de Buddha · 17 de diciembre de 2026

- [La Santa y Buddha](README.md#el-patio-de-buddha) comparten un destino en la vía de servicio. Las [vistas 886 a 893](COMERCIOS.md#buddha-junto-a-aquarama) recogen el mural, las dos entradas y la figura dorada. La escultura se dibuja en una sola malla.
- Veinte escalones unen el patio y la terraza. En la pista, el público baila al anochecer y participa en las conversaciones a pie. El juego aprovecha las dos luces del centro cuando el jugador está en el recinto.
- La guía reúne 1.234 destinos, con trece vistas nuevas. Las pruebas recorren los dos accesos, la escalera y la salida de seis coches con las dos físicas. La guía incluye dieciocho comparaciones de día y de noche.

## Iteración 55 · Las curvas de Benikarts · 17 de diciembre de 2026

- [La carrerassa del Mas dels Frares](README.md#benikarts-y-la-carrerassa) pasa al callejero. Las [vistas 861 a 885](COMERCIOS.md#benikarts-y-la-carrerassa) sitúan la entrada entre palmeras, la caseta, los huecos del café y las letras sobre la azotea.
- El sendero de grava deja sitio a una pista de unos 8 m de ancho, con pianos, dos filas de marcas de salida y barreras de neumáticos. Los bancales y las hileras de árboles aprovechan los materiales y los modelos de otras zonas de la ciudad.
- Se puede subir al mirador por dos tramos de escalera y volver al aparcamiento. Hay 14 coches disponibles. Las pruebas recorren ambas escaleras, los bordes de la pista y las salidas desde las plazas con las dos físicas.
- La guía reúne 1.221 destinos, con 19 vistas nuevas, 79 calles y 550 locales. La prueba de pintura incluye ahora las plantas altas y los laterales de todos los barrios.

## Iteración 54 · De la bolera a las casas de Frares · 17 de diciembre de 2026

- [Frares, Kristal y El Barko](README.md#frares-kristal-y-el-barko) añade dos frentes a medida y separa los dos destinos del recinto. Las [vistas 847 a 860](COMERCIOS.md#la-bolera-y-el-barko) permiten situar los rótulos, el camino entre setos, las tres palmeras y las casas hacia la playa.
- En la terraza hay 24 mesas, 42 plazas con comensales de tarde, una barra circular y una cabina de música. El camino hasta las tumbonas rodea el vaso de agua a nivel. Se puede sacar cada uno de los siete coches con ambos motores de físicas.
- Las cuatro casas del 9 reutilizan los materiales de teja y ladrillo y las ventanas de lamas del centro. Una lista de hojas sencillas y dobles conserva el tramo sin ventanas de la casa más ancha tanto en la acera como en vuelo.
- La guía reúne 1.201 destinos, con 22 vistas nuevas, 78 calles y 550 locales. La galería de Frares permite comparar 24 pares de imágenes.

## Iteración 53 · Los patios y naves del Desert · 17 de diciembre de 2026

- [Las naves del Desert](README.md#las-naves-del-desert) incorpora cuatro destinos nuevos y corrige cinco existentes. Las [48 vistas de calle y fuentes de actividad](COMERCIOS.md#las-naves-del-desert) permiten distinguir las puertas de servicio, separar los dos talleres de Motorcasim y situar los almacenes a ambos lados de Galileo.
- La chapa acanalada, las series de ventanas con rejas y los portones repiten las piezas de una nave a otra. El perfil de la cubierta solar se conserva en vuelo con una pieza por fila a distancia. Las vallas usan los mapas de textura y relieve del ladrillo de Ferrocarril.
- El patio del 5 queda abierto entre cobertizos con pilares. Hay acceso a pie desde la calle a las nueve fachadas. Los veinte coches del tramo pueden salir de sus plazas con ambos motores de físicas.
- La guía alcanza 1.177 destinos con 24 vistas nuevas, 77 calles y 549 locales. La galería del polígono permite comparar 24 pares de imágenes. El margen para preparar Pages pasa a 25 minutos para poder ejecutar las pruebas de navegación completas.

## Iteración 52 · Évian, Les Torres y el paseo del Farcha · 17 de diciembre de 2026

- [Las dos caras de La Masia, la tintorería y Ujibike](README.md#évian-les-torres-y-el-paseo-del-farcha) se recorren junto a los bajos del 58 de Castelló y la esquina de Sedano. La guía reúne 1.146 destinos y **Brisa-Torres.html** recoge 24 comparaciones, cuatro en Eco.
- [Vistas 766 a 798](COMERCIOS.md#vistas-de-calle) para ocho alzados nuevos, los laterales y las plantas superiores. Los enlaces anteriores de Ujibike y Sedano conducen al establecimiento corregido. En las esquinas de Les Torres hay un banco frente a cada chaflán.
- El peto abierto se repite sobre las puertas de Carles Salvador. La forma de los miradores se conserva al alejar la cámara. El aparcabicis con ruedas de radios se comparte con la piscina y el hotel. El cauce estacional tiene el mismo tono seco desde la calle y en vuelo.
- Se puede recorrer el paseo en las dos direcciones y salir de las siete plazas de Évian y las seis de Carles Salvador con ambas físicas. El coche propio se queda fuera del giro de salida de estas plazas.

## Iteración 51 · Jutge Manuel Gual, Carmelitano y Marabrasa · 16 de diciembre de 2026

- [Las dos calzadas, la bodega y el restaurante](README.md#jutge-manuel-gual-y-el-patio-de-marabrasa) suman 18 vistas. La guía reúne 1.119 destinos y **Brisa-Gual.html** recoge 22 comparaciones, cuatro en Eco.
- [Vistas 740 a 765](COMERCIOS.md#vistas-de-calle) para la mediana, los comercios junto a los portales 2 y 4, la tapia del 45 y la puerta del 12 de Bodolz. Las dos aceras de Gual sustituyen dos fachadas de reutilización automática por sus alzados de calle.
- Las ventanas y los paneles de color se mantienen a distancia. Las cubiertas de las dos casas comparten la textura de teja y el mapa de normales. La tapia utiliza las juntas de ladrillo de Ferrocarril.
- Se puede atravesar el paseo, acceder a ambas cancelas de la terraza, entrar al patio de la bodega y salir de las ocho plazas entre coches con ambas físicas. El buscador admite Mara Brasa y Marabrasa.

## Iteración 50 · La piscina, el pabellón y Mossén Elíes · 16 de diciembre de 2026

- [Las dos puertas del 41, el porche del 43 y Mossén Elíes](README.md#la-piscina-el-pabellón-y-mossén-elíes) suman 14 vistas. La guía reúne 1.100 destinos y **Brisa-Piscina.html** recoge 20 comparaciones, cuatro en Eco.
- [Vistas 728 a 739](COMERCIOS.md#vistas-de-calle), directorios y foto aérea para situar las puertas, el carril bici y las cinco pistas de pádel. El café de la piscina conserva la búsqueda Picadilly Coffee y su antiguo enlace. La terraza tiene ocho mesas con dos turnos y un paso al parque infantil.
- La visera del pabellón deja pasar a pie. El acabado de ladrillo reutiliza la textura y el mapa de normales de Ferrocarril con otro color. El rótulo de la piscina, la letra de la cafetería, el cartel del seto y el dibujo del muro comparten una sola imagen.
- Pruebas a pie desde la acera, a través del porche y hasta el parque. Salida de cada uno de los cinco coches de Mossén Elíes con ambas físicas desde el punto de llegada de la lavandería.

## Iteración 49 · El Clot y las estaciones de la N-340 · 16 de diciembre de 2026

- [El jardín, el torreón y las tres explanadas](README.md#el-clot-y-las-estaciones-de-la-n-340) suman 14 vistas y mantienen los enlaces de las cuatro fichas anteriores. La guía reúne 1.086 destinos. La comparación **Brisa-Clot.html** recoge 19 pares de imágenes.
- Las [vistas 718 a 727](COMERCIOS.md#vistas-de-calle) muestran las entradas y la escala de las cubiertas. El restaurante se traslada desde una fachada de vivienda al patio del Clot. Piedra con relieve compartida en el brocal y la torre, pérgola, mesas y clientes según la hora.
- Montecasim I conserva solo la tienda como volumen cerrado. La tienda, las bombas y los pilares tienen la misma posición en la vista y en las colisiones. Las seis isletas comparten surtidores y rótulos. Una corrección local del terreno une ambas explanadas por la carretera. El talud reutiliza la roca y la vegetación del puerto.
- Pruebas a pie por el jardín y en coche por ambos carriles de las tres estaciones en los dos sentidos con física clásica y Rapier. Las alturas, las pendientes y la decoración se han estimado a partir del mapa y de las imágenes.

## Iteración 48 · Sant Antoni, Moscatell y l’Alameda · 16 de diciembre de 2026

- [La entrada norte y las esquinas de Santa Àgueda y Correus](README.md#sant-antoni-moscatell-y-lalameda) añaden once vistas a pie. Hay 1.072 destinos y veinte pares de imágenes en **Brisa-Albereda.html**.
- Nueve fachadas principales, veinticuatro laterales y un balcón dibujado. Las [vistas 703 a 717](COMERCIOS.md#sant-antoni-moscatell-y-lalameda) se completan con las fotos posteriores a las obras de El Solet, las del anticuario y las de la sala de Ochentaynueve.
- La puerta del trece se separa de la cochera del once. Los dos chaflanes cortos se vinculan a la vía por la que se numeran. El callejero recoge 1.631 frentes de 1.200 volúmenes.
- La bicicleta reutiliza el dibujo de Albéniz y El Solet comparte las mesas altas, las sillas y los turnos de clientes de Pérez Bayer. Las nuevas pruebas comprueban el paso entre los postes, los veladores y el acceso al café.

## Iteración 47 · Salines y los dos campings · 16 de diciembre de 2026

- [La galería, los adosados y la avenida](README.md#salines-de-santa-pola-y-gran-avinguda) añaden 15 vistas en Centro. Hay 1.061 destinos y 19 comparaciones en **Brisa-Salines.html**.
- Doce fachadas principales y quince paneles auxiliares. Las [vistas 663 a 702](COMERCIOS.md#salines-de-santa-pola-y-gran-avinguda) documentan la revisión. Clínica Miguel Gimeno se incorpora por el acceso de la galería. Pet Center conserva el enlace de Mundo Mascota. Se indican los dos portales inciertos.
- Los dos lados de Salines comparten persianas, aleros y barandillas. Una sola lámina sirve para los números de las puertas y los carteles exteriores. El tamaño de las miniaturas comerciales se adapta al número de dibujos dentro de 4096 píxeles. Las láminas de cerca conservan su resolución.
- Se han comprobado el paso junto a la terraza, los caminos del jardín y los accesos a los campings. Las cubiertas a dos aguas mantienen la cumbrera al cambiar de detalle.

## Iteración 46 · Les Creus, Mossèn Oliver y Trinquet · 16 de diciembre de 2026

- [Ocho fachadas y sus portales](README.md#les-creus-mossèn-oliver-y-trinquet), con las casas del cinco y del siete, la galería del Casino y el mirador de madera del trece de Metge Segarra. Se conservan las ventanas de las plantas altas al cambiar de distancia.
- Las fichas de L’Atelier de Clara y Ctrl Innova correspondían a la misma puerta en momentos distintos. El nombre anterior y el enlace guardado llevan al taller. Quedan 541 destinos comerciales, incluidas las dos terrazas sin pared.
- El surtidor de la guitarra, las figuras de muelle, el tobogán, los maceteros y el suelo ajedrezado completan la plaza. Hay seis trayectos de prueba entre el paseo, la calle y la terraza. Las [30 vistas](COMERCIOS.md#les-creus-mossèn-oliver-y-trinquet) documentan las decisiones y las aproximaciones.
- Trece nuevas llegadas a pie y 18 comparaciones en **Brisa-Creus.html**. La guía reúne 1.045 destinos.

## Iteración 45 · El paso de Les Oliveres · 16 de diciembre de 2026

- [El paseo y la carretera](README.md#el-paso-de-les-oliveres) se cruzan a dos alturas. El terraplén sigue la curva de la carretera. Los dos bancos, los bolardos, el pavimento pintado y los pretiles siguen las [vistas 605 y 622 a 626](COMERCIOS.md#les-oliveres-quatre-camins-y-garcía-sangüesa). El gálibo y las pendientes son estimaciones. Piedra, revoco y hormigón comparten sus mapas de normales con el resto del pueblo.
- [La Comba](https://jordicms.github.io/gtaksim/index.html?vista=puente-de-la-comba) cruza bajo la N-340 en la misma subida. Las vistas 627 a 632 muestran las vigas, las dos aceras con bordillo amarillo y la barandilla tubular azul. Se han separado la navegación, las maniobras, la asistencia y las colisiones de ambos niveles.
- Nueve viajes. La cámara y el minimapa distinguen los dos niveles. Se puede correr bajo la bóveda sin activar las puertas de los coches ni frenar el tráfico de arriba.
- Pruebas a pie por el centro y junto a ambas paredes, en coche en los dos sentidos y con la palanca táctil. Comparación de catorce pares de vistas en **Brisa-Paso.html**.

## Iteración 44 · Les Oliveres, Quatre Camins y García Sangüesa · 16 de diciembre de 2026

- Diez fachadas principales y 18 dibujos de portales y laterales. El hotel comparte una sola lámina entre cuatro habitaciones con distinto retranqueo. En el [directorio](COMERCIOS.md#les-oliveres-quatre-camins-y-garcía-sangüesa) se recogen las 29 vistas de calle. Hay 480 fachadas a medida y quedan 60, además de dos terrazas independientes.
- TuColada ocupa el chaflán, con las ventanas y los rótulos en ambas calles. Se mantienen los nombres de Lacolada y Cris-Ela en las búsquedas. Zaldívar se sitúa en el 12 y María Silvestre tiene la entrada por Barberà. La Seta Azul y Jardines Mica se identifican por sus portales.
- La calzada del centro incluye 19 tramos estrechos. En Les Oliveres hay aparcamiento en batería junto al talud y en cordón al pie de las viviendas. El callejero comprueba el espacio del coche en las dos vistas al elegir aparcamiento.
- La guía reúne 1.024 destinos y **Brisa-Oliveres.html** permite comparar 21 escenas, cuatro en Eco.

## Iteración 43 · Desert, Cubells y Guitarrista Tárrega · 16 de diciembre de 2026

- Dieciséis alzados principales y diecisiete de portales y laterales. El callejero conserva 71 vías, con 146 placas y 1.625 frentes. Las [41 referencias de calle](COMERCIOS.md#desert-mestre-cubells-y-guitarrista-tárrega) incluyen fotografías de distintas fechas.
- Los tres toldos del mesón llevan a la galería de la Font de Sant Josep. El comedor sigue el desnivel de la acera y tiene el mismo contorno para las colisiones en web y sin conexión. Se han situado HS Fincas en el 10 e Inter Disseny en el 28.
- En Desert se ven los toldos de las terrazas sobre Kinesis y la cristalería, el banco frente a Xaro, la bici del café y la exposición lateral de Interlagos. Las dos ventanas de la finca curva se mantienen al alejarse. La nave de Automecánica JJ tiene su propia llegada en el polígono.
- En Tárrega el 2B conserva el enlace de Peluquería Cris y el buscador reconoce nombres de locales anteriores. Los rótulos del estudio y El Rincón Creativo comparten puerta en el 20.
- Once vistas nuevas en **Centro** y 22 comparativas en **Brisa-Cubells.html**, cuatro en Eco. La guía reúne 1.013 destinos. Se han dibujado 470 de las 540 fachadas del catálogo. Quedan 70 y hay dos terrazas independientes.

## Iteración 42 · Mestre Segarra, Colón y Albéniz · 16 de diciembre de 2026

- Dieciocho fachadas y veintiún laterales, portales y paños entre tiendas. Las cuarenta referencias de calle añadidas se complementan con las fotos de los locales y sus páginas de contacto. Los [cambios de actividad](COMERCIOS.md#mestre-segarra-colón-y-albéniz) se explican junto a las fuentes.
- En Mestre Segarra se ven los bancos, los alcorques y la bici con flores junto a la librería. En Colón se puede atravesar la verja del Bulevard y ver los garajes de enfrente bajo los seis voladizos. Las banderolas de cinco negocios reutilizan la textura del rótulo por las dos caras.
- En Albéniz se distinguen el taller del 3, las ventanas de Aqua entre los dos chaflanes y los arcos de La Corretgera. Motorcasim tiene entradas independientes para mecánica y para chapa y pintura. Las búsquedas y enlaces de Emes y Dos Mossets se conservan.
- Doce paradas nuevas en **Centro** y 22 comparativas en **Brisa-Mestres.html**, cuatro en Eco. La guía reúne 1.002 destinos. Se han dibujado 454 de las 540 fachadas del catálogo. Quedan 86 y hay dos terrazas independientes.
- Pasan las 419 pruebas, los recorridos con los cuatro coches y la comprobación de los 440 sectores. En Chrome se han recorrido las 71 calles en Alta y Eco, probado las palancas, los toques y el garaje en cuatro tamaños de pantalla y abierto las 44 imágenes de la comparativa sin conexión.

## Iteración 41 · La Sequiota y Secretari Chornet · 16 de diciembre de 2026

- [Las dos calles](README.md#la-sequiota-y-secretari-chornet) suman 39 vistas de referencia. Se han dibujado 24 fachadas, incluida la barbería de Bad Salzdetfurth, y 12 laterales y portales. La Suculenta mantiene las dos direcciones y una sola llegada. Los rótulos de Pizarro y El Mercado se pliegan con los toldos.
- En ambas calles se han separado los vuelos de las plantas altas, la franja de paso y los bajos. La acera de los pares mantiene las plazas de aparcamiento al cambiar el sentido en La Sequiota. La terraza de El Raconet sigue la pendiente junto al bordillo.
- Once paradas en **Centro** y 20 comparativas en **Brisa-Sequiota.html**, cuatro en Eco. La guía reúne 988 destinos y 542 comercios y servicios. Hay 436 fachadas propias, 104 que combinan piezas por actividad y dos terrazas sin pared.
- Pasan las 413 pruebas, los recorridos con los cuatro coches y la comprobación de los 440 sectores. En Chrome se han recorrido las 69 calles en Alta y Eco y se han probado el buscador y el GPS de comercios, los mandos con pantalla táctil emulada y las 20 parejas de imágenes sin conexión.

## Iteración 40 · Il·lustració, Bodolz y Pere el Ceremoniós · 16 de diciembre de 2026

- [Las dos aceras](README.md#illustració-bodolz-y-pere-el-ceremoniós) incorporan 20 frentes comerciales, 14 paños laterales y 26 referencias de calle. Se mantienen los dos nombres del 7 de Il·lustració y se separan Gloria León y Correos. El antiguo centro educativo y la clínica dental se conservan como recuerdos.
- El callejero añade las tres vías. Se han elevado 31 miradores sobre las aceras, unido los pavimentos de los cuatro chaflanes y colocado las plazas y los alcorques según las puertas. La llegada a pie tiene en cuenta el aparcamiento y la visibilidad desde la acera.
- Diez paradas en **Centro** y 18 comparativas en **Brisa-Ilustracio.html**, cuatro de ellas en Eco. La guía reúne 975 destinos y 540 locales o servicios. De ellos, 412 tienen alzado propio, 126 combinan piezas por actividad y dos son terrazas.
- Pasan las 408 pruebas, los recorridos de conducción y la verificación de los 440 sectores. En Chrome se han recorrido las 69 calles en Alta y Eco y se han probado el buscador y el GPS de comercios, los mandos con pantalla táctil emulada y las 18 parejas de imágenes sin conexión.

## Iteración 39 · Querol, Estatut y Barberà · 16 de diciembre de 2026

- [Las tres calles](README.md#querol-estatut-y-barberà) suman 31 entradas, todas con fachada propia. Hay 17 alzados nuevos, ocho paños complementarios y 21 referencias de calle. Se mantienen los antiguos enlaces de BEC, la autoescuela, Cafetto y Pescadería Sergio. La farmacia del 43 se sitúa frente al cruce de Colom.
- El edificio del 33 de Querol cierra el hueco entre medianeras. Tres plantas de balcones dobles se apoyan sobre el bajo. Las fincas del 37, 43 y 45 de Estatut comparten acabados entre piezas de cada parcela. A distancia, el muro por debajo de la acera queda sin ventanas en todo el mapa.
- Nueve paradas en **Centro** y 17 parejas de imágenes en **Brisa-Transversales.html**, cuatro de ellas en Eco. La guía reúne 961 destinos y 539 locales o servicios. De ellos, 392 tienen alzado propio, 145 usan piezas por actividad y dos son terrazas.
- Pasan las 404 pruebas, los recorridos de conducción y los 440 archivos de sectores de Pages. En Chrome se han comprobado las 17 parejas sin conexión, la búsqueda y el GPS en Alta y Eco, y los mandos táctiles en cuatro tamaños de pantalla emulados.

## Iteración 38 · Casas y manzanas · 15 de diciembre de 2026

- [La ruta de las casas](README.md#casas-y-manzanas) reúne 21 paradas, entre ellas doce vistas nuevas. Hay 952 destinos en Viajes.
- Las piezas existentes se adaptan a 2.018 fachadas de 331 calles. Entre ellas, 69 grupos mantienen el ritmo de ventanas y cornisas. Otros 736 edificios en 253 conjuntos comparten acabados por planta y orientación.
- Diez referencias de calle, 69 tramos de vallas y catorce motivos originales para ventanas, persianas y porches. El juego conserva las siluetas y el material de las cubiertas. La prueba de regeneración protege los edificios con diseño propio y comprueba el espacio de los accesos. Pasan las 400 pruebas, los recorridos y la verificación de los 440 sectores. La guía y los 16 pares de la galería funcionan sin conexión.

## Iteración 37 · Las casas de Ferrocarril · 15 de diciembre de 2026

- [Las dos parejas de casas](README.md#las-casas-de-ferrocarril) usan el mismo modelo de ladrillo y madera. Varían los portones, las persianas y los jardines. Se conserva un solo garaje practicable con el Polestar blanco.
- Dos chalés de teja, setos y una puerta de lamas al otro lado de Matilde Salvador. El terreno acompaña al carril bici, el camino y la valla del solar. Siete vistas nuevas, 940 destinos en Viajes.
- Las pruebas recorren los dos lados de la calzada, comprueban la distancia al cruce y distinguen la puerta móvil de los tres garajes cerrados. Pasan 394 pruebas, las repeticiones de conducción y los 440 sectores. Chrome comprueba en un móvil emulado los mandos y la entrada al garaje.

## Iteración 36 · De Quatre Camins a la salida de Castelló · 15 de diciembre de 2026

- [La avenida de Castelló](README.md#avinguda-de-castelló-y-la-plaza-de-les-corts) suma 33 alzados, diez paneles adicionales y 37 referencias de calle. Hay nueve vistas a pie y 933 destinos en Viajes.
- Las 50 entradas de la vía tienen diseño propio. Se corrigen duplicados, se conservan las búsquedas antiguas y se distingue la entrada de la esquina de los escaparates laterales. El taller Morales conserva sus tres cuerpos en la salida sur.
- Se ha comprobado el paso por las terrazas y entre las hojas de la verja del 19. Las cámaras de ambas aceras se revisan con el mobiliario y los árboles a la vista. Pasan 392 pruebas, las repeticiones de conducción y la verificación de los 440 sectores.

## Iteración 35 · El garaje de Ferrocarril · 15 de diciembre de 2026

- [La avenida y el garaje](README.md#el-garaje-de-ferrocarril) añaden dos vistas a pie. Hay 922 destinos en Viajes.
- Una puerta seccional automática da acceso al Polestar 2 blanco. El modelo tiene cabina, luces, sonido eléctrico, retrovisores, suspensión y daños propios. El garaje habitual conserva el coche y la pintura elegidos.
- En `npm run mandos` se toca el coche en vertical, se gira a horizontal para conducir, se vuelve marcha atrás y se recupera el propio a pie. Se comprueba la maniobra en las dos físicas y que la puerta espere si hay un coche debajo.

## Iteración 34 · El 9B y la terraza del Nou Café · 15 de diciembre de 2026

- [Dinamic y el Nou Café](README.md#del-coworking-al-café) comparten medianera. Se conserva el enlace de la oficina al corregir la antigua dirección de Il·lustració. La búsqueda admite Dynamic y Dinamic.
- Dos vistas a pie, seis referencias, cuatro alzados y tres retornos laterales. El callejero registra 1.563 frentes y 305 locales. Los 920 destinos incluyen 537 comercios y servicios.
- El giro desde Les Oliveres conserva su radio libre y las dos ediciones del juego permiten recorrer el espacio entre las mesas, el coworking y la puerta del café.

## Iteración 33 · Movimiento y coches de la calle · 15 de diciembre de 2026

- A pie, la carrera manual pasa de 7 a 10,5 m/s. La palanca izquierda permite pasos cortos, movimiento lateral y carrera al llegar al borde. La derecha mueve la cámara de forma independiente. La velocidad de los recorridos guiados se mantiene.
- Un toque sirve para subir, entrar o hablar. Dos toques activan la acción cercana. La selección usa la cámara de la escena o el plano cenital y respeta los obstáculos entre el personaje y los coches.
- Se puede conducir un coche aparcado o detenido, dejarlo y recuperar el propio en la calle o desde el garaje. Cada uno conserva modelo, pintura y daños durante el paseo. El garaje mantiene la elección personal.

## Iteración 32 · Bayer, La Pau y Els Dolors · 15 de diciembre de 2026

- [El paseo y las tascas](README.md#bayer-la-pau-y-els-dolors) suman 47 alzados, dos fachadas laterales y 39 vistas nuevas. Hay 537 comercios y servicios, 382 referencias de calle y 918 destinos. La búsqueda conserva Paquita Bayer y Pass4word.
- Se han ajustado los acabados de 56 volúmenes y los siete voladizos que cubrían entradas. La escena incluye seis pérgolas, 53 mesas, 26 de ellas altas, 215 comensales repartidos en turnos y 112 elementos de calle. Se conserva el acceso a pie entre los soportes y los escaparates.
- Las 227 plazas dibujadas y los 84 vehículos estacionados entre el paseo y el Clot mantienen libres los dos viales y los pasos. La señalización y la ocupación son una aproximación visual. El mural frente al teatro y el de La Pimienta se han dibujado para el juego.
- El informe de cobertura se genera junto al catálogo. Cuenta como uno cada comercio con dos puertas y agrupa variantes de una misma dirección. La cifra se refiere a esta selección de locales.
- Pasan las 378 pruebas, las repeticiones de conducción y la verificación de los 440 sectores. La guía incluye 918 destinos. Se han verificado las 48 imágenes y los enlaces de las 24 comparaciones sin conexión.

## Iteración 31 · Las dos aceras de Sant Tomàs · 15 de diciembre de 2026

- [Las dos aceras](README.md#las-dos-aceras-de-sant-tomàs) suman 55 alzados y 36 vistas a pie. El mapa reúne 537 comercios y servicios, 291 frentes a medida, 339 referencias de calle y 879 destinos. Se incorporan Marvic, la perfumería de Sant Tomàs, la tienda del 26 y el Centre Cultural Melchor Zapata. Las dos fichas del 131 pasan a compartir entrada.
- Los voladizos de la curva y de los chaflanes dejan libre la planta baja. El color y el dibujo de las viviendas continúan en las fachadas laterales de 65 volúmenes. Hay ocho pérgolas, 35 mesas, 142 comensales repartidos en turnos, una sombrilla y 59 elementos de calle.
- La búsqueda conserva las denominaciones anteriores de la pastelería, la óptica y la tienda del 146. Se localizan por separado los bancos, el taller, el bazar y la asesoría. El estudio del 101 conserva la rotulación del 90 en la acera de los pares.
- Pasan las 367 pruebas, las repeticiones de conducción y las quince comprobaciones de Chrome. Se han verificado las 144 imágenes y los enlaces de la comparación sin conexión. La guía incluye 879 destinos.

## Iteración 30 · De Vilamar a Pinarlandia · 15 de diciembre de 2026

- [Bisbe Serra y el norte de la avenida](README.md#de-vilamar-a-pinarlandia) incorporan 27 alzados, 56 volúmenes con tonos propios y 28 vistas a pie. El mapa reúne 534 comercios y servicios con 236 frentes a medida y 294 referencias de calle. Hay siete fichas nuevas y dos fichas del 10 de Bisbe Serra pasan a compartir la puerta.
- El pasaje separa las dos plantas bajas de Princicasim. El portillo de cada terraza y los tres escalones del Vista Alegre se pueden recorrer a pie. Las 81 mesas y los 332 comensales de distintos turnos siguen la pendiente de cada terraza. El parque tiene fuente, parada y juegos. Las piscinas de Bonterra comparten cota y dejan libre la terraza del restaurante.
- Las fichas de Vilamar y Tasca Instinto indican el cierre documentado. Se conserva la búsqueda de Tobiko. La guía reúne 840 destinos y la comparación de las villas recupera el formato panorámico en las dos orientaciones.
- El selector de nitidez mantiene 44 píxeles de alto mientras se pulsa. Pasan las 360 pruebas, las repeticiones de conducción y las quince comprobaciones de Chrome. Se han verificado las 108 imágenes y los enlaces de la comparación sin conexión. La guía incluye 840 destinos.

## Iteración 29 · Las villas, el Voramar y la Pedrera · 15 de diciembre de 2026

- [De Villa Sofía a la Pedrera](README.md#de-villa-sofía-a-la-pedrera) suma 26 vistas a pie. El juego distingue ahora 528 locales y servicios, con 209 alzados propios y 257 puntos de calle documentados. Se conservan los nombres anteriores de Jimena y del puesto de l’Almadrava en el buscador.
- Villa Dávalos y el hotel Voramar siguen catorce volúmenes del Catastro. El doble acceso del hotel tiene dos escaleras de ocho peldaños y un rellano transitable alrededor de la palmera. La cámara sigue la altura del pavimento. El modelo para Blender incluye los siete edificios singulares.
- La zona incorpora 67 mesas, 275 plazas de clientes por turnos, doce sombrillas, catorce caravanas y una tienda de campaña. Se distinguen los accesos del camping y del restaurante Azahar, los dos frentes de Termalisme y las dos casetas de Pilar Coloma. Los tramos largos de muro y el bancal de la piscina dejan libres los accesos.
- **Brisa-Villas.html** permite comparar 43 vistas sin conexión.
- Pasan las 352 pruebas, las repeticiones de conducción y las quince comprobaciones de Chrome. Se han verificado las 86 imágenes y los enlaces de la comparación sin conexión. La guía incluye 806 destinos.

## Iteración 28 · Nitidez en móvil y escaparates · 15 de diciembre de 2026

- [Auto, Original y Nítida](README.md#nitidez-en-móvil) separan la resolución de pantalla del nivel de detalle. Los controles y las fotos del álbum mantienen su escala.
- El modo Auto reacciona a intervalos completos. Respeta una cadencia estable de 30 Hz y las pausas de la aplicación. La prueba de tráfico fija la misma resolución para sus dos recorridos.
- En la calle se mantienen hasta doce alzados cercanos en capas de 512 × 256 en móvil o 768 × 384 en ordenador. La galería ligera deja sitio para 648 dibujos y muestra el resto sin detener el viaje.
- Se comparan doce escenas en tres versiones con Chrome táctil emulado. Queda medir el consumo y la fluidez en equipos físicos iOS y Android.
- Pasan las 344 pruebas, las repeticiones de conducción y las quince comprobaciones de Chrome. Se han verificado las 36 imágenes y sus enlaces sin conexión. La guía incluye 779 destinos. El informe de tráfico conserva la resolución probada incluso al girar el móvil. El desplegable indica la resolución de una nueva pasada.

## Iteración 27 · Materiales, tejados y vuelo · 15 de diciembre de 2026

- Seis [materiales de Poly Haven](MATERIALES.md) aportan relieve y oclusión a las paredes y cubiertas. Se preservan las letras, los reflejos en el vidrio y los colores locales.
- Las ortofotos del PNOA permiten estimar el color de 21.851 volúmenes, el detalle de 11.712 cubiertas y la posible ubicación de copas en los jardines. Las formas elegidas para las azoteas se mantienen en el horizonte.
- La aviación conserva el mismo acceso y la misma vuelta por la costa. El área de sombras se adapta a la altura. La galería de 28 pares permite comparar vistas desde la calle y la avioneta.
- Pasan las 336 pruebas, las repeticiones de conducción y las trece comprobaciones de Chrome. La guía sin red incluye 779 destinos. Verificados los 28 pares de imágenes y sus enlaces al juego local.

## Iteración 26 · Portada, Torreón y Senillar · 15 de diciembre de 2026

- [La portada](README.md#portada-y-esperas) encaja completa hasta el primer fotograma. Al cabo de seis segundos sigue a la vista junto a una de las seis capturas de Brisa. La secuencia se puede pausar y respeta el ajuste de movimiento reducido. La web solicita las capturas bajo demanda y el archivo autónomo las lleva incorporadas.
- [Las terrazas del Torreón y el Senillar](README.md#las-terrazas-del-torreón-y-el-senillar) reúnen 25 vistas a pie, 22 alzados nuevos y 85 volúmenes del Catastro con una paleta por edificio. Hay 51 mesas y 209 plazas de clientes repartidas entre los turnos. Las tres escaleras del 308 se pueden recorrer en ambos sentidos.
- El [directorio](COMERCIOS.md#desde-torre-sant-vicent-hasta-la-ratlla) reúne 527 destinos, con 294 ubicaciones por portal, 54 de OpenStreetMap, 28 por coordenadas de la ficha y 151 revisadas. Se alcanzan 200 fachadas a medida y 236 referencias de calle. Hay dos domicilios de empresas en fincas residenciales, donde se ha conservado el portal.
- Pasan las 327 pruebas, las repeticiones de conducción y las doce comprobaciones de Chrome. La guía sin red contiene 779 destinos. La comparación del Torreón se ha verificado con 49 pares de imágenes y sus enlaces al juego local.

## Iteración 25 · De Sénia Sevilla a Ribalta · 15 de diciembre de 2026

- [Del Palmeral a Ribalta](README.md#del-palmeral-a-ribalta) reúne 25 vistas nuevas, 48 volúmenes del Catastro con acabados coordinados y 38 mesas. En el 152 hay dos pisos con cuatro tramos de escaleras y en el 170 se puede bajar hasta Pata Negra.
- El [directorio](COMERCIOS.md#del-palmeral-a-ribalta) pasa a 526 comercios y servicios, con 307 ubicaciones por portal, 59 de OpenStreetMap, 28 por las coordenadas de la ficha y 132 revisadas a mano. Hay 178 alzados a medida, 208 vistas de referencia y 753 destinos en Viajes.
- El Trinimar se reconoce por sus cinco plantas de balcones y el letrero sobre la cubierta. El recinto del Florida conserva la piscina y el perímetro. Las parcelas y la distribución de los pinos, las casas móviles y las autocaravanas son aproximadas.
- Pasan las 319 pruebas, las repeticiones de conducción y las once comprobaciones de Chrome. La guía sin red contiene 753 destinos. La comparación de Ribalta se ha verificado con 40 pares de imágenes y sus enlaces al juego local.

## Iteración 24 · Hoteles y Mas dels Frares · 15 de diciembre de 2026

- [La Gran Avinguda y Gimeno Tomás](README.md#los-hoteles-y-las-pistas-de-frares) tienen veinte vistas nuevas entre Frares y los hoteles. Se han revisado 59 volúmenes del Catastro, el salón de Matilde Salvador, tres tejados de cañizo, la fuente del Montreal y las galerías de los cuatro hoteles. El restaurante y el horno tienen 21 mesas en conjunto. Las nueve plazas de Consum quedan fuera de los carriles de acceso.
- El [directorio](COMERCIOS.md#hoteles-de-la-gran-avinguda-y-mas-dels-frares) reúne 520 destinos, 314 por portal, 60 por OpenStreetMap, 29 por las coordenadas de la ficha y 117 por revisión manual. Hay 165 alzados a medida, 202 vistas de referencia y 722 destinos en Viajes.
- Las marcas de pista, porterías, redes y canastas siguen 82 superficies de [OpenStreetMap](https://www.openstreetmap.org/copyright). En Mas dels Frares hay ocho pistas de tenis, siete de pádel, una de pickleball, cuatro frontones, dos campos de fútbol 5 y dieciséis hoyos de minigolf. El acceso desde Frares deja libre el campo municipal. Las vallas y el jardín se pueden rodear tanto en el juego actual como en la variante clásica.
- Pasan las 313 pruebas, las repeticiones de conducción y las once verificaciones en Chrome. La guía sin conexión abre 722 destinos y la galería de hoteles reúne 34 pares de capturas a la misma hora.

## Iteración 23 · Las galerías de Eurosol · 15 de diciembre de 2026

- El [paseo de 553 m](README.md#las-galerías-de-eurosol) sigue 37 indicaciones desde El Punto Café hasta la playa. Las diez escaleras cambian de cota al personaje, la cámara y las indicaciones del GPS. Las tres galerías quedan entre 1,45 y 1,84 m por debajo de la acera.
- Hay 28 alzados nuevos y 28 referencias de calle de noviembre de 2024. [El directorio](COMERCIOS.md#las-galerías-de-eurosol-y-el-palmeral) llega a 519 destinos. Se situaron 323 por portal, 63 por OpenStreetMap, 30 por las coordenadas de la ficha y 103 tras una revisión manual. El juego incluye 152 alzados a medida, 164 vistas de referencia y 701 destinos en Viajes.
- Las mesas de las galerías y los porches reciben visitantes según la hora. Los pasos entre las casas de la playa y la pasarela junto a las obras del 135 quedan abiertos. Dieciocho vistas permiten recorrer la zona a pie desde el menú Costa.
- Se superaron las 308 pruebas automáticas y las once pruebas de navegador en Chrome. La guía sin conexión abre los 701 destinos. El comparador de Eurosol incluye 38 parejas de imágenes del juego con el mismo punto de vista. Se verificaron también los enlaces del [callejero](CALLEJERO.md) y del [directorio](COMERCIOS.md).

## Iteración 22 · Los jardines y la playa de Heliòpolis · 15 de diciembre de 2026

- [De la Pizzería 2000 al Bassot](README.md#los-jardines-y-la-playa-de-heliòpolis) hay 16 puntos de vista nuevos. El paseo enlaza el jardín de Estoril, las dos torres de Hawai, Kon-Tiki, Las Rocas, Vistamar y los bloques del 250 y el 258. Cerca se ven los toldos y las barandillas en relieve. En vuelo se distinguen cuatro nuevos acabados en 26 volúmenes del Catastro.
- El [directorio](COMERCIOS.md) recoge 509 destinos comerciales y de servicios. 339 proceden de un portal del Catastro, 65 de OpenStreetMap, 30 de una ficha con coordenadas y 75 de una revisión manual. Los 20 puntos de calle y los 13 alzados nuevos elevan los totales a 136 y 124. Se conserva el nombre anterior del italiano del 220 como alias. La antigua tasca del 186 aparece como recuerdo.
- Desde las terrazas se puede ir a pie a la arena por catorce accesos que suman 828 m. La pasarela ancha de Xert mide 2,4 m. Dos áreas de alquiler, la biblioteca, los puestos de vigilancia, los juegos de playa y el parque acuático siguen las referencias municipales. En los bares y el porche de lectura se ocupan sillas en función de la hora simulada.
- La costa recupera los retornos de la orilla alrededor de los dos espigones. En el mapa, el oleaje y las colisiones utilizan los mismos cinco vértices adicionales. La playa continua cubre los 872 m que quedaban sin arena entre Estoril y el Bassot.
- Pasaron las 300 pruebas automáticas y la comprobación de los 440 sectores. En Chrome se completaron las diez pruebas de navegador. La prueba de tráfico se repitió tras una interrupción de la sesión. La guía sin conexión permite abrir los 673 destinos y recorrer 30 parejas de imágenes del tramo con el mismo encuadre.

## Iteración 21 · Terrazas del centro · 15 de diciembre de 2026

- [Paseo de 568 m al anochecer](README.md#terrazas-del-centro) desde la plaça de l’Estació hasta Els Dolors. La cámara se vuelve hacia 17 fachadas sin cambiar la trayectoria del personaje. Las 22 indicaciones están disponibles también sin giros de cámara.
- El [directorio](COMERCIOS.md) recoge 506 destinos. 346 parten de un portal del Catastro, 65 de OpenStreetMap, 30 de una ficha con coordenadas y 65 de una revisión manual. Incluye los doce pubs de la selección de Turismo y separa los dos accesos de El Tinglao.
- Las 24 vistas de calle añadidas elevan el total a 116. Hay 26 alzados nuevos y doce tratamientos de la primera planta. La segunda textura conserva la nitidez de los rótulos y separa el brillo de las letras de los reflejos en el vidrio.
- Dos marquesinas en la plaza, 12 mesas con ocupación según la hora, 22 faroles de pared, 70 bolardos de hierro y 12 de piedra. En Barcelona, 4, se reconstruyen el jardín y las dos cúpulas de Casablanca. Las medidas del mobiliario son aproximadas.
- `npm run noches` prueba la llegada, la pausa, el cambio de ritmo, la salida a pie y la repetición desde los menús. `Brisa-Noches.html` permite comparar las 26 fachadas con la edición `582c146`.
- Pasaron las 289 pruebas de `npm run pages` y los diez recorridos de Chrome en Alta y Eco. Se repitieron el paseo de costa y la circulación. En Ausiàs March un tercer coche de frente retrasa la maniobra. La prueba espera, con límite, a que termine el adelantamiento y comprueba la asistencia, el impacto y la recuperación. Se verificaron también la guía de 654 destinos y las 52 imágenes del comparador sin red.

## Iteración 20 · Castelló, les Corts y los talleres · 15 de diciembre de 2026

[Visita los números 60 y 62 de Castelló](https://jordicms.github.io/gtaksim/index.html?vista=avenida-castello), [cruza les Corts](https://jordicms.github.io/gtaksim/index.html?vista=corts) o [llega a las naves de Isaac Peral](https://jordicms.github.io/gtaksim/index.html?vista=local-carpinteria-lopez).

- El [directorio](COMERCIOS.md) recoge 494 destinos y 92 vistas de calle fechadas. Los 37 alzados nuevos elevan a 85 el total de diseños individuales. Se han revisado las 18 posiciones que antes solo se conocían por tramo. Los puntos de llegada y las direcciones siguen siendo aproximaciones a las fuentes indicadas.
- La avenida tiene 400 m de aceras continuas entre las bocacalles. En el entorno de la plaza hay una fuente de dos alturas, un barco y otros juegos infantiles, bancos, parterres, pérgolas y una parada. Se puede ir desde la fuente hasta el quiosco y cruzar el paso de peatones hacia el centro de salud.
- Se han corregido la nave de Caravanas Tauro, el acceso a la cooperativa, el comercio local de Estatut y la ubicación de las jugueterías. El buscador conserva los nombres de las fichas que coinciden en el 62 y distingue dos cierres documentados con **Recuerdo**.
- El programa comprueba que las cámaras de llegada queden fuera del agua, que los coches aparcados respeten los pasos y que se puedan caminar cuatro itinerarios alrededor de la plaza y los comercios. La [guía de Castelló](README.md#avinguda-de-castelló-y-la-plaza-de-les-corts) explica cómo comparar las 40 escenas.
- Pasaron las 282 pruebas, la validación de los 440 sectores y los nueve recorridos de Chrome. La galería abre sin conexión las 80 capturas y sus enlaces. Los cuatro coches llegaron a la avioneta con menos de 1,01 m hasta el punto de subida.

## Iteración 19 · Los escaparates del casco · 14 de diciembre de 2026

[Visita Els Dolors](https://jordicms.github.io/gtaksim/index.html?vista=local-red-burger), [sube por Sant Tomàs](https://jordicms.github.io/gtaksim/index.html?vista=local-el-lipizano) o [entra en Bayer](https://jordicms.github.io/gtaksim/index.html?vista=local-casal-jove).

- Treinta diseños nuevos suman 48 alzados propios. Se han añadido focos, paños de ladrillo, balconadas, zócalos y relieves de los marcos. La galería **Brisa-Centro.html** permite comparar 32 vistas con la versión anterior.
- El directorio incluye 490 locales y servicios, con 55 vistas de calle y 18 posiciones estimadas por tramo. Cambia la ubicación de varias puertas. El buscador conserva los nombres anteriores cuando dos fichas remiten a un único escaparate.
- Las aceras se prolongan hasta las fachadas en 1.408 tramos. En tres inmuebles se agrupan los pequeños segmentos de un frente continuo. El cálculo de la ruta a pie conserva el contorno original de las fincas del mapa.
- Se han superado las 278 pruebas y la verificación de los 440 sectores. Chrome ha completado las nueve comprobaciones de juego y la revisión sin conexión de la guía y los 32 pares de imágenes del centro.

## Iteración 18 · La Escuela de Vela y Els Terrers · 14 de diciembre de 2026

[Sal a la arena](https://jordicms.github.io/gtaksim/index.html?vista=escuela-de-vela) o [visita el porche del número 60](https://jordicms.github.io/gtaksim/index.html?vista=local-el-rincon-de-paco). Consulta [el recorrido y sus referencias](README.md#la-escuela-de-vela-y-los-espigones) y [la guía local](README.md#guía-local-y-galería-del-aeroclub).

- El paseo de madera se une a La Corte. Se han añadido 894 m de caminos y ramales, la puerta de la escuela, 22 embarcaciones y la terraza de Botavara. El agua rodea los 18 espigones con espuma y tonos de poca profundidad.
- Seis fachadas nuevas llevan el total a 18 diseños individuales. Se ha corregido el lado de la avenida del albergue Argentina y el número de Rogesmar. El directorio reúne 489 destinos, 36 vistas de referencia y 29 ubicaciones aproximadas por tramo. Los accesos a pie se han calculado de nuevo con las mesas y sombrillas.
- **Brisa-Guia.html** permite elegir entre cuatro coches, diez misiones y 635 destinos sin conexión. **Brisa-Aeroclub.html** recorre la ida y vuelta en 32 imágenes del juego. **Brisa-Vela.html** compara once vistas del entorno.
- Pasan las 274 pruebas y la verificación de los 440 sectores. En Chrome se han recorrido las 66 calles y se han probado el vuelo, los escaparates, el paseo, las postales, las misiones y la circulación. La prueba táctil usa emulación.

## Iteración 17 · Del Serradal al aeroclub · 14 de diciembre de 2026

[Conducir](https://jordicms.github.io/gtaksim/index.html?vista=aeroclub) o [seguir la ruta guiada](https://jordicms.github.io/gtaksim/index.html?ruta=aeroclub) desde la Ratlla. Al llegar, elige **Caminar hasta la avioneta** y **Subir a la avioneta**. **W** inicia la salida asistida y **G** el vuelo guiado. [Mandos, regreso y referencias](README.md#de-la-ratlla-al-aeródromo-del-grau).

- La recta del litoral añade 1,71 km y un único acceso desde Benicàssim. Tiene carril bici, mediana con palmeras, aceras, marquesinas, pasos de playa y un aparcamiento. El mapa incluye un destino nuevo y Viajes suma 632 entradas. Al seleccionar el aeroclub se conserva el recorrido por la costa.
- El avión de ala alta tiene hélice, tren de aterrizaje, instrumentos y vista de cabina. El vuelo libre permite variar altura, velocidad y rumbo. La ruta guiada pasa por 16 puntos y vuelve por el casco urbano. El regreso asistido termina junto al camino de entrada. El helicóptero del helipuerto es decorativo.
- Se han modelado los hangares, las plataformas y los caminos de rodaje. Para el paisaje aéreo se añaden 5.054 volúmenes de edificación, 1.135 piscinas y 3.841 contornos de parcela de la Marjaleria. El fondo se dibuja a menor resolución que el terreno cercano.
- Las pruebas recorren la recta con los cuatro coches, comprueban las llegadas a pie, pilotan la avioneta y regresan al coche. Se comprueba la continuidad de los giros y el margen sobre el relieve en los regresos.
- `npm run pages` pasó las 270 pruebas y verificó los 440 sectores. El trayecto al aeroclub se completó en Chrome de escritorio en Alta y en el HTML sin conexión con mandos táctiles emulados en Eco y Cenital. La prueba incluye vuelta al coche.

## Iteración 16 · Fachadas y comercio local · 14 de diciembre de 2026

**J → Viajes → Comer, Tiendas o Servicios** abre el [directorio de 488 locales](COMERCIOS.md) con búsqueda por nombre, rótulo, actividad y dirección. Elige un nombre para ir a pie al escaparate o **GPS** para llegar desde donde estás. El último tramo se hace andando. [Cómo recorrer las fachadas](README.md#fachadas-y-comercios).

- Se han cruzado los directorios locales de Comercio, Restauración y Alojamientos con el Catastro y OpenStreetMap. Hay 339 puntos de partida por número de calle y 30 ubicaciones estimadas por tramo. El directorio documenta también la posición por ficha, por mapa o por revisión manual, las fuentes y [31 vistas de calle](COMERCIOS.md#vistas-de-calle).
- Los 488 destinos incluyen 164 de comida y bebida, 159 de compras y 165 de servicios. El callejero del centro reúne 289 de ellos en 35 calles y plazas. Las demás fachadas tienen portales, persianas, voladizos, rejas, balcones y detalles residenciales según la zona.
- Los huecos, materiales, rótulos y toldos se dibujan para el juego. Hay 12 fachadas con diseños individuales, entre ellas [Veintiséis en Bayer](https://jordicms.github.io/gtaksim/index.html?vista=local-veintiseis), [La Taverna](https://jordicms.github.io/gtaksim/index.html?vista=local-la-taverna), [Bonaire](https://jordicms.github.io/gtaksim/index.html?vista=local-intelier-bonaire) y [Trinimar](https://jordicms.github.io/gtaksim/index.html?vista=local-servigroup-trinimar). Hay seis quioscos o locales exentos y dos rótulos en modelos existentes.
- Se han pavimentado 171 accesos y colocado 148 mesas con sillas en 63 terrazas. La mesa de la esquina de Les Oliveres con Bad Salzdetfurth deja sitio al giro del Serra. Se comprueba cada tramo a pie hasta el escaparate, incluidas las llegadas con giros.
- La compilación de Pages pasó las 258 pruebas, los recorridos de conducción y la comprobación de los 440 sectores. En Chrome, `npm run escaparates` revisa los filtros, el GPS, las llegadas y la iluminación nocturna en Alta y Eco. `npm run callejero` recorre las 66 calles y plazas en cada calidad.

## Iteración 15 · Encargos, cruces y retos de oro · 14 de diciembre de 2026

**Esc → Misiones → Retos de oro** permite repetir [El timbre de las nueve](https://jordicms.github.io/gtaksim/index.html?mision=timbre&reto=oro) y [De punta a punta](https://jordicms.github.io/gtaksim/index.html?mision=punta&reto=oro). [Tiempos, reglas, marcas y controles](README.md#retos-de-oro).

- El GPS deja espacio al pasar junto a la doble fila, curva el acceso al puente de Farcha y separa el último aparcamiento de la pasarela del Torreón. En **Postales de la torre**, salir del coche orienta al jugador hacia el siguiente paso. Un rescate devuelve el coche a la plaza y conserva el progreso a pie.
- El tráfico cede el paso en los tramos estrechos y entra por turnos en Farcha. Antes de retroceder o girar comprueba el espacio de la maniobra. Las pruebas incluyen cruces, vehículos aparcados y peatones. Sigue siendo posible encontrar retenciones en otras combinaciones de tráfico y ritmo.
- Con los cuatro modelos se completaron los veinte recorridos de los cinco primeros encargos sin tráfico en movimiento y los ocho retos de oro. La Pinar llegó a los dos oros en 235,67 y 252,68 s. El conductor de prueba utiliza los mandos de juego, sin trasladar el coche ni repararlo.
- En `npm run recados -- --trafico`, el Levante GT terminó los cinco encargos con la población de prueba sin daños. El recorrido escolar duró 422,48 s y el de la costa 573,67 s. Son tiempos de simulación para esa partida. En Chrome se comprobaron también ambos retos, la lectura de marcas previas, el recorrido de la torre y su rescate, en Alta, Eco y vista cenital.
- La compilación de Pages pasó las 251 pruebas y verificó los 440 sectores.

## Iteración 14 · Prueba de tráfico en el dispositivo · 14 de diciembre de 2026

**Esc → Ajustes → Medir este dispositivo** abre [el ensayo en la calle Santa Àgueda](https://jordicms.github.io/gtaksim/index.html?medir=trafico&calidad=eco). Dura aproximadamente un minuto. El GT hace dos pasadas de 183,37 m de GPS con tráfico. La primera utiliza los contactos clásicos y la segunda los de Rapier. **Repetir** invierte el orden. [Cómo medir y descargar el informe](README.md#medir-este-dispositivo).

- La simulación y el conductor son los mismos que en `npm run desvio`. La prueba arranca con la misma población y el mismo reloj. Calienta los sectores, mide los intervalos reales y compara 57 muestras en cada pasada, incluida la llegada. El recorrido dura 28,25 s de simulación y termina a menos de 12 m del objetivo. Para separar el coste de circulación del de los impactos, la prueba exige llegar sin choques.
- El informe JSON conserva ambas pasadas, calidad, resolución, fotogramas, percentiles, pausas, sectores y actividad de Rapier. La memoria de JavaScript solo aparece cuando el navegador la proporciona. No se envían resultados ni se modifican las marcas. Cambiar de pestaña o girar la pantalla interrumpe la prueba y conserva el último informe completo en la página.
- El ensayo permite medir un móvil físico abriendo el enlace en él. Las comprobaciones táctiles de esta entrega se realizan en Chrome de escritorio con emulación. La selección de Rapier en circulación libre sigue siendo voluntaria.
- Se superaron 233 pruebas y se verificaron los 440 sectores. En Chrome 158 de escritorio se hicieron dos rondas por calidad, alternando el orden de los motores en Alta, Eco y Cenital. En las doce pasadas se midieron 20.346 fotogramas, entre 59,9 y 60 FPS por pasada y un percentil 95 de 17,5 a 20 ms. Hubo tres intervalos de más de 50 ms, con un máximo de 70,3 ms. Coincidieron todas las trayectorias. La web y el archivo sin conexión superaron además los controles de cancelación, giro de pantalla, repetición y descarga.

## Iteración 13 · Desvíos y asistencia en ruta · 14 de diciembre de 2026

**T → Ciudad → Desvío en Santa Àgueda** abre [una calle de sentido único con una furgoneta averiada](https://jordicms.github.io/gtaksim/index.html?suceso=desvio&coche=gt). El compacto señaliza y gira por Santa Rita, recorre la Vinya y vuelve a Santa Àgueda. El GPS indica la primera calle del desvío y los 30 m que se añaden al viaje. [Qué hacer ante un corte](README.md#desvíos-y-calles-bloqueadas).

- El GPS distingue el sentido afectado y la parte bloqueada de cada calle. Mantiene el acceso a un destino anterior a la avería. Cuando no existe una salida legal, avisa y detiene la línea antes del corte. Los conductores que iban a entrar en una calle bloqueada buscan otro camino al siguiente cruce.
- La asistencia admite un destino activo y también retira coches que un golpe ha sacado de su plaza hasta invadir el carril. El triángulo pasa a verde al pulsar **Q** junto al vehículo. Al alejarte más de 65 m se despeja la vía y el GPS vuelve a calcular el camino.
- En los ocho recorridos de `npm run desvio`, los cuatro modelos siguieron entre 183,12 y 183,78 m de GPS con tráfico. El desvío máximo respecto a la línea fue de 89 cm. La distancia mínima entre centros fue de 16,62 m al compacto y 25,36 m a la furgoneta. No hubo daños. Las posiciones y rumbos muestreados cada medio segundo coincidieron con los dos motores.
- Se superaron 230 pruebas y se verificaron los 440 paquetes de detalles. En Chrome se comprobó el desvío, la retirada y el recálculo con teclado en la web y con controles táctiles emulados en el HTML sin conexión. También se ensayó la recuperación tras fallar la descarga de Rapier y se repitieron la ruta fotográfica y los controles de la guía.

## Iteración 12 · Álbum de las villas · 14 de diciembre de 2026

La [décima misión](https://jordicms.github.io/gtaksim/index.html?mision=album) empieza en Villa El Barco. Sigue el paseo a pie o salta a Villa Ana, Villa Elisa y el hotel Voramar. Son 1.326 m entre las cuatro paradas. **Q** abre la cámara y dispara cuando la fachada está enfocada. Arrastra para encuadrar, usa **F** para centrar, **Z** para acercarte y **V** para cambiar a una ilustración. En la vista cenital se dibujan las cuatro ilustraciones sin WebGL 2.

- El visor en 3D usa la proyección del edificio. El reloj se detiene durante el encuadre. Las tomas se guardan sin el personaje ni los mandos. La primera entrega suma 160 € y conserva las marcas de las otras nueve misiones.
- **Esc → Mi álbum** permite guardar cada JPEG de 900 × 600 y descargar la lámina de 1.968 × 1.712 en PNG. Las cuatro imágenes se conservan en el navegador. Si falta espacio, se pueden descargar antes de cerrar la partida. [Instrucciones y controles táctiles](README.md#álbum-de-las-villas).
- Las pruebas recorren los tres tramos a pie con los controles de la simulación, comprueban la proyección y la persistencia y verifican el paso libre en las dos ediciones del paseo.
- Se superaron 223 pruebas y se verificaron los 440 paquetes de detalles. En Chrome se completaron las cuatro tomas, la descarga individual y la de la lámina, la recarga y el cobro único en Alta con teclado, en Eco con controles táctiles emulados y en vista cenital sin WebGL 2. Las dos últimas pruebas usaron el archivo autónomo sin red. También se volvieron a completar las tres historias de interiores.

## Iteración 11 · La Corte y el paseo de las villas · 14 de diciembre de 2026

**J → Costa** da acceso a [La Corte](https://jordicms.github.io/gtaksim/index.html?vista=la-corte), al [paso del Torreón](https://jordicms.github.io/gtaksim/index.html?vista=paso-torreon), a [Bernat Artola](https://jordicms.github.io/gtaksim/index.html?vista=bernat-artola) y a la [playa de Voramar](https://jordicms.github.io/gtaksim/index.html?vista=playa-voramar). Hay quince destinos nuevos y 143 en total. [Las trece panorámicas y los planos municipales](README.md#de-la-corte-a-voramar) documentan la zona y las aproximaciones del juego.

- Los últimos 268 m de Ferrandis Salvador completan 4.460,43 m de avenida y 54 pasos peatonales. En la bifurcación, el carril bici cruza hacia la playa. Las 27 plazas ocupadas en batería y las 14 en línea dejan libres el paso de peatones, las calles laterales y el final de la guía. Se comprobó la cesión ante los peatones que cruzan desde ambos lados en las dos ediciones del paseo.
- Los 36 caminos frente a las villas suman 3.416,54 m. Incluyen diez conexiones laterales cartografiadas, quince pasarelas de temporada y diez salidas a la arena. Se han comprobado 13.810 puntos en cada edición, con un radio libre de 2 m en el eje y de 1,04 m en los ramales. Para que los pies y las sombras sigan la superficie se usan las alturas de las losas y los tablones.
- El paseo tiene 101 palmeras, 60 bancos, dos fuentes y 70 puntos de luz. Los muretes, las vallas y las barandillas de las villas se dividen en 815 tramos con colisión. Hay tres casetas de rayas, dos terrazas ficticias y tres catamaranes.
- Para reducir los búferes del suelo se almacenan las normales y los colores como enteros normalizados de 16 bits. Las posiciones y las coordenadas de textura conservan su precisión. Solo se comparten vértices si coinciden todos sus atributos. En `npm run measure`, los búferes de geometría en Node bajaron de 103,15 a 91,99 MiB al empezar en Els Terrers y al regresar. Se midieron 97,99 MiB en Farcha, 93,18 en la tarima, 83,58 frente a Villa Elisa y 83,13 en Els Terrers al cambiar a Eco. Las cifras excluyen las texturas y el resto de la memoria gráfica.
- Pasaron 216 pruebas y la verificación de los 440 paquetes de detalles. Los cuatro modelos terminaron la avenida con ambos motores y completaron las dos etapas de la guía sin daños. El ensayo de Chrome pasó por 49 vistas con teclado en la web local y otras tantas con controles táctiles emulados en el archivo sin conexión. El comparador reúne dieciséis parejas de imágenes en Alta y dos en Eco. Se comprobaron imágenes y controles a 320, 390, 844 y 1.440 píxeles de ancho.

## Iteración 10 · De la Ratlla a Voramar · 14 de diciembre de 2026

**T → Ciudad** permite recorrer la costa en dos etapas. La [primera](https://jordicms.github.io/gtaksim/index.html?ruta=costa&coche=serra) cubre los 4.455,57 m desde la Ratlla hasta la última plaza, junto a Farcha. La [segunda](https://jordicms.github.io/gtaksim/index.html?ruta=villas) sale de ese mismo aparcamiento y recorre 1.868,99 m a pie hasta el hotel Voramar. La guía usa los controles, conserva los coches aparcados y retira el tráfico móvil. Pulsa **G** para detenerte o seguir, **X** para correr y **E** para volver al paseo libre. [Controles e informes por tramo](README.md#de-la-ratlla-a-voramar).

- Se han añadido cinco llegadas al selector, que alcanza 128 destinos. Cruza el [puente de Farcha](https://jordicms.github.io/gtaksim/index.html?vista=farcha), entra en el parque y vuelve al Torreón por la [tarima](https://jordicms.github.io/gtaksim/index.html?vista=tarima). Las 24 vías peatonales suman 1.135,37 m. Se comprobaron 4.663 puntos con un metro libre de radio. El parque incluye 21 pinos, 23 palmeras y once farolas. [Referencias y comparación con la edición anterior](README.md#el-puente-de-farcha-y-el-parque-del-torreón).
- En `npm run guiado`, los cuatro modelos siguieron la trayectoria con los dos motores sin daños. Se asignaron 30, 60, 90 y 144 Hz al GT, al Cala, al Serra y a la Pinar, respectivamente. La separación máxima respecto a la línea prevista se mantuvo por debajo de 32 cm en coche y 53 cm a pie, incluidas las paradas. El ensayo usa entradas de simulación. La medición de fotogramas se hace aparte.
- Pasaron 201 pruebas y se verificaron los 440 paquetes de detalles de la web. El comparador del Torreón se comprobó a 320, 390, 844 y 1.440 píxeles. En `npm run measure`, los búferes de geometría en Node ocuparon 103,15 MiB al salir de Els Terrers y al regresar. Se midieron 103,95 MiB en Farcha, 104,41 en la tarima, 93,50 en Villa Elisa y 94,28 en Els Terrers al cambiar a Eco.

### Cuatro recorridos con el reloj real

`npm run paseo -- --completo --rondas=2` con Chrome 158.0.8127.108 sin interfaz, GPU del Apple M4 y Node 24.22.3 arm64. Dos vueltas consecutivas por modo sin recargar la partida. Alta usa la web local a 1.280 × 720 y escala 1 con teclado. Eco abre el archivo autónomo sin red a 844 × 390 y escala 2 con controles táctiles emulados. En cada vuelta se conduce el Serra con los contactos de Rapier y se corre tras bajar del coche. Los diecisiete tramos en coche y los nueve del paseo se miden por separado.

| Modo | Vuelta | Tramo | FPS | p95 ms | p99 ms | > 50 ms | Máx. ms | JS MiB | Búferes MiB |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|
| Alta | 1 | Coche | 60 | 19 | 20,5 | 2 | 57 | 124,42 | 135,93 |
| Alta | 1 | A pie | 60 | 19,75 | 21,75 | 1 | 59,7 | 127,32 | 121,51 |
| Alta | 2 | Coche | 60 | 19 | 20 | 1 | 90,2 | 125,31 | 135,94 |
| Alta | 2 | A pie | 60 | 19,25 | 21,75 | 0 | 45,3 | 127,52 | 121,51 |
| Eco | 1 | Coche | 59,9 | 18,75 | 20 | 4 | 339,3 | 114,42 | 123,14 |
| Eco | 1 | A pie | 60 | 19,5 | 21,75 | 0 | 33,9 | 116,12 | 117,87 |
| Eco | 2 | Coche | 60 | 18,5 | 19,5 | 2 | 109,7 | 115,68 | 123,14 |
| Eco | 2 | A pie | 60 | 19 | 21,25 | 0 | 42,5 | 116,52 | 117,87 |

El p95 y el p99 son los tiempos de fotograma que no superan el 95 % y el 99 % de los intervalos. La columna «> 50 ms» cuenta los intervalos largos. JS y búferes son `usedSize` y `backingStorageSize` de Chrome DevTools tras pedir una recolección de basura, solo en la pantalla de llegada. Los valores excluyen parte de la memoria gráfica. Las cuatro pasadas suman unos 25,30 km. Está pendiente la prueba en un teléfono físico.

De 153.694 intervalos registrados, 10 duraron más de 50 ms. El pico de 339,3 ms de la primera pasada en Eco se produjo en el mirador de Els Terrers. En la segunda, el máximo en ese mismo punto fue de 29,2 ms. Las medias redondeadas pueden ocultar pausas breves. En los ocho informes no se detectaron fallos de lectura de sectores.

## Iteración 9 · El enlace de Els Terrers · 14 de diciembre de 2026

**J → Costa** suma doce llegadas. Ya se puede recorrer el [mirador](https://jordicms.github.io/gtaksim/index.html?vista=mirador), bajar por la [pasarela de madera](https://jordicms.github.io/gtaksim/index.html?vista=bajada) y cruzar el paseo inferior. [Eurosol](https://jordicms.github.io/gtaksim/index.html?vista=eurosol), [El Palmeral](https://jordicms.github.io/gtaksim/index.html?vista=palmeral) y [Fondo](https://jordicms.github.io/gtaksim/index.html?vista=fondo) enlazan con el tramo de la Ratlla. El selector suma 123 destinos y conserva los diez atajos numéricos. Consulta [las dieciséis panorámicas y la comparación con la edición anterior](README.md#de-els-terrers-a-heliòpolis).

- El enlace abarca 1.820,41 m entre cruces, incluidos 5,73 m en el extremo de la sección residencial anterior. Se han detallado 4,19 km continuos de avenida entre el enlace del Torreón y la Ratlla. Hay 53 pasos de peatones. Los veinte del tramo nuevo incluyen ocho con cesión en ambos sentidos. Se han probado los cruces en la edición residencial y en la de terrazas.
- El nuevo tramo incorpora siete paradas, cinco fuentes, 70 coches aparcados y dos desvíos del carril bici tras las marquesinas. Se han comprobado ambas aceras, los carriles de circulación y el ciclista cada 25 cm en el eje longitudinal. Se muestrearon además las 19 vías laterales con un radio libre de 1,26 m.
- Las 34 vías peatonales suman 2.147,42 m. Las pruebas recorren 8.762 puntos con un radio libre de 78 cm y comprueban que se puede cruzar la pérgola y llegar al paseo inferior. La altura del mirador, las rampas y el equipamiento de temporada son aproximaciones para el juego. Es una prueba de colisión en el juego. La accesibilidad de la playa real queda fuera de esta medición.
- `npm run litoral` sigue toda Ferrandis Salvador, incluido el acceso norte. El eje de los nueve tramos mide 4.460,43 m y la trayectoria prevista por el carril derecho, 4.459,93 m. Los cuatro coches llegaron sin daños ni contactos en ambos modos. La diferencia máxima respecto a la trayectoria prevista fue de 31,8 cm con la Pinar. Se conservó el estacionamiento y se retiró la circulación móvil. Los dos motores coincidieron en todas las muestras tomadas cada medio segundo.
- Pasaron 191 pruebas y se verificaron los 440 paquetes de detalles. Chrome recorrió las 26 vistas de costa en la web con teclado y en el HTML sin conexión con controles táctiles emulados. El comparador sin conexión reúne catorce parejas de imágenes. Se han probado los botones, las dimensiones y los enlaces a 320, 390, 844 y 1.440 píxeles de ancho.
- En `npm run measure`, los búferes de geometría en Els Terrers pasan de 96,22 a 102,10 MiB. Se recupera el mismo valor tras el recorrido de ida y vuelta. El mirador ocupa 98,83 MiB y Eurosol, 100,21. Al cambiar a Eco tras volver al origen se obtienen 93,23 MiB. Se excluyen texturas, navegador y otros costes de la GPU.

## Iteración 8 · De Heliòpolis a la Ratlla · 14 de diciembre de 2026

**J → Costa** suma diez llegadas. Ya se puede recorrer la avenida desde [la Ratlla](https://jordicms.github.io/gtaksim/index.html?vista=ratlla), entrar en la arena por el [Senillar](https://jordicms.github.io/gtaksim/index.html?vista=playa-senillar) y ver [el Pirulí](https://jordicms.github.io/gtaksim/index.html?vista=piruli) a pie. El juego incluye 111 destinos, con los mismos diez atajos numéricos. Consulta [las referencias y el procedimiento para comparar las vistas](README.md#de-pintor-tasio-a-la-ratlla).

- La prolongación añade 694,44 m a los 1.029,80 m existentes. Diez pasos de cebra se suman a los diecisiete de la primera parte. Se ha comprobado el cruce de peatones y la prioridad en los quince pasos entre el Bassot y la Ratlla.
- El carril bici pasa tras la marquesina y rodea la rotonda por el lado del mar. Frente a la parada se aprovecha el espacio sin coches aparcados para que la acera rodee un edificio. Se han muestreado las aceras, el carril bici y la calzada a intervalos de 25 cm en el eje longitudinal del mapa.
- En `npm run ratlla` los cuatro modelos completaron los 1.724,24 m de avenida en sentido norte, sin daños y sin contactos. Se compararon los dos motores cada medio segundo. La desviación máxima respecto al eje fue de 14,5 cm. La prueba mantiene 30 vehículos aparcados, desactiva los peatones y el tráfico móvil y conduce con el acelerador, el freno y la dirección del juego.
- Pasaron 185 pruebas. Chrome completó catorce vistas de costa con teclado en la web local y con controles táctiles emulados en el HTML autónomo sin red. Se verificaron los once pares del comparador a 320, 390, 844 y 1.440 píxeles de ancho.
- En `npm run measure`, los búferes de geometría en Els Terrers pasan de 93,48 a 96,22 MiB y vuelven a 96,22 MiB tras visitar el resto de destinos del ensayo. La parada del 292 ocupa 83,93 MiB, el Senillar 82,33 y el Pirulí 81,95. La prueba en Node excluye texturas y memoria del navegador.
- Las pasarelas, la zona de vigilancia y el quiosco son una interpretación estival. Las vistas de calle consultadas corresponden a noviembre de 2024.

## Iteración 7 · Tráfico y asistencia · 14 de diciembre de 2026

Prueba la [avería de Ausiàs March](https://jordicms.github.io/gtaksim/index.html?suceso=averia) con el motor habitual o [con los contactos experimentales](https://jordicms.github.io/gtaksim/index.html?suceso=averia&fisica=rapier). Los [controles de asistencia](README.md#averías-y-asistencia) funcionan también en el resto del paseo libre.

- Los conductores examinan la salida hasta el siguiente cruce, con un máximo de 16 enlaces y un horizonte de unos 68 m. En un tramo recto y ancho pueden señalizar, rodear un coche parado y recuperar el carril. Comprueban la anchura, los obstáculos, los peatones, el tráfico contrario y el espacio para regresar. En un paso estrecho pueden quedar esperando.
- Las averías del tráfico se marcan en el mapa y se conservan al ir y volver. El jugador puede pedir al taller que retire un vehículo. La asistencia se resuelve al abandonar la zona y no envía datos fuera del juego.
- En el ensayo opcional de circulación libre, Rapier resuelve contactos entre carrocerías cercanas. Mantiene el rumbo y la velocidad originales si no hay contacto. Los ejes vertical, de cabeceo y de balanceo se bloquean en este modo. Las ruedas y el terreno siguen el modelo de conducción habitual. El ensayo 3D de Mohino se conserva por separado.
- La simulación de contacto avanza a 60 pasos por segundo con entre 2 y 16 subpasos según la velocidad relativa. El motor solo avanza si hay al menos una pareja a menos de 7,2 m. Los coches entran con un radio de 24 m y salen a 31 m. En 32 ciclos de aproximación y retirada se recuperó cada vez el número inicial de cuerpos.
- Los cuatro coches transmitieron el impulso hasta el último de una fila de cuatro compactos. En esta prueba de 108 km/h el máximo solapamiento medido en el primer par fue de 1,1 cm. Es una prueba sintética con carrocerías orientadas y vía despejada. El alcance en Doctor Fleming produjo el mismo resultado simulando presentaciones a 30, 60 y 144 Hz. En Ausiàs March se compararon las posiciones cada medio segundo durante 14 segundos sin contacto y coincidieron con ambos motores.

Se mantiene la física clásica por defecto. Falta medir la opción experimental en un móvil físico. La comprobación de la frecuencia de simulación no mide la velocidad de dibujo.

## Iteración 6 · Historias, garaje y cronoescalada · 14 de diciembre de 2026

**Esc** abre las nueve misiones. Empieza por [La lata azul](https://jordicms.github.io/gtaksim/index.html?mision=lata), visita el [teatro](https://jordicms.github.io/gtaksim/index.html?mision=telon) o termina el tríptico del [Moll](https://jordicms.github.io/gtaksim/index.html?mision=tintas). **T → Ciudad** permite entrar directamente o llegar con GPS hasta cada puerta. En [la subida al Bartolo](https://jordicms.github.io/gtaksim/index.html?mision=bartolo&coche=serra), pulsa **L** antes de acelerar para cambiar de coche. Consulta los [controles y las reglas de la subida](README.md#qué-hacer-en-brisa).

| Área | Cambios |
|---|---|
| Jugabilidad | Tres salas con objetos, diálogos y colisiones, tres personajes y tres sellos persistentes. Se conserva el progreso de las cinco misiones originales. Los interiores son escenarios ficticios. El jugador regresa a la misma puerta y conserva el coche aparcado. |
| Vehículos | Levante GT, Cala, Serra y Pinar con dimensiones y masas propias. Ocho pinturas, volante y agujas móviles, retrovisores, cuatro apoyos y cinco piezas desprendibles. La pendiente, las averías de motor y los daños en la dirección influyen en la conducción. |
| Navegación y tráfico | Giros de GPS según el radio de cada modelo y desvíos a pie para esquivar obstáculos próximos. Los coches solicitan paso en grupos de cruces y evitan alimentar algunas colas. La prioridad considera distancia, vía, espera y aproximación del jugador. No hay un planificador global de desvíos. |
| Actividad de montaña | 2.936,33 m a pista cerrada, doce arcos y avisos de curva. El reloj comienza al acelerar. Al salirse de la pista durante dos segundos o pedir un rescate se suman cinco segundos y se vuelve al último control. Para cada modelo se guardan los parciales y una trayectoria de referencia, muestreada a 5 Hz con un máximo de treinta minutos. |

### Pruebas de conducción

- `npm run conduccion` recorrió 144.967,64 m sumando los 88 trayectos de los cuatro coches por carreteras despejadas. Se comprobaron 731.852 posiciones de rueda. El menor margen estimado al borde fue de 41,4 cm con la Pinar. La máxima diferencia vertical entre apoyo y suelo simulado fue de 1,644 mm.
- `npm run historias` completa las tres historias con las entradas del jugador. La entrega recorre 1,195 km entre la estación y Bayer. Se repitió con cada coche, con tráfico y sin él, sin daños. También se completaron las tres historias con el GT en la edición de terrazas despejada. La prueba con tráfico usa una semilla fija.
- `npm run bartolo` realiza dos intentos con cada coche. Los ocho alcanzaron los doce controles sin daños ni rescates. La prueba verifica el pago único por partida, la conservación de las cuatro marcas y la lectura de la trayectoria anterior.
- `npm run vida` comprueba el uso real de los controles, el error y reintento en los puzles, los tres sellos, la navegación y el garaje. Combina la web con teclado, la edición autónoma con táctil emulado y la vista cenital sin WebGL 2. Las comprobaciones de Chrome son independientes de las de Pages.

### Rendimiento y límites

Chrome 158.0.8127.108 en un Mac con Apple M4, Node 24.22.3 arm64. Alta a 1280 × 720 y Eco a 844 × 390, escala 1. En `npm run subida` el reloj de prueba avanza 80 ms por entrada de teclado. Se verifican los parciales frente a la simulación y se recarga el juego antes del segundo intento. Los tiempos son de juego. Para medir fotogramas se usa el reloj real en una prueba independiente.

| Dos ascensos por edición | Primero | Segundo | Búferes de Chrome en meta, primero / segundo |
|---|---:|---:|---:|
| Web · Alta · Serra | 03:49,84 | 03:16,07 | 107,37 / 107,51 MiB |
| HTML sin red · Eco · Pinar | 03:50,75 | 03:17,87 | 102,42 / 102,57 MiB |

La memoria se leyó con Chrome DevTools después de solicitar la recolección de basura. Se excluye parte de la memoria gráfica. Las cuatro pasadas suman 11,75 km. El segundo arranque comprueba la persistencia de marcas. Las cifras de memoria corresponden a sesiones recargadas entre intentos.

Para comparar la cabina se usó `npm run retrovisores` con el autónomo de la revisión `604bf77` y la edición con retrovisores activos. Se midieron 150 intervalos de refresco por coche parado y otros 150 en marcha con la Pinar en Mohino. La mediana fue de 16,7 ms en todas las series. En Alta, el p95 osciló entre 33,3 y 33,4 ms con ambas versiones. En Eco fue de 16,7 a 16,8 ms. En la pasada en movimiento de Alta, 45 de 150 intervalos superaron 25 ms con los espejos activos y 58 en la referencia. La carga del equipo varió entre pasadas. Estos resultados no garantizan 60 FPS sostenidos. El retrovisor usa una sola toma para los tres cristales y limita la frecuencia cuando el coche se detiene.

**Falta la prueba con un móvil físico.** La emulación usa la GPU del Mac. La física habitual de la ciudad y la subida es la clásica. Rapier sigue disponible en los ensayos de Mohino. Las mediciones de las iteraciones anteriores corresponden a sus versiones respectivas.

## Iteración 5 · Centro, montaña y gráficos · 14 de diciembre de 2026

Los puntos 6, 7 y 8 de la lista de prioridades se pueden recorrer con **J → Centro**, **J → Calles**, **J → Montaña** y **J → Luz**. Hay 101 destinos, incluidos 66 de calle. El buscador prioriza los nombres completos y admite consultas sin tildes. Se mantienen los diez atajos numéricos originales. **B** y **N** recorren el grupo elegido. Consulta los [viajes y controles](README.md#viajes-rápidos) y las [referencias de calle](README.md#referencias-del-centro-y-del-interior).

| Punto | Cambios y comprobaciones |
|---|---|
| 6 · Casco urbano | Hay 1.560 frentes en 1.194 volúmenes del Catastro, 136 placas y 186 locales ficticios. El [callejero](https://jordicms.github.io/gtaksim/index.html?vista=calle-carrer-bayer) suma 10,34 km de fachada en 66 calles y plazas. El [teatro](https://jordicms.github.io/gtaksim/index.html?vista=teatre), el [ayuntamiento](https://jordicms.github.io/gtaksim/index.html?vista=ajuntament) y el [Moll](https://jordicms.github.io/gtaksim/index.html?vista=moll) cuentan con modelos propios sobre 15 volúmenes adicionales. Hay 125 frentes en [Sant Tomàs](https://jordicms.github.io/gtaksim/index.html?vista=centro), 79 en Bayer, 47 en Santa Àgueda y 27 en la Comba. Las cuatro esferas del campanario marcan la hora de juego. Se han trabajado la plaza, el acceso del colegio y la [estación](https://jordicms.github.io/gtaksim/index.html?vista=estacion). |
| 7 · Montaña | 17,85 km en ocho ejes, incluidos los 12,19 km del Desert y los 2,94 km de la pista del Bartolo. Se comparten perfil, peralte y apoyos. Los ensayos comprueban empalmes, giro de los triángulos, márgenes y barreras. Se han modelado el [desvío](https://jordicms.github.io/gtaksim/index.html?vista=cruce-bartolo), la [cruz](https://jordicms.github.io/gtaksim/index.html?vista=cruz) y la [ermita junto a las antenas](https://jordicms.github.io/gtaksim/index.html?vista=cima). |
| 8 · Gráficos | Ciclo diario de luz y sombras, reflejos que se actualizan por caras, faroles y pavimento iluminado, piedra y vegetación por especie. Los cauces siguen el terreno. El oleaje, la espuma y la arena húmeda comparten el perfil de costa. Comprobados el [amanecer](https://jordicms.github.io/gtaksim/index.html?vista=amanecer), el [atardecer](https://jordicms.github.io/gtaksim/index.html?vista=atardecer) y el [centro de noche](https://jordicms.github.io/gtaksim/index.html?vista=centro-noche) en varias cámaras. |

### Pruebas y alcance

- `npm run pages` compila el HTML y la web, ejecuta 138 pruebas, recorre los ocho ejes de montaña y seis calles y verifica 440 paquetes de detalles por hash. Dos sectores de la cima ya no necesitan paquetes de fachada al sustituir cinco volúmenes genéricos por modelos propios. Las dos variantes de Ferrandis comparten edificios y obstáculos del interior.
- `npm run conduccion` usa el GT de la partida libre con las carreteras despejadas. Recorre cada eje en ambos sentidos a unos 8 m/s con pasos de 1/60 s. En los 16 recorridos del interior se sumaron 35,64 km sin daños. Se comprobaron 177.144 posiciones de rueda, con un error vertical máximo de 1,442 mm respecto al suelo simulado. El menor margen estimado al borde fue de 16,4 cm en el Refugi. Las posiciones se miden en el centro de contacto de cada rueda. La prueba sigue el eje y no evalúa los cruces con otros vehículos.
- La prueba urbana usa el GT a unos 5,5 m/s por Correus, la Pau, el Trinquet, el carrer del Desert, la Mar y l’Estatut, en el sentido de circulación. Se recorrieron 602,32 m sin daños y se midieron 4.384 apoyos con un error vertical máximo de 0,998 mm y un margen mínimo de 48,1 cm al borde. En los extremos se incluye la calzada transversal que aún pisa un eje del coche.
- `npm run calles` regenera las llegadas a partir de las placas, la red y los obstáculos. Las pruebas verifican la orientación de cada placa, los 374 frentes con desniveles entre huecos, el paso bajo nueve voladizos y el espacio en los ejes de calle. Las llegadas y la cámara evitan las piscinas, los cerramientos y las plazas ocupadas. También se comprueba la horizontalidad de las 2.494 piscinas.
- `npm run interior` requiere Chrome y el servidor de `node scripts/serve.mjs`. Recorre Centro, Montaña y Luz con teclado y táctil emulado, comprueba los rótulos, el ciclo de cámaras y los cambios de hora y calidad. Incluye la vista a 320 × 640 y la variante de terrazas. `npm run callejero` recorre las 66 llegadas del filtro Calles en la web y el HTML sin conexión. Comprueba búsqueda, teclado, táctil y carga de sectores. `npm run recorrido` y `npm run navegador` mantienen los recorridos de costa y las pruebas de tráfico. [Instrucciones para comparar 26 vistas](README.md#comparación-visual-sin-conexión).

### Medición local

Al añadir `&fps` a una vista, el contador mide intervalos completos de juego en 3D desde el primer fotograma enviado al navegador. La compilación inicial, los menús, una pestaña oculta y la vista cenital quedan fuera. Al regresar se inicia una muestra nueva de al menos 1,5 s.

Chrome 158.0.8127.108 en un Mac con Apple M4, Node 24.22.3 arm64, escala de pantalla 1. Cada fila usa 120 intervalos de `requestAnimationFrame` tras recibir una lectura nueva con la cola de sectores vacía. La vista está detenida y el reloj del juego sigue corriendo. Las cifras son **mediana / p95 en milisegundos**.

| Vista | Alta web a 1280 × 720 | Eco sin red a 844 × 390 |
|---|---:|---:|
| Sant Tomàs de día | 16,7 / 16,7 | 16,7 / 16,7 |
| Sant Tomàs de noche | 16,7 / 16,8 | 16,7 / 16,8 |
| Horquilla del Desert | 16,7 / 16,7 | 16,7 / 16,7 |
| Amanecer en el Bassot | 16,7 / 16,7 | 16,7 / 16,8 |

Los intervalos están condicionados por el refresco del navegador. Se excluyen el arranque y el salto entre destinos. Tras recoger la basura, los búferes de Chrome en Sant Tomàs pasaron de 129,35 a 129,44 MiB en Alta y de 115,43 a 115,50 MiB en Eco al volver. Durante la vuelta web se pidieron 61 paquetes. La edición autónoma funcionó sin red. La emulación táctil comparte la GPU del Mac. **Falta validar en un teléfono físico**.

En la medición independiente de geometría con `npm run measure`, los búferes de Els Terrers ocuparon 93,48 MiB tanto a la ida como a la vuelta. La plaza alcanzó 111,46 MiB, el Moll 119,08 MiB, la horquilla 83,70 MiB y la cima 83,74 MiB. Se cuentan los búferes compartidos una sola vez. Esta medición de Node excluye texturas y memoria del controlador gráfico.

## Iteración 4 · 14 de diciembre de 2026

Los cinco bloques del [relevo](https://github.com/jordicms/gtaksim/blob/2e09199/ROADMAP.md) tienen implementación y pruebas. **Rapier sigue limitado al viaje 0 de Mohino.** La validación en un móvil físico queda pendiente antes de ampliar su uso. El resto del juego conserva la física clásica.

Abre [Tráfico en Mohino](https://jordicms.github.io/gtaksim/index.html?vista=impactos&prueba=trafico&caso=leve) y pulsa **G** o **Ensayo**. Cambia de variante con **X**, de prueba con **Z** y muestra los límites con **H**. **0** vuelve al inicio y **R** o **Reparar** restablece el GT. [Viajes y controles](README.md) incluye enlaces a las cuatro llegadas nuevas y las referencias de calle fechadas.

| Bloque | Verificación |
|---|---|
| 1 · Tráfico | Libre, Leve y Grave dan el mismo resultado a 30, 60 y 144 Hz. Pruebas de adelantamiento, recuperación en curva, obstáculos y salida del ensayo. Los cinco ensayos originales permanecen disponibles. |
| 2 · Proximidad | En [Tramo](https://jordicms.github.io/gtaksim/index.html?vista=impactos&prueba=trafico&caso=tramo) hay cuatro conductores. Uno entra en Rapier y regresa al seguimiento de ruta. En treinta ciclos de prueba se recupera el número de cuerpos inicial. Se conservan identidad, pose en planta, velocidad y daños. |
| 3 · Rendimiento | Filas detenidas y en marcha de 5 y 16 coches, mediciones de simulación y navegador, y memoria en ida y vuelta. Comprobados teclado y entrada táctil emulada. |
| 4 · Daños y entorno | [Doble](https://jordicms.github.io/gtaksim/index.html?vista=impactos&prueba=trafico&caso=doble) registra daños en dos caras y tres piezas desprendidas. Se han probado la restauración de la malla, los restos, el mobiliario y la reacción de los peatones al tráfico. |
| 5 · Costa | Heliòpolis alcanza 1.030 m y 17 pasos. En los últimos 338 m se han revisado la parada, los cerramientos, el Bassot, el acceso a la playa y Pintor Tasio con vistas de noviembre de 2024. [Referencias y límites](README.md#referencias-de-heliòpolis). |

### Resultados del ensayo

El reloj de la prueba avanza 320 pasos de 1/60 s. Rapier realiza dos subpasos de 1/120 s. Las frecuencias de presentación de 30, 60 y 144 Hz se reproducen por software. El piloto de prueba desacelera al producirse el primer alcance.

| Variante | Velocidad relativa al contacto | Desvío lateral máximo | Resultado |
|---|---:|---:|---|
| Libre | Sin contacto | 0,014 m | El turismo mantiene 7 m/s. |
| Leve | 45 km/h | 0,52 m | Recupera el carril en 1,92 s. |
| Grave | 101 km/h | 0,82 m | El turismo se detiene y sigue siendo un obstáculo. |
| Doble | Dos contactos | — | El frontal conserva un 58 % y la trasera registra un 80 %. Se desprenden dos ópticas y la matrícula. |

La recuperación exige doce pasos consecutivos sin deslizamiento ni avería, a menos de 18 cm del carril de referencia, con el coseno del error de orientación por encima de 0,997 y la velocidad a menos de 0,6 m/s de la prevista. El daño total se limita al 100 %. Cada cara mantiene su propia deformación.

En Tramo la entrada ocurre por debajo de 18 m. La salida requiere superar 24 m, estar derecho sobre las cuatro ruedas y haber dejado de deslizar. Los coches fuera de ese radio siguen una ruta local. La prueba no activa el tráfico municipal completo en Rapier.

### Rendimiento reproducible

Equipo de prueba con Apple M4 y macOS. Se repitió `scripts/impactos.mjs` en Node 24.22.3 arm64 y con `npm run impactos` en Node 23.10.0 x64. Todas las parejas de la tabla indican **mediana / p95 en milisegundos por paso**. Se descartan dos rondas y se miden 1.920 pasos por fila. El número incluye al GT, que permanece frenado en las dos filas comparables. Los demás vehículos comienzan a 0 o 5 m/s. Cadena conserva el impacto y la separación de la referencia anterior.

| Vehículos | Ensayo | Node arm64 | Node x64 |
|---:|---|---:|---:|
| 5 | Cadena | 0,1741 / 0,2648 | 0,1546 / 0,2797 |
| 5 | Parada | 0,1476 / 0,2059 | 0,1308 / 0,2086 |
| 5 | En marcha | 0,1517 / 0,2009 | 0,1416 / 0,2335 |
| 16 | Cadena | 0,3872 / 0,4917 | 0,3353 / 0,4903 |
| 16 | Parada | 0,3115 / 0,3756 | 0,3465 / 0,5883 |
| 16 | En marcha | 0,3807 / 0,4515 | 0,6570 / 1,1195 |

En Alcance se midieron 100 km/h con los dos motores. El coche se desplazó 14,06 m y giró 82° con Rapier, frente a 17,33 m y 136° con la física clásica. La mediana de las 24 medias por ronda en Node arm64 fue 0,1479 ms por paso con Rapier y 0,0539 ms con el clásico. Los tiempos dependen de la carga del equipo. No se incluyen las descargas, el renderizado ni el cálculo de rutas en toda la ciudad.

Chrome 158.0.8127.108 arm64 sin interfaz, con ANGLE Metal en el M4 y escala 1. **Mediana / p95 en ms entre fotogramas** durante una ejecución por caso, con entre 307 y 324 intervalos. La web y el autónomo se sirvieron por HTTP local. La prueba de controles adicional abre el autónomo sin conexión.

| Escena | Alta · teclado · 1280 × 720 | Eco · táctil emulado · 844 × 390 |
|---|---:|---:|
| Leve | 16,7 / 16,8 | 16,7 / 16,7 |
| 5 parados | 16,7 / 16,8 | 16,7 / 16,7 |
| 5 en marcha | 16,7 / 16,7 | 16,7 / 16,8 |
| 16 parados | 16,7 / 16,8 | 16,7 / 16,7 |
| 16 en marcha | 16,7 / 16,8 | 16,7 / 16,8 |

Se tomó una lectura con los sectores cargados y tras solicitar la recolección de basura. Se repitió Leve en el regreso. Cada par muestra **memoria usada por JavaScript / almacenamiento de búferes en MiB**, según Chrome DevTools. Una vuelta no basta para descartar fugas a largo plazo. Las lecturas tampoco incluyen la memoria gráfica completa.

| Edición | Mohino | Desert | Vuelta a Mohino |
|---|---:|---:|---:|
| Web · Alta | 108,85 / 107,26 | 118,98 / 105,28 | 109,14 / 107,33 |
| Autónoma · Eco | 100,70 / 102,01 | 107,48 / 101,78 | 101,14 / 102,04 |

En `npm run measure`, la geometría única y las instancias de Els Terrers ocupan 87,77 MiB tanto antes como después de la ruta. Se midieron 82,71 MiB en Mohino, 80,60 en el Bassot, 80,58 en Pintor Tasio y 80,03 en el Desert. Estas cifras se obtienen en Node y excluyen las texturas.

### Repetir y publicar

Para reproducir la versión actual, consulta también [las pruebas de navegador y conducción](README.md#repetir-las-mediciones) y [cómo generar el álbum local](README.md#álbum-local).

Desde la raíz del repositorio que contiene `package.json`, usa Node 22 o superior. La carpeta se llama `juego/` en el espacio de trabajo original.

```sh
npm ci
npm run pages
npm run impactos
npm run measure
node scripts/serve.mjs
```

En otra terminal, con Chrome instalado, ejecuta `npm run recorrido` y `npm run navegador`. La [web local](http://127.0.0.1:5198/?vista=impactos&prueba=trafico&fps) y el [autónomo](http://127.0.0.1:5198/autonomo?vista=impactos&prueba=trafico&fps) se regeneran con `npm run build`. En Apple Silicon usa Node arm64 para las pruebas de Chrome.

Para integrar, conserva los cambios locales, trabaja en una rama desde `origin/main` y sube a `main` el código y las pruebas. [Pages](.github/workflows/pages.yml) comprueba el proyecto en Node 22 y despliega solo `dist/`. Comprueba la ejecución en [Actions](https://github.com/jordicms/gtaksim/actions) y el ensayo en la URL publicada. Reserva las etiquetas para entregas.

## Objetivos por área

| Área | Criterio para darla por terminada |
|---|---|
| 1. Repositorio | Compilar desde una copia limpia, conservar el historial y excluir los resultados regenerables. |
| 2. Materiales y luz | Revisar sombras, asfalto, reflejos, niebla, arena y agua de día, al atardecer y de noche en varias cámaras. |
| 3. Vegetación | Mantener la silueta de los árboles al cambiar de distancia, variar especies y eliminar solapes con calzada y fachadas. |
| 4. Costa | Revisar cada tramo desde Voramar a la Ratlla. Situar aceras, carriles bici, playas, pasos, cerramientos y accesos con referencias fechadas. |
| 5. Casco urbano | Revisar fachadas, plazas, números de plantas y usos de planta baja. Recorrer Sant Tomàs, Bayer, Santa Àgueda y estación. |
| 6. Interior | Comprobar pendientes, desmontes y conexiones en Montornés, la Parreta, el Refugi, el Desert y el Bartolo. |
| 7. Tráfico y personas | Probar prioridades, cruces, giros, peatones y bloqueos en recorridos repetibles. |
| 8. Conducción | Ajustar giro, adherencia, frenada y colisiones en llano y en pendiente. Probar teclado y táctil. |
| 9. Jugabilidad | Validar misiones completas, interacción con personajes, accesos e interiores seleccionados. |
| 10. Rendimiento | Medir tiempos de fotograma y memoria en rutas largas. Comparar vueltas, calidad alta y Eco en equipos identificados. |

## Cobertura pendiente

La base municipal es cartográfica. En el centro se han recorrido en el juego las 66 calles y plazas con placa. La revisión fotográfica se limita a los puntos documentados. Queda contrastar las demás fincas y las calles de fuera del área. El [directorio](COMERCIOS.md) reúne nombres procedentes de fuentes públicas y documenta las ubicaciones aproximadas. El aspecto de los locales es una recreación. La variante de terrazas incluye tres negocios ficticios. El relieve, los peraltes, la vegetación y el mobiliario son aproximados y parte de la decoración carece de colisión. El tramo detallado de Ferrandis abarca 4,46 km y continúa a pie hasta Voramar. Las galerías, los accesos y el mobiliario de temporada del paseo de las villas se han aproximado a partir de los puntos documentados. La simulación 3D de Rapier está en Mohino y hay contactos experimentales opcionales durante el paseo libre.

## Registro

- Base importada y comprobada. El HTML del primer commit coincide byte a byte con la entrega 0.11 y pasan 48 pruebas. Las versiones antiguas permanecen fuera del repositorio.
- Entorno de montaña. Incorporados pinos, frutales y matorral con geometría compartida, detalle de laderas por pendiente y altura y bruma ajustada. Verificados nueve encuadres con cámara y hora fijas, el viaje de Els Terrers al Desert y la conducción tras el cambio. Pasan 51 pruebas.
- En la ruta de `npm run measure`, los búferes de geometría del Desert pasan de 110,72 a 78,18 MiB y los del Bartolo de 115,49 a 78,28 MiB. En Els Terrers se obtienen 86,90 MiB tanto en la ida como en la vuelta. La medición excluye texturas y otros costes de GPU. Queda por medir el tiempo de fotograma en equipos distintos.
- La vegetación es una aproximación procedural. Las siluetas de planos cruzados se distinguen a corta distancia y faltan transiciones entre algunos suelos. La carretera y las laderas requieren revisión de pendientes.
- Carretera del Desert. Integrados 12,19 km de trazado en 13 tramos. Se han revisado ambos sentidos, el acceso lateral, la vista elevada, el perfil del coche, la noche y Eco. El HTML autónomo ha cargado 42 sectores sin fallos en el destino 21.
- Pasan 54 pruebas. Las 4.064 secciones tienen cinco muestras de separación del terreno cada una. En los 4.062 puntos interiores recorridos en ambos sentidos, los apoyos teóricos de las ruedas quedan a menos de 5 mm de la superficie calculada. El resultado depende del perfil estimado y no valida la altimetría real.
- La geometría del Desert ocupa 79,08 MiB en la ruta de medición, frente a los 78,18 MiB anteriores. Els Terrers se mantiene en 86,82 MiB al principio y al volver. Quedan por contrastar el peralte, los accesos, la pintura y las balizas con imágenes de calle.
- Viajes. Nueve vistas con J, teclas 1 a 9, navegación B y N, 25 destinos y selección libre con GPS. Probada la reapertura del enlace de Carrer de Severo Ochoa.
- Tráfico. Contacto inelástico con masas estimadas, sin inversión automática de marcha. Prueba de alcance durante 120 pasos con acelerador y un solo impacto en Mohino.
- Heliòpolis. Ampliación hasta la coordenada local Z 3391,6. Referencia de Street View del cruce de Mohino de noviembre de 2024. Quedan por contrastar las fincas adyacentes. 62 pruebas superadas y 442 archivos de sectores verificados. En la ruta de medición se registran 82,76 MiB de geometría en Heliòpolis y 87,23 MiB en Els Terrers tanto al salir como al regresar.
- Impactos. Nueva prueba repetible en Mohino con la tecla 0. Se han comprobado el giro descentrado, los contactos en cadena, el desplazamiento del obstáculo de un vehículo aparcado en Ferrandis y la reparación. El daño de la carrocería representa la zona del golpe más fuerte. Falta modelar la rotura de piezas de los coches y las colisiones con más elementos fijos.
- Mobiliario, peatones y conducción. Bancos rompibles, papeleras, motos y bolardos abatibles, esquiva y recuperación peatonal. Menor resistencia en terreno abierto y arena. 70 pruebas y 442 sectores verificados. Comprobados el viaje 0 en alta y Eco y el reinicio con R. En la medición de geometría, Els Terrers registra 87,27 MiB en ida y vuelta.

- Física, iteración 1. Rapier 3D 0.21.0 bajo demanda en el viaje 0. Se comparan dos coches y los cerramientos de Mohino con el motor clásico. Ensayo automático G, cambio X y depuración H. En el ensayo a 60 pasos por segundo se observaron 13,00 m y 106° con Rapier frente a 17,33 m y 136° con el clásico. Ambos resultados coinciden con la comprobación visual en navegador. Se ha probado la versión autónoma en Eco. Pasan 76 pruebas y se verifican 442 sectores.
- Rendimiento. En la última tanda local de 24 rondas por motor, la mediana del coste por paso fue 0,272 ms con Rapier y 0,128 ms con el clásico. El tiempo varía con la carga del equipo. No extrapolar a tráfico denso ni a móviles.

- Física, iteración 2. El viaje 0 permite elegir Alcance, Cadena y Vuelco. Se simulan gravedad, suspensión de cuatro apoyos, desniveles y giro de la carrocería. Los coches en reposo pueden dormir y despertar por impacto. En la cadena se dañaron los cuatro vehículos de la fila. La rampa temporal produjo 3,9 m de altura y 156° de inclinación máxima. Se comprobaron la versión web en alta y la autónoma en Eco. Pasan 80 pruebas y se verificaron 442 sectores.
- Rendimiento de la iteración 2. En la tanda local de Rapier con 5 y 16 vehículos, las medianas fueron 0,44 y 1,03 ms por paso y los percentiles 95 fueron 1,37 y 2,78 ms. Las cifras corresponden a una fila inicialmente detenida. Falta medir vehículos en circulación y dispositivos móviles.

- Física, iteración 3. El Levante GT en Mohino aplica fuerzas en las cuatro huellas de contacto. Incorpora reparto de carga dinámico, freno de mano, marcas de derrape y dos ensayos sin tráfico. Desde 72 km/h se detiene en 16,3 m y 1,6 s. En el giro de prueba alcanza 26° y 3,3 m de derrape con bloqueo trasero, frente a 6° y 0 m sin bloqueo. Se reproducen las mismas mediciones a 30, 60 y 144 Hz. Revisados ambos ensayos en el navegador.
- La tanda local de Rapier con 5 y 16 coches registra medianas de 0,15 y 0,38 ms por paso y percentiles 95 de 0,26 y 0,83 ms. La fila parte detenida y los resultados dependen del equipo. No incluyen renderizado ni carga de sectores.

- Física y costa, iteración 4. Comprobados los cinco bloques del relevo con 104 pruebas y 442 archivos de sectores. Chrome reprodujo las cuatro vistas nuevas en Alta y Eco, el doble alcance, el ciclo de proximidad y la reparación. En el HTML autónomo se comprobó también la vista táctil vertical a 320 × 640. La llegada a pie deja el GT en la banda de aparcamiento y la cebra libre. Las medidas y referencias de esta iteración figuran al principio del documento. Pendiente el móvil físico.
