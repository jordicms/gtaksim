# Benicàssim a pie de calle · D, Ametlers y Cervantes

[Comparador](comparar.html) · [Fuentes](fuentes.md) · [Notas para viario](viario.md)

Seis casillas: X de −5 a 0, Z 4. Cinco tienen edificios.

| Casilla | Ficha | Empieza por | Parejas |
|---|---|---|---:|
| −1,4 | [Ferrandis Salvador, 61 a 73](d14.md) | [Ferrandis 63](comparar.html#14-ferrandis-63) | 6 |
| −3,4 | [Jaume I, Serra de les Santes y Albacete](d34.md) | [Vila-real 24](comparar.html#34-vilareal-24) | 8 |
| −2,4 | [Bloques de Cervantes y Vila-real](d24.md) | [Vila-real 1](comparar.html#24-vilareal-1) | 8 |
| −4,4 | [Cervantes, Ametlers y Quatre Vents](d44.md) | [Cervantes 41 y 43](comparar.html#44-cervantes-41) | 8 |
| −5,4 | [Ametlers 15 y la bolera](d54.md) | [Ametlers 15](comparar.html#54-ametlers-15) | 1 |
| 0,4 | Sin edificios: arena y mar. No se añade nada. | [Orilla](comparar.html#04-orilla) | vista |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasD/ametlers/` usa el mismo lenguaje que el casco. `ferrandis.js`, `bloques.js`, `hileras.js` y `villas.js` describen cada finca. `plano.js` sale de `node scripts/parcelas-c/plano.mjs scripts/parcelas-d-ametlers/zona.mjs`.
- **Bloques exentos.** `taller.js` deja describir cada lado de un edificio por su orientación. También dibuja marquesinas con paso por debajo y las casitas a dos aguas con porche en esquina.
- **Cierres.** `vallas.js` dice cómo es el de cada finca y `node scripts/parcelas-d/lindes.mjs ametlers` mide por dónde pasa. Son 56 fincas y 120 puertas y portones.
- **Lo que ya estaba.** Se conservan las tapias de Ferrandis Salvador, la bolera, El Barko, Rogesmar, Itinerantur, El Rincón de Paco y Bélgica.
- **Límites.** Las fincas que cruzan Z 720 o Z 900 son de quien tiene más suelo. Centro hace 4922, 5007 a 5010, 5017, 5178, 5184, 5278, 5279 y 5662. Sur hace 5040, 5049, 5097, 5098 y 5107.
- **Fincas sin edificios.** 4924, 4925, 5014, 5043, 5052, 5105 y 5109 no tienen volúmenes en el Catastro. No se les ha añadido nada.

## Cómo mirar las parejas

**Antes** es `d4cfda03`. **Después** es esta rama. Las dos usan la misma cámara, en Alta. Eco no se archiva.

Las posiciones están en [camaras.json](camaras.json). Las que llevan `aire` están a unos 3 m sobre la calle, para ver la casa por encima de su cierre: indican la posición y el punto al que miran, con la altura contada desde el suelo. Hay que colocarlas a mano, porque el script de capturas solo va a pie.

```bash
BRISA_PUNTOS=docs/fidelidad/parcelas/d-ametlers/camaras.json BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs 24-vilareal-1
```

## Pruebas

`node --test test/parcelas-d-ametlers.test.mjs` comprueba que cada fachada caiga en su edificio, que los acabados existan, que ningún cierre atraviese una casa y que se llegue a pie a las puertas.
