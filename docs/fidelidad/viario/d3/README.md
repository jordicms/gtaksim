# Viario D3 · Del puente de Farja a la playa por Boniche

[Comparar en el juego](comparar.html) · [Pruebas](pruebas.md) · [Fuentes y método](fuentes.md) · [Lecturas](lecturas.csv)

D3 cierra la fila Z 360 a 540 entre [D1](../d1/README.md) y el mar. Une la plaza de Farja con el Ferrocarril, sigue por Boniche, cruza la Gran Avinguda Jaume I y acaba en Ferrandis. El [inventario](../avance.json) pasa de 106 a **112 de 167** casillas.

Son 29 ejes con sección propia, 8 pasos de peatones, 163 plazas estimadas con 89 coches y 64 elementos colocados. Los datos de lo aplicado son las [secciones](aplicado/secciones.csv), las [casillas](aplicado/casillas.csv), el [mobiliario](aplicado/mobiliario.csv), las [rasantes](aplicado/rasantes.csv), los [cruces](aplicado/empalmes.csv) y las [llegadas](aplicado/llegadas.csv).

## Casillas

| Casilla | Estado | Con sección de D3 (m) | De otro módulo (m) | Pasos | Plazas | Coches |
|---|---|---:|---:|---:|---:|---:|
| `−5,2` | sección | 462 | 90 | 2 | 23 | 13 |
| `−4,2` | sección | 762 | 0 | 2 | 66 | 43 |
| `−3,2` | sección | 521 | 0 | 3 | 48 | 27 |
| `−2,2` | sección | 166 | 198 | 1 | 26 | 6 |
| `−1,2` | sección | 0 | 17 | 0 | 0 | 0 |
| `0,2` | sin calzada | 0 | 0 | 0 | 0 | 0 |
| **Total** | | **1.911** | **305** | **8** | **163** | **89** |

«Otro módulo» son las calles que ya estaban hechas: Carles Salvador en [torres.js](../../../../src/torres.js), y la Corte y Ferrandis en [survey.js](../../../../src/survey.js) y [corte.js](../../../../src/corte.js). D3 no las vuelve a dibujar.

## Ficha de cada casilla

Los anchos son estimaciones en planta sobre la ortofoto y las vistas de calle, con ±0,5 m. No son un levantamiento.

### −5,2 · Querol, puente de Farja y Ferrocarril

- **Querol y el puente.** Dos sentidos, cordón a cada lado y dos cebras. La acera del bloque llega hasta la fachada.
- **Camino al solar.** Tierra compacta sin aceras. Antes tenía bordillos.
- **Ferrocarril.** Dos carriles con raya central y de borde continuas, andén de tierra a poniente, mediana verde con matas y vía de servicio junto a las casas. La pista ciclista pasa de color teja a asfalto gris.
- **Batería al sur de Boniche.** Un carril hacia el norte, arcén, tres bandas de aviso y coches en ángulo.

