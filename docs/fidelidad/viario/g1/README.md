# Viario G1 · Montemolino

[Edificios y vallas](../../parcelas/g-montemolino/README.md) · [Antes y después](../../parcelas/g-montemolino/comparar.html#m-01)

G1 va de X −1980 a −1620 y de Z 0 a 720. En el límite iguala la sección de D1, que hizo el puente y la cebra.

| Zona | Qué hay ahora |
|---|---|
| Avenida de Montemolino | Asfalto de 5,2 a 5,8 m de tapia a tapia, con un escalón de hormigón a cada lado, y 18 filas de coches donde los enseña la ortofoto. |
| Alfons XIII y su ramal | 5 m de asfalto y aceras de 0,4 m. |
| Molinàs | 5,2 m y aceras estrechas. Acaba dos metros antes de la caseta del transformador. |
| Vuelta del oeste | Explanada de asfalto abierta hacia el monte. |
| Carretera del Desert | Rotonda con césped y dos palmeras, mediana con adelfas, isleta pintada y sus ramales. |

**Eje.** El del mapa iba descentrado. `node scripts/viario-g/linderos.mjs g1` lo recentra entre las fincas y mide el bordillo.

## Estimado

- Anchos, con ±0,5 m, y el eje entre Z 245 y 290, donde el Catastro no coincide con los muros.
- Farolas cada 27 m, salvo en la recta de Alfons XIII, donde se han contado.

## Pendiente

- El camino que sigue hacia el este entre Z 89 y 360, a partir de X −1620, queda fuera de la zona y no lo lleva ningún lote.

## Comprobado

`node --test test/viario-g1.test.mjs`: anchos, eje, carril libre junto a los aparcados, resalto, rotonda, pendientes y empalme con D1.
