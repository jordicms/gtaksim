# B2 junto al casco · Datos para viario

[Resumen](README.md) · [Todos los umbrales](umbrales.csv)

X y Z sitúan el centro del hueco. Y es la cota del terreno del juego. Las medidas van en metros. **Paso** es la mayor franja continua frente al hueco tras descontar los coches aparcados del mismo lado, en línea recta. No describe una maniobra ni acredita un vado. No se ha editado `src/viario/`.

La tabla se genera con `scripts/parcelas-b2/umbrales.mjs`. Su última columna es el recorrido a pie hasta la calzada. «Cochera» y «portón» solo indican un hueco de más de 1,96 m: en el 25 d'Abril son las cristaleras al jardín. El código remite a la tabla final de [Fuentes](fuentes.md).

> **Actualizado.** Los coches ante cocheras se han revisado. Qué se ha quitado y qué se conserva está en la ficha. [Portones y aceras](../../viario-portones/README.md)

## Persianas de Quatre Camins 24 sin acceso a pie

> **Resuelto.** Las cinco están libres y se alcanzan a pie desde que viario retiró los coches. La tabla es el estado anterior.

En BU 19224, los tres coches de este lado dejan unos 0,5 a 0,7 m de acera libre. Los dos portales se han situado en los huecos entre coches y se alcanzan. Las cinco persianas no.

| Acceso | X / Z | Y | Luz | Paso |
|---|---:|---:|---:|---:|
| Quatre Camins 24, cochera | −1108,560 / −45,972 | 23,652 | 2,213 | 0,369 |
| Quatre Camins 24, cochera | −1106,343 / −45,099 | 23,664 | 2,213 | 0,000 |
| Quatre Camins 24, cochera | −1102,383 / −43,539 | 23,687 | 2,013 | 0,000 |
| Quatre Camins 24, cochera | −1100,165 / −42,665 | 23,699 | 2,013 | 0,322 |
| Quatre Camins 24, cochera | −1097,947 / −41,791 | 23,693 | 2,013 | 0,840 |

Coches: −1106,61 / −47,06, −1100,95 / −44,70 y −1095,55 / −42,45. Conviene revisar si esa fila de aparcamiento existe o si está demasiado pegada a la fachada.

## Otros huecos con coche delante

Todos se alcanzan a pie. Lo que queda tapado es la salida recta de un vehículo.

| Acceso | X / Z | Y | Luz | Paso |
|---|---:|---:|---:|---:|
| BU 19211, cochera · 71k | −1150,458 / 6,206 | 24,142 | 2,813 | 0,385 |
| BU 19211, cochera · 71k | −1149,778 / 3,472 | 24,109 | 2,213 | 0,656 |
| BU 19211, cochera · 71k | −1146,970 / −7,812 | 23,989 | 2,813 | 0,000 |
| BU 19213, portal · 71j | −1144,293 / −18,840 | 23,882 | 0,947 | 0,000 |
| BU 19215, cochera · 71h | −1130,574 / −54,540 | 23,565 | 2,613 | 0,785 |
| BU 19215, cochera · 71h | −1126,754 / −53,064 | 23,574 | 2,813 | 1,694 |

Una persiana no acredita por sí sola un garaje ni un vado.

## Portillos del 25 d'Abril

> **Resuelto.** Los rebajes heredados se han quitado y el acceso de coches está en La Comba: [acabado de la zona B](../acabado-zona-b/README.md). Lo que sigue describe el estado anterior.

El cierre nuevo lleva un portillo por casa. Los rebajes del bordillo siguen donde los ponían los jardines deducidos de la base (`keepKerb`), así que ya no coinciden con las puertas. Son portillos de peatones: no se ha acreditado ningún vado.

| Acceso | X / Z | Y | Luz |
|---|---:|---:|---:|
| Portillo 1 | −1273,785 / −136,138 | 23,887 | 1,013 |
| Portillo 2 | −1272,764 / −140,907 | 23,926 | 1,013 |
| Portillo 3 | −1271,742 / −145,676 | 23,965 | 1,013 |
| Portillo 4 | −1270,721 / −150,445 | 24,012 | 1,013 |
| Portillo 5 | −1269,699 / −155,214 | 24,146 | 1,013 |
| Portillo 6 | −1268,678 / −159,983 | 24,279 | 1,013 |
| Portillo 7 | −1267,656 / −164,751 | 24,413 | 1,013 |
| Portillo 8 | −1266,635 / −169,520 | 24,546 | 1,013 |
| Portillo 9 | −1265,613 / −174,289 | 24,680 | 1,013 |
| Portillo 10 | −1264,592 / −179,058 | 24,814 | 1,013 |
| Portillo 11 | −1263,570 / −183,827 | 24,948 | 1,013 |
| Portillo 12 | −1262,549 / −188,595 | 25,082 | 1,013 |
| Portillo 13 | −1261,527 / −193,364 | 25,216 | 1,013 |
| Portillo 14 | −1260,505 / −198,133 | 25,350 | 1,013 |
| Portillo 15 | −1259,484 / −202,902 | 25,600 | 1,013 |
| Portillo 16 | −1258,462 / −207,671 | 25,925 | 1,013 |
| Portillo 17 | −1257,441 / −212,440 | 26,249 | 1,013 |
| Portillo 18 | −1256,419 / −217,208 | 26,574 | 1,013 |

