# El casco por detrás: patios, traseras y casas sueltas

El «antes» es la versión anterior con el acabado puesto (`842f0246`).

| Lugar | Antes | Después |
|---|---|---|
| Casas en fila junto al ferrocarril | ![](patis-fila-antes.jpg) | ![](patis-fila-despues.jpg) |
| La misma fila, de frente | ![](patis-front-antes.jpg) | ![](patis-front-despues.jpg) |
| Casa junto al paseo | ![](patis-paseo-antes.jpg) | ![](patis-paseo-despues.jpg) |
| Casa baja con celosía | ![](patis-celosia-antes.jpg) | ![](patis-celosia-despues.jpg) |
| Caseta del campo de deportes | ![](patis-caseta-antes.jpg) | ![](patis-caseta-despues.jpg) |
| Trasera de dos plantas | ![](patis-trasera-antes.jpg) | ![](patis-trasera-despues.jpg) |
| Chalet del Farja | ![](patis-farja-antes.jpg) | ![](patis-farja-despues.jpg) |

## Hecho

- **163 de los 198 edificios** de la lista, con 594 caras en ocho fichas `patis-*`. Se han elegido con rayos desde las calles, los paseos, el tren y el aire a 60 m: solo entran las caras que se ven.
- **Casas en fila junto al ferrocarril:** la quinta casa también tiene fachada, y el canto entre una casa y la siguiente ya no deja una rendija.

## No se tocan

- **Ya estaban hechos (5):** 929, 1645, 2195, 2197 y 2198. La lista los daba por pendientes.
- **Tienen modelo propio (7):** 356 (cementerio), 21384 (iglesia), 1183, 1596, 2190, 18160 y 21067.
- **Apenas enseñan nada (23):** 17852, 18259, 18339, 19153, 19161, 19591, 19642, 19677, 19762, 19868, 20032, 20058, 20061, 20586, 20635, 20759, 20786, 21265, 21269, 21629, 21673, 21948 y 21994.

## Estimado

- Todo lo que no estaba medido: el sitio de los huecos sigue el dibujo que ya tenía cada casa y el resto es sobrio a propósito.

## Pendiente

- En otras calles del casco hay retranqueos de menos de un metro que pierden su pared al acabarse la fachada de al lado. Es de antes. El arreglo va en `src/acabado/fachada/tramo.js`: que cada pieza antigua se la quede la cara que está en su mismo plano, y no la primera que la encierra.
