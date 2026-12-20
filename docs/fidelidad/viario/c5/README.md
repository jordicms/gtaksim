# Viario C5 · de Bonterra a las Villas por Mas de Sirera y Bisbe Serra

[Comparar en el juego](comparar.html) · [Fotos de calle y encuadres](calle.md) · [Recorridos](recorridos.md) · [Cómo leer las mediciones](../metodo.md) · [Mapa de las 167 casillas](../../alcance.png)

La referencia anterior corresponde a `19e4e7b`, con las correcciones de C4. La geometría de C5 se guarda en `43aaf46` y `8a41bd8`. Hay 18 ejes con sección propia en C5, unos 1197 m dentro de la selección, 9 pasos, 121 plazas estimadas con 63 coches y 105 elementos colocados. [Secciones](secciones.csv) y [posiciones](mobiliario.csv).

## Casillas

| Casilla | Alcance | Eje (m) | Pasos | Plazas | Coches | Accesos | Sin sección (m) | Red a pie (m) | Vistas del juego |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| `-5,-6` | parcial | 0 | 0 | 0 | 0 | 0 | 255 | 399 | camino-oeste |
| `-4,-6` | parcial | 126 | 1 | 0 | 0 | 0 | 467 | 0 | barcelona, entrada-bonterra |
| `-3,-6` | parcial | 580 | 4 | 30 | 16 | 2 | 60 | 62 | barcelona-sur, comercial, paso-jaume, boca-jaume, boca-norte, isla-sur, isla-este, avenida-sur, sirera, mas-vell-paso |
| `-2,-6` | parcial | 234 | 0 | 58 | 26 | 0 | 19 | 120 | sirera-parque, sirera-plazas, mas-vell, bisbe |
| `-1,-6` | sección | 257 | 4 | 33 | 21 | 0 | 0 | 376 | bisbe-mar, conde-bau, paseig, conde-bisbe, acceso-villas, bisbe-playa, pilar, villas-sur |
| `0,-6` | sin calzada | 0 | 0 | 0 | 0 | 0 | 0 | 0 | arena |

[Inventario por celda](casillas.csv). Los metros se redondean por casilla. La columna de red a pie incluye los caminos de partida. «Parcial» se mantiene cuando quedan vías rodadas sin sección, incluidos los servicios privados. «Sin calzada» describe la red rodada de la selección.

## Lectura del lugar y decisiones

