# Benicàssim a pie de calle · E, norte

[Comparador](comparar.html) · [Fuentes](fuentes.md) · [Notas para viario](viario.md)

Nueve casillas: X de −9 a −1 en Z 7. Cuatro concentran los edificios.

| Casilla | Qué hay | Parejas |
|---|---|---:|
| −1,7 | [Ferrandis Salvador](c17.md) | 7 |
| −2,7 | [El Faro, el Cid, Felip II y Eivissa](c27.md) | 8 |
| −3,7 | [Gran Avinguda, el Cid, Felip II y José Tárrega](c37.md) | 8 |
| −4,7 | [Matilde Salvador, Xarq Al-Andalus y Jordi de Sant Jordi](c47.md) | 8 |
| −6,7 | [Gimeno Tomás](c67.md) | 3 |
| −5,7 | Sin edificios: campo. No se añade nada. | [vista](comparar.html#57-campo) |
| −7,7 | Sin edificios: campo. No se añade nada. | [vista](comparar.html#77-campo) |
| −8,7 | Sin edificios: campo. No se añade nada. | [vista](comparar.html#87-campo) |
| −9,7 | Sin edificios: campo. No se añade nada. | [vista](comparar.html#97-campo) |

**La calle de las imágenes es la anterior al viario nuevo de E.** Los cierres sí se han medido con las calles nuevas (`b6daf0ac`), en una copia aparte. Por eso en alguna imagen sobra sitio entre la acera y la tapia.

## Cómo se ha hecho

- **Fachadas.** `src/parcelasE/norte/` tiene un archivo por zona. Cada finca se describe con los huecos de su fachada y los reparte el compositor del casco. `torres.js` añade las terrazas de los bloques. `plano.js` sale de `scripts/parcelas-e-norte/plano.mjs`.
- **Cierres.** `vallas.js` dice cómo es el de cada finca. `scripts/parcelas-e-norte/lindes.mjs` mide por dónde pasa, qué valla genérica sustituye y dónde cabe cada puerta. Son @@F fincas y @@P puertas.
- **Pasajes.** `pasajes.js` quita de los edificios cuatro huellas que son suelo pavimentado: las tres entradas de Matilde Salvador y un patio de Gimeno Tomás.
- **Ferrandis Salvador.** La tapia supuesta de la avenida desaparece también aquí donde hay cierre medido.
- **Límites.** Las CP 4812 y 4877, que D sur dejó fuera, están hechas aquí enteras.

## Cómo mirar las parejas

**Antes** es `78c44967`. **Después** es esta rama. Las dos usan la misma cámara, en Alta. Eco se mira y no se archiva. Las posiciones están en [camaras.json](camaras.json).

```bash
BRISA_PUNTOS=$PWD/docs/fidelidad/parcelas/e-norte/camaras.json BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

## Pruebas

`node --test test/parcelas-e-norte.test.mjs` comprueba que cada fachada caiga en su edificio, que ningún cierre atraviese una casa ni estreche la calle, que quepa un coche por los tres pasajes, que en Ferrandis no quede tapia doble y que se llegue a pie a todas las puertas.
