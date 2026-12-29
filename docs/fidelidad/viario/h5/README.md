# Viario H5 · Montornés, franja central

[Edificios y cierres](../../parcelas/h-centro/README.md) · Antes y después

H5 cose los dos lados de Montornés: X −16, Z 13 a 19, y X −20 a −17, Z 13 a 15. Son 43 vías y 4,8 km.

| Zona | Qué hay ahora |
|---|---|
| Carrasca, Geranis, Pins, Eucaliptus, Margallons, Adelfas, Garroferes, Margarides | Calles del pinar, con su ancho entre tapias y dos aceras estrechas. |
| Esparreguera, Coscoll, Bosc, Àlbers, Sureres | Igual. La cuesta de les Sureres baja llana de lado a lado. |
| Riu Guadiana, Riu Sénia y Riu Jabalón | Asfalto y dos aceras. |
| Riu Tajo, Riu Miño y Riu Duero | Igual, con la acera de Tajo a su ancho en los dos lotes. |
| Carrasca y Sureres | Carrasca, sin acera a la izquierda al principio y con borde de tierra a la derecha al final. Las dos, con su raya de borde. |
| Avenidas de la Pobla y de la Parreta | Siguen con la sección de la Parreta este. |
| Mimosas y Melodia | Un solo eje con el lado oeste. Ya no se estrechan en X −2880. |
| Ample, Terrerola, Riu Ebre, Riu Tajo y la Parreta | Tenían el ancho del mapa. Ahora llevan calzada y aceras medidas. En Riu Ebre los coches aparcados quedan en la calzada, y las farolas de Ebre y Terrerola, contra la tapia. |

**Ladera.** Las calles nuevas entran en `src/viario/h2/rasante.js`, en la misma red que el lado oeste, para que los cruces casen.

**Eje.** `node scripts/viario-h2/linderos.mjs h5` lo centra entre las fincas y mide el bordillo.

## Estimado

- Anchos, con ±0,3 m, y farolas cada 30 m.
- El corte de la ladera. El relieve del juego no trae los muros de contención.
- Los accesos particulares, de 3 a 4 m.
- El sitio de los coches que tapaban una puerta, corridos unos metros.

## Comprobado

`node --test test/viario-h5.test.mjs test/viario-h2.test.mjs test/viario-h1.test.mjs test/viario-continuidad.test.mjs`: anchos, eje, paso de coches y a pie, pendientes, calzada llana y la misma sección a los dos lados de cada límite.
