# Viario C4 · franja de Doctor Jorge Comín

Rama `fidelidad/viario-c`, a continuación de C1–C3 (ya en `main`). C4 está
sin fusionar ni publicar, y el mapa de alcance no lo recoge.

## Ámbito

Tercera fila del lote C, justo al norte de C2:

`-5,-5` `-4,-5` `-3,-5` `-2,-5` `-1,-5` `0,-5` · X de −900 a 180, Z de −900 a −720.

Quedan 30 casillas de C. D y E no se han empezado.

## Estado por casilla

Cifras de `casillas.csv`.

| Casilla | Con sección | Vías | Pasos | Plazas | Sin sección | Estado |
|---|---|---|---|---|---|---|
| −5,−5 | 268 m | 2 | 2 | 34 | 464 m en 9 vías | **Parcial.** Juan Carlos I, Barcelona y el aparcamiento comercial quedan fuera |
| −4,−5 | 435 m | 6 | 4 | 29 | 499 m en 12 vías | **Parcial.** Barcelona y los viales interiores de la urbanización quedan fuera |
| −3,−5 | 423 m | 7 | 3 | 10 | 59 m en 3 vías | Tratada, salvo los remates de los viales interiores |
| −2,−5 | 180 m | 1 | 1 | 17 | 79 m en 2 vías | Tratada, salvo dos accesos que salen del lote |
| −1,−5 | 237 m | 2 | 1 | 38 | 149 m en 4 vías | **Parcial.** Passeig Marítim y el final de la Corte quedan fuera |
| 0,−5 | 0 | 0 | 0 | 0 | 0 | Sin vías rodadas en el mapa |

"Tratada" significa que la calzada tiene sección propia, cordón, acera y
aparcamiento donde se lee, y que pasa las comprobaciones de abajo. **No**
significa verificada sobre el terreno.

## Secciones

Lecturas sobre PNOA (IGN, vuelo de julio de 2024), con ±0,5 m. Son
**estimaciones**; ninguna es una medida real. Tiras en `evidencia/`, lista en
`scripts/viario-c4/tiras.txt`, tabla completa en `secciones.csv`.

| Vía | Calzada | Aparcamiento | Lectura | Confianza |
|---|---|---|---|---|
| Jorge Comín este (23995945) | 4,4 m | En línea al norte (130 m) y al sur (24 m), sin marcar | Unos 8,2 m de asfalto con coches a los dos lados donde el arbolado lo deja ver | Media en los primeros 160 m; **nula** en el resto, bajo las copas |
| Jorge Comín, llegada a Jaume I y tramo central (469742615, 23958841) | 6,6 m | — | Bajo arbolado. Anchura cartográfica | **Sin lectura** |
| Jorge Comín oeste (71810116) | 4,4 m | En línea al sur, 2,2 m | Asfalto de −4,4 a +3,5 m, aceras arboladas | Alta |
| Colòmbia oeste (24031081) | 4,4 m | En línea al sur, 2 m | Asfalto de −2,5 a +4 m | Alta |
| Colòmbia este (470381886) | 5,4 m | No dibujado | Asfalto de −2,9 a +3,8 m con coches al sur | Alta la lectura; el dibujo no la sigue (ver abajo) |
| Conde Bau (24030582) | 4,4 m | En línea a ambos lados, 2,2 m | 8,8 m de asfalto | Alta |
| Gran Avinguda hasta Colòmbia (467794307, 467794300) | 9,9 m | — | Se leen unos 13,5 m; se conserva la sección de C2 | El dibujo queda estrecho (ver abajo) |
| Gran Avinguda al norte de Colòmbia (343272066) | 6,6 m | En línea a ambos lados, 2,5 m | Dos carriles con eje y filas pintadas | Alta |
| Font de la Bartola y de la Parreta | 3,8 m | En línea a ambos lados, 2,2 m | Siguen el bulevar de C2 hasta Jorge Comín | La de C2 |

11 pasos de peatones: todos los que el mapa tiene sobre las vías tratadas.

## Lo que se ha dejado fuera a propósito

Antes de programar capturé las 21 vistas del estado anterior para ver qué
calles tenían ya un tratamiento propio (lección de C3).

- **Juan Carlos I sur** (24031080): carril bici propio. **Avinguda de
  Barcelona** (519123026 y sus enlaces): arbolado, setos y marcas propias.
  **Passeig Marítim** (46261227, 24034513): paseo con pavimento propio. Las
  tres vistas de control salen idénticas antes y después.
- **Viales interiores de la urbanización** entre Comín y Colòmbia (24883289 y
  263078629): el eje del mapa pasa a menos de 1,1 m de los edificios y la
  comprobación de carril libre no los admite. Siguen como estaban.
- **Últimos 28 m de la Corte:** su paso de peatones está a 2 m del límite con
  C2. Con sección en C4, el rebaje del paso daba una cota de acera distinta a
  cada lado del límite (1 cm) y la prueba de continuidad de C2 fallaba. Probé
  a cambiar la regla común que elige la cota (`src/viario/lots.js`) y no lo
  resolvía, así que lo revertí y dejé el tramo fuera.
