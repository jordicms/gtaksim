# B4 · Portones de las fincas y aparcamiento

[B4.1](#b41--resueltos) · [B4.3 a B4.6](#b43-a-b46--resueltos) · [Pasaje de Peris](#pasaje-entre-peris-y-albéniz) · [Magnòlia](#linde-de-magnòlia--anotado)

Respuesta de viario a la [tabla de accesos de B4.1 y B4.2](../parcelas/b4/viario.md), sobre `51494cc`. Sigue el criterio de los tres portones de Jaume I en B3. Se reserva la banda de estacionamiento a lo ancho de la hoja. No cambian los bordillos ni las fincas y **no se da por acreditado ningún vado**.

En B4.1 se retiran doce coches, diez de las filas de B4 y dos de Colón. El resto de los aparcados de la ciudad conserva su sitio y su pintura.

## B4.1 · resueltos

| Boca | Antes, paso recto | Qué se reserva |
|---|---:|---|
| Elíes, portón de las arcadas (CP 5719) | 0,804 de 3,126 m | Batería oeste. La ficha catastral F5719 describe un acceso de coches. |
| Elíes 12, chapa (CP 5720) | 2,736 de 3,291 m | Batería oeste. |
| Elíes 14, portón del festival (CP 5720) | 1,091 de 3,949 m | Batería oeste. |
| Elíes 16, portón azul y portillo (CP 5721) | Libres, con plazas vacías delante | Batería oeste, ante los dos huecos. |
| Peris, cochera de madera (BU 19608) | 0,226 y 2,011 de 2,947 m | Espiga oeste. |
| Peris 22, portón blanco (BU 19610) | 1,185 y 1,051 de 2,741 m | Espiga oeste. |
| Peris, portón de chapa junto al 40 (BU 19639) | 0 de 2,871 m | Espiga oeste. |
| Querol 34, cochera (BU 19706) | 0 de 2,694 m | Cordón oeste. Libera también la puerta estrecha en Z 117,286. El zaguán no cambia. |
| Colón 7 y 9, cuatro bocas (BU 19668) | 1,735, 1,598, 0,492 y 1,076 m | Dos coches de [town.js](../../../src/town.js), retirados desde el [plan de B4](../../../src/viario/b4/plan.js). Entre las cuatro no cabe otro. |

En los ocho portones de Elíes, Peris y Querol se ensayan la entrada y la salida marcha atrás con los cuatro coches, sin contactos. [Resultados de las quince bocas](portones.csv), con `node scripts/viario-b4/portones.mjs`. En Querol la calle es estrecha. La Pinar llega a la hoja con un giro de 78°, no perpendicular. En Colón se comprueba el paso recto. No se ha ensayado el giro, porque quedan unos 4,7 m entre el eje y la fachada.

## B4.1 · sin reserva

| Boca | Motivo |
|---|---|
| Elíes 18, solar (CP 5722) | Acceso de obra, con uso actual por verificar. Se mantienen los cuatro coches de delante. |
| Querol 24, patio (CP 5559) | La [ficha de fachadas](../parcelas/b4/b41.md) advierte que el portón de dos hojas no acredita un vado. |
| Peris 24, portón enrejado (BU 19614) | Quedan 1,409 de 2,310 m. La tabla de accesos no lo señala y no consta su uso. |
| Querol 36, nave (CP 5522), y portón en la junta con B4.5 | Ya estaban libres. |
| Portal de Querol (BU 18911), entrada del hotel por Peris y persianas | Paso a pie. Se conservan las aproximaciones por la acera descritas en la ficha, incluida la de Las Olas. |

## B4.2 · avisos revisados

No hay aparcados a menos de 8 m de ninguna boca de Tramuntana, la Sequiota o Romerets, y no hace falta ninguna reserva. Los doce huecos de Tramuntana y los catorce del paseo tienen libre la salida recta.

Sin cambios, a falta de una prueba de calle:

- **Bordillo de Tramuntana.** Sigue a 0,111 m ante las bocas. No se rebaja ningún tramo, tampoco ante la persiana del 14.
- **Fondo del giro del 20 y transición del paseo.** Falta documentar el acabado del suelo. El eje de Tramuntana termina en (−540,3, 111,1).
- **Paseo de la Sequiota (515062910).** Sigue siendo peatonal.
- **Pasarela 169409389.** Hecha en el [acabado de la zona B](../parcelas/acabado-zona-b/README.md).
- **Romerets (52099246).** Se conservan los 2,75 m del paso. No se prolonga la acera ni se supone el giro de un coche entre los setos.

## B4.3 a B4.6 · resueltos

Respuesta a las tablas de [B4.3 y B4.4](../parcelas/b4/viario-este.md) y de [B4.5 y B4.6](../parcelas/b4/viario-oeste.md), sobre `3b5e95b`. Mismo criterio. Se han contrastado con la ortofoto del PNOA (vuelo 2024-07) y con vistas de calle de noviembre de 2024. Se retiran dieciséis coches, once de las filas de B4 y cinco de Tárrega. Los otros 1.963 conservan su sitio. No cambia ningún bordillo.

| Boca | Antes, paso recto | Qué se ve | Qué se reserva |
|---|---:|---|---|
| Tárrega 13 y 15 (BU 18842) | No se llegaba a pie | Acera norte más ancha que en el juego, plaza azul, zona de motos y un tramo amarillo | Dos coches de [town.js](../../../src/town.js). [Vista](accesos/tarrega-portales.jpg) |
| Tárrega sur, cocheras de BU 18867 al este de X −837 | 0 y 0,051 m en las peores | Bordillo amarillo, placas y bolardos. Ningún coche en la ortofoto | Tres coches de `town.js`. [Vista](accesos/tarrega-sur.jpg) |
| Querol 46 (BU 18935) | 1,595 de 2,978 m | Bordillo amarillo y cuadrícula en la calzada | Cordón oeste. [Vista](accesos/querol.jpg) |
| Querol 52 (CP 5214) | 0 de 2,613 m | Persiana gris con una placa pequeña, sin coches en la foto ni en la ortofoto | Cordón oeste |
| Jaume I 108, 112, 114 y 23 | 0,863, 2,162, 0 y 1,324 m | Bordillo amarillo o fila pintada que se corta ante el portón | Cordón de cada lado. [Vista](accesos/jaume-112.jpg) |
| Torre junto al cauce | 1,125 de 3,6 m | Entrada abierta, sin coches delante | Cordón este |
| Paso peatonal de Z≈69 | Medio tapado entre Z 66 y 68,8 | Salida del paso 24883923 | Cordón oeste |
| Gregal 14 y portillo del 12 | 0 | Portones grises | Cordón sur. Recuperan su hoja. [Vista](accesos/gregal.jpg) |
| Gregal 12, portón claro | 1,742 de 2,755 m | Bordillo amarillo | Cordón sur |

En siete bocas se ensayan la entrada y la salida marcha atrás con los cuatro coches, sin contactos. En Jaume I la furgoneta llega a la hoja con un giro de 73 a 75°. En Gregal hay 3,2 m del eje a la tapia y solo gira 39°: con la hoja cerrada no cabe derecha. En Jaume I 114, Gregal 14, el portillo del 12 y el paso se comprueba el paso a pie en toda la luz, porque miden 2 m o menos o son peatonales. En Tárrega se comprueba que los coches ya no están, y a pie con los umbrales.

## B4.3 a B4.6 · sin reserva

| Boca | Motivo |
|---|---|
| Tárrega norte, BU 18834 y 18837 (X −837,6, −831,4 y −822,1) | Las fotos de 2024 muestran un portal oscuro y terrazas elevadas con rejillas, sin persianas. Es una diferencia de fachada, no un acceso. |
| Tárrega sur, BU 18856 (X −864,8) | Puerta acristalada, no un garaje. Se conserva el coche. |
| Tárrega sur, BU 18867 (X −839,6) | La foto y la ortofoto recogen un coche aparcado ahí mismo. |
| Carles Salvador, BU 18198 y 18206 | Plazas pintadas y ocupadas ante la persiana. En 18206 son locales acristalados. |
| Gregal 8 | Portón peatonal. Quedan 1,335 m libres de 1,724 y se llega a pie. |

## Pasaje entre Peris y Albéniz

La vía 563917379 no tiene salida y dentro no hay ningún portal, local ni llegada. La foto de noviembre de 2024 muestra una hoja corredera gris, otra peatonal, una placa de vado y un muro al fondo. Se cierra por Peris con [ese portón](../../../src/viario/b4/pasaje.js) y deja de tener tráfico de paso. [Vista](accesos/pasaje.jpg).

Está estimado: la altura, el dibujo de las barras y el reparto de las dos hojas. En la foto el portón queda 2 o 3 m más adentro. En el juego va en la esquina del bloque violeta. **Pendiente**: no hay vista del extremo de Albéniz, que sigue como estaba.

## Linde de Magnòlia · anotado

Medido contra las parcelas del juego, entre X −630 y −500:

| Tramo | Ancho entre parcelas | Calzada de B4 | Desvío del eje |
|---|---:|---:|---|
| 1553629400, X −630 a −570 | 4,1 m | 3,4 m | 0,2 a 0,5 m al norte del centro |
| 24884002, X −560 a −500 | 2,4 a 2,7 m | 3,3 m | 0,2 a 0,5 m al sur del centro |

La ortofoto confirma que el segundo tramo es más estrecho, de unos 2,6 m. Las dos cosas piden mover el eje y estrechar la sección. Los lotes hechos no cambian de traza ni de sección, así que no se ha tocado. Con un carril de unos 2,5 m centrado, el cierre de Magnòlia 5 podría volver a su linde. Los retranqueos de 1,3, 0,3 y 0,5 m se mantienen.