Rebajes que siguen en el bordillo de este frente, por la puerta que los originó:

| X / Z de la puerta anterior | Luz |
|---:|---:|
| −1273,29 / −141,10 | 1,28 |
| −1271,75 / −148,11 | 1,28 |
| −1271,24 / −150,63 | 1,28 |
| −1269,76 / −157,61 | 1,28 |
| −1269,28 / −160,14 | 1,28 |
| −1267,74 / −167,16 | 1,28 |
| −1267,16 / −169,67 | 1,28 |
| −1265,57 / −176,62 | 1,28 |
| −1265,00 / −179,12 | 1,28 |
| −1263,76 / −184,52 | 1,28 |
| −1261,35 / −195,01 | 1,28 |
| −1260,64 / −198,14 | 1,28 |

Hay uno más en La Comba, de BU 19350, hacia −1293,10 / −232,29, luz 1,24.

El acceso de vehículos a la urbanización no se ha localizado y no se dibuja.

## Otros accesos nuevos

| Acceso | X / Z | Y | Luz | Paso |
|---|---:|---:|---:|---:|
| Montevideo 3, portón granate | −1261,335 / −285,943 | 34,050 | 4,213 | 4,213 |
| Uruguay 13, portón | −1254,564 / −290,060 | 34,485 | 3,413 | 3,413 |
| La Comba 22, CP 5652, puerta | −1254,015 / −242,029 | 28,305 | 1,113 | 1,113 |
| Uruguay 11, portón | −1242,108 / −277,375 | 32,368 | 2,813 | 2,813 |
| Taller CP 5262, portón de la esquina | −1215,311 / −82,817 | 23,234 | 4,213 | 4,213 |
| Oliveres, solar CP 5411 | −1143,545 / −21,850 | 23,853 | 2,413 | 2,413 |

## Bocas de las hileras de Muntaner

CP 5263 conserva abiertas cuatro bocas de servicio. Solo se dibujan los pilares. Los pasos interiores no se han tocado.

| Boca | De X / Z | A X / Z | Ancho |
|---|---:|---:|---:|
| Norte, este | −1245,6 / −93,3 | −1255,3 / −95,5 | 9,9 |
| Norte, oeste | −1362,1 / −119,9 | −1366,9 / −121,0 | 4,9 |
| Sur, este | −1257,2 / −41,6 | −1266,3 / −43,7 | 9,3 |
| Sur, oeste | −1371,6 / −67,6 | −1381,2 / −69,8 | 9,8 |

## Puertas dentro de un cierre

72 puertas de 275 dan a un patio o jardín cerrado y constan como «cerrado» en la tabla. A la calle da su portón o su portillo.

# Casillas −6,0, −7,0, −6,1 y −7,1

[Ficha](casco.md) · [Todos los umbrales](umbrales-casco.csv)

## Persianas sin acceso a pie por un coche aparcado

El hueco está donde se ve en la foto. El coche deja menos paso del que necesita una persona. Tres portales vecinos se han corrido entre 0,4 y 0,9 m hasta el hueco entre coches y se alcanzan: los de CP 5379, 5251 y 5143.

| Finca | Uso | X / Z | Luz |
|---|---|---:|---:|
| CP 5358 | Cochera | −1078,5 / 138,4 | 2,8 |
| CP 5383 | Cochera | −1060,8 / 145,3 | 2,0 |
| CP 5380 | Portón en arco, única entrada | −1043,3 / 146,1 | 1,9 |
| CP 5379 | Cochera | −1038,0 / 146,4 | 2,8 |
| CP 5379 | Cochera | −1020,9 / 147,3 | 3,0 |
| CP 5400 | Cochera | −1026,5 / 72,3 | 3,0 |
| CP 5400 | Cochera | −1019,9 / 72,7 | 2,7 |
| CP 5251 | Cochera | −1163,6 / 139,8 | 2,7 |
| CP 5143 | Cochera | −1133,5 / 166,0 | 2,7 |
| CP 5256 | Cochera | −1123,4 / 142,0 | 2,3 |
| CP 5144 | Cochera | −1136,2 / 180,1 | 2,7 |

Casi todas están en Mestre Cubells, entre X −1168 y −1020. Conviene revisar esa fila de aparcamiento: hay una cochera cada pocos metros y los coches las tapan.
