# Plaça de l'Estació, Pérez Bayer y Ferrocarril

Cinco tramos: la plaza, Pérez Bayer en dos mitades y Ferrocarril de Z 295 a 650. El «antes» es la versión anterior con el acabado puesto (`cf5a4a10`). Las vistas están en `scripts/acabado/vistas-estacio.mjs` (`est-*`, `pb-*`, `fer-*` y, para las uniones, `un-*`).

## Hecho

- **Fachadas** en volumen, con lo medido en el registro del juego.
- **Locales** con interior en los números que ya estaban en los datos. Ninguno nuevo.
- **Portales, garajes y viviendas entre locales:** ya llevan el acabado. Detrás hay un zaguán en penumbra, sin género, horario ni luz de tienda. Se activa por calle con `portales`; las calles anteriores siguen igual.
- **Suelo:** asfalto, bordillo, losa, tapas y alcorques. En Ferrocarril no se pavimentan los jardines.
- **Uniones** miradas desde los dos lados: Les Creus, La Pau, Correus y Sant Tomàs.
- **Discos de pared:** los círculos rojos junto a L'Andén salían cuadrados. Corregido para todas las calles.
- **Puertas:** L'Andén, Villa Angelita, Mesón Estafeta y Rebost de Roures pasaban por no tener entrada.

## Estimado

- El zaguán: puerta de escalera, felpudo, buzones y visillos.
- Tres faroles de pared en el norte de Pérez Bayer, donde los datos no traen farolas.
- Las caras sin registro: laterales, traseras y medianeras. Las medianeras quedan lisas; antes llevaban ventanas inventadas.

## Pendiente

- **Placas de calle:** en las casas sin tienda el acabado quita el rótulo con el nombre de la calle. Pasa en todas las calles acabadas y se arregla en `src/acabado/fachada/tramo.js`.
- El arco pintado sobre la puerta de L'Andén sale recto.
- La Pau, más allá de la esquina, sigue con el acabado antiguo.

## Coste

Pendiente de medir con las listas de lo visible puestas.