Vistas: [querol](comparar.html#querol), [puente-farja](comparar.html#puente-farja), [solar](comparar.html#solar), [ferrocarril](comparar.html#ferrocarril), [via-servicio](comparar.html#via-servicio), [bateria](comparar.html#bateria).

### −4,2 · Boniche, Cremaller, Martos, Riu Anna, Nou d'Octubre y Romerets

- **Boniche.** Un carril hacia el mar entre dos cordones de coches, que se cortan en bocas, pasos y vados.
- **Cremaller.** Conserva la sección de B4. La fila sin marcar sigue a la izquierda.
- **Martos y Riu Anna.** Asfalto con encintado rojo en la primera y losa a un solo nivel en la segunda. Solo acceso local.
- **Nou d'Octubre.** Un carril con coches a la derecha al norte de Boniche y dos sentidos al sur.
- **Romerets.** Un carril con fila sin marcar a la izquierda, tres bandas de aviso y ceda el paso ante Boniche.

Vistas: [boniche-cremaller](comparar.html#boniche-cremaller), [martos](comparar.html#martos), [riu-anna](comparar.html#riu-anna), [nou-norte](comparar.html#nou-norte), [romerets-paso](comparar.html#romerets-paso).

### −3,2 · Gran Avinguda Jaume I, Gladiol y Josep García

- **Jaume I.** Al norte del cruce hay carril de giro, flechas y raya de detención. Al sur, doble raya continua y una fila de coches. Dos cebras en el cruce.
- **Gladiol y Josep García.** Callejones estrechos sin acera, entre setos y tapias. Mantienen el ancho de B4.

Vistas: [jaume-cruce](comparar.html#jaume-cruce), [jaume-sur](comparar.html#jaume-sur), [gladiol](comparar.html#gladiol), [josep](comparar.html#josep).

### −2,2 · Boniche hasta Ferrandis

Un carril hacia la playa con el cordón recto a cada lado. Delante de los dos garajes de la entrada va el zigzag amarillo, sin coches. La cebra del final desemboca en Ferrandis.

Vistas: [boniche-este](comparar.html#boniche-este), [boniche-pinos](comparar.html#boniche-pinos), [boniche-mar](comparar.html#boniche-mar), [ferrandis](comparar.html#ferrandis), [corte](comparar.html#corte).

### −1,2 · Paseo

Solo quedan 17 m de Ferrandis, que ya tenía sección. El resto es la pista ciclista, el paseo y las pasarelas de madera, sin cambios. Vista: [paseo](comparar.html#paseo).

### 0,2 · Playa

Comprobado en la red del juego: ninguna vía rodada entra en la casilla. Queda registrada como `sin calzada`.

## Rasantes, antes que pintura

La pendiente máxima es del 7,9 %, en Nou d'Octubre, y el mayor salto en 10 cm es de 0,8 cm. No hay lomas como la del espigón de D2, así que D3 no corrige el terreno.

## Uniones con los lotes vecinos

- **B4 al norte y D1 al oeste.** Las diez vías compartidas conservan el eje, el ancho, la acera y la cota en el límite. Una prueba lo comprueba.
- **Dos aceras de D1 invadían el puente.** D1 corta sus calles en X = −900. En ese corte, las aceras de Camp de Farja y de Carles Salvador se metían hasta 3 m en la calzada, 11 cm por encima, y tapaban media cebra. Se les ha abierto la boca que faltaba y la pista ciclista baja a la calzada. No cambian ni el trazado ni el ancho de D1.
- **Z = 540, hacia el sur.** Las aceras de Romerets, Nou d'Octubre, Ferrocarril y Jaume I bajan a ras de suelo, listas para la fila siguiente.

## Qué se ha simplificado

- **Vallas del juego.** En parte de Boniche y Romerets la valla está más cerca del eje que en la realidad. La acera se estrecha y la valla no se mueve.
- **Boniche al este de X = −260.** En el lado izquierdo hay coches aparcados en la ortofoto. En el juego dejarían medio metro de acera, y se han quitado.
- **Cremaller con Boniche.** Falta una plaza frente al cruce para que el coche que gira no roce al aparcado.
- **Farolas en aceras de un metro.** Van pegadas al bordillo para que quepa una persona.
- **Baranda del barranco.** El extremo que puso D1 queda a 2,2 m del eje del puente. Quien baja pasa más cerca del eje y quien sube, más cerca de su acera.

## Pendiente en el juego

- **Cola en la Corte con Ferrandis.** En un puesto de observación, un coche esperó 53 s ante un peatón en (−195, 420). Ya ocurría antes de D3, con 59 s y nueve coches en cola. El cruce es de otro módulo y no se ha tocado.

## Pendiente de confirmar en la calle

- El ancho de la mediana del Ferrocarril y el sentido de la vía de servicio en su extremo norte.
- Si Riu Anna admite coches o solo el paso de vecinos.
- El límite entre calzada y acera en Romerets al sur de Boniche, tapado por los árboles.
- Las farolas que tapan los árboles. Siguen el intervalo de las visibles.
