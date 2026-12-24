# Lo verde, los taludes y el suelo

Parejas de antes y después en Alta, con el acabado puesto. «Antes» es `e7c2c81e`.

## Palmeras (`palmeras/`)

**Hecho.** Una sola palmera para toda la ciudad (`src/flora/palmera.js`), con dos portes: canaria, gruesa y de corona ancha, y datilera, más alta y fina. Tronco con las marcas de las hojas cortadas, hojas arqueadas que caen por su peso, hojas secas bajo la corona y penacho. La usan Ferrandis Salvador, l'Avinguda de Castelló, la playa, las avenidas, los jardines y las parcelas. Mismos sitios y alturas que antes.

**Coste.** Tres versiones según la distancia (en móvil, dos) y dos lotes para toda la ciudad (`palmeral.js`). Miles de caras por cuadro, antes → ahora:

| Vista | Alta | Móvil |
|---|---|---|
| Ferrandis | 1.228 → 1.013 | 598 → 530 |
| Castelló | 1.725 → 1.616 | 881 → 810 |
| Heliòpolis | 988 → 909 | 432 → 432 |
| Pinar | 1.788 → 1.684 | 857 → 860 |

El tiempo por cuadro sale igual en Alta.

**Estimado.** Qué palmera es canaria y cuál datilera se decide por la altura (datilera por encima de 8,4 m); no hay inventario municipal en el proyecto.

## Árboles y setos (`arboles/`)

**Hecho.** Pinos, cipreses, olivos, naranjos, matas y setos comparten hojas dibujadas por especie (`src/flora/follaje.js`), con luz de volumen en la copa y troncos pardo-grises en vez de rojizos. Los setos recortados son macizos con textura de hoja (`src/flora/seto.js`). Las siluetas lejanas salen de las mismas hojas y tienen el tono de los árboles de cerca. Mismo sitio, altura y anchura.

**Coste.** Miles de caras por cuadro, antes → ahora. El tiempo sale igual o menor en Alta; en móvil, igual (±0,6 ms).

| Vista | Alta | Móvil |
|---|---|---|
| Bosque | 627 → 574 | 281 → 258 |
| Huerto | 1.178 → 830 | 465 → 286 |
| Seto de Heliòpolis | 1.033 → 952 | 453 → 436 |
| Castelló | 1.523 → 1.447 | 695 → 611 |

**Estimado.** El tono de cada especie. La especie de cada árbol es la que ya tenía el juego.

## Taludes de la N-340 (`taludes/`)

**Hecho.** La luz de cada vértice sale de sus vecinos, así que la ladera se ve lisa y sin dientes de sierra. Donde la tierra cae hay tierra con regueros, hierba seca y matas; arriba y en lo llano sigue el césped. Sirve para cualquier obra hecha con las piezas de `src/viario/carretera/explanacion.js`, y las laderas bajas del resto de la ciudad reciben la misma tierra.

**Estimado.** Cuánta tierra asoma y el sitio de cada mata.

## Paso inferior junto al hospital (`paso-hospital/`)

**Hecho.** El Carrer de Santa Àgueda pasa bajo la N-340 en (−1107, −808) por un vano en esviaje de 9,4 m, con estribos, aletas, barandilla, biondas y taludes. Antes se cruzaban a nivel. Coches, peatones y GPS distinguen los dos pisos (`src/viario/n340/hospital.js`, alta en `src/viario/d1/niveles.js`). La Comba no cambia.

**Estimado.** Las cotas: el relieve del juego no separa los dos niveles, así que la nacional sube medio metro y la calle baja unos cuatro. Quedan 3,8 m libres y pendientes por debajo del 8 %. También son estimados el vano y las defensas.

**Pendiente.** Contrastar altura libre y muros con una foto a pie de calle.

## Solares y campos (`suelo/`)

**Hecho.** El terreno llano deja de ser un color liso: la hierba amarillea y clarea a rodales, y la tierra lleva grano, guijarros y matas ralas (`src/terrain.js`). En cada parcela se dibujan las calles labradas entre los naranjos, los surcos de los campos y, en los solares, zahorra y rodadas (`src/suelo.js`). Las losas verdes de los jardines tienen césped (`pradera`, en `src/flora/seto.js`).

**Coste.** En ordenador, unos 0,6 ms más por cuadro cuando casi toda la pantalla es suelo (7,7 → 8,4 ms ante el hospital); en móvil, igual.

**Estimado.** El dibujo de surcos y rodadas: sigue el lado más largo de cada parcela, no una foto.

Los céspedes que aún eran baldosa pintada (Vilamar, Ribalta, algún hotel) se cambian en [la costa](../costa/README.md).
