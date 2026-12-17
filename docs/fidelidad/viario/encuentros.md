# Acuerdos pendientes en el límite de propiedad

[Volver al lote A](README.md) · [Fuentes](fuentes.md) · [Tramos](tramos.md)

## Lectura para la integración

Coordenadas locales del juego en metros. Se indica **X / Z** en planta e **Y** hacia arriba. El origen, el giro y la proyección son los de [geo.js](../../../src/geo.js). Las cifras son posiciones reproducibles del modelo. La ortofoto y las puertas inferidas no alcanzan esta precisión en la calle real.

Los índices corresponden a la vivienda de `data/benicassim.json` y a la parcela de [plots.json](../../../data/plots.json) en `38723bf`. En el cruce de ramas hay que volver a comprobar la geometría, especialmente si cambia el orden de los polígonos. Los huecos se leen de [frontGardens](../../../src/rowGardens.js) y se proyectan sobre la nueva sección en [curbs.js](../../../src/viario/curbs.js). Si se mueve una puerta, el vado y la reserva se recalculan a partir de ese mismo dato.

- **R** indica rebaje del borde público. Se adopta el hueco del modelo de al menos 2,40 m sin bocacalle coincidente. Es una hipótesis de uso, no una licencia de vado confirmada. La coronación baja de 0,111 a 0,022 m respecto del terreno y recupera su altura en 0,88 m por lado.
- **P** indica acceso estrecho. Se deja el borde normal y se mantiene el paso libre. No se asigna un garaje por defecto.
- **S** indica el cruce de servicio cartografiado junto al Pouet. El punto exterior es el final del pavimento público. La entrada a la finca y su autorización quedan por confirmar.
- La coordenada de borde es el centro del hueco en la cara del bordillo. **Y borde** suma el relieve y la altura del pavimento de Brisa. **Y puerta** es el terreno del juego en el centro de la puerta, sin corregir la cota privada ni sumar una solera.

| A | Vía | Vivienda / parcela | Tipo | Borde X / Z | Ancho | Y borde | Puerta X / Z | Y puerta |
|---|---|---|---|---|---|---|---|---|
| 3 | Estació | 22174 / 6189 | P | -783,41 / -140,82 | 1,24 | 15,736 | -779,82 / -141,96 | 15,490 |
| 3 | Estació | 22175 / 6190 | P | -792,14 / -167,74 | 1,24 | 15,724 | -788,99 / -168,63 | 15,495 |
| 4 | Joaquín Ibáñez García | 22330 / 6207 | P | -618,58 / -138,69 | 1,28 | 10,305 | -618,86 / -136,64 | 10,253 |
| 4 | Joaquín Ibáñez García | 22354 / 6216 | P | -608,67 / -143,01 | 1,24 | 9,927 | -608,69 / -144,91 | 9,785 |
| 4 | Joaquín Ibáñez García | 22334 / 6208 | R | -601,91 / -137,72 | 2,80 | 9,745 | -601,96 / -135,64 | 9,776 |
| 4 | Joaquín Ibáñez García | 22338 / 6209 | P | -594,65 / -137,25 | 1,28 | 9,641 | -595,05 / -135,23 | 9,592 |
| 4 | Joaquín Ibáñez García | 22447 / 6230 | P | -579,14 / -140,83 | 1,24 | 9,128 | -579,11 / -143,25 | 8,974 |
| 4 | Joaquín Ibáñez García | 22341 / 6210 | P | -571,23 / -135,52 | 1,24 | 9,039 | -571,30 / -134,10 | 8,967 |
| 4 | Joaquín Ibáñez García | 22445 / 6229 | R | -558,28 / -139,77 | 2,80 | 8,482 | -558,07 / -142,09 | 8,411 |
| 4 | Joaquín Ibáñez García | 22346 / 6211 | P | -554,09 / -134,65 | 1,24 | 8,589 | -554,21 / -133,27 | 8,518 |
| 4 | Torre Sant Vicent | 22349 / 6212 | P | -585,47 / -83,94 | 1,24 | 11,544 | -585,34 / -86,46 | 11,451 |
| 5 | Oceania | 22324 / 6205 | R | -533,30 / -132,17 | 2,80 | 8,015 | -530,84 / -131,88 | 7,936 |
| 5 | Oceania | 22321 / 6205 | R | -535,42 / -114,31 | 2,80 | 8,540 | -532,97 / -114,02 | 8,463 |
| 5 | Torre Sant Vicent | 22361 / 6219 | R | -478,85 / -78,41 | 2,80 | 9,001 | -478,72 / -81,00 | 8,998 |
| 7 | Corte | vía 1155259982 | S | -179,85 / -25,39 | 2,75 | 2,409 | -178,34 / -25,20 | 2,372 |
| 7 | Corte | 912 / 1276 | R | -166,49 / -130,86 | 2,80 | 2,235 | -164,62 / -130,63 | 2,197 |

