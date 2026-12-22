# Benicàssim a pie de calle · C, Voramar

[Comparador](comparar.html) · [Fuentes](fuentes.md) · [Notas para viario](viario.md)

Dieciocho casillas, de les Vil·les (Z = −1260) al Palasiet. Quince tienen edificios.

| Casilla | Ficha | Empieza por | Parejas |
|---|---|---|---:|
| 0,−10 | [Hotel Voramar, lado del mar](0-10.md) | [El hotel desde la playa](comparar.html#hotel-playa) | 2 |
| −1,−10 | [Hotel Voramar, Pilar Coloma alto y avenida de Barcelona](1-10.md) | [El hotel desde el paseo](comparar.html#hotel-paseo) | 8 |
| −1,−9 | [Villa Elisa y las villas de Pilar Coloma](1-9.md) | [Villa Elisa desde el paseo](comparar.html#elisa) | 8 |
| −1,−8 | [Torres del paseo, Villa Socorro y Conde Bau](1-8.md) | [La torre blanca y terracota](comparar.html#torre-72) | 8 |
| 0,−11 | [Palasiet y final de la carretera](0-11.md) | [El hotel desde el norte](comparar.html#hotel-norte) | 6 |
| −1,−11 | [La Pedrera y el Gurugú alto](1-11.md) | [El arco del camping Azahar](comparar.html#azahar) | 8 |
| −2,−8 | [Avenida de Barcelona y la Sardana](2-8.md) | [La Sardana](comparar.html#av-1566) | 8 |
| −3,−8 | [Dinamarca, Suècia, Korinto y Estellés](3-8.md) | [El hotel Vista Alegre](comparar.html#l-1586) | 8 |
| −4,−8 | [Holanda, Vila-roig y el final de Estellés](4-8.md) | [Las casas crema de los porches](comparar.html#h-1601) | 8 |
| −2,−9 | [Manuel Sanchis Guarner, lado de la avenida](2-9.md) | [El chalé de la esquina con la avenida](comparar.html#sg-1545b) | 8 |
| −3,−9 | [Manuel Sanchis Guarner, l’Alger y Vistabella](3-9.md) | [Las pareadas de ladrillo y blanco](comparar.html#sg-1607) | 6 |
| −4,−9 | [L’Alger, última casa de la hilera](4-9.md) | [La punta de la hilera](comparar.html#ad-1558) | 2 |
| −2,−10 | [Traseras de Sanchis Guarner junto a la Vía Verde](2-10.md) | [La casa teja del jardín](comparar.html#n-1612) | 3 |
| −2,−11 | [Caseta del camping](2-11.md) | [La caseta del camino](comparar.html#n-3860) | 1 |
| −3,−11 | [Casetas altas del camping](3-11.md) | [Las dos casetas](comparar.html#n-3852) | 1 |
| 0,−8 | Sin edificios. No se añade nada. | [La playa desde el paseo](comparar.html#n-mar-8) | vista |
| 0,−9 | Sin edificios. No se añade nada. | [La playa desde el paseo](comparar.html#n-mar-9) | vista |
| −3,−10 | Sin edificios. No se añade nada. | [El monte sobre la Vía Verde](comparar.html#n-vacia-3) | vista |

## Cómo se ha hecho

- **Fachadas.** `src/parcelasC/voramar/` tiene un archivo por tramo. Cada finca se describe por el lado al que mira (`E`, `S`…) y `obra.js` reparte huecos, medianeras y cubiertas. Son 1033 volúmenes. `huellas.js` sale del Catastro con `scripts/parcelas-c-voramar/huellas.mjs`.
- **Alturas.** Cada casa toma la cota de su propio suelo. Los anejos siguen al cuerpo principal que tocan.
- **Cierres.** 632 paños y 396 puertas. `retiros.mjs` los aparta hasta el borde de la acera que dibuja el juego y anota coches, farolas y árboles para que las puertas los esquiven. `cortes.mjs` quita las vallas genéricas que sustituyen. Si cambia un cierre o una acera hay que repetir `huellas`, `retiros` y `cortes`, por ese orden.
- **Límites.** Las CP 1575, 1578, 1581, 1583, 1584, 1585, 1586, 1594, 1595, 1626, 1634, 1637, 1653, 1654 y 1656 cruzan Z = −1260 o la tocan y se hacen aquí. La CP 1635 es de la sesión de les Vil·les. Cruzadas las dos ramas, no hay ningún volumen ni cierre repetido.
- **Se conservan** los locales comerciales de las CP 1564, 1567, 1586, 1679, 1721 y 1729, y el módulo del Hotel Voramar, corregido.

## Cómo mirar las parejas

**Antes** es `b5140c63`. **Después** es esta rama. Las dos usan la misma cámara, en Alta. Eco se ha mirado en doce vistas y no se archiva. Las posiciones están en [camaras.json](camaras.json):

```bash
BRISA_PUNTOS=docs/fidelidad/parcelas/c-voramar/camaras.json BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

## Pruebas

`node --test test/parcelas-c-voramar.test.mjs` comprueba que cada fachada caiga en su edificio, que ningún cierre atraviese una casa, que los pasos públicos sigan abiertos y que se llegue a todas las puertas. Todas las puertas se comprueban por geometría y uno de cada quince paños con puerta, además, andando.
