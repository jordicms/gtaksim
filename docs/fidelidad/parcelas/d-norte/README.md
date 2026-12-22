# Benicàssim a pie de calle · D, norte

[Comparador](comparar.html) · [Fuentes](fuentes.md) · [Notas para viario](viario.md)

Catorce casillas al sur de B4 y B5: X de −9 a 0, Z 2 y 3.

| Casilla | Ficha | Empieza por | Parejas |
|---|---|---|---:|
| −6,2 | [Castelló, Farja, Corts Valencianes y Carles Salvador](d62.md) | [Castelló 13, el chaflán](comparar.html#62-castello-13) | 8 |
| −7,2 | [El convent, Bodolz y Gamma](d72.md) | [El convent, lado sur](comparar.html#72-convent-sud) | 3 |
| −8,2 | [Polígono de Isaac Peral](d82.md) | [La cooperativa](comparar.html#82-cooperativa) | 7 |
| −9,2 | [Campo al oeste del polígono](d92.md) | [Caseta del pozo](comparar.html#92-pou) | 2 |
| −1,2 | [Villas de Ferrandis Salvador y la playa](d12.md) | [Villas Gloria, Mato y Antoñita desde la playa](comparar.html#12-platja-nord) | 6 |
| −2,2 | [Torres de Boniche y el conjunto rojizo](d22.md) | [El conjunto rojizo desde el paseo](comparar.html#22-ladrillo) | 8 |
| −3,2 | [Jaume I, Boniche y Gladiol](d32.md) | [Torres crema de Jaume I](comparar.html#32-jaume-torres) | 8 |
| −4,2 | [Riu Anna, Nou d’Octubre y Romerets](d42.md) | [Riu Anna, casa rojiza](comparar.html#42-riu-anna) | 8 |
| −5,2 | [Martos, Ferrocarril y Guillén](d52.md) | [La esquina de La Masia](comparar.html#52-carbo) | 6 |
| −6,3 | La parte sur del institut, con su malla, y un taller con vivienda (CP 43) estimado con la ortofoto. | [El institut por el sur](comparar.html#63-institut-sud) | 1 |
| −7,3 | Sin edificios: campo. No se añade nada. | [Campo](comparar.html#73-vista) | vista |
| −8,3 | Una caseta y una masía de piedra, cuya finca llega a −8,4. | [La masía](comparar.html#83-masia) | 2 |
| −9,3 | Sin edificios: campo. No se añade nada. | [Campo](comparar.html#93-vista) | vista |
| 0,2 | Sin edificios: arena y mar. No se añade nada. | [La playa](comparar.html#02-vista) | vista |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasD/norte/` tiene un archivo por calle o grupo. Se describen con el mismo sistema que C casco. `plano.js` y `vuelos.js` salen de `scripts/parcelas-d-norte/plano.mjs`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `scripts/parcelas-d-norte/lindes.mjs` mide por dónde pasa, qué valla genérica sustituye y dónde cabe cada puerta. Son 38 fincas y 104 puertas. Si la acera del juego entra en la parcela, el cierre se retira detrás de ella.
- **Límites.** Lo que ya midió B4 junto a Z = 360 no se rehace. Las fincas que pasan de Z = 540 y tienen aquí la mayor parte se hacen enteras. La CP 5286, en Jaume I con Boniche, es de D centro.
- **Hecho a mano antes.** Se conservan los frentes de Gual, el convent, las naves con rótulo, Marabrasa, el acristalado de las torres de Jaume I, los miradores de La Masia, las casas de Cremaller y las tapias de Ferrandis Salvador.

## Cómo mirar las parejas

**Antes** es `d4cfda03`. **Después** es esta rama. Las dos usan la misma cámara, en Alta. Eco se ha mirado en doce vistas y no se archiva.

```bash
BRISA_PUNTOS="$PWD/docs/fidelidad/parcelas/d-norte/camaras.json" BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

## Pruebas

`node --test test/parcelas-d-norte.test.mjs` comprueba que cada fachada caiga en su edificio, que los volados dejen libre la acera, que ningún cierre atraviese una casa ni pise la acera y que se llegue a pie a las puertas.