- Los enlaces cortos de Comín y Colòmbia con Barcelona, los viales del
  aparcamiento comercial y dos accesos que salen del lote por el norte.

## Lo que no se sabe o no coincide

- **Jorge Comín central y los 180 m del oeste del tramo este:** no se ve el
  suelo. No hay filas dibujadas ahí, aunque es probable que existan.
- **Colòmbia este:** la ortofoto muestra 6,7 m de asfalto con coches en línea
  y aceras de 1,4 m. Las tapias de las parcelas del modelo dejan solo unos 8 m
  de paso, menos que en la realidad. Con la fila dibujada, la acera sur
  quedaba cortada para el peatón (72 puntos ocupados). Se dibuja una calzada
  de 5,4 m sin fila y las aceras que caben.
- **Gran Avinguda hasta Colòmbia:** el asfalto real ronda los 13,5 m y aquí
  mide 9,9 m, como en C2. Ensancharlo exige cambiar también C2.
- **Jorge Comín oeste:** el eje del mapa va 0,45 m descentrado. El bordillo
  norte queda 1,3 m más cerca del eje que en la ortofoto.
- **Colòmbia oeste:** junto a un edificio la acera norte se queda en 0,6 m.
- **Filas "sin marcar":** no distingo si hay líneas pintadas en Comín, Colòmbia
  y Conde Bau; las dibujo sin ellas.
- **Conde Bau** sigue al norte fuera del lote: el siguiente lote tendrá que
  usar esta misma sección.

## Comprobaciones

Todas sobre el código final de la rama.

| Comprobación | Resultado |
|---|---|
| `npm run check` | 781 de 781, salida 0 |
| `recorridos.mjs c4` (en coche) | 72 trayectos, salida 0, desvío máximo 1,84 m (JaumeComin) |
| `recorridos.mjs c4 --pie` | 2655,5 m de acera, 0 puntos ocupados, 11 pasos libres, 6 aceras continuas en los límites |
| `recorridos.mjs c4 --trafico` | salida 0, 38 vías con tráfico, 11 de 11 pasos cruzados por peatones |
| `recorridos.mjs c4 --comercios` | 4 locales con llegada a pie libre; ruta más larga 957,23 m |
| `recorridos.mjs c2` (4 modos) | 84 trayectos, 0 puntos ocupados, 24 de 24 pasos, 9 locales; todo salida 0 |

Lo que esos resultados no cubren:

- **Esperas de tráfico largas** en 4 de las 6 observaciones: 39,9, 51,5, 74 y
  77,4 s. Las cuatro caen en viales de servicio sin tratar ("Benicàssim"), a
  80–190 m del observador. Encajan con el comportamiento del motor descrito
  en la ficha de C1 (el peatón que cruza se congela lejos del jugador y los
  coches le esperan), pero **no las he comprobado una a una**.
- C1 y C3 no se han vuelto a recorrer: C4 no toca ninguna vía suya. Sí pasan
  sus pruebas dentro de `npm run check`.
- No hay comprobación sobre el terreno.

## Fallos investigados

- **Aceras sobre tapias.** La comprobación que usaba hasta ahora solo medía
  la distancia a edificios. En C4 las tapias de parcela quedan más cerca: he
  medido el suelo realmente transitable a cada lado y ceñido el trasdós en
  Comín central, Colòmbia este, la Parreta y la Gran Avinguda.
- **Gran Avinguda hasta Colòmbia:** con la sección de C2 perdía el eje
  pintado que tenía. Detectado en la comparativa; ahora lo conserva.
- **Corte y viales interiores:** explicado arriba; fuera del lote.
- La prueba de C2 daba por hecho que no había nada al norte y contaba cuatro
  ejes compartidos. Actualizada al estado nuevo; no se ha rebajado.

## Vistas

21 cámaras (`scripts/viario-c4/camaras.json`, `camaras.csv`), antes y después,
en Alta y Eco: `antes/`, `despues/` y `comparativas/`. "Antes" es `main` con
C1–C3. Cinco son de control sobre calles que no se tocan (`juan-carlos-sur`,
`barcelona-sur`, `servicio-1`, `servicio-2`, `maritim`). Todas las tandas
salieron a la misma resolución (932×699 en Alta y 587×440 en Eco).

## Archivos compartidos modificados

- `src/viario/plan.js`: registra el lote `c4`.
- `scripts/fidelidad/recorridos.mjs` y `tablas.mjs`: lote `c4`.
- `test/centre.test.mjs` y `test/viario-c2.test.mjs`.
- `docs/fidelidad/viario-c2/secciones.csv`: tres vías pasan a constar
  "también en C4".
- Los catálogos de `data/` se regeneraron y no cambian.
- `src/viario/lots.js` se probó a cambiar y quedó **sin cambios**.
