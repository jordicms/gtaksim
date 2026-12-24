# Heliòpolis norte

[Comparador](comparar.html) · [Calles](../../viario/f1/README.md) · [Avance](avance.json)

25 casillas de 180 m: X de −7 a −1, Z de 11 a 14. Se hacen en cuatro grupos, del mar hacia dentro.

| Grupo | Casillas | Estado |
|---|---|---|
| 1. El frente de mar y Mas dels Andreus | −1,11 · −1,12 · −1,13 · −1,14 · −2,13 · −2,14 | [Hecho](g1.md) |
| 2. Columbretes, la Sénia y Florida | −2,11 · −2,12 · −3, Z de 11 a 14 | [Hecho](g2.md) |
| 3. L'Albors, Borriol y Culla | −4, Z de 11 a 14 · −5,13 · −5,14 | [Hecho](g3.md) |
| 4. La Gran Avinguda, Pou dels Andreus y Ferrocarril | −5,11 · −5,12 · −6, Z de 12 a 14 · −7,12 · −7,13 | [Hecho](g4.md) |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasF/norte/` usa el lenguaje del casco. `g1.js` a `g4.js` describen cada finca con las recetas de `taller.js`: `bloque`, `villa` e `hilera`. `plano.js` sale de `node scripts/parcelas-c/plano.mjs scripts/parcelas-f-norte/zona.mjs`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `node scripts/parcelas-f-norte/lindes.mjs` mide por dónde pasa y coloca las puertas.
- **Imágenes.** Antes es `e7c2c81e`. [camaras.json](camaras.json) guarda cada cámara, con la altura contada desde el suelo. `node scripts/parcelas-f-norte/camaras.mjs <salida>` las repite.
- **Fuentes.** Catastro (planos, alturas y foto de fachada), ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.

## Hecho a mano antes, y conservado

- Les Salines, el camping de Ribalta, el Eurosol, el hotel y los soportales siguen con su propio modelo.
- También 95 volúmenes de Tele y Salva (4246), Azulmar (4309), Lúcuma (4355), Montemar (4506), Agemar (3918), La Cabaña (4136), las seis casas del Ferrocarril (4152), las hileras de Salines (3933 y 3947) y los campings Florida (4290), Gran Avenida (4224) y Mas dels Andreus (4019). `aMano`, en `taller.js`, los deja fuera.
- Sus muros también: en Dinamedia, Agemar, Salines, el camping Gran Avenida y Ferrocarril 125 a 135 el cierre nuevo solo cubre lo que faltaba.
- La valla de la avenida de Ferrandis Salvador es la de `terrers.js`: no se repite.
