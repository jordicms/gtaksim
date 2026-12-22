# Benicàssim a pie de calle · D, sur

[Comparador](comparar.html) · [Fuentes](fuentes.md) · [Notas para viario](viario.md)

Dieciocho casillas: X de −7 a 0 en Z 5 y toda la fila Z 6. Siete concentran los edificios.

| Casilla | Qué hay | Parejas |
|---|---|---:|
| −1,5 | [Ferrandis Salvador y Frares](c15.md) | 8 |
| −1,6 | [Ferrandis Salvador, de Frares a Vallet Chornet](c16.md) | 8 |
| −2,6 | [Els Terrers, Lluís Vives, Vallet Chornet y el Faro](c26.md) | 8 |
| −2,5 | [Frares, Castell Sufera, Lluís Vives y Sant Pasqual](c25.md) | 8 |
| −3,5 | [Jaume I, Frares, Albacete y Sant Pasqual](c35.md) | 8 |
| −3,6 | [Jaume I, Albacete, els Terrers y Vallet Chornet](c36.md) | 8 |
| −4,5 | [Frares y Quatre Vents](c45.md) | 6 |
| −4,6 | El polideportivo (CP 4809) lleva color, huecos y teja nuevos. El resto son pistas y campo, sin cambios. | [vista](comparar.html#46-ferrocarril) |
| −5,5 | Sin edificios: camino y campo. No se añade nada. | [vista](comparar.html#55-frares) |
| −6,5 | La sala Buddha ya estaba hecha a mano, con interior. Se conserva. | [vista](comparar.html#65-buddha-frente) |
| −7,5 | La gasolinera ya estaba hecha a mano. Se conserva. | [vista](comparar.html#75-gasolinera) |
| 0,5 | Sin edificios: arena y mar. No se añade nada. | [vista](comparar.html#05-orilla) |
| −5,6 | Sin edificios: olivos y campo. No se añade nada. | [vista](comparar.html#56-campo) |
| −6,6 | Aquarama ya estaba hecho a mano. Se conserva. | [vista](comparar.html#66-aquarama) |
| −7,6 | Sin edificios: campo y Nacional. No se añade nada. | [vista](comparar.html#76-campo) |
| −8,6 | Cuatro casetas del Tossalet (CP 868), estimadas con la ortofoto. | [vista](comparar.html#86-tossalet) |
| −9,6 | Sin edificios: campo. No se añade nada. | [vista](comparar.html#96-seixa) |
| 0,6 | Sin edificios: arena y mar. No se añade nada. | [vista](comparar.html#06-orilla) |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasD/sur/` tiene un archivo por zona. Cada finca se describe con los huecos de su fachada y los reparte el compositor del casco. `torres.js` añade las terrazas de los bloques. `plano.js` sale de `scripts/parcelas-d-sur/plano.mjs`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `scripts/parcelas-d-sur/lindes.mjs` mide por dónde pasa, qué valla genérica sustituye y dónde cabe cada puerta. Son 69 fincas y 143 puertas.
- **Ferrandis Salvador.** La avenida dibujaba una tapia supuesta detrás de cada acera. `ferrandis.js` la quita solo donde hay un cierre medido. En las CP 5265, 5266 y 5267 había además cuatro tejados puestos a ojo encima de las casas. Ya no se dibujan: la ortofoto enseña dos azoteas planas y, en la 5266, la teja que lleva ahora.
- **Límites.** Al norte, los CP 5040, 5049, 5097, 5098 y 5107 cruzan Z = 900 y se han hecho aquí enteros.

## Cómo mirar las parejas

**Antes** es `d4cfda03`. **Después** es esta rama. Las dos usan la misma cámara, en Alta. Eco se mira y no se archiva. Las posiciones están en [camaras.json](camaras.json).

```bash
BRISA_PUNTOS=$PWD/docs/fidelidad/parcelas/d-sur/camaras.json BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

## Pruebas

`node --test test/parcelas-d-sur.test.mjs` comprueba que cada fachada caiga en su edificio, que ningún cierre atraviese una casa, que en Ferrandis no quede tapia doble y que se llegue a pie a todas las puertas.
