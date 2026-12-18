# Parcelas A · cierre de la integración con el viario

El trabajo de parcelas del lote A quedó sin terminar: aplicado sobre el viario A + B1 + B2 fallaban 17 de 687 pruebas. Esta nota recoge qué se corrigió para llegar a 687 de 687, qué comprobaciones se adaptaron y por qué, y qué sigue pendiente. No se ha rebajado ningún umbral ni se ha movido ningún elemento medido.

## Defectos corregidos en el código

| Dónde | Qué pasaba | Arreglo |
|---|---|---|
| `src/residency.js` | `tiles is not defined` al crear el azulejo | Se declara y se crea una sola vez |
| `src/parcelasA/frentes.js`, `src/cityBlocks.js` | El volumen observado de la parcela 5820 tapaba una hilera de ventanas laterales del edificio 20792 | `clearBuried` retira las hileras laterales que quedan dentro de un volumen observado y las deja anotadas en `fronts.buried` |
| `src/rowGardens.js` | Los 14 jardines con cierre medido dejaban de reservar su suelo: aparecían dos tabiques medianeros nuevos y desaparecían los 14 portones | El jardín medido conserva la reserva y pasa al viario sus 23 entradas medidas (`setbacks.measured`) |
| `src/parcelasA/desnivel.js` | Con las rampas privadas, el coche dejaba de usar la función de calzada del puente de la Comba en todo el mapa | La cota de rampa solo se consulta cerca de las tres rampas |
| `src/bayer.js` | La llegada a pie a Homo Panis quedaba a 56 cm de un bolardo del viario | El punto se aleja 18 cm de la fachada |
| `data/cumbreras.json` | Cubierta inferida para el edificio 412, que ahora tiene altura medida | Se retira esa fila: lo inferido cede ante lo medido |

## Encuentro entre cierres medidos y viario A

Los cierres se han dejado donde se midieron. Cede el viario, que en esos puntos era inferido.

- **Fondo de José Santa Cruz.** El portón de Las Vegas queda medio metro antes del último nodo de la vía. El eje termina ahora delante del portón (`src/viario/sections.js`). Los demás nodos no cambian.
- **Aparcamiento de Consum.** El eje almacenado rozaba la isleta de la boca de levante y las plazas del fondo. Pasa ahora por el centro de las dos bocas medidas y entre las filas de plazas (`src/viario/sections.js`).
- **Carriles estrechos.** En Rafael Gil y en el brazo corto de Mossén Escoin el muro medido queda a 0,92–1,00 m del eje y el coche necesita 1,02 m. El carril se arrima al lado libre 12 y 6 cm, sin mover el eje y sin salir de la calzada (`src/sim.js`, `runningLane`). Solo actúa donde el centro no pasa.
- **Aceras.** Unos cincuenta tramos de cierre entran entre 0,2 y 1,6 m en la banda de acera inferida. El itinerario peatonal se acerca al eje hasta librarlos y la espera de un paso de cebra se detiene delante del cierre (`src/viario/traffic.js`, `src/viario/curbs.js`). El recorrido guiado a pie rodea la esquina del murete de Consum (`src/viario/route.js`).

## Comprobaciones adaptadas

Cada cambio sustituye un supuesto anterior por el dato nuevo y añade una comprobación exacta.

| Prueba | Supuesto anterior | Ahora |
|---|---|---|
| `familias` | Las muestras elegidas no tenían alzado observado | Las muestras con alzado se cuentan aparte; la altura esperada es la medida; se exige exactamente una hilera retirada (20792/4) |
| `familias`, `medianeras` | Solo Sant Roc fijaba cota en otra esquina (6 edificios) | Siguen siendo 6 sin contar los alzados observados que fijan la suya |
| `rellanos` | Ninguna fachada cambiaba respecto del levantamiento | Igual, salvo la única hilera retirada |
| `centre` | No había coches en Consum | Se exigen las 13 plazas ocupadas |
| `viario-a` | 15 portones deducidos, 6 con rebaje | 24 portones (23 medidos), 13 con rebaje, y todo portón de 2,4 m o más lo tiene |
| `terrers` | — | El lienzo de prueba admite `rotate` |

## Pendiente

- **Solape de pavimento.** La malla de acera del viario A sigue llegando al borde inferido. Donde un cierre medido entra en esa banda, hay pavimento público por detrás del muro. No estorba el paso, pero la anchura real de esas aceras está por medir.
- **Plazas de Consum.** El reparto y la ocupación de las 13 plazas son interpretación, como ya indica el recorrido.
- **Material de los tabiques medianeros** junto a los jardines medidos: sin ortofoto no se ha vuelto a levantar; el inventario no cambia.
