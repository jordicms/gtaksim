# Acabado ligero de las urbanizaciones

[Comparador](comparar.html). Antes: `?ligero=no`. Después: esta entrega. Zonas: Heliòpolis, Montornés y La Parreta, El Refugi, La Bartola, Montemolino, Termalisme y las casas de campo del oeste. Sus límites están en `src/acabado/ligero/lugares.js`.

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
- 26.998 caras a la vista, en 54 cuadros de 250 m. Entran las torres y casas que asoman de lejos y las que solo se ven desde un camino.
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

**5. Casas de campo** (X −4800 a −1200, Z −2500 a 4600, fuera de las urbanizaciones)
- 2.896 caras de 399 casas y naves medidas que se ven a menos de 60 m desde una carretera, un camino o una senda.
- Llevan fachada, y suelo nuevo en los 88 cuadros con más casas. Las casas sin medir se quedan como estaban.

**6. Buganvillas**
- 24, donde se distinguen por su color en la ortofoto. Sitio y ancho medidos; el alto es estimado.
- Usan la planta de flor que ya había. Otras cinco se ven en la foto, pero en el juego estorbarían.

**7. Edificios sueltos**
Los 361 de más de 40 m² que seguían sin acabado fuera del casco:

| Qué son | Cuántos | Qué se ha hecho |
|---|---|---|
| Suelo, no edificio (pistas, patios, solares) | 39 | Salen de la cuenta en `ciudad.json` |
| Con modelo propio | 20 | Ya estaban dibujados: salen de la cuenta |
| No se ven desde una calle, un camino, la N-340, el paseo ni la playa | 91 | Se quedan como estaban |
| Medidos y a la vista | 72 | Acabado ligero |
| Sin medir y a la vista | 139 | En 87, la fachada hecha a mano ya tiene relieve y se conserva. Las traseras y costados de relleno, y ocho casas de campo enteras, llevan fachada nueva con acabado ligero |

- Las fachadas nuevas están en `src/parcelasH/resto/`; la lista, en `src/acabado/ligero/sueltos.js`.
- Alturas y contornos, del Catastro. Los huecos de esas traseras, costados y casas de campo son estimados: siguen el número de viviendas y plantas, no una foto.

| | Antes | Después |
|---|---|---|
| Espaldas de la fila del Serradal | ![](vistas/s-serrano-0.jpg) | ![](vistas/s-serrano-1.jpg) |
| Riu Millars | ![](vistas/s-millars-0.jpg) | ![](vistas/s-millars-1.jpg) |
| Pintor Ribera, traseras | ![](vistas/s-ribera2-0.jpg) | ![](vistas/s-ribera2-1.jpg) |
| Casa junto a la carretera, norte | ![](vistas/s-c18-0.jpg) | ![](vistas/s-c18-1.jpg) |
| Casa de campo del norte | ![](vistas/s-c372-0.jpg) | ![](vistas/s-c372-1.jpg) |
| Casa de campo del oeste | ![](vistas/s-c792-0.jpg) | ![](vistas/s-c792-1.jpg) |
| Casa de campo de La Parreta | ![](vistas/s-c952-0.jpg) | ![](vistas/s-c952-1.jpg) |
| Casa de campo de Vila-roig | ![](vistas/s-c1454-0.jpg) | ![](vistas/s-c1454-1.jpg) |

| Heliòpolis | La Parreta |
|---|---|
| ![](vistas/b-heliopolis.jpg) | ![](vistas/b-parreta.jpg) |

**Ventanas de esquina y lamas, en todas las calles con acabado completo**
- Las ventanas que doblan la esquina ya no quedan tapadas por el canto de la fachada.
- Las lamas de 491 huecos llevan un fondo oscuro mate: ya no se ve la pared entre ellas ni reflejan el sol en blanco.

| | Antes | Después |
|---|---|---|
| Santa Àgueda, esquina | ![](vistas/f-agueda-0.jpg) | ![](vistas/f-agueda-1.jpg) |
| Matilde | ![](vistas/f-matilde-0.jpg) | ![](vistas/f-matilde-1.jpg) |
| Corte | ![](vistas/f-corte-0.jpg) | ![](vistas/f-corte-1.jpg) |
| Ferrandis 94 | ![](vistas/f-ferrandis94-0.jpg) | ![](vistas/f-ferrandis94-1.jpg) |

**Ventanas de ladera, en todas las zonas**
- En 950 caras el muro nuevo tapaba ventanas del bajo que bajan con la cuesta. Ya se ven enteras.

| Antes | Después |
|---|---|
| ![](vistas/l-3550-0.jpg) | ![](vistas/l-3550-1.jpg) |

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
