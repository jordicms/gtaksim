# Heliòpolis centro y El Palmerar

[Comparador](comparar.html) · [Calles](../../viario/f2/README.md) · [Avance](avance.json)

22 casillas de 180 m: X de −7 a 4, Z de 15 a 17. Se hacen en cuatro grupos, del mar hacia dentro.

| Grupo | Casillas | Estado |
|---|---|---|
| 1. Ribalta, Apòstol, Delicias y Xert | 0,15 · 0,16 · 1,16 · 0,17 · 1,17 · −1,15 | [Hecho](g1.md) |
| 2. Benlliure, Fleming, El Palmeral y Mohíno | −1,16 · −1,17 · −2,15 · −2,16 · −2,17 | [Hecho](g2.md) |
| 3. Florida, l'Alcora, Traiguera y la Vilanova | −3 y −4, Z de 15 a 17 | [Hecho](g3.md) |
| 4. La Gran Avinguda, Santa Elena, el Lledó y els Ports | −5,15 · −5,16 · −6,15 · −6,16 · −7,16 | [Hecho](g4.md) |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasF/centro/` usa el lenguaje del casco. `f1.js` a `f4.js` describen cada finca con las recetas de `taller.js`, `bloque`, `villa` e `hilera`, que reparten solas cuerpo, terrazas, casetón, porches y cocheras. `plano.js` sale de `node scripts/parcelas-c/plano.mjs scripts/parcelas-f-centro/zona.mjs`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `node scripts/parcelas-f-centro/lindes.mjs` mide por dónde pasa y coloca las puertas.
- **Imágenes.** Antes es `e8bb2692`. [camaras.json](camaras.json) guarda cada cámara, con la altura contada desde el suelo. `node scripts/parcelas-f-centro/camaras.mjs <salida>` las repite.
- **Fuentes.** Catastro (planos, alturas y foto de fachada), ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.

## Hecho a mano antes, y conservado

- Las nueve casas de Ramón y Cajal (finca 3854) siguen con el diseño, los porches y las rampas de `src/porchRows.js`. No llevan ficha en `f2.js` ni en `vallas.js`.
- El jardín del 206 de Ferrandis Salvador mantiene su paso entre las dos celosías.
- 103 cubiertas deducidas por color dejan su sitio a la medida: sus filas salen de `data/cumbreras.json`.
