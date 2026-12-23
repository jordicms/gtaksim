# Portones tapados y aceras dentro de fincas · B, C, D y E

Arreglos del viario en las zonas ya unidas. En B y C no se ha movido ninguna puerta, fachada ni valla. Lo de D y E está [al final](#d-e4-y-e5).

## Portones con un coche delante

Se han mirado 103 puertas de coche en la ortofoto del PNOA (vuelo de julio de 2024). La lista completa está en [portones.csv](portones.csv).

| Resultado | Puertas |
|---|---:|
| Libres | 64 |
| Coche corrido dentro de su fila, queda parte tapada | 3 |
| Se conserva el coche | 36 |

- **Se quita** el coche donde la ortofoto no enseña ninguno. También donde los árboles o la sombra no dejan verlo: ahí es **estimado** (Doctor Jorge Comín y les Oliveres).
- **Se corre** donde hay una fila real con sitio: diez coches de Mestre Cubells, su entorno y Tárrega. En la finca CP 5380 de Mestre Cubells, el arco es la única entrada de la casa y ahora se pasa a pie.
- **Se conserva** donde se ve un coche o una fila de verdad delante: Mestre Cubells, Conde Bau, Joan Fuster, Holanda y Manuel Sanchis Guarner, sobre todo. La ortofoto es de un solo día y no dice si allí hay vado.

Las reservas están en `src/viario/portones.js`. Cada fila lleva la finca o el edificio al que sirve.

## Aceras que entraban en una finca

`scripts/viario-tapias.mjs` mide la distancia del eje a la linde del Catastro en C4–C9 y la guarda en `src/viario/tapias.js`. La acera acaba en esa linde, con dos límites:

- nunca baja de 0,86 m, lo que piden las pruebas de paso;
- junto a una farola, un árbol o un contenedor conserva el ancho necesario para pasar.

Se han recortado 123 tramos. Los metros de acera que entran más de 15 cm pasan de 4287 a 1692.

### Lo que no cabe

Entre el bordillo dibujado y la linde queda menos de 0,86 m. Para arreglarlo habría que estrechar la calzada, y las fuentes no lo miden.

| Calle | Lado de la finca | Sigue entrando |
|---|---|---:|
| Bisbe Serra | 1488 | hasta 2,2 m |
| Bisbe Serra | 1494, 1512 | hasta 1,1 m |
| la Pedrera | 1703, 1706, 1718 | hasta 1,8 m |
| Holanda | 1558, 1596 | hasta 2,4 m |
| València | 1495, 1496, 1512, 1638 | hasta 1,3 m |
| Ángel Sánchez Gozalbo | 1555, 1562 | hasta 1,3 m |
| Suècia | 1553 | hasta 1,0 m |
| l'Alger | 1555 | hasta 1,0 m |
| Vilaroig | 1413, 1426, 1594 | hasta 1,0 m |
| Oviedo | 1494 | hasta 0,8 m |
| els Baladres | 1631 | hasta 0,8 m |
| Noruega, Dinamarca, Estellés, Vistabella, Ràdio Castelló, la Corte (1396) | varias | hasta 0,7 m |
| Colòmbia, junto al camping | 1422 | hasta 0,4 m |

En Colòmbia la acera entraba 2,3 m.

Tampoco se han tocado:

- las plazas en batería de Mas Vell, que entran 2,7 m en la 1488;
- las calles sin acera medida (Passeig, Sardana, Puig, Korinto, Micalet), donde lo que pisa la finca es la calzada;
- la franja de arena de Pilar Coloma.

## Comparativas

Antes a la izquierda, después a la derecha.

| | |
|---|---|
| Violant de Casalduch, CP 1251 | ![](comparativas/violant-1251.jpg) |
| Doctor Jorge Comín, los Príncipes | ![](comparativas/comin-principes.jpg) |
| Ràdio Castelló, CP 1559 | ![](comparativas/radio-castello-1559.jpg) |
| García Sangüesa, acera norte | ![](comparativas/sanguesa-norte.jpg) |
| Ángel Sánchez Gozalbo, CP 1553 y 1555 | ![](comparativas/sanchez-gozalbo.jpg) |
| Colòmbia, junto al camping | ![](comparativas/colombia.jpg) |

## D, E4 y E5

Mirado en la ortofoto del PNOA de julio de 2024.

### Aceras

En D y E la línea del Catastro muchas veces no es el muro. Solo se ha recortado la acera donde la ortofoto enseña el muro sobre esa línea y el cierre puede volver con ella.

| Calle | Qué se ha hecho |
|---|---|
| Albacete, CP 4913, 4914 y 4912 | Acera recortada. El muro avanza de 0,5 a 0,9 m. Se quita un aparcamiento dibujado sobre la 4913. |
| Joanot Martorell, CP 5173, 5174 y 5183 | Acera recortada. El muro avanza unos 0,7 m. |
| Romerets sur, CP 5177 | Acera recortada. El muro avanza 0,3 m. |
| Vila-real, CP 5097 | Acera recortada. El muro avanza de 0,2 a 0,3 m. |
| La Punta, CP 4608, 4609 y 4614 | El muro da a la calzada. Se quita la acera de ese lado y el muro avanza hasta 0,3 m. |

Se conserva la acera, porque es real y la línea del Catastro la cruza:

| Calle | Qué enseña la ortofoto |
|---|---|
| Romerets, CP 5458, 5456 y 5282 | Al norte de Z 540 el muro está a 3,9–4,3 m del eje, donde acaba la acera del juego. |
| Columbretes, CP 4606 | La línea pasa por delante de los coches aparcados. |
| La Punta 25, CP 4612 | Lo mismo: aparcamiento y acera son reales. |
| Torreblanca, CP 4626 | La línea va por el centro de la acera. |
| Cervantes, CP 5157, 5158, 5172 y 5109 | Acera y plazas reales. |
| Jaume I y els Terrers, CP 4810 | Acera real de unos 2 m o más. |
| Albacete, CP 4996 y 5000 | El muro está a unos 4,8 m del eje. |
| Almenara, CP 4606 y 4607 | Lo comprobó la sesión de calles. |

Queda pendiente. El muro sí está sobre la línea, pero la fila de coches dibujada o la forma de la calle no dejan que el cierre vuelva. Recortar solo la acera dejaría una franja de tierra:

| Calle | Entra hasta |
|---|---:|
| Romerets, CP 5282 (al sur de Z 540), 5183, 5180, 5184 y 5182 | 2,3 m |
| Quatre Vents, CP 5042 y 5049 | 1,5 m |
| Albacete, CP 4995 | 1,1 m |
| Castell Sufera, CP 4992 | 1,1 m |

Las diferencias de medio metro o menos no se tocan: es el margen de la ortofoto.

Metros de acera que entran más de 30 cm en una finca: de 3093 a 2909. La mayor parte de lo que queda es acera real o diferencia menor que el margen de la ortofoto.

### Aceras sin paso

En C1, C2, C3 y B5 había aceras donde no cabía una persona de 0,32 m de radio. Ahora cabe en todas las que se dibujan con 0,65 m o más. Girona se corre 0,42 m al sur y Carta Pobla hasta 0,6 m, según la ortofoto. Detrás de la fila norte de Girona no se dibuja acera. El ancho del lado derecho de la vía 46581987 (C3) es **estimado**.

### Portones

| Finca | X / Z | Resultado |
|---|---:|---|
| CP 5194, Centre de Salut | −927,74 / 429,54 | Se conservan los coches: aparcan ahí de verdad. |
| CP 5000, Jaume I | −423,89 / 869,21 | Se quita el coche del sur. El del norte se ve en la ortofoto. |
| CP 4910, Jaume I | −402,59 / 1101,11 | Libre |
| CP 4915, Jaume I | −417,21 / 1129,14 | Libre |
| CP 5161, Vila-real | −222,80 / 862,72 | Libre. **Estimado:** lo tapa un árbol. |
| CP 5035, Frares | −553,15 / 980,89 | Libre. **Estimado:** lo tapan los árboles. |
| CP 4812, Matilde Salvador | −685,81 y −681,99 / 1287 | Se quitan los dos portones: ahí hay un seto y una piscina. |

### Cierres nuevos

Frares, CP 4991: faltaban los lados de Lluís Vives y Castell Sufera. El muro crema y el portón verde de Lluís Vives salen de la foto del Catastro que cita la sesión de costuras. La altura, el seto, el sitio del portón y todo el lado de Castell Sufera son **estimados**.

La Òpera, CP 4811: faltaba el lado de Jaume I y el final de Matilde Salvador, desde X −452 hasta la esquina. El muro gris con chapa perforada sale de la foto de Matilde Salvador que cita la sesión de costuras. El seto y la entrada de coches de Jaume I (Z 1281…1285) se ven en la ortofoto. La altura y la hoja del portón son **estimadas**. El cierre va por la línea del Catastro; en la ortofoto el seto acaba cerca de 1 m más adentro.

Gimeno Tomás, CP 4400: se quitan los siete primeros frentes. Los sustituye el muro de contención de la rama `claude/acabado-calles`.

| | |
|---|---|
| Albacete, CP 4913 | ![](comparativas/albacete-4913.jpg) |
| Lluís Vives, CP 4991 | ![](comparativas/vives-4991.jpg) |
| Castell Sufera, CP 4991 | ![](comparativas/sufera-4991.jpg) |
| Jaume I, CP 4811 | ![](comparativas/opera-4811.jpg) |
| Jaume I, CP 4910 | ![](comparativas/jaume-4910.jpg) |
| Girona, C1 | ![](comparativas/girona-c1.jpg) |
