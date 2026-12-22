# Benicàssim a pie de calle · C, casco y Almadrava

[Comparador](comparar.html) · [Fuentes](fuentes.md) · [Notas para viario](viario.md)

Catorce casillas al norte de lo ya hecho: X de −6 a 0, Z −3 y −4. Doce tienen edificios.

| Casilla | Ficha | Empieza por | Parejas |
|---|---|---|---:|
| −6,−3 | [Pérez Bayer, Santa Àgueda y Sant Tomàs](c63.md) | [Pérez Bayer, acera par](comparar.html#63-bayer-pares) | 8 |
| −5,−3 | [Pérez Bayer junto al Clot y adosados de Violant](c53.md) | [Adosados de Violant desde el 56](comparar.html#53-violant-56) | 7 |
| −4,−3 | [Carta Pobla y Violant](c43.md) | [Carta Pobla 14](comparar.html#43-pobla-14) | 7 |
| −3,−3 | [Jaume I, Font Pollosa y Violant](c33.md) | [Font Pollosa 1](comparar.html#33-pollosa-1) | 6 |
| −2,−3 | [Les Agulles, l’Ullat Salat y Violant](c23.md) | [Les Agulles 5](comparar.html#23-agulles-5) | 6 |
| −1,−3 | [Bernat Artola 13 a 22 y la Corte](c13.md) | [El paseo ante la torre del 18](comparar.html#13-artola-18) | 7 |
| −6,−4 | [Sant Antoni, Moscatell y Santa Rita](c64.md) | [Sant Antoni 16](comparar.html#64-antoni-16) | 8 |
| −5,−4 | [L’Albereda, Barcelona y Carta Pobla](c54.md) | [L’Albereda 1](comparar.html#54-albereda-1) | 6 |
| −4,−4 | [Albocàsser, la Balma y Carles Sarthou](c44.md) | [Albocàsser 10 a 18](comparar.html#44-albocasser-12) | 6 |
| −3,−4 | [Carles Sarthou y Jaume I](c34.md) | [Carles Sarthou 2, el mas de piedra](comparar.html#34-sarthou-2) | 6 |
| −2,−4 | [Les Agulles 14](c24.md) | [Les Agulles 14](comparar.html#24-agulles-14) | 1 |
| −1,−4 | [Bernat Artola 2 a 12 y la Corte](c14.md) | [Artola 4, la casa del torreón](comparar.html#14-artola-4) | 7 |
| 0,−3 | Sin edificios: arena y mar. No se añade nada. | [Orilla](comparar.html#03-orilla) | vista |
| 0,−4 | Sin edificios: arena y mar. No se añade nada. | [Orilla](comparar.html#04-orilla) | vista |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasC/casco/` tiene un archivo por calle o grupo. Cada finca se describe con los huecos de su fachada, y `fachada.js` los reparte por plantas. `plano.js` sale de `scripts/parcelas-c/plano.mjs`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `scripts/parcelas-c/lindes.mjs` mide por dónde pasa, qué valla genérica sustituye y dónde cabe cada puerta sin chocar con árboles, farolas o coches. Son 137 fincas y 260 puertas.
- **Límites.** Las fincas que cruzan Z = −720 (CP 1271, 1318, 1400, 1401 y 1402) las hace la sesión de las Villas. Al sur se empalma con A, B3 y B5 sin rehacer nada.

## Cómo mirar las parejas

**Antes** es `b5140c63`. **Después** es esta rama. Las dos usan la misma cámara, en Alta. Eco se ha mirado en doce vistas y no se archiva.

Las posiciones están en [camaras.json](camaras.json). Las que empiezan por `aire` llevan en `aire` la posición y el punto al que mira la cámara. Hay que colocarla a mano, porque el script de capturas solo va a pie.

```bash
BRISA_PUNTOS=docs/fidelidad/parcelas/c-casco/camaras.json BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

## Pruebas

`node --test test/parcelas-c-casco.test.mjs` comprueba que cada fachada caiga en su edificio, que los volados dejen libre la acera, que ningún cierre atraviese una casa y que se llegue a pie a todas las puertas.
