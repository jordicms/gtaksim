# Montornés y Les Palmes, lado oeste

[Comparador](comparar.html#m-01) · [Calles](../../viario/h2/README.md)

Casillas X −20 a −17, Z 16 a 19: 216 fincas y 1.037 cuerpos en catorce casillas. En −20,18 y −20,19 no hay casas.

## Hecho en toda la zona

- **Fachadas.** Cada casa con el color, la teja, los huecos y las terrazas de su foto.
- **Cierres.** 213 fincas con su muro, reja, seto o malla y su puerta.
- **Ladera.** Cada cuerpo se apoya en su punto del terreno. Con un solo apoyo por finca, 45 cuerpos quedaban al aire y 42 hundidos más de media planta. Ahora, ninguno.
- **Piscinas.** Las de 1828, 2227 y 2310 salían en el mapa como edificios.
- **Se conserva** lo hecho a mano: el club, los arcos de Ample y las casas de Riu Ebre (fincas 1930, 1932, 2036, 2204, 2205, 2214 y 2215).

## Casillas llenas: −17,17 · −18,19 · −18,18 · −18,16

89 fincas. Las casas iguales con cochera de teja de Pi Gros, las de ladrillo de Gavines, las de mampostería del Timonet y las de Riu Sil. [Parejas m-01 a m-08](comparar.html#m-01).

## Lo alto y el norte: −20,16 · −20,17 · −19,16 · −19,17 · −18,17 · −17,16

74 fincas. Andròmeda, con las casas de madera y la de piedra en la cuesta; Ferradura, la vuelta de la Costa de les Perdius y Xúquer. [Parejas m-11 a m-17](comparar.html#m-11).

## El sur: −17,18 · −17,19 · −19,18 · −19,19

53 fincas. Mimosas, Melodia, las once casas de la Quinta (finca 1823), Teuladins y el final del Timonet. [Parejas m-21 a m-28](comparar.html#m-21).

## Estimado

- La fachada de las fincas 1951, 2034, 2073, 2180, 2183 y 2308, sin foto útil, y la de la 1823, cuya foto solo enseña el muro.
- Las caras que no salen en la foto, el sitio exacto de cada puerta y los cierres con `E` en `vallas.js`.
- La altura de apoyo de cada cuerpo, con el terreno del juego, que no trae los bancales.
- La altura del transformador de la finca 2294.

## Pendiente

- Las fincas 1767, 1815, 1820, 2188, 2311, 2359 y 2362 asoman a la zona, pero su casa está en X −16 o Z 15. Están hechas en la [franja central](../h-centro/README.md).
- Los muros de contención, las escaleras exteriores y los pinos de los jardines.
- A la finca 1894 solo le cabe el portón.

## Cómo se repite

1. `node scripts/parcelas-h-montornes/lindes.mjs` rehace los cierres.
2. `npm run familias`, `node scripts/viario-h2/medianeras.mjs` y `node scripts/rellanos.mjs`.
3. `node scripts/parcelas-h-montornes/apoyos.mjs`, si cambia el terreno.
4. `node scripts/parcelas-g/camaras.mjs <salida> docs/fidelidad/parcelas/h-montornes/camaras.json` repite las imágenes.

Prueba: `node --test test/parcelas-h-montornes.test.mjs`. Antes es `bfff037e`. Fuentes: Catastro, ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.
