# E · norte · Notas para viario

[Índice](README.md)

**Actualizado:** las aceras y los portones de esta nota se han revisado con la ortofoto. Lo que ha cambiado y lo que queda está en [viario-portones](../../viario-portones/README.md#d-e4-y-e5).

No se ha cambiado ninguna calzada, bordillo, paso ni aparcamiento.

## Matilde Salvador: el eje pasa pegado a las fincas del norte

De X −700 a X −553, la linde norte del Catastro (CP 4812) queda a 1,3–2,6 m del eje y la linde sur (CP 4813 y 4836), a 3,9–4,1 m. Entre fincas hay solo de 5,2 a 6,5 m. La calzada de 4,4 m con dos aceras no cabe.

- **El eje:** iría mejor 1,2 m más al sur, con una sola acera estrecha. No lo he tocado.
- **Mientras tanto:** los cierres de la CP 4812 se han metido en la finca de 2,1 a 3,0 m para dejar libres la calzada y la acera que dibuja E1. Si se mueve el eje, se rehacen con `node scripts/parcelas-e-norte/lindes.mjs`.

| Frente de la CP 4812 | X / Z del centro | Retirada |
|---|---:|---:|
| Poniente | −688 / 1286 | 2,14 |
| Junto al primer pasaje | −655 / 1292 | 2,24 |
| Entre el primero y el segundo | −640 / 1295 | 2,64 |
| Junto al segundo pasaje | −628 / 1296 | 2,96 |
| Entre el segundo y el tercero | −596 / 1301 | 2,98 |
| Levante | −561 / 1306 | 2,94 |

Los tres edificios que pisaban la calle (BU 16138, 16147 y 16160) no eran casas, sino la entrada a los garajes. Están corregidos en fachadas. Las tres bocas quedan abiertas en X −667…−662, −624…−620 y −572…−568.

En el resto de calles, la mayor retirada es de 0,82 m, en la CP 4878.

## Coches aparcados ante un portón

Medido con las calles nuevas de E. «Libre» es la mayor franja recta que queda delante. Son 3 de 56 portones y a todos se llega a pie. La posición del portón es aproximada, así que se puede mover el coche o el portón. Se repite con `node scripts/parcelas-e-norte/umbrales.mjs`.

| Casilla | Finca y calle | X / Z del portón | Luz | Libre | Coches en |
|---|---|---:|---:|---:|---|
| −4,7 | CP 4812 · Carrer de Matilde Salvador | −685,81 / 1286,35 | 3,41 | 0,83 | −687,68 / 1289,57 |
| −4,7 | CP 4812 · Carrer de Matilde Salvador | −681,99 / 1287,09 | 3,41 | 0,56 | −681,68 / 1290,47 |
| −4,7 | CP 4833 · Carrer de Xarq Al-Andalus | −654,48 / 1424,14 | 3,41 | 0,00 | −656,66 / 1424,35 |
