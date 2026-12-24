# Heliòpolis sur y la Ratlla

[Comparador](comparar.html) · [Calles](../../viario/f3/README.md) · [Avance](avance.json)

57 casillas de 180 m: X de −7 a 4, Z de 18 a 24. Se hacen por grupos, empezando por la franja del mar.

| Grupo | Casillas | Estado |
|---|---|---|
| 1. De Mohíno a Rafael Balaguer | 1,18 · 2,18 · 1,19 · 2,19 · 2,20 · 3,20 · 3,21 · 4,21 | [Hecho](g1.md) |
| 2. De Rafael Balaguer a la Ratlla | 2,22 · 3,22 · 4,22 · 2,23 · 3,23 · 4,23 | [Hecho](g2.md) |
| 3. De Mohíno a Pintor Porcar, hacia dentro | −1,18 · 0,18 · 0,19 | [Hecho](g3.md) |
| 4. Alrededor de Sant Joan de Moró | −2,18 · −1,19 · −2,19 | [Hecho](g4.md) |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasF/sur/` usa el lenguaje del casco y las recetas de Heliòpolis centro (`taller.js`). Cada grupo tiene su archivo, `g1.js`… `plano.js` sale de `node scripts/parcelas-c/plano.mjs scripts/parcelas-f-sur/zona.mjs`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `node scripts/parcelas-f-sur/lindes.mjs` mide por dónde pasa y coloca las puertas.
- **Imágenes.** Antes es `e7c2c81e`. [camaras.json](camaras.json) guarda cada cámara, con la altura contada desde el suelo. `node scripts/parcelas-f-sur/camaras.mjs <salida>` las repite.
- **Fuentes.** Catastro (planos, alturas y foto de fachada de 2017), ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.

## Hecho a mano antes, y conservado

- Todo el frente del paseo de Ferrandis Salvador: vallas, puertas, aceras y pasos de `heliopolis.js`, `bassot.js` y `ratlla.js`. Ninguna finca repite ahí su cierre.
- Los bajos comerciales con su rótulo.
- Las catorce casas de José Serrano, las 24 de Antonio Machado y las siete de Riu Millars (3522 a 3528) que ya tenían su diseño.
