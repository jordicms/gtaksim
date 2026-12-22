# Benicàssim a pie de calle · E, sur

[Comparador](comparar.html) · [Fuentes](fuentes.md) · [Notas para viario](viario.md)

Cinco casillas: X de −5 a −1, Z 10. Cuatro tienen edificios.

| Casilla | Ficha | Empieza por | Parejas |
|---|---|---|---:|
| −5,10 | [Vicent Fuentes y Ferrocarril](e510.md) | [La Punta 53](comparar.html#510-punta-53) | 7 |
| −4,10 | [Jaume Roig, Columbretes y Alcalà de Xivert](e410.md) | [Jaume Roig 4](comparar.html#410-roig-4) | 8 |
| −3,10 | [Almenara, Algímia y la Punta](e310.md) | [La Punta 25](comparar.html#310-punta-25) | 8 |
| −2,10 | [La Punta y Ferrandis Salvador](e210.md) | [La Punta 17](comparar.html#210-punta-17) | 8 |
| −1,10 | Sin edificios: arena, palmeras y mar. No se añade nada. | [Playa](comparar.html#110-playa) | vista |

**La calle de las imágenes es la anterior al viario de E.** Los cierres se han medido con las calles nuevas, que ya están en `main` (`bec91ac2`).

## Cómo se ha hecho

- **Fachadas.** `src/parcelasE/sur/` usa el mismo lenguaje que el casco. `bloques.js`, `hileras.js` y `villas.js` describen cada finca. `plano.js` sale de `node scripts/parcelas-c/plano.mjs scripts/parcelas-e-sur/zona.mjs`.
- **Casas exentas.** `src/parcelasD/exentos.js` reúne las piezas que ya usaba Ametlers. Las dos zonas las comparten.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `node scripts/parcelas-e-sur/lindes.mjs` mide por dónde pasa y coloca las puertas dejando sitio a un coche. Son 54 fincas y 135 puertas y portones.
- **Lo que ya estaba.** Se conservan los locales y rótulos del paseo, Boca Pez, el hotel con su recepción, la obra de Ferrandis 135 y la valla de la avenida.
- **Límites.** El reparto es el de `scripts/parcelas-e/zonas.mjs`. No se ha encontrado ningún error en él.
- **Fincas sin edificios.** 4399, 4423, 4441, 4480, 4568, 4613, 4625, 4647 y 4674 no tienen volúmenes en el Catastro. No se les ha añadido nada.

## Cómo mirar las parejas

**Antes** es `8b46582b`. **Después** es esta rama. Las dos usan la misma cámara, en Alta. Eco no se archiva.

[camaras.json](camaras.json) guarda la posición y el punto al que mira cada una, con la altura contada desde el suelo. Están a unos 3 m, para ver la casa por encima de su cierre, y hay que colocarlas a mano.

## Pruebas

`node --test test/parcelas-e-sur.test.mjs` comprueba que cada fachada caiga en su edificio, que los acabados existan, que ningún cierre atraviese una casa, que los muros dejen sitio a un coche y que se llegue a pie a las puertas.
