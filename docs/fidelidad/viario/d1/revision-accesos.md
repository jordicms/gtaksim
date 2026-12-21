# D1 · Accesos y límites de propiedad

[Volver a D1](README.md) · [Vistas de calle](calle.md) · [Puertas y bordillos](accesos.csv) · [Contactos con el parcelario sin corregir](lindes.csv)

Las coordenadas se dan en X y Z locales, con el punto decimal en las tablas para cotejar los CSV. Las cotas son las del terreno del juego antes del resalto. Los centímetros sirven para repetir la colocación. La medición sobre PNOA, el ajuste de las panorámicas y la posición del propio eje tienen más incertidumbre. No se asigna una finca a una puerta por proximidad.

## Revisión de las trece anotaciones conservadas

Se ha partido de la tabla de `0c9d058`. Las fotos V54–71 se contrastaron con el frente de calle y el hueco disponible en el juego. La ausencia de evidencia de un rebaje se ha traducido en conservar el bordillo. No se deduce que la parcela carezca de acceso por otra calle.

| Eje | Bordillo anterior X, Z | Evidencia | Resultado en D1 |
|---|---|---|---|
| Camp de Farja | −991.11, 410.98 | V56 | Puerta peatonal y persiana. Sin vado acreditado a esa altura. |
| Camp de Farja | −968.75, 407.02 | V55, V68–70 | Reserva accesible y desembarco del paso. Se mantiene la plaza libre, sin vado de vehículo privado. |
| Isaac Peral | −1239.02, 428.21 | V57 | Fachada sin entrada. Se recupera el cordón. |
| Isaac Peral | −1253.22, 429.79 | V58 | Portón verde en −1255.04, 430.00. La caja de recogida queda al este. |
| Isaac Peral | −1280.74, 445.00 | V54, V67 | Se anula el rebaje ante la baranda del cauce. La llegada del gimnasio queda al otro lado. |
| Isaac Peral | −1302.94, 437.88 | V59 | Portón azul, corregido a −1306.34, 438.26. |
| Isaac Peral | −1348.95, 443.02 | V60 | Acceso del número 5 en −1353.42, 443.52. |
| Carles Salvador | −1088.55, 452.73 | V64, V80 | Loseta continua y alcorque. El rebaje para bicicletas está en la unión con Bodolz. |
| Galileo | −1295.38, 386.37 | V62 | Entrada norte. La alineación pública se separa de la nave y el borde de la rampa queda en −1295.35, 386.12. |
| Galileo | −1255.45, 384.41 | V63 | El muro sur tiene una pestaña de hormigón. Se retira el supuesto vado. |
| Castelló 16856 | −1034.23, 506.23 | V65 | Frente a ras de suelo delante de la cancela. Contraste de ancho pendiente con parcelas. |
| Castelló 16854 | −1037.78, 512.16 | V66 | Se retira el inicio del cordón del frente de la puerta. El paso llega a la cara del cierre. |
| Codo de Peral | −1383.23, 421.69 | V61 | Sin rebaje confirmado. El hueco entre vehículos coincide con una puerta peatonal. |

Se han retirado siete de los once rebajes inferidos. Cuatro se reajustan y se añade el de Font Tallada (V71). Los cinco tienen resalto de 0,022 m. Las dos puertas de Castelló se registran aparte como accesos sin vado, con margen de 0,021 m. Las bocas de calles y caminos a ras se cuentan en [secciones.csv](secciones.csv), separadas de estos siete registros.

## Encuentros para el agente de arquitectura

En los cinco vados se verifica el acceso rodado con radio de 0,88 m desde el eje hasta un metro tras el borde o un metro antes del fondo, lo que ocurra primero. El peatón se prueba en tres líneas a través de la franja pública. La última columna indica el límite del pavimento y no presupone una puerta modelada.

| Vía y referencia | Ancho (m) | Borde X, Z | Cota (m) | Fondo X, Z | Cota (m) |
|---|---:|---|---:|---|---:|
| Peral V58 | 4.12 | −1255.04, 430.00 | 31.65 | −1255.44, 426.41 | 31.65 |
| Peral V59 | 5.33 | −1306.34, 438.26 | 32.42 | −1307.03, 432.09 | 32.37 |
| Peral V60 | 4.22 | −1353.42, 443.52 | 32.99 | −1354.12, 437.28 | 32.92 |
| Galileo V62 | 4.98 | −1295.35, 386.12 | 31.76 | −1295.44, 382.63 | 31.72 |
| Font Tallada V71 | 5.92 | −1360.26, 366.41 | 31.98 | −1358.70, 367.91 | 31.99 |