## Diferencias de alineación

Distancias en metros sobre la normal que parte del bordillo hacia el centro de la puerta. La primera columna métrica es fondo de acera dibujado en el eje del hueco. La segunda mide hasta la primera intersección con el contorno de parcela del juego. La tercera mide hasta el plano del portón. La holgura positiva separa el borde posterior de la acera y la parcela. El retranqueo positivo separa la parcela y el portón. Hay redondeo de coordenadas, por lo que las centésimas solo sirven para comparar modelos.

| Vivienda | Acera | Hasta parcela | Hasta portón | Holgura | Retranqueo | Y puerta − Y borde |
|---|---|---|---|---|---|---|
| 22174 | 3,05 | 3,36 | 3,76 | 0,31 | 0,40 | -0,246 |
| 22175 | 2,97 | 3,18 | 3,27 | 0,21 | 0,09 | -0,229 |
| 22330 | 1,88 | 1,97 | 2,07 | 0,09 | 0,10 | -0,052 |
| 22354 | 1,17 | 1,35 | 1,91 | 0,18 | 0,56 | -0,142 |
| 22334 | 1,88 | 1,95 | 2,08 | 0,07 | 0,13 | 0,031 |
| 22338 | 1,72 | 1,89 | 2,06 | 0,17 | 0,17 | -0,049 |
| 22447 | 0,46 | 0,63 | 2,41 | 0,17 | 1,78 | -0,154 |
| 22341 | 1,14 | 1,19 | 1,42 | 0,05 | 0,23 | -0,072 |
| 22445 | 0,47 | 0,56 | 2,33 | 0,09 | 1,77 | -0,071 |
| 22346 | 1,14 | 1,22 | 1,38 | 0,08 | 0,16 | -0,071 |
| 22349 | 1,20 | 1,22 | 2,52 | 0,02 | 1,30 | -0,093 |
| 22324 | 1,98 | 2,10 | 2,48 | 0,12 | 0,38 | -0,079 |
| 22321 | 1,98 | 2,00 | 2,47 | 0,02 | 0,47 | -0,077 |
| 22361 | 1,20 | 1,36 | 2,59 | 0,16 | 1,23 | -0,003 |
| 912 | 1,73 | 1,75 | 1,89 | 0,02 | 0,14 | -0,038 |

En los quince casos se comprobaron ambos extremos y once puntos intermedios del borde posterior de la acera. Ninguno cayó en la parcela correspondiente. Se verificó el centro del bordillo con radio de 0,33 m y el acceso a 0,57 m delante del portón con radio de 0,31 m. Las quince puertas siguen siendo sólidas en el modelo de partida, con un cierre continuo de 0,30 m. **El alcance del trayecto acaba delante del cierre.** La comprobación no valida que un coche pueda entrar en un garaje privado. Las pruebas están en [viario-a.test.mjs](../../../test/viario-a.test.mjs).

### Qué revisar con el otro agente

