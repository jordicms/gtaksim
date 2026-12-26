# Acabado ligero de las urbanizaciones

[Comparador](comparar.html). Antes: `?ligero=no`. Después: esta entrega. Zona: Heliòpolis, X −1200 a 850 y Z 1700 a 4450.

## Hecho

**1. Prueba** (X −300 a 0, Z 2850 a 3150)
- Las casas medidas con fotos usan las mismas piezas que las calles hechas: huecos hundidos con marco y persiana, aleros, barandillas y materiales con relieve.
- Las tapias llevan enfoscado, y la acera, el bordillo y la calzada, el suelo nuevo. De noche, la luz de siempre.
- Sale solo de las medidas que ya había. No hay ficha por calle.

**2. Ajuste del coste**
- Las fachadas llegan menos lejos que en una calle hecha: un metro cuenta como 1,5 en el ordenador y 1,2 en el móvil.
- Los árboles y las aves se quedan como estaban. Cambiarlos costaba más que las fachadas.
- Las casas de cada sector se preparan a ratos, para que no haya un tirón al llegar.

**3. Toda Heliòpolis**
- 27.864 caras a la vista, en 54 cuadros de 250 m.
- Donde ya hay una calle de Ferrandis con ficha, manda ella.
- Donde los datos no traen acera, no se inventa: la tierra llega hasta el asfalto.

| Dibujo antiguo | Acabado ligero | Acabado completo (Ferrandis) |
|---|---|---|
| ![](vistas/p-ribalta-0.jpg) | ![](vistas/p-ribalta-1.jpg) | ![](vistas/completo-ferrandis.jpg) |

## Coste

- **Móvil, tiempo de procesador:** +0,22 ms de media en cinco sitios. La misma medida entre dos páginas iguales da +0,27, así que no se distingue del error. Tope: 0,3 ms. Medido en un Mac muy cargado, no en un teléfono.
- **Móvil, órdenes de dibujo:** entre 2 menos y 9 más, sobre 125 a 243.
- **Móvil, memoria:** no pasa de los 5,7 MB reservados. En el 5 % de los puntos no cabe todo y lo más lejano sigue con el dibujo antiguo.
- **Ordenador, tiempo por cuadro:** entre −0,7 y +1,1 ms en cuatro sitios, medido antes de quitar los árboles. Tope: 1 ms. Falta repetirlo.
- **Tamaño del juego:** 0,4 MB más.

## Estimado

- Una casa baja con una cara sin medir la lleva lisa, con el color de la casa y sin ventanas.
- Un bloque de tres plantas o más con caras sin medir las conserva con el dibujo antiguo. Lisas parecían un muro ciego.
- Las manchas y grietas del suelo y de las tapias.

## Pendiente

- Montornés, La Parreta, El Refugi, La Bartola, Montemolino y Termalisme.
- Medir en un teléfono de verdad.

Para añadir otra urbanización: su rectángulo en `src/acabado/ligero/lugares.js`, su línea en `datos/indice.js` y `node scripts/ligero/caras.mjs <id>`.
