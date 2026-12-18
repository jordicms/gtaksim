# Viario C3 · franja norte del casco

Rama `fidelidad/viario-c`, a continuación de C1 y C2. Sin fusionar ni publicar.
El mapa de alcance recoge C1, pero no C2 ni C3.

## Ámbito

Dos casillas al oeste de C1 y C2:

`-6,-3` `-6,-4` · X de −1080 a −900, Z de −720 a −360.

Además, dos vías de la columna −5 que quedaron pendientes en C1 y C2 y que
continúan calles de C3: el callejón de la Mar (en C1) y Moscatell con
l'Alameda (en C2).

D y E no se han empezado.

## Estado por casilla

Cifras de `casillas.csv`.

| Casilla | Con sección | Vías | Pasos | Plazas | Sin sección | Estado |
|---|---|---|---|---|---|---|
| −6,−3 | 725 m | 13 | 4 | 8 | 258 m en 7 vías | **Parcial.** Sant Tomàs queda fuera a propósito |
| −6,−4 | 566 m | 10 | 4 | 2 | 40 m en 2 vías | Tratada, salvo dos ramales de enlace |

"Tratada" significa que la calzada tiene sección propia, cordón y acera donde
cabe, y que pasa las comprobaciones de abajo. **No** significa verificada
sobre el terreno.

## Secciones

Lecturas sobre PNOA (IGN, vuelo de julio de 2024), con ±0,5 m. Aquí las calles
son estrechas y van casi siempre en sombra: la confianza es **baja**. Son
estimaciones; ninguna es una medida real. Tiras en `evidencia/`, lista en
`scripts/viario-c3/tiras.txt`, tabla completa en `secciones.csv`.

| Vía | Calzada | Aparcamiento | Lectura |
|---|---|---|---|
| Santa Àgueda (46581987) | 4,4 m | En línea al oeste, 1,99 m, sin marcar | Unos 6,4 m de asfalto; se conserva el carril y la fila que ya tenía el casco |
| Santa Àgueda norte (586081329, 67497958) | 6,6 m | — | Dos carriles; anchura cartográfica |
| La Vinya | 3,4 m | En línea al sur, 1,85 m, sin marcar | Unos 7,8 m de fachada a fachada; el eje del mapa va pegado al sur |
| Sant Antoni | 5 m | No dibujado | Asfalto de −3,8 a +2,2 m respecto al eje: eje descentrado |
| Moscatell | 4,4 m | No dibujado | Unos 6,3 m de fachada a fachada, con coches al oeste |
| Santa Rita | 5,2 y 5 m | — | Calzada de fachada a fachada, sin acera legible |
| Raïm, Sentinella, Bayer, la Mar | 3 a 4,4 m | — | Callejones sin acera; Bayer, la Mar, Raïm y un tramo de Sentinella son solo de acceso |
| L'Alameda (en C2) | 4 m | — | Camino del parque |

8 pasos de peatones: todos los que el mapa tiene sobre las vías tratadas.

## Lo que se ha dejado fuera a propósito

- **Sant Tomàs** (46581986, 772875464, 97410876 y 468723579), **Avinguda de
  Barcelona** y **Juan Carlos I**. Les di sección en una primera versión y las
  comparativas mostraron que **empeoraban**: estas calles ya tenían un
  tratamiento anterior (pavimento de bandas, arbolado, bancos y eje pintado en
  Sant Tomàs; setos, arbolado y carril bici en las otras dos) que la sección
  genérica del lote borraba. Las pruebas y los recorridos no lo detectaban.
  Revertido: se ven igual que antes de C3 (comprobado con una vista de control
  en Sant Tomàs y otra en Barcelona).
- **Rotonda del Pont de Ferro** y sus ramales: no es circular y la maquinaria
  de glorietas solo dibuja anillos circulares.
- **Clot norte** (689505088, 690922446): el eje del mapa cae sobre el bordillo.
- Viales de los aparcamientos de la estación y del supermercado, ramales de
  enlace con la N-340 (23912575, 1535906773), el vial de servicio del oeste
  (297971759) y dos fondos de saco (24019944, 24019946).

## Lo que no se sabe o no coincide

- **Santa Àgueda:** el eje dibujado queda unos 0,6 m al este del centro real,
  y por eso al oeste no cabe acera. Los coches de la fila son los que ya ponía
  el módulo del casco; el lote solo aporta el cordón y los cortes en los pasos.
