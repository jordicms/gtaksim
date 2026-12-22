# Viario D5 · Quatre Vents, Ametlers, Cervantes, Vila-real y Albacete

[Antes y después](comparar.html) · [Fuentes](fuentes.md)

D5 cierra la fila Z 720 a 900 entre [D4](../d4/README.md) y [D2](../d2/README.md). Los anchos son lecturas en planta con ±0,5 m, no un levantamiento.

| Casilla | Estado | Qué hay ahora |
|---|---|---|
| `−5,4` | sección | Ferrocarril con un carril, separadores y senda. Vía de servicio de la bolera y arranque de Quatre Vents. |
| `−4,4` | sección | Cervantes de dos sentidos entre tapias. Ametlers, un solo paso para los dos sentidos. Quatre Vents de un sentido, con aparcamiento a la izquierda. |
| `−3,4` | sección | Plaza con batería a 90° en Cervantes. Gran Avinguda con dársenas, zona amarilla y cebra. Ametlers arbolada, Serra de les Santes y Albacete. |
| `−2,4` | sección | Cervantes hacia el mar y Vila-real hacia la avenida, de un sentido y con coches a la derecha. |
| `−1,4` | sección | Salida de las dos calles a Ferrandis Salvador, que conserva la sección que ya tenía. |
| `0,4` | sin calzada | Solo playa y paseo. |

## Rasantes

La cota del llano depende de la distancia al mar, y dos salientes de la costa creaban lomas falsas tierra adentro. Ahora se mide desde la cuerda que une sus extremos ([rasante.js](../../../../src/viario/d5/rasante.js)). La playa no cambia.

| Calle | Antes | Ahora |
|---|---:|---:|
| Ferrocarril, Z 800 a 870 | 11 % | 5,6 % |
| Senda de Ferrocarril | 15 % | 5,4 % |
| Vía de servicio de la bolera | 11 % | 5,3 % |
| Albacete | 6,3 % | 3 % |

El bancal de la bolera acaba ahora seis metros antes, fuera de la senda.

## Rogesmar

La valla, el seto, el cartel y el pavimento de la inmobiliaria de Jaume I 175 estaban cinco metros dentro de la avenida. Se han llevado a la línea de fachada, con la misma puerta y la llegada a pie en la acera.

## Estimado

- **Árboles de la plaza y de Ametlers.** Posición aproximada bajo la copa.
- **Ametlers.** Es de doble sentido, pero solo cabe un coche. El tráfico se turna.

## Pendiente

- **Batería oblicua al sur de Vila-real.** En la ortofoto hay plazas detrás de la acera. La tapia del juego está a 3 m del eje y no caben.
- **Coches de Ametlers entre X −523 y −556.** Quitados porque no dejaban pasar.
- **Plaza reservada frente a la plaza de Cervantes.** Falta pintar el símbolo.
- Acceso de la bolera (26181776): conserva el trazado y ancho que tenía.

## Comprobado

[Pruebas](../../../../test/viario-d5.test.mjs) de empalmes con D2 y D4, pendientes, aceras, carriles, cebra y locales. Once rutas con cuatro vehículos sin contacto, tráfico y peatones en nueve puntos, 1.038 m de acera a pie y siete locales accesibles. Datos en [recorridos.json](../../../../scripts/viario-d5/recorridos.json).
