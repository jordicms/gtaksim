# Avinguda de Ferrandis Salvador y su paseo

Esta ficha cuenta la parte central. Los dos extremos están en [ferrandis-extremos.md](ferrandis-extremos.md), y las torres y traseras, en [ferrandis-torres.md](ferrandis-torres.md).

Hecho de Z 1045 a Z 2845, unos 1.800 m seguidos, con el paseo y la playa que tienen delante. Son siete tramos, cada uno con su ficha, y solo se carga lo cercano.

| Tramo | Carpeta | Acabado |
|---|---|---|
| Norte, hasta el 94 | `ferrandis-94` | Con las piezas comunes |
| Del 94 al 124 | `ferrandis-110` | Con las piezas comunes |
| Eurosol, 134 a 141 | `ferrandis-eurosol` | Completo, mirado de cerca |
| Galería del 124 | `ferrandis-124` | Con las piezas comunes. Falta detalle propio |
| Palmeral y galería del 152 | `ferrandis-152` | Con las piezas comunes. Falta detalle propio |
| Del 158 al 174 | `ferrandis-170` | Con las piezas comunes |
| Del 176 al 190 | `ferrandis-186` | Con las piezas comunes |

Vistas: `node scripts/acabado/foto.mjs scripts/acabado/vistas-ferrandis.json 01`.

| Antes | Después |
|---|---|
| ![Villalmar](ferrandis-villalmar-antes.jpg) | ![Villalmar](ferrandis-villalmar-despues.jpg) |
| ![Patio del 140](ferrandis-patio-antes.jpg) | ![Patio del 140](ferrandis-patio-despues.jpg) |
| ![Heladería Angelo](ferrandis-helados-antes.jpg) | ![Heladería Angelo](ferrandis-helados-despues.jpg) |
| ![Terraza de Villalmar, de noche](ferrandis-mesas-antes.jpg) | ![Terraza de Villalmar, de noche](ferrandis-mesas-despues.jpg) |
| ![Tablas y arena](ferrandis-arena-antes.jpg) | ![Tablas y arena](ferrandis-arena-despues.jpg) |
| ![Galería del 124](ferrandis-galeria-124-antes.jpg) | ![Galería del 124](ferrandis-galeria-124-despues.jpg) |
| ![El Palmeral](ferrandis-palmeral-antes.jpg) | ![El Palmeral](ferrandis-palmeral-despues.jpg) |
| ![Belumar, al atardecer](ferrandis-belumar-tarde-antes.jpg) | ![Belumar, al atardecer](ferrandis-belumar-tarde-despues.jpg) |

## Tramos del norte y del sur

Vistas `fer-*` de `scripts/acabado/vistas-calles-3.mjs`. El «antes» es la versión anterior con el acabado puesto (`0ff9a3b3`).

| Antes | Después |
|---|---|
| ![Tapias del norte](fer-94-2-antes.jpg) | ![Tapias del norte](fer-94-2-despues.jpg) |
| ![Setos del norte](fer-94-3-antes.jpg) | ![Setos del norte](fer-94-3-despues.jpg) |
| ![Del 94 al 124](fer-110-antes.jpg) | ![Del 94 al 124](fer-110-despues.jpg) |
| ![Llegada al 124](fer-110-2-antes.jpg) | ![Llegada al 124](fer-110-2-despues.jpg) |
| ![El 158](fer-158-antes.jpg) | ![El 158](fer-158-despues.jpg) |
| ![El 170](fer-170-antes.jpg) | ![El 170](fer-170-despues.jpg) |
| ![Trinimar](fer-186-antes.jpg) | ![Trinimar](fer-186-despues.jpg) |
| ![El 170, de noche](fer-noche-170-antes.jpg) | ![El 170, de noche](fer-noche-170-despues.jpg) |

- **Hecho:** aceras, carril bici, bordillos, farolas, tapias y setos, arena sobre el paseo, y unas 1.000 caras en volumen. Tienen interior los locales de los datos: la farmacia del 94, los del 158 al 174 y los del 184 al 188.
- **Estimado:** huecos y colores de las casas sin registro medido, y el comedor acristalado del Trinimar.

## Hecho

- **Suelo:** aceras de loseta gris y granate, bordillos, carril bici gastado, pasos con botones y patios hundidos solados.
- **Paseo y playa:** arena suelta que se amontona en los muros y se mete en las tablas. Palmeras nuevas donde estaban las del juego.
- **Fachadas:** 634 caras en volumen, también las que solo se ven desde la arena.
- **Locales:** interiores y rótulos. En los más anchos se quita el género más menudo para no pasar del coste. Villalmar, Belumar, Boca Pez y el Pingüin's tienen toldos, muretes y vallas propios.
- **Noche:** farolas nuevas y bombillas en las terrazas de Villalmar y Belumar.

## Estimado

- Ancho y sitio de ventanas y terrazas en las casas sin registro medido, y sus colores exactos.
- Medidas de toldos, muretes, vallas y rótulos.
- Dibujo de la acera, desgaste, especie de las palmeras y bombillas de las terrazas.
- La valla de obra del 135 es la que había en noviembre de 2024.

## Pendiente

- **124 y 152:** escaleras, barandillas y toldos siguen siendo los del juego. También los muros de piedra de las villas.
- **Paradas de bus, pinos y grúa:** siguen siendo los de siempre.
- **Escalera del patio del 140:** en el móvil parpadean los peldaños. Ya pasaba antes.
- **Una villa de playa (X −177, Z 1819):** se queda con su aspecto anterior, porque su porche se pisaba con el nuevo.
- **Rendimiento:** medir con el ordenador libre. Con otros agentes trabajando, el cuadro tarda entre un 10 y un 28 % más que sin acabado, y dibuja menos triángulos.

## Archivos comunes tocados

- **Calles y piloto:** `calles/indice.js`, `piloto/salida.js`, `piloto/horas.js` y `propio.js`, que es nuevo.
- **Fachadas:** `fachada/tramo.js`. La memoria se reparte de otra forma y sigue por debajo de 15 MB.
- **Locales:** `locales/fichas.js`, `bajo.js`, `taller.js`, `indice.js` y `ranuras.js`, que es nuevo. El mapa de letras (`letras.js` y `piloto/recorte.js`) lleva el arreglo de Avinguda de Castelló: se llenaba y faltaban rótulos.
- **Suelo y gente:** `suelo/mobiliario.js` y `gente/indice.js`.
- **Guía y guion:** `anadir-una-calle.md` y `scripts/acabado/mar.mjs`, que busca las caras que se ven desde la arena.

## Pruebas

- `npm run rapida`, sobre el código final: 422 correctas, y el juego arranca y se mueve en bici, a pie y en coche.
- `test/nord.test.mjs` no se ha pasado, porque no cambian cierres ni huellas. Queda para `npm run check`.
