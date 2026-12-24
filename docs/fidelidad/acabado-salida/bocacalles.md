# Bocacalles de l'Avinguda de Castelló

Con el acabado de la avenida, los primeros 40 a 70 m de once calles, sin salto al girar. El «antes» es la versión anterior con el acabado puesto (`0ff9a3b3`).

| Lado | Calles |
|---|---|
| Hacia el mar | Sequiota, Mestre Segarra, Colón, Guitarrista Tárrega, Isaac Albéniz |
| Hacia la montaña | Sangüesa, Mestre Cubells, Desert, Il·lustració, Pere el Cerimoniós, Jutge Manuel Gual |

| Antes | Después |
|---|---|
| ![Sequiota](boca-sequiota-antes.jpg) | ![Sequiota](boca-sequiota-despues.jpg) |
| ![Colón, Casa Juan](local-juan-antes.jpg) | ![Colón, Casa Juan](local-juan-despues.jpg) |
| ![Tárrega](local-tarrega-antes.jpg) | ![Tárrega](local-tarrega-despues.jpg) |
| ![Sangüesa](boca-sanguesa-antes.jpg) | ![Sangüesa](boca-sanguesa-despues.jpg) |
| ![Il·lustració](boca-ilustracio-antes.jpg) | ![Il·lustració](boca-ilustracio-despues.jpg) |
| ![Pere, Correus](local-correos-antes.jpg) | ![Pere, Correus](local-correos-despues.jpg) |
| ![Manuel Gual](boca-gual-antes.jpg) | ![Manuel Gual](boca-gual-despues.jpg) |
| ![Desert, de noche](noche-desert-antes.jpg) | ![Desert, de noche](noche-desert-despues.jpg) |

Las vistas están en `scripts/acabado/vistas-calles-3.mjs` (`boca-*`, `local-*`, `noche-*`).

## Hecho

- **Fachadas** en volumen, con lo medido en el registro del juego.
- **Locales** con interior. Son los que ya están en los datos; no hay ninguno nuevo.
- **Suelo:** asfalto, bordillo y acera que casan con la avenida. Tres bandas rojas ya no pisan la calzada en Sangüesa, Il·lustració y Pere.
- **Interiores:** las academias y las clínicas veterinarias ya no salen con estanterías de tienda, en ninguna calle.
- **Una ficha común** ([`bocas/boca.js`](../../../src/acabado/calles/bocas/boca.js)): añadir otra bocacalle son unas pocas líneas.

## Estimado

- Los faroles de pared de Tárrega, Sangüesa, Cubells y Desert: los datos no traen farolas en ese tramo.
- Las caras sin registro: laterales, traseras y medianeras.

## Pendiente

- Portales, garajes y viviendas entre locales conservan el dibujo del juego. El acabado de locales les pondría el interior del comercio de al lado.
- El resto de cada calle, más allá de la primera manzana.
- **Coste en ordenador:** sin lista `vista.js`, Colón cuesta 1,3 ms más por cuadro que la versión anterior e Il·lustració, de 1,9 a 3,1. Con una lista de prueba, Colón baja de lo que costaba e Il·lustració queda en 1,0 a 1,9 más. En el perfil móvil no se nota.
