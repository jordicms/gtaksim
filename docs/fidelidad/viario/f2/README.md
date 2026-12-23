# Viario F2 · Heliòpolis centro y El Palmerar

[Edificios y vallas](../../parcelas/f-centro/README.md) · [Antes y después](../../parcelas/f-centro/comparar.html#f1-ribalta-norte)

F2 empieza en Z 2700 y sigue hacia dentro desde el paseo. Llega a X −1104, donde empieza el lote de la N-340, y sigue la Avinguda del Ferrocarril hasta X −1130.

| Casillas | Estado | Qué hay ahora |
|---|---|---|
| 0,15 · −1,15 | sección | Ribalta en dos sentidos, con línea discontinua y acera a los dos lados. |
| 0,16 · 1,16 | sección | Apòstol Santiago y Delicias, de un sentido, con coches a un lado. |
| 0,17 · 1,17 | sección | Xert, Fleming, la Pobla Tornesa y Mohíno. |
| −1,16 · −1,17 | sección | Benlliure, Morella, Ramón y Cajal, Forcall, Miguel Servet, Ibn al-Abbar y el Toll. |
| −2,15 · −2,16 · −2,17 | sección | El Palmeral, Mas dels Andreus, les Useres, Sant Joan de Moró, Alquerías del Niño Perdido, Traiguera y los tres Castell (Polpís, Xivert y Castro). |
| −3 y −4, Z de 15 a 17 | sección | Florida, l'Alcora, Viver, Benlloch, la Vilanova, Riu Cérvol, Mohíno y su primera rotonda. |
| −5 y −6, Z 15 y 16 · −7,16 | sección | Gran Avinguda Jaume I, Ferrocarril, Santa Elena, Santa Llúcia, el Lledó, Azuébar, Vilafamés, Riu Uixó, els Ports y la segunda rotonda de Mohíno. |

**Bordillo.** Sale de la distancia medida entre las fincas de cada lado menos la acera, cada 3 m. Así ninguna calle se mete en un jardín. `node scripts/viario-f2/linderos.mjs` rehace esa medida en `src/viario/f2/linderos.js`.

**Carril.** Donde hay coches aparcados, el tráfico y las guías van por el centro del hueco libre.

## Estimado

- Anchos de acera, con ±0,3 m, y sitio de cada farola.
- Qué lado tiene coches cuando la ortofoto queda a la sombra.

## Pendiente

- Las rotondas de la carretera y el enlace con la N-340 son de otra rama.

## Comprobado

`node --test test/viario-f2.test.mjs`: anchos, sentidos, carril libre junto a los aparcados, loseta fuera de la calzada, cebras y pendientes.
