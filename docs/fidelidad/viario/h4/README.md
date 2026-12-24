# Viario H4 · La Bartola

[Edificios y cierres](../../parcelas/h-bartola/README.md) · [Antes y después](../../parcelas/h-bartola/comparar.html#l-01)

Son veinte caminos de acceso, sin acera ni bordillo, que salen de la carretera del Desert.

| Zona | Qué hay ahora |
|---|---|
| Monasterio | Bajada de asfalto de 5 a 5,6 m hasta el bancal del restaurante, explanada de 9 m, empedrado junto a la verja y pistas del huerto. |
| Casa de ejercicios | Dos caminos de 3,8 y 4,2 m que se separan en los pilares. |
| Centro | Vuelta de asfalto de 4,6 m con farolas bajas y ramal de hormigón al depósito. |
| La Bartola y las albercas | Tierra, de 3 a 4,2 m. |
| Masía | Hormigón, 4 m. |

**Ladera.** Usan el lecho llano de `src/viario/h3/ladera.js`. `src/viario/h4/rampas.js` añade las explanadas de los edificios y nivela dos senderos junto a La Bartola. La bajada termina a la cota que ya tenía el bancal del restaurante.

**Eje.** `node scripts/viario-g/desplaza.mjs h4` lo lleva a donde la ortofoto enseña el camino.

## Estimado

- Anchos, con ±0,4 m, y la separación de las farolas.
- Las pendientes: el relieve no baja de los 50 m. Un tramo corto del empedrado llega al 35 %.

## Pendiente

- La carretera del Desert la lleva `src/desert.js`; el bancal del restaurante, `src/bancales.js`; y el aparcamiento del mirador, `src/summit.js`. No se han tocado.

## Comprobado

`node --test test/viario-h4.test.mjs`: ejes, pendientes, calzada llana y paso libre para un coche.