- **Sant Antoni y Moscatell:** hay coches en línea en la ortofoto. No se
  dibujan: en Sant Antoni el eje está descentrado y en Moscatell la fila caía
  sobre la llegada a pie de un local.
- **Aceras:** en casi todo el casco no se distingue acera de calzada bajo la
  sombra. Donde no la leo, no la dibujo.
- **La Vinya:** el trasdós de la acera norte está ceñido a las fachadas del
  modelo, no leído.

## Comprobaciones

Todas sobre el código final de la rama.

| Comprobación | Resultado |
|---|---|
| `npm run check` | 768 de 768, salida 0 |
| `recorridos.mjs c3` (en coche) | 32 trayectos, salida 0, desvío máximo 0,28 m |
| `recorridos.mjs c3 --pie` | 675 m de acera, 15 puntos ocupados, 8 pasos libres, 2 aceras continuas en los límites |
| `recorridos.mjs c3 --trafico` | salida 0, 22 vías con tráfico, 8 de 8 pasos cruzados por peatones |
| `recorridos.mjs c3 --comercios` | 30 locales con llegada a pie libre; ruta más larga 1243,7 m |
| `recorridos.mjs c2` (4 modos) | 84 trayectos, 0 puntos ocupados, 24 de 24 pasos, 9 locales; todo salida 0 |
| `recorridos.mjs c1` (4 modos) | 68 trayectos, 33 puntos ocupados, 9 de 14 pasos cruzados, 10 locales; todo salida 0, igual que antes |

Lo que esos resultados no cubren:

- Los **15 puntos ocupados** de acera en C3 son mobiliario del módulo del casco
  (árboles y farolas) sobre aceras estrechas. Pasan el umbral de la
  comprobación (menos del 8 %), pero no los he revisado uno a uno.
- Las esperas de tráfico no se han analizado en C3.
- No hay comprobación sobre el terreno.

## Fallos investigados

- **Coches genéricos del casco sobre la acera y la fila nuevas** en Santa
  Àgueda (119 puntos ocupados): el lote adopta ahora el carril y la fila de
  1,99 m que ya usaba `src/town.js`, en vez de imponer otra sección.
- **Llegada a pie de dos locales ocupada** (Moscatell y Santa Àgueda): fila de
  Moscatell retirada y catálogo de locales regenerado.
- **Aceras que tapaban otra calzada** en cruces en ángulo agudo (la Vinya con
  Santa Àgueda, Sentinella): acera a cero en esos tramos.
- **Sant Antoni este:** 4,4 m era estrecho para el carril; pasa a 5 m.
- **Prueba de desvíos del casco** (`test/diversions.test.mjs`): el conductor
  desviado llegaba a su destino a los 24,2 s y la prueba simulaba 24 s. La
  causa es que el paso de cebra de la Vinya tiene ahora peatones y el coche
  cede 1,7 s. La simulación pasa a 25 s; las condiciones (ruta, intermitentes,
  llegada a menos de 0,1 m, sin daños) no cambian.
- **La prueba de A** contaba 66 bordes y pasaba a 67: se dejó fuera el tramo
  sur de Sant Tomàs, cuyo extremo cae 1 m dentro de A.

## Vistas

12 cámaras (`scripts/viario-c3/camaras.json`, `camaras.csv`), antes y después,
en Alta y Eco: `antes/`, `despues/` y `comparativas/`. "Antes" es la rama con
C1 y C2 y sin C3 ni los añadidos de la columna −5. Las cuatro tandas salieron a
la misma resolución (932×699 en Alta y 587×440 en Eco).

## Archivos compartidos modificados

- `src/viario/plan.js`: registra el lote `c3`.
- `src/viario/c1/secciones.js` y `src/viario/c2/secciones.js`: la Mar,
  Moscatell y l'Alameda.
- `scripts/fidelidad/recorridos.mjs` y `tablas.mjs`: lote `c3`.
- `test/centre.test.mjs`, `test/viario-c1.test.mjs`, `test/viario-c2.test.mjs`
  y `test/diversions.test.mjs` (25 s en vez de 24 s, explicado arriba).
- `data/locales.json`: regenerado; cambia la llegada a pie de un local.
- `src/town.js` y `src/streets.js` **no** se han tocado.
