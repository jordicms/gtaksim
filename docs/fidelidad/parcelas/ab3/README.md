# Benicàssim a pie de calle · A y B3

[Probar sin pistas](comparar.html#prueba) · [Ver 28 puntos seleccionados](comparar.html#a1-enlacecreus/breve) · [En coche](comparar.html#33-eu2/coche) · [Comparador completo](comparar.html#a7-tamarindosporche) · [Pruebas y coste](validacion.md) · [Entrega para viario](viario.md) · [Plano de siete puntos de paso](margenes.html)

**Ronda jugable de A y B3.** Desde Sant Tomàs hasta la torre se revisaron las nueve casillas de A. La intervención más visible está en los dos extremos de Tamarindos. Se mantienen los escaparates y accesos de la integración. En las cuatro casillas de B3 se han trabajado 1 162 caras de 491 partes de edificio y 444 tramos de lindero agrupados bajo 95 referencias de parcela. Los cierres suman 5 448 m contando curvas, laterales, divisorias y jardines. Los 209 accesos privados se indican uno a uno en el [inventario de umbrales](umbrales-b3.csv), con las cotas del terreno y una ficha aparte para las [15 rampas de garaje](rampas-b3.csv). Los recuentos se refieren a los elementos trabajados. No miden el porcentaje de fidelidad de una calle.

| Zona | Primera comparación sugerida | Puntos | Qué mirar |
|---|---|---:|---|
| [A · cierre](a.md) | [Desde el paseo](comparar.html#a7-tamarindosporche) y [desde la Corte](comparar.html#a7-ponent) | 34 | Pilares, terrazas, parte ciega de ladrillo, setos y cancelas |
| [B3.1 · −5,−2](b31.md) | [Pérez Bayer 13](comparar.html#31-piscina) | 26 | Cambio de siete plantas a cuatro y tapia junto al paseo |
| [B3.2 · −4,−2](b32.md) | [Doloretes](comparar.html#32-esc) y [Tirant](comparar.html#32-portillo) | 58 | Cuerpo alto, patio, portillo y giro de los cipreses |
| [B3.3 · −3,−2](b33.md) | [Europa en coche](comparar.html#33-eu2) y [a pie](comparar.html#33-balcones) | 81 | Contraste de alturas, plantas bajas abiertas y barandas de esquina |
| [B3.4 · −2,−2](b34.md) | [Villa salmón](comparar.html#34-mirador) y [Las Vegas 1](comparar.html#34-bandas) | 122 | Mirador curvo, terrazas, garajes, pilares y accesos |

## Qué conviene comprobar en el juego

- **Desde el coche.** En [Martí](comparar.html#32-co3) queda una fila de rampas detrás de las lamas y, enfrente, las dos entradas entre jardines. En [Europa](comparar.html#33-eu2) cambia la altura de los edificios al pasar de los chalés a las torres.
- **A pie.** En [Tamarindos](comparar.html#a7-tamarindosporche) se reconoce el porche de pilares tras el jardín de Artola. En [Las Vegas frente a Àfrica](comparar.html#34-courtgate) se entra de frente al patio y la corredera queda al lado. Los otros 208 umbrales privados inventariados en B3 se alcanzan desde fuera, con las hojas cerradas.
- **Reservas de circulación.** En [Jaume I](b33.md#tres-aparcamientos-que-revisar-con-viario) tres coches interfieren en el acceso recto. En [Pérez Bayer](viario.md#pruebas-de-paso) quedan cuatro estrecheces y persiste el [contacto de aparcamiento con el Pinar](viario.md#aparcamiento-entre-pérez-bayer-y-el-clot). En [Escoin y Europa](viario.md#tráfico-en-los-tres-ramales-sin-sección) las trayectorias del tráfico automático necesitan revisión junto a los nuevos cierres.

## Cómo revisar la ronda

Para valorar el parecido, empieza por [**Sin pistas**](comparar.html#prueba). Mira el edificio o el jardín e intenta decir la calle o el cruce antes de pulsar **Ver lugar**. Entonces aparecen el nombre, las referencias y la comparación con la base. Puedes volver a **Ocultar** el lugar. Cada flecha pasa a otra imagen con la respuesta oculta. Las 16 vistas siguen el mismo orden en Alta y Eco para poder comentar los resultados por número. El visor no registra respuestas.

La referencia común es `main` en `5d29e3a323cd78f4d80b11a47eefd1f868196501`. El trabajo está aislado en `fidelidad/arquitectura-a-b3`. Para jugar, ejecutar `npm run build` en la raíz y abrir [Brisa.html](../../../../Brisa.html?ruta=centro-mar).

El comparador se abre sin servidor. Reúne 321 puntos fotografiados en el juego. La primera lista permite seguir la selección, ver solo cámaras a pie o en coche y localizar vistas de control. Se puede arrastrar la línea o pulsar **Antes** y **Después**. El selector mantiene el encuadre al alternar Alta y Eco. Las vistas marcadas como control permiten comprobar un acceso o una continuidad que ya existía en la base. Los enlaces de cada vista abren la referencia exterior en otra pestaña. Las fotografías de calle y de Catastro se han usado para contrastar, sin incorporarlas al juego.

### Probar una calle en el juego

[Ver las llegadas con los controles del juego en Borriana, el Clot y Europa](validacion.md#entrada-al-juego)

En las 34 vistas en coche, **Conducir desde aquí** abre el juego local en el mismo carril y sentido. Se usa el enlace normal del mapa. La partida conserva sus propios ajustes de hora, coche y cámara. Para mirar una zona a pie se puede bajar del coche, o empezar directamente en una de las vistas de calle ya existentes.

| Tramo | Salir en coche | Punto para reconocer el lugar |
|---|---|---|
| A | [La Corte](../../../../Brisa.html?punto=-170.31,-129.66) | Paño de ladrillo de la torre y franjas horizontales de las terrazas. [Entrada de Consum a pie](../../../../Brisa.html?vista=entrada-consum) |
| B3.1 | [El Clot](../../../../Brisa.html?punto=-809.54,-239.1) | Portón junto al mercado y límite del campo. [Pérez Bayer a pie](../../../../Brisa.html?vista=calle-passeig-de-perez-bayer) |
| B3.2 | [Asín Osés](../../../../Brisa.html?punto=-691.05,-262.15) | Altura de Doloretes, patio y frentes de los chalés. [Asín Osés a pie](../../../../Brisa.html?vista=calle-carrer-de-jose-asin-oses) |
| B3.3 | [Europa](../../../../Brisa.html?punto=-382.34,-313.57) | Setos, esquinas acristaladas y balcones de los chalés frente a las torres |
| B3.4 | [Las Vegas](../../../../Brisa.html?punto=-338.39,-240.97) | Desde Àfrica hasta la boca de Escoin y el bajo abierto del número 1 |

## Cómo se han obtenido las parejas

- Se ejecutaron dos compilaciones locales con la misma versión de Chromium sin conexión. Una copia temporal de comprobación usa el salto del juego, el reloj fijo y la cámara de producción, con el indicador de pantalla oculto. Se espera a que el sector termine de cargar y pasen nueve fotogramas sin trabajo en cola. El juego entregado conserva su código de cámara y carga original.
- Cada par sigue el mismo itinerario en la misma calidad. Se comparan antes de guardar la hora, el modo, la posición y el ángulo del jugador, la posición tridimensional y el cuaternión de cámara, la inclinación, el campo visual y las dimensiones internas. [Datos de cámara y recuentos](vistas.js) · [Volver a tomar las imágenes desde otra copia del juego](validacion.md#volver-a-tomar-las-imágenes).
- Las capturas son de 1376 × 774 píxeles. En esa ventana y con densidad 1 el lienzo es de 1376 × 774 en Alta y 1169 × 657 en Eco. El pie de cada foto muestra el lienzo real. La compresión WebP se usa solo para la documentación.
- Las coordenadas X, Z están en metros del juego. BU identifica una parte edificada y CP la parcela en las listas de esta versión del mapa. Una vista puede estar tomada al otro lado de un límite de casilla. Se agrupa por el frente observado.
- **Comprobado** indica un rasgo legible en una referencia o medido en el juego. **Aproximado** indica una estimación de volumen, material, color o distancia. **Pendiente** indica que falta una vista suficiente o la coordinación con viario. Una huella por sí sola no acredita una fachada.

Los metadatos de las fichas de Catastro no indican cuándo se tomó la foto. Algunas imágenes llevan la fecha impresa. En Street View se indica el mes que mostraba el visor. Al reabrir el enlace puede aparecer una toma más reciente. Los datos del proyecto proceden de [Catastro INSPIRE](https://www.catastro.hacienda.gob.es/webinspire/index.html) y las ortofotos de [PNOA MA](https://pnoa.ign.es/pnoa-imagen/visualizadores-y-servicios-web) del IGN, CC BY 4.0 scne.es.

## B3 · Estado y referencias por casilla

- [B3.1 · −5,−2 · Plaça de l’Estació, Pérez Bayer y El Clot](b31.md) · [Fuentes](fuentes-31.md) · [Comparar](comparar.html#31-piscina)
- [B3.2 · −4,−2 · Borriana, Asín Osés y Martí](b32.md) · [Fuentes](fuentes-32.md) · [Comparar](comparar.html#32-esc)
- [B3.3 · −3,−2 · Oceania, Gran Avinguda Jaume I, Amèrica y las torres](b33.md) · [Fuentes](fuentes-33.md) · [Comparar](comparar.html#33-vidrio)
- [B3.4 · −2,−2 · Europa, Amèrica, Àfrica y Las Vegas](b34.md) · [Fuentes](fuentes-34.md) · [Comparar](comparar.html#34-bandas)

## Qué ayudaría a contrastar lo que falta

- **A.** Una vista lateral de cada torre de Tamarindos y otra del arbolado entre fincas. Para Consum, la distribución actual del aparcamiento. Para la Estació y el centro, el reverso del patio y las carpinterías con los locales abiertos.
- **Pérez Bayer y Borriana.** El estado actual de la obra del 13 y un frente de las dos casas blancas en el que se distingan los portillos. Las tomas de 2018 son anteriores a las casas.
- **Terramar y Asín Osés.** El fondo de Terramar en su encuentro con Borriana y la acera de las rampas y porches hacia Oceania. Varias vistas son históricas.
- **Oceania y Jaume I.** La pista y las alas bajas detrás de la valla de CP 6253. Delante de los pinos y las contraventanas hacen falta vistas sin vehículos para contrastar el paso hasta las puertas.
- **Àfrica y Escoin.** El acabado de la casa de CP 1298 tras la obra y el encuentro con Las Vegas. En la boca de Mossén Escoin hay una diferencia entre la [toma 34em](fuentes-34.md) y el paso público del juego. La entrada queda abierta. Se detallan [las medidas y las reservas de viario](viario.md).

La [documentación anterior](../README.md) conserva las mediciones de A que ya estaban integradas. Esta ronda termina en B3.