En Castelló el modelo privado conserva los dos cierres sólidos. Se llega hasta 0,50 m de la línea de puerta. No se prueban maniobras dentro de la finca.

| Parcela | Borde X, Z y cota (m) | Puerta X, Z y cota (m) | Ancho en juego | Pendiente de contraste |
|---|---|---|---|---|
| 16856 | −1034.23, 506.23 · 25.62 | −1040.50, 504.83 · 25.73 | 1.24 m | En V65 parece una cancela más ancha entre dos pilares. Falta su medida real. |
| 16854 | −1035.71, 512.69 · 25.62 | −1041.23, 511.48 · 25.71 | 1.24 m | V66 sugiere un peldaño tras la entrada estrecha. Posición y resalto interiores sin verificar. |

### Taller de Morales y recinto ferial

Los dos accesos del taller de la vía 586083763 están en la red como bocas con arcén enrasado (V94–99). Se interrumpe la línea exterior y se deja el paso sin coche estacionado. Las medidas son estimaciones al cruzar el borde de la calzada. Los ensayos alcanzan 6,20 m desde el eje, con radio rodado de 0,98 m. No se altera el punto de entrega del taller, situado al sur de D1.

| Boca | Ancho (m) | Borde X, Z · cota (m) | Final de la franja pública X, Z · cota (m) |
|---|---:|---|---|
| Taller sur | 3.54 | −1059.55, 710.39 · 28.12 | −1062.33, 710.05 · 28.18 |
| Taller norte | 3.38 | −1057.84, 696.63 · 27.76 | −1060.61, 696.24 · 27.82 |
| Aparcamiento del recinto | 5.60 | −1046.27, 679.61 · 27.08 | −1042.61, 681.38 · 27.04 |

### Bodega y paseo de Farja

El recorte de la proyección 16858 se conserva por la incompatibilidad de la planta original con el paso por Carles Salvador. La huella antigua cubre el tramo entre (−1113.60, 451.80) y (−1099.70, 453.50), unos 14 m de calzada de 3,38 m y su andén. V37–38 y PNOA sitúan la cubierta retirada al norte. En el modelo original el radio de 0,96 m tampoco cabía en 17,5 m del eje. El ajuste recuperado de D1 afecta a representación y colisión en tiempo de juego. Conserva la altura de 6,5 m, las dos plantas y el acabado de la bodega. El chaflán queda en (−1108.62, 449.61).

[La condición de aplicación](../../../../src/viario/d1/bodega.js) exige el índice, los cinco vértices, las plantas y la altura del edificio anterior. Al cambiar cualquiera de esos datos prevalece el edificio actualizado. La prueba de regresión comprueba la desactivación. No se edita el edificio en los datos base. Tras cualquier ajuste de parcela, repetir el paso a pie y en coche de Carles Salvador y comprobar que el nuevo alero y la medianera queden detrás del bordillo.

En Bodolz se han retirado los salientes de acera junto a Z 368, 381 y 392. También se ajustan el lado norte de Gual cerca de (−1042.96, 399.76) y el lado sur junto a (−1050.83, 424.82). La comprobación de los dos márgenes cada 10 cm devuelve 245 muestras en la huella original, todas en Carles Salvador, y ninguna en las huellas efectivas. El recuento corresponde a posiciones del borde. No da el área de invasión ni comprueba elementos elevados. El inventario de lindes conserva las dos líneas de la huella original para hacer visible el conflicto. Las coincidencias con una parcela catastral de carretera o de cauce no prueban una invasión de terreno privado.

### Montemolino

En (−1613.90, 610.30) la esquina de la huella 9 limita la curva. La construcción cargada tiene cinco alturas, 15,8 m y una envolvente en planta de 29,9 × 26,8 m. Frente a la cebra, V109–112 muestran un cierre con vegetación. El PNOA no confirma allí la extensión de una fachada de cinco pisos. Conviene verificar el contorno, el retranqueo y la altura con la ficha privada. Se conserva la construcción íntegra.

