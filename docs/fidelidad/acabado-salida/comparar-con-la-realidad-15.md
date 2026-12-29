# Comparar con la realidad, 15: puertas con algo delante, en toda la ciudad

Referencia, solo mirada en la web y sin guardar ninguna foto: ortofoto del PNOA de julio de 2024. No se ha tocado el contorno de ninguna casa, ni el suelo, ni el relieve.

## Qué se ha comprobado

Las 15.650 entradas del juego: 6.427 puertas de finca, 6.752 portales, 1.797 garajes y 674 locales. Contra los coches aparcados, contenedores, árboles, farolas, señales, bancos, papeleras, jardineras, postes y bolardos.

- A pie tiene que quedar libre 1,2 m delante de la puerta. En un local ancho basta con 1,1 m para entrar.
- Donde entra un coche tiene que quedar libre hasta la calzada. Un bolardo solo cuenta en estas.
- No cuenta lo que está en la acera de enfrente.

Había 438 avisos y quedan 131.

## Qué se ha corrido

354 piezas: 206 coches y 148 de mobiliario (51 farolas, 27 árboles, 37 bolardos, 10 contenedores y otras 23). Ninguna se ha quitado, no aparece ninguna nueva y cada coche conserva su modelo y su pintura. La mitad de los coches se mueve 1,3 m o menos; la mitad del resto, 1 m o menos.

- Un coche que está en la ortofoto no se corre más de 2 m. Uno llega a 2,1. Los de las filas repartidas por cálculo pueden pasar al hueco siguiente, hasta 11,5 m. Si hace falta se aparta también el vecino.
- Un árbol medido se corre hasta 1,2 m. Unos pocos van algo más lejos, porque en la foto el tronco cae a un lado.
- El resto, unos 3 m como mucho. Ningún coche sale de su franja ni se pone en una boca de calle, y ninguna pieza corta la acera. En las plazas pintadas el coche pasa a otra plaza y la suya no se dibuja.

La lista está en `src/viario/corridos.js` y la rehace `node scripts/puertas/corre.mjs --escribe`. En `src/survey.js` se corre a mano un coche de Ferrandis Salvador, del metro 712 al 714,7.

## Qué se queda delante

Está puerta a puerta en `scripts/puertas/conocidas.mjs`.

| Avisos | Motivo |
|---|---|
| 57 | Coches contados en la ortofoto, casi todos en Heliòpolis. En la mayoría la foto enseña el coche justo ahí; en unos once está algo más a un lado o no se ve, pero no cabe por los vecinos. El sitio exacto de la puerta es estimado |
| 37 | Filas del casco y de las villas con las puertas tan seguidas que no queda hueco dentro de su franja de aparcamiento |
| 16 | Árboles medidos |
| 7 | Las plazas en batería de Ferrandis Salvador, que en la foto pasan por delante de las fincas |
| 5 | Contenedores en grupo que no caben a un lado |
| 2 | Un mueble entre dos puertas |

De los que se quedan se han mirado en la foto 73 coches, árboles, bancos y contenedores, y las plazas de Ferrandis Salvador.

Después de corridas se han mirado en el juego 17 sitios del casco, las villas, el paseo y Heliòpolis. Las puertas quedan libres salvo las de la lista.

También se han mirado los retoques de la entrega anterior: los tres tonos rojos (1923, 1923/3 y 2563), el cierre de la 2384 y los dos coches de Tomillar. Están bien.

La prueba es `test/puertas-libres.test.mjs`: falla si algo que no esté en la lista tapa una puerta, y dice qué pieza y dónde.
