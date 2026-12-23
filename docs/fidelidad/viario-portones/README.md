# Portones tapados y aceras dentro de fincas · B y C

Dos arreglos del viario en las zonas ya unidas. No se ha movido ninguna puerta, fachada ni valla.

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
