# B4 sur · Accesos para viario

[Todos los umbrales](umbrales-sur.csv) · [B4.3 y B4.4](viario-este.md) · [B4.5 y B4.6](viario-oeste.md)

X y Z sitúan el centro del hueco. Y es la cota del terreno del juego. Las medidas van en metros. **Paso** es la mayor franja continua frente al hueco tras descontar los aparcados del mismo lado, en línea recta. No describe una maniobra ni acredita un vado. No se han cambiado bordillos, señales, pasos ni coches.

`umbrales-sur.csv` se genera con `scripts/parcelas-b4/umbralesSur.mjs`. Su última columna es el recorrido a pie hasta la calzada.

> **Actualizado.** En el juego actual los siete portones de Jaume I y las puertas de Farja están libres y se alcanzan a pie. Las dos tablas de coches describen el estado anterior.

<a id="b47"></a>
## B4.7

Todas las puertas de los cierres se alcanzan a pie con los coches en su sitio. No hay ninguna bloqueada.

### Portones con coche delante

Son huecos de vehículo a los que la plaza dibujada en Jaume I quita el paso recto.

| Portón | X / Z | Y | Luz | Paso | Centro del coche |
|---|---:|---:|---:|---:|---|
| Jaume I 134, CP 5678 · 47c | −452,412 / 267,699 | 3,801 | 3,1 | 0,096 | −449,551 / 268,440 |
| Jaume I 136, CP 5679 · 47c | −452,200 / 272,800 | 3,721 | 3,0 | 0,859 | −449,260 / 274,508 |
| Jaume I 140, CP 5681 · 47d | −450,947 / 292,997 | 3,538 | 2,7 | 0 | −448,388 / 292,712 |
| Jaume I 142, CP 5682 · 47d | −450,424 / 302,601 | 3,470 | 3,0 | 1,816 | −447,787 / 304,848 |
| Jaume I 146, CP 5684 · 47e | −449,282 / 323,999 | 3,333 | 2,9 | 0 | −446,684 / 323,048 |
| Jaume I 148, CP 5685 · 47f | −448,469 / 339,001 | 3,250 | 2,8 | 1,469 | −445,567 / 341,240 |
| Jaume I este, CP 5865 · 47j | −433,734 / 340,981 | 3,109 | 3,4 | 0 | −436,877 / 340,984 |

### Puertas de la hilera de Farja con coche delante

CP 6020 tiene una puerta de 1 m por vivienda sobre la acera sur de Farja. Por la acera se pasa, pero para cruzar hay que buscar el hueco entre coches. No se ha comprobado con una vista fechada si las plazas de este tramo son esas.

| Puerta | X / Z | Y | Paso recto | A pie hasta la calzada |
|---|---:|---:|---:|---:|
| Esquina de Jaume I | −418,655 / 221,822 | 4,022 | 0 | 11,6 |
| Centro | −380,572 / 220,210 | 3,406 | 0 | 11,9 |
| Este 1 | −369,146 / 219,763 | 3,276 | 0 | 10,7 |
| Este 2 | −363,229 / 219,513 | 3,219 | 0 | 16,8 |
| Este 3 | −357,312 / 219,262 | 3,167 | 0 | 23,0 |
| Este 4 | −351,396 / 219,012 | 3,114 | 0 | 19,7 |

### Ejes de los callejones

El eje del juego no va por el centro del hueco entre fincas de Catastro. Para no pisar el carril, los cierres se han retirado hasta 2,2 m del eje. Si se corrige el eje, pueden volver a su lindero.

| Vía | X / Z del eje | Hueco a la montaña o al norte | Hueco al mar o al sur | Centro real respecto al eje |
|---|---:|---:|---:|---|
| Gladiol 24884003 | −486,2 / 262,9 | 2,00 | 2,85 | 0,4 m hacia +X |
| Gladiol 24884003 | −486,7 / 290,9 | 2,10 | 2,85 | 0,4 m hacia +X |
| Gladiol 24884003 | −486,3 / 319,0 | 1,85 | 2,10 | 0,1 m hacia +X |
| Gladiol 24884003 | −485,7 / 347,0 | 0,80 | 1,80 | 0,5 m hacia +X |
| Magnòlia 24884002 | −550,3 / 292,0 | 1,50 | 1,00 | 0,25 m hacia −Z |
| Magnòlia 24884002 | −516,7 / 293,3 | 1,95 | 0,85 | 0,55 m hacia −Z |
| Magnòlia 24884002 | −494,3 / 294,2 | 1,60 | 1,00 | 0,3 m hacia −Z |

El ramal 24884004 va por dentro de CP 5478 y 5479 entre X −519,7 y −522,9. En el juego es un callejón abierto y se ha dejado así.

<a id="b48"></a>
## B4.8

Todas las puertas de los cierres se alcanzan a pie con los coches en su sitio. Ningún portón de vehículos tiene un aparcado delante.

### Puertas de la hilera de Farja con coche delante

Es la continuación hacia el mar de la tabla de B4.7. CP 6020 tiene una puerta de 1 m por vivienda sobre la acera. Por la acera se pasa; para cruzar hay que buscar el hueco entre coches.

| Puerta | X / Z | Y | Paso recto | A pie hasta la calzada | Coche |
|---|---:|---:|---:|---:|---|
| Este 5 | −345,479 / 218,762 | 3,062 | 0 | 14,0 | −344,491 / 223,774 |
| Este 6 | −339,562 / 218,512 | 3,010 | 0,643 | 8,4 | −341,366 / 223,631 |
| Este 7 | −329,840 / 218,301 | 2,923 | 0 | 10,5 | −331,990 / 223,204 y −328,865 / 223,061 |

### Acera de tierra de Ferrandis Salvador

El lindero de Catastro cae dentro de la acera dibujada, que tiene 1,76 m de ancho. Los cierres se han metido hasta el borde interior. Si se corrige la acera, pueden volver al lindero.

| Finca | X / Z del lindero | Entra en la acera | Retirada del cierre |
|---|---:|---:|---:|
| CP 6015 con 6016 | −158,2 / 283,6 | 0 | 0,10 |
| CP 6014 con 6015 | −149,6 / 269,8 | 0,08 | 0,26 |
| CP 6013 con 6014 | −139,0 / 252,7 | 0,26 | 0,44 |
| CP 6012 con 6013 | −124,5 / 229,2 | 0,43 | 0,60 |

### Senda de las adosadas

La senda 1154586447, entre CP 5870 y 5871, roza la casa BU 20996. Ya pasaba en la base. Se puede recorrer a pie entre (−285,3, 235,6) y (−284,6, 256,2), un poco al lado de su eje.
