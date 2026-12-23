# B1 · Santa Àgueda, la Font Tallada y el Molinàs

[Parejas](comparar.html) · [Fuentes](fuentes.md) · [Umbrales](umbrales.csv) · [Accesos para viario](viario.md)

Ocho casillas al oeste del casco. BU es el índice de una parte edificada y CP el de una parcela. La base es `b5140c63`. Las fotos de fachada de Catastro no llevan fecha. La ortofoto es PNOA (CC BY 4.0 scne.es).

## −8,−1 y −9,−1 · Muntaner, Cuarter, Teresa Tárrega y Gerardo Vallejo

**Hecho.** Las tres hileras de CP 5264: cuerpo blanco de tres plantas, ala baja con terraza, paños tostados y un portillo por casa entre pilares. El cuartel, CP 5438: bloques blancos, zócalo de ladrillo, franjas pardas y muro con chapa gris.

**Observado.** Fachada de las hileras y del cuartel, en Catastro. La ortofoto recoge las hileras todavía en obras.

**Estimado.** El orden de puerta y ventana, igual en todas las casas. Las caras al jardín interior. El portón del cuartel en Cuarter, situado donde queda hueco entre los dos bloques.

**Pendiente.** Los caminos y el jardín común entre hileras. En la ortofoto de julio de 2024 ese espacio estaba en obras, así que no hay de dónde copiarlos.

## −8,−2 y −9,−2 · CEIP Santa Àgueda y Montevideo

**Hecho.** El colegio, CP 5442, deja de ser una masa cerrada de una manzana entera. En su sitio quedan los edificios de verdad: el aulario de tres plantas con ventanas corridas, el gimnasio, el comedor y los porches. Alrededor va una verja blanca. La puerta y el rótulo de la Comba siguen donde estaban. La casa de Montevideo, CP 5656, tiene muro de piedra y celosía.

**Observado.** El aulario y la verja, desde Muntaner. En la ortofoto, el patio y las dos pistas son suelo abierto.

**Estimado.** El reparto de ventanas, los portones secundarios de la verja y las caras interiores.

**Acabado.** Las dos pistas ya tienen suelo y líneas, y CP 5656 su lona blanca: [acabado de la zona B](../acabado-zona-b/README.md).

## −8,1 · Font Tallada, Font d'Arrufat, Font de la Teula y las naves

**Hecho.** Todas las casas de las tres calles, una por una, con su color, zócalo, rejas, celosías y remates. Las naves de CP 4939 a 4942. El patio con portón de CP 4963.

**Estimado.** Las traseras y algunas medianeras. CP 4961 consta con dos plantas y CP 4973 con una. Se han dibujado una y tres, como en la foto.

**Pendiente.** Las cocheras del frente de Aluminis Soliva conservan el color del local, más cálido que en la foto.

## −8,0 · La granja de Marinus Rich y las casetas del Passeig

**Hecho.** La casa blanca y las naves de teja de CP 599, y las casetas de CP 655 y 656.

**Estimado.** Las naves de la granja solo se ven desde arriba. Sus puertas y ventanas son supuestas.

**Acabado.** CP 655 y 656 ya tienen valla, 0,75 m por detrás de la línea de Catastro, que cae en la calzada: [acabado de la zona B](../acabado-zona-b/README.md).

## −9,0 · La casa del Molinàs

**Hecho.** La única finca edificada, CP 4718: casa amarilla de teja, muro oscuro y seto. En la foto la tapan los árboles y los huecos son estimados.

## −9,1 · La villa de ladrillo

**Hecho.** CP 4869: villa de ladrillo con teja, muro rosa y malla verde. CP 542 es una caseta de transformador y CP 543, los restos de una balsa. El resto es campo.

## Llegadas y callejero

Al ejecutar `npm run calles` cambia una fila de `data/calles.json`, que no se ha tocado aquí. La acompaña su línea de `CALLEJERO.md`. `data/familias.json` sale idéntico.

| Calle | Caras | Metros | A pie, antes → después | Mirada | En coche, antes → después |
|---|---|---|---|---|---|
| La Comba | 27 → 22 | 224 → 141 | −1176,77 / −230,83 → −1287,58 / −242,53 | 1,5234 → 1,3523 | −1191,54 / −228,46 → −1300,03 / −240,75 |

Las cinco caras que faltan eran los lados del solar del colegio, que antes contaban como fachada. `test/streets.test.mjs` ya lleva los recuentos nuevos. Su primera prueba falla hasta que se regenere la fila.

## Archivos

El código está en `src/parcelasB1/` y lo comprueba `test/parcelas-b1.test.mjs`. Fuera de esa carpeta solo cambia `src/civic.js`: `openCourt` reconoce el solar del colegio y sus dos pistas como suelo abierto.