El [plano municipal](https://turismo.benicassim.es/wp-content/uploads/2021/04/PLANO_BENICASSIM_2021.pdf#page=2) sitúa Mas Vell, Mas de Sirera y Bisbe Serra en O4. Las letras V remiten a [21 observaciones orientadas](calle.md). Anchos y separaciones se ajustan a la ortofoto y al espacio hasta las fachadas. Son estimaciones salvo indicación expresa.

- **Antiguo ferrocarril y Bonterra** (−5 y −4). El [Ayuntamiento fecha la conexión con la antigua estación](https://ayto.benicassim.es/noticia/26-kilometros-de-carril-bici-la-apuesta-de-benicassim-por-la-sostenibilidad-la-vida-sana-y-disfrutar-de-fantasticas-vistas/). Se distinguen dos bandas continuas en el PNOA, una asfaltada con bordes claros de unos 2,55 m y otra de tierra de unos 3,58 m hacia el monte. Ambas son transitables a pie y quedan fuera del grafo de coches. Falta una foto a ras del camino hacia el norte a la altura de X −830, Z −1035 para precisar el remate lateral. Se conservan las calles interiores del camping y sus entradas, con servicio local.
- **Barcelona, Jaume I y la glorieta** (−4 y −3, V1–V6). Se mantienen dos carriles de 3,30 m en las avenidas. Barcelona tiene un eje sencillo, bordillo a tramos blancos y negros, pinos, bolardos y dos pasos. Jaume I lleva líneas dobles, aparcamiento paralelo por grupos, parada con zigzag y paso antes del desdoblamiento. El jardín de la glorieta tiene contorno irregular y pinos. Su borde norte entra 5,6 m en C6, con una única geometría de colisión. Los triángulos rayados solo tienen una pequeña base física bajo cada señal. El exterior de la corona alcanza 6,62 m de calzada estimada.
- **Mas de Sirera y Mas Vell** (−3 y −2, V7–V10, V17–V21). En el oeste de Sirera se puede salir en coche hacia Jaume I. Hay franja peatonal a nivel, hitos verdes, línea amarilla y STOP con giro izquierdo prohibido. La parte de tierra con coches bajo árboles se mantiene como acceso local, se puede seguir a pie hasta Conde Bau. En Mas Vell se distingue la grava de las pistas, con plazas oblicuas de hasta 4,98 m de fondo, y la hilera paralela. Al sur del paso se estrecha la franja. Las plazas sin pintar representan capacidad estimada.
- **Conde Bau** (−1, V12 y V16). Los vehículos avanzan hacia Voramar entre dos hileras en línea. El carril de 3,35 m y las plazas de 1,93 m se prolongan dentro de C4 para conservar el mismo perfil al cruzar Z −900. Se estrecha localmente el lado de tierra frente a las huellas próximas, se conservan los tres pasos y el giro izquierdo prohibido. El resalto visto en V12 queda pendiente de una medición vertical fiable.
- **Bisbe Serra y el paseo** (−2, −1 y 0, V11 y V13–V16). El [proyecto de 2017](https://www.castelloninformacion.com/benicassim-remodelacion-calle-bisbe-serra-2/) describe el estrechamiento a 7,70 m antes de Conde Bau y la prioridad peatonal en los últimos 8 m de ancho hacia el paseo. Con las fotos y la ortofoto se estiman 7,64 m en la sección estrecha y 7,52 m en la última. Se dibujan la banda rojiza, figura de peatón, canal central y transición a plataforma. En el tramo final solo se permite tráfico de destino. Las dos salidas se encuentran con el enlosado del paseo de Pilar Coloma ya existente, conservando bancos, pasarelas y arena. [Ruta municipal de las Villas](https://turismo.benicassim.es/wp-content/uploads/2025/01/Folleto-villas-2024_CAST_web.pdf#page=2).

## Encuentros y límites

Los seis ejes de servicio 525637944, 525637946, 525637947, 983051741, 1201700783 y 1201700784 conservan su interior. Los 22 intervalos de aviso de linde corresponden a parcelas, ninguno a una huella de edificio. En la explanada de Sirera el aparcamiento visible entra hasta 6,36 m en una parcela catastral a la altura de X −276,09 y Z −907,03. En Mas Vell el máximo es 2,69 m y junto a Bisbe Serra 1,77 m. Se conserva el uso visible en la foto, sin atribuir titularidad pública ni abrir una vía de paso. Conviene contrastar estos límites con los vallados antes de consolidar ambas ramas.

En Jaume I se respeta el rebaje rodado de la parcela 1489, de 2,80 m. El paso de 1,24 m de la 2104 se trata como puerta peatonal. En el eje largo de Sirera la pendiente del juego es 1,13 % frente al 1 % del MDT. En Barcelona y Jaume I hay diferencias de hasta 1,31 puntos. La resolución de 5 m y las cotas enteras no justifican remodelar el terreno privado ni deducir rampas a partir de dos muestras en ramales cortos.

[Puertas y cotas](accesos.csv) · [Contactos con parcelas y huellas](lindes.csv) · [Pendientes y control con el MDT05](cotas.csv) · [Pasadas del PNOA](../ortofotos.md).

## Comprobación jugable

52 recorridos con cuatro modelos, 10996.46 m en total. 821.57 m caminados con el personaje. 16 vías con tráfico. 9 de 9 pasos cruzados por peatones. La espera máxima registrada entre 6 observaciones es de 5.3 s. [Itinerarios, velocidades y puntos de observación](../../../../scripts/viario-c5/recorridos.json).

La primera observación en Sirera dio hasta 56,85 s de espera. Con el STOP y la salida al norte aún se alcanzaban 24,05 s. Al anticipar la tangencia en el carril derecho el máximo bajó a 5,30 s en el conjunto de las seis observaciones. Se comprueba que la guía de un destino al sur pasa por la glorieta, también si se inicia sobre los últimos cuatro metros de Sirera, y que un destino próximo al norte no requiere rodeo. Hay 13 llegadas a locales desde C2. Los puntos fijos ocupados del muestreo se comprueban también en el resto del ancho útil de la acera, a intervalos de 25 cm.

La primera ejecución de `npm run check` en C5 pasó 794 de 796 pruebas. Detectó que una farola estrechaba la llegada a Finca Los Pinos y que cambiaban destinos del directorio. Se desplazó la farola en su acera, se protegieron las maniobras ante Vive y Finca Los Pinos y se mantuvo el muestreo en las dos vías que continúan hacia C6. Las pruebas de Pinarlandia, comercios y continuidad pasaron después (32 de 32).

Las trece rutas con cuatro turismos se completaron ya en la tanda anterior a los dos últimos ajustes de plazas y farola. En la repetición final se anotó un contacto aislado de Pinar en BarcelonaJaume (−500,98, −1032,58). El ensayo de diagnóstico desde las mismas salidas completó los cuatro coches de esa ruta sin reproducir el contacto. La causa queda sin identificar. La tabla reúne las primeras nueve rutas de la repetición y las cuatro últimas repetidas por separado con el inicio de C6 presente.

## Coste en las mismas cámaras

| Perfil | Fase | Vistas | Llamadas | Triángulos | Geometría (MiB) | Mediana (ms) | P95 (ms) | Libres a pie |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Alta | antes | 26 | 412.5 | 1170270.5 | 151.3 | 16.7 | 33.4 | 26 |
| Alta | después | 26 | 430 | 1286468.5 | 152.41 | 16.7 | 16.8 | 26 |
| Eco | antes | 26 | 208 | 781128.5 | 135.57 | 16.7 | 16.8 | 26 |
| Eco | después | 26 | 214.5 | 832143 | 136.58 | 16.7 | 16.8 | 26 |

Medianas entre vistas, incluida la de sus percentiles 95. Muestras breves con cámara fija a 1280 × 720 en Alta y 844 × 390 en Eco táctil. La carga del equipo varió entre tomas. [Mediciones](mediciones.csv) · [Matrices, hora, proyección y fotogramas](lecturas.json) · [Cámaras](camaras.json).

La restricción de paso se incorpora en `src/navigation.js` solo en las entradas de sentido único con salida obligatoria. Los estados de paso se usan en la búsqueda inversa sin añadir vértices físicos. En `src/sim.js` se permite que esa maniobra empiece a girar antes del centro del cruce. Las posiciones y reglas concretas se declaran en `src/viario/c5`. El material de señales reutiliza la textura existente. Las pruebas comunes están en `test/viario-continuidad.test.mjs`.
