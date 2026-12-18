# Viario C1 · fila norte de B3 y B5

Rama `fidelidad/viario-c`, sobre `main` en `f46aef5`. Sin fusionar ni publicar.
El mapa de alcance (`docs/fidelidad/alcance.png`) no se ha actualizado.

## Ámbito

El lote C tiene 50 casillas y unos 35 km de vía; se parte. **C1** es la fila
situada justo al norte de B3 y B5:

`-5,-3` `-4,-3` `-3,-3` `-2,-3` `-1,-3` `0,-3` · X de −900 a 180, Z de −540 a −360.

Las otras 44 casillas de C, y los lotes D y E, no se han tocado.

## Estado por casilla

Cifras de `casillas.csv` (generado con `scripts/fidelidad/tablas.mjs`).

| Casilla | Con sección | Vías | Pasos | Plazas | Sin sección | Estado |
|---|---|---|---|---|---|---|
| −5,−3 | 451 m | 5 | 5 | 35 | 686 m en 21 vías | **Parcial.** Falta la esquina de la estación (la Mar, añadida con C3) |
| −4,−3 | 706 m | 8 | 1 | 60 | 123 m en 4 vías | Casi completa. Faltan dos fondos de saco |
| −3,−3 | 573 m | 8 | 3 | 85 | 0 | Tratada |
| −2,−3 | 471 m | 5 | 3 | 92 | 0 | Tratada |
| −1,−3 | 275 m | 3 | 2 | 40 | 0 | Tratada |
| 0,−3 | 0 | 0 | 0 | 0 | 0 | Sin vías rodadas en el mapa |

"Tratada" significa que toda la calzada rodada tiene sección propia, cordón,
acera y aparcamiento, y que pasa las comprobaciones de abajo. **No** significa
verificada sobre el terreno: todas las medidas son estimaciones de ortofoto.

## Secciones

Lecturas sobre PNOA (IGN, vuelo de julio de 2024), con ±0,5 m. Son
**estimaciones**; ninguna es una medida real. Las tiras usadas están en
`evidencia/` y su lista en `scripts/viario-c1/tiras.txt`. Tabla completa en
`secciones.csv`.

| Vía | Calzada | Aparcamiento | Lectura |
|---|---|---|---|
| Violant de Casalduch, oeste (24000816) | 3,6 m, un carril | En línea a ambos lados, 2,3 m | Asfalto de −4,7 a +3,7 m del eje |
| Violant de Casalduch, este (23911759) | 3,6 m | En línea a ambos lados, sin pintar | El lado sur se interrumpe ante tres tapias a 4,5 m del eje |
| Gran Avinguda Jaume I, norte (467794293) | 6,6 m, dos carriles | En línea a ambos lados | Asfalto de −7,4 a +5,8 m; discontinuas a −3,6 y +3,3 m |
| Font Pollosa, Agulles, Bonet | 3,8–4 m | En línea a ambos lados | Bulevares con aceras arboladas de unos 4 m |
| La Corte (169409381) | 3,19 m | Lado este | Misma sección que en A y B5, con el ensanche oeste |
| Carta Pobla, Girona, Lleida, Terramar | 3,4–7 m | Solo Girona, un lado | Calles de urbanización entre tapias, aceras de 1 m o menos |
| Clot, Pérez Bayer, Oceania, Àfrica, Jaume I (467794289) | — | — | Prolongan el perfil de B3 sin cambios |

14 pasos de peatones, todos los que el mapa tiene sobre las vías tratadas.

## Lo que no se sabe o no coincide

- **Jaume I norte:** hay una banda de unos 1,8 m en el lado oeste que no he
  sabido identificar (¿carril bici?). No se ha dibujado.
- **Jaume I (467794289) dentro de C1:** la ortofoto muestra un ensanche al oeste
  para un carril de giro y ningún aparcamiento. Se mantiene el perfil de B3 para
  no romper la continuidad; es una discrepancia conocida.
- **Cruce de Jaume I sur (467794296):** se deja con los 9,9 m del mapa.
- **Pasos que se ven y no están en el mapa:** Jaume I norte (z≈−474), extremo
  este de Violant (x≈−141) y el paso elevado de Agulles con Bonet. No se han
  añadido porque el lote solo dibuja pasos cartografiados.
- **Anchos de acera** en los bulevares: se leen mal bajo el arbolado.

## Lo que queda sin hacer en C1

