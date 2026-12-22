# B5 · Notas para viario desde las fachadas

[Índice](README.md) · [Todos los umbrales](umbrales.csv)

No se ha cambiado ninguna traza, bordillo, paso ni aparcamiento. X, Z e Y van en metros del juego. «Libre» es la mayor franja recta que queda ante el acceso al descontar los coches aparcados de su lado. En el CSV, `peatonal` es la distancia al paseo o a la senda cuando no hay calzada cerca, y `cerrado` son puertas de casa dentro de una finca vallada.

<a id="b51"></a>
## −1,−2

### Aparcados ante un acceso

| Acceso | X / Z | Y acera | Luz | Libre | Coches en |
|---|---:|---:|---:|---:|---|
| Portón de Ordesa · La Corte | −155,874 / −202,803 | 1,665 | 3,89 | 1,38 | −158,455 / −200,168 y −157,691 / −206,027 |
| Portón de La Corte 55 | −148,510 / −265,205 | 1,381 | 3,41 | 0,00 | −150,949 / −265,029 |
| Portón de La Corte 51 | −142,891 / −311,705 | 1,257 | 3,41 | 2,15 | −145,394 / −314,527 |
| Cochera del 49 | −142,328 / −316,637 | 1,246 | 2,91 | 1,81 | −145,394 / −314,527 |
| Portillo del 49 | −141,460 / −324,171 | 1,230 | 0,99 | 0,25 | −143,920 / −326,300 |
| Portón del 49 | −141,152 / −326,652 | 1,224 | 3,41 | 0,34 | −143,920 / −326,300 |
| Portón norte del 49 | −139,493 / −340,024 | 1,197 | 3,01 | 1,75 | −142,445 / −338,073 |

Todos se alcanzan a pie. Los más claros son los del 55 y el 49, con un coche justo delante del portón.

### Otras notas


- **Paso entre Ordesa y La Corte 55 (vía 24034297).** Va de −157,8 / −225,4 a −36,9 / −235,4 con 2,75 m de ancho. Entre las lindes catastrales hay de 1,4 a 1,5 m. Para que siga transitable, los cierres se separan 1,1 m del eje: hasta 0,5 m en Ordesa y La Corte 55 y hasta 1,3 m en el extremo de Venecia que da al paseo. Conviene dejar la vía en 1,45 m y llevar su extremo este de Z −235,4 a −234,0. Entonces los cierres pueden volver a la linde en `src/parcelasB5/norte/lindes.js`.
- **La Corte 38 y 40.** Conservan el vado que ya tenían, en su sitio.

<a id="b58"></a>
## −1,1

### Aparcados ante un acceso

| Acceso | X / Z | Y acera | Luz | Libre | Coches en |
|---|---:|---:|---:|---:|---|
| Portillo del 18 | −117,605 / 217,463 | 1,017 | 1,19 | 0,85 | −116,706 / 221,031 |
| Portón del 19 | −92,377 / 208,001 | 0,831 | 4,01 | 0,59 | −96,290 / 206,636 |
| Portillo del 19 | −94,274 / 211,060 | 0,835 | 1,19 | 0,00 | −96,290 / 206,636 y −98,185 / 209,736 |
| Portillo del 21 | −111,929 / 239,810 | 0,851 | 1,19 | 0,00 | −115,164 / 237,625 |
| Portillo del 25 | −153,392 / 307,900 | 0,763 | 1,09 | 0,00 | −156,466 / 305,435 |
| Portón sur del 25 | −159,824 / 318,431 | 0,758 | 4,01 | 1,64 | −162,149 / 314,735 |
| Portillo sur del 25 | −162,012 / 322,015 | 0,758 | 1,19 | 0,00 | −165,937 / 320,935 |

Todos los accesos se alcanzan a pie rodeando los coches.

<a id="bordillos"></a>
### Bordillos de la avenida

El módulo de la avenida mantiene libre 1,47 m de acera al lado del mar y 1,45 m al de tierra. Lo comprueba `test/corte.test.mjs`. La linde catastral deja menos en casi todo el tramo. Los cierres se han retranqueado lo necesario: nada en el 17, 1,24 m en la junta central del 25 y nada en la curva del 27. Al lado de tierra son entre 0,2 y 0,4 m.

| Frente | Bordillo, X / Z | Y | Del bordillo a la linde |
|---|---:|---:|---:|
| 19 | −99,346 / 216,161 | 0,858 | 1,34 |
| 21, norte | −110,289 / 234,151 | 0,868 | 1,13 |
| 21, centro | −122,452 / 254,151 | 0,854 | 0,89 |
| 21, sur | −134,614 / 274,151 | 0,822 | 0,67 |
| 25, norte | −149,870 / 299,166 | 0,787 | 0,33 |
| 25, puertas | −155,369 / 308,166 | 0,779 | 0,33 |
| 25, sur | −166,367 / 326,166 | 0,775 | 0,29 |
| 27 | −174,172 / 337,877 | 0,787 | 0,94 |
| 18 | −110,777 / 209,188 | 0,992 | 1,13 |
| 20 | −118,690 / 222,194 | 1,005 | 1,28 |

En las vistas 58ag y 58ah, de noviembre de 2024, la acera del 25 tiene un ancho normal. El bordillo del juego parece estar más de 1 m demasiado cerca de las fincas entre Z 270 y 330. Al corregirlo, los cierres pueden volver a la linde: basta con cambiar `b19`, `p21`, `p25` y `p27` en `src/parcelasB5/sur/tapiasMar.js`.

La linde del 20 con el 22 es el límite con B4.8. El cierre del 20 empieza en −124,77 / 229,25, a 0,2 m de la linde.

<a id="bajada"></a>
### Pasarela de la bajada (vías 1149637076 y 145788275)

La pasarela va de −138,8 / 284,2 a −106 / 287,8 y cruza la esquina sur de la finca 21. El paso real discurre entre las lindes del 21 y del 25:

| Punto | Linde del 21 | Linde del 25 | Entre los dos puntos |
|---|---:|---:|---:|
| Avenida | −139,25 / 282,80 | −141,30 / 286,20 | 4,0 |
| Arena | −120,30 / 294,60 | −121,70 / 299,50 | 5,1 |

Para que la bajada siga abierta, el cierre del 21 se ha retirado al norte de la pasarela, de −137,55 / 282,40 a −115,30 / 284,75. La franja que queda fuera es de la finca. Cuando la pasarela se lleve entre las dos lindes, hay que devolver el cierre a su sitio.

### Vial de servicio (vía 1154988392)

Atraviesa la finca del 18, de −106,9 / 213,2 a −219,7 / 204,9. En la vista de 2024 hay un portón negro en ese punto, así que parece privado. Se deja el hueco abierto, de 3,4 m en la avenida y de 3,0 m en el fondo, porque el juego lo cuenta como transitable. Si se retira del viario, se puede volver a poner el portón.

<a id="playa"></a>
## 0,−1 · 0,−2 · 0,1

Sin observaciones. Ningún cierre llega al paseo, a la tarima ni a la arena de estas casillas.
