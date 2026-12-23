# Viario E3 · La glorieta de la Gran Avinguda, Gimeno Tomás y la Punta

[Antes y después](comparar.html) · [Fuentes](fuentes.md)

E3 cubre Z 1620 a 1800 entre [E2](../e2/README.md), [E4](../e4/README.md) y Ferrandis Salvador. Los anchos son lecturas en planta con ±0,5 m, no un levantamiento.

| Casilla | Estado | Qué hay ahora |
|---|---|---|
| `−5,9` | sección | Severo Ochoa, la Punta y Ferrocarril con acera, coches y farolas. La senda pasa a gris y sigue paralela a la calle. |
| `−4,9` | sección | Gimeno Tomás de doble sentido con su hilera de pinos. Los dos aparcamientos públicos, antes de tierra, están asfaltados y pintados. |
| `−3,9` | sección | Glorieta con isleta, cedas, cuñas y bandas verdes. Gran Avinguda, los dos carriles del supermercado, Almenara y la losa de les Barraques. |
| `−2,9` | sección | Gimeno Tomás de dirección única con cordón a la izquierda. Sant Roc, fondo de saco de un carril. |
| `−1,9` | sin calzada | Paseo y playa. |

En la glorieta, quien entra cede a quien ya gira. Los coches que salen y los que entran por el mismo lado van cada uno por su derecha: antes se quedaban de morro y la cola pasaba de un minuto. Quien entra cuenta también con el coche que aún rebasa la salida anterior. Sin eso, la glorieta se bloqueaba en cinco de diez tandas, hasta 161 s. Ahora, en treinta tandas desde tres puntos, la espera máxima es de 11 s.

En el cruce de Severo Ochoa con Gimeno Tomás, los coches podían quedarse de morro. Un resto de vía de 20 cm sin sección los echaba a un lado justo antes de girar. La vía llega ahora entera al cruce. En diez tandas, la espera máxima pasa de 173 s a 4,2 s.

## Estimado

- **Forma de las cuñas verdes** a poniente y a levante de la glorieta.
- **Plazas pintadas** de los aparcamientos: la dirección es la de la ortofoto; el número es aproximado. Los coches de dentro no se dibujan.
- **Farolas** leídas por su sombra.

## Pendiente

- Entre X −345 y −340 la acera de Gimeno Tomás baja a 1 m. La valla del Bonaire, colocada a ojo, llegaba al bordillo y se ha recortado 3,4 m hasta el fondo de la acera.
- Los accesos interiores de los aparcamientos siguen el trazado del mapa.
- **Garaje del supermercado.** El mapa mete un pasillo dentro del edificio, y el juego no tiene interior. El carril da ahora la vuelta en el patio, junto a la fachada. Faltan las puertas, que tocan a fachadas; su sitio exacto es estimado.

## Comprobado

[Pruebas](../../../../test/viario-e3.test.mjs) de empalmes con E2, pendientes, aceras, carriles, cebras y anillo. Doce rutas en coche sin contacto, tráfico, recorrido a pie y llegada a los ocho comercios. Datos en [recorridos.json](../../../../scripts/viario-e3/recorridos.json).
