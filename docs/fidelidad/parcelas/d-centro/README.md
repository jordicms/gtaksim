# Benicàssim a pie de calle · D, centro y Frares

[Comparador](comparar.html) · [Fuentes](fuentes.md) · [Notas para viario](viario.md)

Doce casillas: X de −5 a 0 en Z 3, X de −9 a −6 en Z 4, y X −9 y −8 en Z 5.

| Casilla | Ficha | Empieza por | Parejas |
|---|---|---|---:|
| −1,3 | [Ferrandis Salvador, primera línea](d13.md) | [Ferrandis 53](comparar.html#13-ferrandis-53) | 6 |
| −2,3 | [Argentina, Castell de Miravet y Ferrandis](d23.md) | [Argentina 13](comparar.html#23-argentina-13) | 8 |
| −3,3 | [Jaume I, Joanot Martorell y Romerets](d33.md) | [Torres de Jaume I](comparar.html#33-torres-jaume) | 8 |
| −4,3 | [Romerets, Alcalà del Júcar y Nou d’Octubre](d43.md) | [Nou d’Octubre 17](comparar.html#43-octubre-17) | 8 |
| −5,3 | [Martos y Ferrocarril](d53.md) | [Joanot Martorell con Martos](comparar.html#53-joanot-5111) | 3 |
| −6,4 | La nave de Caravanes Tauro. El frente ya estaba hecho. Se rehacen las otras caras, que tenían ventanas de vivienda. | [Desde el campo](comparar.html#64-nacional) | 1 y vista |
| −7,4 | Los karts del Mas dels Frares ya estaban hechos a mano y se conservan. | [Karts](comparar.html#74-karts) | vista |
| −8,4 | Campo y pista de karts. Sin edificios por hacer. | [Frares y Tossalet](comparar.html#84-frares-tossalet) | vista |
| −9,4 | Campo junto a la autopista. Sin edificios. | [Campo](comparar.html#94-camp) | vista |
| −8,5 | Una caseta de hormigón de 8 m². Pasa de casa con ventanas a cubo ciego. La pintada real no se copia. | [Caseta](comparar.html#85-tossalet) | 1 |
| −9,5 | Campo. Sin edificios. | [Campo](comparar.html#95-camp) | vista |
| 0,3 | Playa y mar. Sin edificios. | [Orilla](comparar.html#03-mar) | vista |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasD/centro/` tiene un archivo por calle o grupo. Usa el compositor del casco a través de `obra.js`, que añade la visera plana y la cochera abierta. `plano.js` sale de `node scripts/parcelas-d/plano.mjs centro`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `node scripts/parcelas-d/lindes.mjs centro` mide por dónde pasa, qué valla genérica sustituye y dónde cabe cada puerta. Son 53 fincas y 96 puertas.
- **Ferrandis Salvador.** El juego deducía una valla por tramo entre Z 529 y Z 724. `avenida.js` la retira donde ya hay un cierre medido.
- **Límites.** Una finca que cruza a otra zona la hace quien tiene la mayor parte. Aquí entran enteras las CP 5279 y 5666.

## Cómo mirar las parejas

**Antes** es `d4cfda03`. **Después** es esta rama. Las dos usan la misma cámara, en Alta. Eco se ha mirado en doce vistas y no se archiva. Las posiciones están en [camaras.json](camaras.json).

```bash
BRISA_PUNTOS=$PWD/docs/fidelidad/parcelas/d-centro/camaras.json BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

## Pruebas

`node --test test/parcelas-d-centro.test.mjs` comprueba que cada fachada caiga en su edificio, que ningún cierre atraviese una casa, que se llegue a pie a todas las puertas, que los muros dejen un coche y un metro a cada lado, que en Ferrandis no haya dos vallas y que el albergue siga abierto.