El centro de unión de los viales 1150499669 y 33181252 se desplaza 0,66 m a levante, hasta (−1612.34, 606.30). La calzada de 5,76 m gira sin atravesar la esquina. La espera occidental y la escalera permanecen en espacio público. El paseo comienza en el andén y enlaza con la protección de la rampa de la CV-147 por su lado exterior. Ver [ensayo de cruce](../../../../scripts/viario-d1/montemolino.mjs).

### Pistas de la cantera y de Xiva

Las [V118–125](calle.md) y la ortofoto aclaran qué llega a las naves y dónde acaba el espacio público. Cada cota es de terreno del juego antes de sumar 2 cm de grava. El ancho corresponde al firme dibujado. Para el encuentro con la cancela se indica el borde de la parcela, no se presupone el ancho de las hojas.

| Situación | X, Z (m) | Cota (m) | Ancho (m) | Tratamiento |
|---|---|---:|---:|---|
| 3580, esquina este | −1498.50, 394.55 | 33.59 | 1.36 | Se rodea la nave por el sur entre la huella y la parcela 533 del inventario de partida. |
| 3580, esquina oeste | −1514.40, 395.55 | 34.07 | 1.36 | Se vuelve a ganar anchura al salir hacia Mediterrània. |
| 3579, lateral este | −1417.85, 389.00 | 32.76 | 2.20 | Pista libre por el este hasta el cruce y la misma alineación de la casilla de Z inferior a 360. |
| Acceso oriental de Xiva | −1428.26, 560.17 | 35.63 | 3.18 | Se recorta la grava contra el asfalto, al sur de la bifurcación. |
| 3690, esquina oeste | −1424.50, 561.10 | 35.59 | 3.20 | V124–125. Se mantiene la caseta. |
| 3690, esquina este | −1416.10, 560.58 | 35.45 | 3.20 | Se vuelve a la pista original en (−1405.70, 554.10). |
| Entrada a la cancela | −1433.63, 695.66 | 38.61 | 3.20 | Firme hasta el cierre existente. |
| Centro del cierre | −1435.60, 696.40 | 38.66 | por medir | V118–119 muestran dos hojas cerradas entre pilares. Sigue siendo infranqueable. |

En la imagen de [la cancela](comparar.html#cierre-xiva) se ven el zócalo de D1 y la valla de la base. El tramo entre (−1436.92, 693.50), cota 38.62, y (−1434.13, 699.80), cota 38.72, mide 6,89 m en el juego. La malla privada pasa por los dos extremos y por el centro de la cancela. Para representar las hojas, arquitectura tendrá que coordinar el corte de ese tramo de zócalo de 29 cm de espesor. No se toca la valla ni la pista que hay detrás. Los cuatro accesos siguen fuera de la red de coches.

La ortofoto permite leer el lado por el que discurre la pista de la cantera. Las fotos V120–121 sólo muestran su extremo occidental. El visor desplaza V122 y V123 a otras calles. Falta una vista dirigida hacia poniente desde (−1493.10, 393.98) y otra hacia el norte desde (−1418, 397). La anchura libre, el revestimiento y el régimen de acceso al interior no se han medido sobre el terreno. Las distancias se han elegido para que quepa el personaje sin modificar las fincas.

### Esquina de Marabrasa

Ver [la comparación del cruce](cruce.md). El límite de las dos franjas de loseta se ajusta al arco de asfalto, al sur de la plaza. Un bolardo público se ha desplazado unos 87 cm para salir de la calzada. La referencia de la cancela sigue en (−1004,25, 418,60). Se ha comprobado el itinerario por las dos puertas, sin modificar el interior ni la huella de la casa.

### Llegadas

Las 23 fichas mantienen la misma posición, punto de coche y punto a pie que en la base. Se comprueba cada ruta desde el origen del guion, el viaje rápido, la aproximación en coche y 2 m de marcha de salida y 2 m de regreso con el personaje. La recepción del gimnasio no se ha señalizado como reserva pública. En el ambulatorio queda libre la plaza señalada en (−971.46, 408.23). El visor y el [directorio municipal](https://ayto.benicassim.es/mapa-4/) utilizan Estadi frente a Les Corts. Se conserva el identificador de Camp de Farja en la red del juego.

[Prueba de accesos](../../../../scripts/viario-d1/accesos.mjs) · [Controles físicos y de dirección](../../../../test/viario-d1.test.mjs) · [Informe de ensayos](pruebas.md)
