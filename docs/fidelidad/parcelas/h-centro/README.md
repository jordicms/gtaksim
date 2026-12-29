# Montornés, franja central

Comparador · [Calles](../../viario/h5/README.md)

Casillas X −16, Z 13 a 19, y X −20 a −17, Z 13 a 15: 200 fincas y 942 cuerpos en catorce casillas.

## Hecho en toda la zona

- **Fachadas.** Cada casa con el color, la teja, los huecos y las terrazas de su foto.
- **Cierres.** 197 fincas con su muro, reja, seto o malla y su puerta.
- **Ladera.** Cada cuerpo se apoya en su punto del terreno.
- **Visita.** «El seto de Esparreguera» se mira ahora 70 cm más hacia la calle: su sitio lo ocupa la tapia medida.
- **Se conserva** lo de las zonas vecinas y lo hecho a mano.
- **Fincas partidas.** Entran las que asomaban a Montornés oeste (1767, 1815, 1820, 2188, 2311, 2359 y 2362) y la casa de la 2733.

## El pinar: −16,13 a −16,15 · −17 y −18, Z 14 y 15 · −18,13 · −19,14 · −19,15

135 fincas: Carrasca, Geranis, Pins, Margallons, Bosc, Esparreguera y Riu Jabalón. Parejas n-01 a n-08.

## Entre las avenidas: −16,16 a −16,19

65 fincas: la Pobla, Riu Tajo, Riu Miño, Riu Duero, Mimosas y Melodia. Parejas s-01 y s-03 a s-08.

## Estimado

- La fachada de las fincas 2379, 2389, 2494 y 2515, sin foto útil, y las casetas de la 1773 y la 2432.
- Las caras que no salen en la foto, el sitio exacto de cada puerta y los cierres con `E` en `vallas.js`. Los de `V` en `src/parcelasH/vistaCalle.js` se han visto después desde la calle.
- La altura de apoyo de cada cuerpo, con el terreno del juego, que no trae los bancales.

## Pendiente

- Los muros de contención, las escaleras exteriores y los pinos de los jardines.
- La 2726, de la Parreta este, queda con 3 m de esquina sin muro.
- Tres fincas van sin cierre: la 70 no lo tiene, la 2527 es un transformador y en la 248 la linde cae dentro del camino.

## Cómo se repite

1. `node scripts/parcelas-h-montornes/lindes.mjs centro` rehace los cierres.
2. `npm run familias`, `node scripts/viario-h2/medianeras.mjs` y `node scripts/rellanos.mjs`.
3. `node scripts/parcelas-h-montornes/apoyos.mjs centro`, si cambia el terreno.
4. `node scripts/parcelas-g/camaras.mjs <salida> docs/fidelidad/parcelas/h-centro/camaras.json` repite las imágenes.

Prueba: `node --test test/parcelas-h-centro.test.mjs`. Antes es `bdc66b44`. Fuentes: Catastro, ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.
