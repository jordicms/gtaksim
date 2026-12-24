# Heliòpolis sur y la Ratlla

[Comparador](comparar.html) · [Calles](../../viario/f3/README.md) · [Avance](avance.json)

57 casillas de 180 m: X de −7 a 4, Z de 18 a 24. Se hacen por grupos, empezando por la franja del mar.

| Grupo | Casillas | Estado |
|---|---|---|
| 1. De Mohíno a Rafael Balaguer | 1,18 · 2,18 · 1,19 · 2,19 · 2,20 · 3,20 · 3,21 · 4,21 | [Hecho](g1.md) |
| 2. De Rafael Balaguer a la Ratlla | 2,22 · 3,22 · 4,22 · 2,23 · 3,23 · 4,23 | [Hecho](g2.md) |
| 3. De Mohíno a Pintor Porcar, hacia dentro | −1,18 · 0,18 · 0,19 | [Hecho](g3.md) |
| 4. Alrededor de Sant Joan de Moró | −2,18 · −1,19 · −2,19 | [Hecho](g4.md) |
| 5. Sarasate, Falla, Granados y Sainz de la Maza | 1,22 | [Hecho](g5.md) |
| 6. Blaumar, Benavente, Miró, Azorín y Pemán | −2,20 · −1,20 · −1,21 · −2,21 | [Hecho](g6.md) |
| 7. A los dos lados del Serradal | 0,20 · 0,21 · 1,21 · 2,21 · −1,22 · 0,22 · −1,23 · 0,23 · 1,23 · 0,24 · 1,24 · 2,24 | [Hecho](g7.md) |
| 8. Masías sueltas | El resto de X −7 a −2 | [Hecho](g8.md) |
| 9. La Ratlla y su rotonda | El límite sur | [Hecho](g9.md) |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasF/sur/` usa el lenguaje del casco y las recetas de Heliòpolis centro (`taller.js`). Cada grupo tiene su archivo, `g1.js`… `plano.js` sale de `node scripts/parcelas-c/plano.mjs scripts/parcelas-f-sur/zona.mjs`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `node scripts/parcelas-f-sur/lindes.mjs` mide por dónde pasa y coloca las puertas. Con `--solo 3002 3963` rehace solo esas fincas.
- **Imágenes.** Antes es `e7c2c81e` en los grupos 1 a 4 y `0ff9a3b3` en los grupos 5 a 9. [camaras.json](camaras.json) guarda cada cámara, con la altura contada desde el suelo. `node scripts/parcelas-f-sur/camaras.mjs <salida>` las repite.
- **Fuentes.** Catastro (planos, alturas y foto de fachada de 2017), ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.

## Hecho a mano antes, y conservado

- Todo el frente del paseo de Ferrandis Salvador: vallas, puertas, aceras y pasos de `heliopolis.js`, `bassot.js` y `ratlla.js`. Ninguna finca repite ahí su cierre.
- Los bajos comerciales con su rótulo.
- Las catorce casas de José Serrano, las 24 de Antonio Machado y las siete de Riu Millars (3522 a 3528) que ya tenían su diseño. También las de Joaquín Turina, Pablo Sarasate y Miguel Delibes. Una prueba vigila que nada las tape.