- Esquina de la estación en `-5,-3`: Rotonda del Pont de Ferro, tramos norte del
  Clot (690922446, 689505088), trozos de Sant Tomàs y Sant Antoni y los viales
  de servicio 3163591xx. 686 m. Sant Tomàs se deja fuera a propósito (ver la
  ficha de C3).
- Los dos fondos de saco de Carta Pobla (24019944 y 24019946) y los arranques de
  Albocàsser, Balma y Torre d'en Doménec. 123 m.
- En Pérez Bayer no hay plazas del lote en el lado este: allí está el
  aparcamiento de la estación, que ya dibuja `src/bayerParking.js`.

## Comprobaciones

Todas sobre el código final de la rama.

| Comprobación | Resultado |
|---|---|
| `npm run check` | 742 de 742, salida 0 |
| `recorridos.mjs c1` (en coche) | 68 trayectos, salida 0, desvío máximo 3,63 m (ClotViolant) |
| `recorridos.mjs c1 --pie` | 2739,5 m de acera, 14 pasos libres, 9 aceras continuas en los límites, **33 puntos ocupados** |
| `recorridos.mjs c1 --trafico` | salida 0, 40 vías con tráfico, **9 de 14 pasos** cruzados por peatones |
| `recorridos.mjs c1 --comercios` | 10 locales con llegada a pie libre; ruta más larga 987,89 m |
| `recorridos.mjs b3` y `b5` | 104 y 36 trayectos, salida 0 |

Lo que esos resultados no cubren:

- Los **33 puntos ocupados** a pie son alcorques y farolas del paseo de Pérez
  Bayer (`src/bayer.js`), anterior al lote. No se ha tocado.
- **5 de los 14 pasos** no vieron cruzar a ningún peatón durante la observación.
  Están libres según `--pie`, pero su uso por peatones no queda demostrado.
- **Esperas de tráfico de 38 a 80 s** en tres observaciones (Carta Pobla,
  Jaume I y Agulles). Investigado: el motor deja de mover a un peatón que cruza
  cuando queda a más de 145 m del jugador (`src/sim.js`), pero sigue habiendo
  coches hasta los 195 m, que se detienen ante él. Observando esos mismos pasos
  desde cerca la espera máxima baja a 0,35–4,3 s. Es un comportamiento del motor
  que ya existía y que el lote hace visible al añadir pasos; **no está
  corregido** porque `sim.js` es compartido.

## Fallos investigados

- Las aceras pisaban tres edificios: trasdós variable por tramo.
- El GT rozaba un coche aparcado en la Corte frente a la boca de Violant: la
  fila termina antes, como en la ortofoto.
- Coches aparcados frente a las bocas de Terramar, Lleida, Carta Pobla, Bonet y
  dos de Violant este solapaban con el tráfico que gira: las filas se cortan a
  mano, porque la maquinaria solo deja 1 m de margen.
- `npm run check` falló en tres pruebas ajenas al viario:
  - el aparcamiento de la estación: las plazas del lote en Pérez Bayer caían
    sobre su primera fila. Se han quitado las del lote;
  - dos jardines delanteros de Violant este quedaban bajo coches aparcados: la
    fila sur se interrumpe ahí;
  - el catálogo de calles estaba desfasado: regenerado.
- Cinco pruebas de B3, B5 y del centro daban por hecho que no había nada al
  norte. Se han actualizado al estado nuevo; no se ha rebajado ninguna.

## Vistas

21 cámaras (`scripts/viario-c1/camaras.json`, `camaras.csv`), antes y después,
en Alta y Eco: `antes/`, `despues/` y `comparativas/`.

Limitación: el encuadre es idéntico en todas, pero la resolución no. El visor
escala la ventana emulada al tamaño del panel, y 6 vistas "después" de Alta
(932×699 en vez de 1382×1036) y 18 de Eco (587×440 en vez de 870×652) salieron
con menos píxeles. Las comparativas las igualan al montarlas.

## Archivos compartidos modificados

- `src/viario/plan.js`: registra el lote `c1`.
- `scripts/fidelidad/recorridos.mjs`: lote `c1` y opción `--huecos`.
- `scripts/fidelidad/tablas.mjs`: B4 y C1 en la columna "también en".
- `data/locales.json` y `data/calles.json`: regenerados (cambia un local de
  Pérez Bayer y la llegada de Violant de Casalduch).
- `test/centre.test.mjs`, `test/viario-b3.test.mjs`, `test/viario-b5.test.mjs`.
