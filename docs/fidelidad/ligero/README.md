# Acabado ligero de las urbanizaciones

[Comparador](comparar.html). Antes: `?ligero=no`. Después: esta entrega. Zonas: Heliòpolis, Montornés y La Parreta, El Refugi, La Bartola, Montemolino y Termalisme. Sus límites están en `src/acabado/ligero/lugares.js`.

## Hecho

**1. Prueba** (X −300 a 0, Z 2850 a 3150)
- Las casas medidas con fotos usan las mismas piezas que las calles hechas: huecos hundidos con marco y persiana, aleros, barandillas y materiales con relieve.
- Las tapias llevan enfoscado, y la acera, el bordillo y la calzada, el suelo nuevo. De noche, la luz de siempre.
- Sale solo de las medidas que ya había. No hay ficha por calle.

**2. Ajuste del coste**
- Las fachadas llegan menos lejos que en una calle hecha: en el ordenador se levantan a 120 m en vez de a 240, y en el móvil a 58 en vez de a 70.
- Los árboles y las aves se quedan como estaban. Cambiarlos costaba más que las fachadas.
- Las casas de cada sector se preparan a ratos, para que no haya un tirón al llegar.

**3. Toda Heliòpolis**
- 26.753 caras a la vista, en 54 cuadros de 250 m.
- Donde ya hay una calle de Ferrandis con ficha, manda ella.
- Donde los datos no traen acera, no se inventa: la tierra llega hasta el asfalto.

**4. Las demás urbanizaciones**

| Zona | Caras a la vista |
|---|---|
| Montornés y La Parreta | 11.371 |
| El Refugi | 1.698 |
| Montemolino | 1.204 |
| La Bartola | 248 |
| Termalisme | 128 |

- Donde una calle tiene ficha propia, como el Castell de Montornés, manda ella.
- Las viviendas grandes 7072, 5621, 6645 y 4095 entran en Montornés. La 3381 está a 149 m de la calle y conserva el dibujo antiguo.

**Corregido al ver las fotos, también en Heliòpolis**
- Las rejas medidas delante de una persiana echada: unas 5.000 que no salían.
- El color de los zócalos de piedra, que salían casi blancos.
- Las rayas claras entre las hojas de las contraventanas.

| Dibujo antiguo | Acabado ligero | Acabado completo (Ferrandis) |
|---|---|---|
| ![](vistas/p-ribalta-0.jpg) | ![](vistas/p-ribalta-1.jpg) | ![](vistas/completo-ferrandis.jpg) |

## Coste

Tiempo por cuadro en el hilo del juego, con y sin lo ligero. Medido en un Mac con carga, no en un teléfono, y sin contar la tarjeta gráfica.

| | Medido | Tope |
|---|---|---|
| Móvil, Heliòpolis (dos sitios) y Montornés | +0,21 ms de media, con un error de ±0,08 | 0,3 ms |
| Ordenador, oeste de Heliòpolis | +0,71 ms de media en ocho vueltas; la central, +0,15 | 1 ms |
| Ordenador, Montornés | +0,53 ms de media en ocho vueltas; la central, +0,48 | 1 ms |
| Móvil, memoria de fachadas en Montornés | cabe todo: 2,3 MB en el peor punto | 5,7 MB |
| Ordenador, memoria de fachadas en Montornés | cabe todo: 10,4 MB en el peor punto | 15 MB |

- La medida de ordenador baila mucho, ±0,6 ms, porque el Mac estaba cargado: apunta por debajo del tope, pero no lo demuestra. Conviene repetirla con el Mac libre.
- En móvil, el suelo nuevo no cuesta nada que se pueda medir: lo que cuesta son las fachadas.
- En móvil, hasta 10 órdenes de dibujo más, sobre 127 a 354.
- Se repite con `node scripts/ligero/cpu.mjs <movil|pc>` y `node scripts/acabado/reserva.mjs montornes-1`.

## Estimado

- Las casas sin ninguna medida no cambian: siguen enteras con el dibujo antiguo, con sus ventanas supuestas de antes.
- Las manchas y grietas del suelo y de las tapias.

## Pendiente

- Medir en un teléfono de verdad.

Para añadir otra urbanización: su rectángulo en `src/acabado/ligero/lugares.js`, su línea en `datos/indice.js` y `node scripts/ligero/caras.mjs <id>`.
