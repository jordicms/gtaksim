# B4 · Portones de las fincas y aparcamiento

Respuesta de viario a la [tabla de accesos de B4.1 y B4.2](../parcelas/b4/viario.md), sobre `51494cc`. Sigue el criterio de los tres portones de Jaume I en B3. Se reserva la banda de estacionamiento a lo ancho de la hoja. No cambian los bordillos ni las fincas y **no se da por acreditado ningún vado**.

Se retiran doce coches, diez de las filas de B4 y dos de Colón. El resto de los aparcados de la ciudad conserva su sitio y su pintura.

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

En los ocho portones de Elíes, Peris y Querol se ensayan la entrada y la salida marcha atrás con los cuatro coches, sin contactos. [Resultados](portones.csv), con `node scripts/viario-b4/portones.mjs`. En Querol la calle es estrecha. La Pinar llega a la hoja con un giro de 78°, no perpendicular. En Colón se comprueba el paso recto. No se ha ensayado el giro, porque quedan unos 4,7 m entre el eje y la fachada.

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
- **Pasarela 169409389.** Faltan el canto y las protecciones laterales.
- **Romerets (52099246).** Se conservan los 2,75 m del paso. No se prolonga la acera ni se supone el giro de un coche entre los setos.