1. **Estació**. En las viviendas 22174 y 22175 se mantiene acera sin vado. Falta una foto frontal desde el lado del Moll hacia las entradas de la esquina norte. Comprobar la altura de los umbrales y el encuentro con el cambio de anchura.
2. **Joaquín Ibáñez García**. La ortofoto O2 y V36 sitúan el estacionamiento en el margen de menor Z. La sección se estrecha al cambiar de parcela, cerca de X = −590. Se desplaza el eje útil y se termina la acera antes del contorno. Los casos 22445 y 22447 son prioritarios por la escasa anchura junto a los coches y el retranqueo del cierre. Hace falta foto perpendicular de esos dos portones desde la acera opuesta.
3. **Oceania y Torre Sant Vicent**. Confirmar si los huecos 22321, 22324 y 22361 son realmente rodados. En 22349 y 22361 el muro simulado está a más de un metro del límite. Contrastar la posición de la verja con una foto hacia el norte local desde el carril bici. No se ha prolongado el pavimento público sobre ese espacio privado.
4. **La Corte**. En 912 comprobar la relación entre el vado, la parada y el portón del lado del mar. En 1155259982 falta una vista de frente desde la esquina de Bon Repòs, cerca de X = −180, Z = −25. Se conserva el carácter peatonal de la conexión de partida. En el aparcamiento público, la boca de entrada sur está en −169,24 / −138,03 y la salida norte en −166,86 / −155,97, ambas con 5,08 m de ancho de calzada estimado. No se prolongan dentro de la finca comercial.
5. **Torre y parque**. El volumen y la colisión existentes de la torre se conservan. El juego usa un rectángulo de 12,5 × 13 m centrado en 0,2 / 8. La lectura cenital O4 sugiere un desplazamiento de varios metros hacia el sur local. Verificar el contorno de la torre, el muro, los peldaños y la vegetación del jardín con la otra rama antes de decidir un cambio.
6. Los **otros accesos sin pareja de portón** en los datos de partida siguen abiertos por geometría de boca, ausencia de plaza o reserva. No se certifican los vados particulares que no se ven en las imágenes. Cuando exista una nueva planta privada habrá que volver a cruzar su límite con el pavimento y con los puntos de viaje rápido.

## Relieve y rasantes

Comparación de la altura base del juego con la celda de 5 m del [MDT05 del IGN](fuentes.md) que contiene el punto. La cota absoluta de Brisa es local y suavizada. El muestreo del MDT se obtuvo en metros enteros, por lo que no permite calcular la rampa de un bordillo. La diferencia es una alerta de coordinación para el conjunto de la calle y sus dos frentes.

| Control | X / Z | Y base Brisa | MDT05 | Brisa − MDT |
|---|---|---|---|---|
| Iglesia | -972,00 / -252,00 | 20,58 | 15 | 5,58 |
| Plaça dels Dolors | -1055,60 / -119,80 | 22,79 | 17 | 5,79 |
| Els Dolors sur | -1074,00 / -22,00 | 23,73 | 20 | 3,73 |
| Pau en Bayer | -898,70 / -127,80 | 18,86 | 16 | 2,86 |
| Estació | -815,00 / -80,00 | 17,32 | 15 | 2,32 |
| Mossén Elíes | -758,00 / -94,00 | 15,52 | 14 | 1,52 |
| Tirant | -697,20 / -88,10 | 14,04 | 13 | 1,04 |
| Piscina | -682,00 / -87,00 | 13,70 | 13 | 0,70 |
| Tramuntana | -545,70 / -80,40 | 10,53 | 10 | 0,53 |
| Gran Avinguda | -455,00 / -76,00 | 8,35 | 9 | -0,65 |
| Mossén Escoin | -328,60 / -68,90 | 4,85 | 7 | -2,15 |
| La Corte | -179,00 / -61,00 | 2,52 | 4 | -1,48 |
| Paseo | -17,00 / -49,00 | 1,03 | 2 | -0,97 |
| Farcha | -68,00 / 148,00 | 0,76 | 3 | -2,24 |
| Tarima | 15,20 / 21,00 | 0,17 | 1 | -0,83 |

Se conserva el relieve compartido para no desplazar entradas, cimientos, cauce ni línea de playa en una sola rama. Entre Mossén Elíes y la Corte, el juego pierde unos 13 m y el MDT unos 10 m. Cerca de la iglesia y de Els Dolors las cotas no son intercambiables. Se han resuelto las transiciones locales de acera, los rebajes y el cambio de cota de la vía ciclista sobre el terreno actual. **Queda pendiente la pendiente longitudinal absoluta**, sobre todo entre el centro y la estación. Para corregirla hacen falta una rasante conjunta de ambas ramas y puntos de control de bordillo y umbral, además de distinguir el tablero del puente de Farcha del fondo del cauce.
