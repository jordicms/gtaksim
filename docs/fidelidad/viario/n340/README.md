# Viario N-340 · Enlace de Heliòpolis, tronco y rotondas

[Antes y después](comparar.html) · [Código del lote](../../../../src/viario/n340) · [Piezas de carretera](../../../../src/viario/carretera)

El lote lleva la N-340 fuera de los lotes D y E: de Z −2714 a 271 y de Z 1682 a 4915. Incluye el enlace de Heliòpolis, las rotondas de Heliòpolis y de la Paella, la carretera de Castelló entre ambas y los ramales menores. El enlace central (D1) no cambia: ya tenía marcas, defensas y taludes propios, y las piezas nuevas no lo mejoraban.

| Zona | Qué hay ahora |
|---|---|
| Enlace de Heliòpolis | La N-340 pasa por un puente en esviaje sobre la Carrerassa de la Parreta. Antes se cruzaban a nivel. Ramales con curvas suaves, taludes de césped, muros de piedra, isletas, cebreados, biondas y farolas. |
| Rotonda de Heliòpolis | Bordillo blanco y negro, dos parterres verdes con banda clara en medio, isletas de entrada, cedas y carril bici verde con paso rojo. |
| Carretera de Castelló | Dos calzadas de dos carriles, mediana de tierra con matas y farolas dobles. |
| Rotonda de la Paella | Orla roja, plazoleta con la paella, isletas rojas y carril bici alrededor. |
| Tronco | Eje, bordes, arcenes, berma de zahorra e hitos. Las líneas se abren en cada cruce. |
| Paso de Santa Àgueda (−1107, −808) | La calle pasa por debajo de la N-340, junto al hospital. [Fotos y ficha](../../verde/README.md). |
| Hospital (Z −994…−847) | Carril de salida, cebreados y dos isletas de césped con palmeras. |
| Gasolinera (Z −649…−610), Costera (Z 4170) y polígono (Z 4708…4892) | Cuñas de asfalto, carril de salida, triángulo pintado y arriate. |
| Extremo norte (Z −2650…−2440 y −2200…−2120) | La calzada tenía escalones de hasta 6 m. Ahora sube y baja seguida, en desmonte. |

## Medido y estimado

- **Medido** en la ortofoto del PNOA (vuelo de julio de 2024, ±0,5 m): ejes, anchos, líneas, flechas, isletas, contorno de las rotondas y posición de los árboles del enlace.
- **Medido** en el modelo del terreno del IGN (celda de 5 m): altura de la N-340, de la Parreta y de los ramales. El gálibo sale de unos 5 m.
- **Estimado:** grueso del tablero, altura de los muros y de la barandilla, texto y sitio de las señales, posición exacta de farolas y biondas, y la forma de la escultura de la Paella.
- **Estimado:** la rasante del extremo norte. El relieve general del juego queda allí hasta 33 m por debajo del real, así que se ha suavizado, no copiado.

## Pendiente

- El ramal de la gasolinera baja un 20 % porque sigue el relieve general.
- Los árboles sueltos del enlace se ven, pero no frenan al coche.

## Guía de las piezas

Todas están en `src/viario/carretera/` y se dibujan en lotes. Reciben una vista `v = vista(view)` y un `eje`, que puede ser `trazado([[x, z], …])` o una vía del lote. `d` son metros a la derecha del eje; `desde` y `hasta`, metros a lo largo.

| Pieza | Uso |
|---|---|
| Trazado | `trazado(puntos)` da `at(s, d)`, `angle(s)` y `project(x, z)`. `suaviza(puntos)` redondea; `perfil([[s, cota], …])` da una rasante sin quiebros. |
| Taludes y muros de tierra | `explanacion([{eje, cota, semi:[izq, der], talud, pie, muro, fuerza}])` ajusta el terreno. `tapiz(obra, natural, {finas})` hace la malla sin rendijas. |
| Puente | `tablero(v, {paso, cota, canto, vuelo, suelo, pilas})`. El paso a dos niveles se da de alta en `d1/niveles.js`. |
| Defensas | `bionda`, `barrera` y `barandilla(v, eje, {desde, hasta, d, mira})`. |
| Muro | `muro(v, eje, {desde, hasta, d, mira, alto, pie, obra:'piedra'\|'hormigon'})`. |
| Firme | `calzada(v, eje, {izq, der, berma})`, `franja(v, capa, eje, {de, a})` y `cuna(v, capa, contorno)`. |
| Tronco corriente | `troncoCorriente(v, encadena(vias), {semi, carril, berma, pisa, continua})`; `pisa = calzadas(otras)` abre los cruces solo. |
| Marcas | `linea`, `paralela`, `cebreado`, `flecha` y `ceda`. |
| Señales | `cartel`, `banderola`, `portico`, `baliza` y `hito`. |
| Farola | `farola(v, {p, a, lados, alto, brazo})`. |
| Glorieta | En `src/viario/glorieta.js`: `dibujaGlorietas` con `bordillo:'bicolor'`, `orla`, `parterres` y `plantas`; `dibujaIsletas` para las entradas. |

**Colisión.** Las piezas solo dibujan. Lo sólido se añade a `islands` del lote: `solidoLineal(eje, {desde, hasta, d, ancho, falta})` para defensas y muros, `pieFarola(p)` y `cuerpos(isletas)`. Dentro del vano de un puente no puede haber sólidos, porque los dos niveles comparten la planta: `falta` los quita y `niveles.js` pone el pretil.

## Comprobado

[Pruebas del lote](../../../../test/n340.test.mjs) y [del paso del hospital](../../../../test/n340-hospital.test.mjs): los dos niveles, el apoyo de las ruedas al entrar y salir del puente, todos los ramales y rotondas en sus sentidos, las rutas del GPS y el cierre de la malla del terreno.
