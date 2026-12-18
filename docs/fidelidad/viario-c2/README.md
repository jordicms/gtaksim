# Viario C2 · franja de Carles Sarthou

Rama `fidelidad/viario-c`, a continuación de C1. Sin fusionar ni publicar.
El mapa de alcance recoge C1 pero todavía no C2.

## Ámbito

Segunda fila del lote C, justo al norte de C1:

`-5,-4` `-4,-4` `-3,-4` `-2,-4` `-1,-4` `0,-4` · X de −900 a 180, Z de −720 a −540.

Quedan 38 casillas de C sin tocar, además de la esquina de la estación de C1.
D y E no se han empezado.

## Estado por casilla

Cifras de `casillas.csv`.

| Casilla | Con sección | Vías | Pasos | Plazas | Sin sección | Estado |
|---|---|---|---|---|---|---|
| −5,−4 | 324 m | 5 | 3 | 24 | 858 m en 21 vías | **Parcial.** Extremo oeste de Sarthou, Moscatell y l'Alameda (estas dos, añadidas con C3) |
| −4,−4 | 846 m | 10 | 7 | 110 | 0 | Tratada |
| −3,−4 | 530 m | 11 | 8 | 39 | 167 m en 7 vías | Tratada, salvo los arcos y ramales de la glorieta |
| −2,−4 | 407 m | 4 | 5 | 84 | 0 | Tratada |
| −1,−4 | 243 m | 2 | 1 | 23 | 48 m en 2 vías | Tratada, salvo un acceso de servicio |
| 0,−4 | 0 | 0 | 0 | 0 | 0 | Sin vías rodadas en el mapa |

"Tratada" significa que la calzada rodada tiene sección propia, cordón, acera y
aparcamiento, y que pasa las comprobaciones de abajo. **No** significa
verificada sobre el terreno.

## Secciones

Lecturas sobre PNOA (IGN, vuelo de julio de 2024), con ±0,5 m. Son
**estimaciones**; ninguna es una medida real. Tiras en `evidencia/`, lista en
`scripts/viario-c2/tiras.txt`, tabla completa en `secciones.csv`.

| Vía | Calzada | Aparcamiento | Lectura |
|---|---|---|---|
| Carles Sarthou, oeste (37524041 y 23958842) | 4,6 m cada calzada | En línea, lado exterior, 2,3 m | Dos calzadas de un carril, seto de 1,8 m entre ambas, aceras de unos 6 m |
| Carles Sarthou, este (24002475 y 24002474) | 4,2 m cada calzada | Ninguno | Mediana ajardinada de unos 6 m |
| Glorieta de Jaume I con Sarthou | anillo de 15,2 a 22 m | — | Centro (−469,3, −611,7), isleta ajardinada, sin gorjal |
| Gran Avinguda Jaume I (tres tramos) | 6,6 m, dos carriles | En línea, según tramo | Misma sección que en C1 |
| Ullat Salat, Castell de Montornés | 4 m | En línea a ambos lados, 2,2 m | Bulevares con aceras arboladas de unos 4 m |
| Font de la Bartola, de la Parreta, de Santa Àgueda | 3,8 m | En línea a ambos lados, 2,2 m | Mismo patrón; casi sin coches en la ortofoto |
| Font Pollosa, Agulles | — | A ambos lados | Prolongan el perfil de C1 |
| La Corte | 3,19 m | Lado este | Misma sección que en A, B5 y C1 |
| Almadrava | 5,2 m | No dibujado | Ver discrepancias |
| Torre d'en Doménec | 6,4 m | Dentro de la calzada, sin marcas | Acera estrecha a cada lado |
| Albocàsser, Mare de Déu de la Balma | 4,4 y 4,8 m | — | Callejones entre tapias, solo acceso vecinal |

24 pasos de peatones: todos los que el mapa tiene sobre las vías tratadas. Las
filas de aparcamiento se cortan en cada paso y la acera avanza hasta el carril,
como se ve en la ortofoto.

## Lo que no se sabe o no coincide

- **Medianas de Sarthou:** en la realidad son un seto (oeste) y un jardín con
  palmeras (este). Aquí son acera pavimentada: la maquinaria no dibuja medianas
  verdes.
- **Almadrava:** el asfalto real mide unos 5,7 m y va pegado a la tapia norte,
  con una fila en línea al sur. El eje del mapa queda 1,2 m descentrado, así
  que se dibuja la calzada entera y **no** la fila de coches.
- **Sarthou este:** se ven coches bajo los árboles del lado sur, pero no he
  podido leer si es una fila de aparcamiento. No se ha dibujado.
- **Gran Avinguda:** la parada de autobús (lado este, al sur de la glorieta) y
  el zigzag pintado (lado oeste, al norte) se dejan como cordón sin plazas; no
  se dibujan como tales.
- **Glorieta:** los arcos del anillo y los cuatro ramales de entrada y salida
  siguen con su anchura cartográfica. Los dos pasos mapeados sobre esos ramales
  (z≈−583 y z≈−640) no son del lote.
- **Anchos de acera** bajo el arbolado de los bulevares: se leen mal.

## Lo que queda sin hacer en C2

- Casilla `-5,-4`: los viales del aparcamiento comercial y la Rotonda del Pont
  de Ferro. Avinguda de Barcelona y Juan Carlos I se dejan fuera a propósito:
  ya tenían un tratamiento propio mejor que la sección del lote (ver la ficha
  de C3). 858 m sin sección.
- Acceso de servicio al este de la Corte (329262103 y 37853194). 48 m.
- El tramo de Torre d'en Doménec que cae en C1 (15 m) sigue sin sección.

## Comprobaciones

Todas sobre el código final de la rama.

| Comprobación | Resultado |
|---|---|
| `npm run check` | 755 de 755, salida 0 |
| `recorridos.mjs c2` (en coche) | 84 trayectos, salida 0, desvío máximo 2,88 m (ParretaSarthou) |
| `recorridos.mjs c2 --pie` | 2902,5 m de acera, 0 puntos ocupados, 24 pasos libres, 6 aceras continuas en los límites |
| `recorridos.mjs c2 --trafico` | salida 0, 52 vías con tráfico, 24 de 24 pasos cruzados por peatones |
| `recorridos.mjs c2 --comercios` | 9 locales con llegada a pie libre; ruta más larga 734,32 m |
| `recorridos.mjs c1` y `c1 --trafico` | 68 trayectos y salida 0, sin cambios |

Lo que esos resultados no cubren:

- **Esperas de tráfico largas** en 5 de las 17 observaciones: 72,8 s (Almadrava)
  y 78,5 s (Agulles), y otras tres de 23 a 30 s. Las dos largas están a unos
  145 m del observador y encajan con el comportamiento del motor descrito en la
  ficha de C1 (el peatón que cruza se congela más allá de 145 m y los coches le
  esperan). **No las he comprobado una a una en C2**, y las de 23 a 30 s no
  están investigadas. Una de ellas cae en un vial del aparcamiento comercial,
  fuera de lo tratado.

## Fallos investigados

- Dos edificios asomaban a la acera de Sarthou: trasdós ceñido en esos tramos.
- Dos pasos de Montornés caían sobre el final de una fila: las filas se cortan
  ahora en todos los pasos.
- Coche aparcado al final de Santa Àgueda, junto al vial de servicio, y otro en
  la Corte frente a la boca de Almadrava solapaban con el tráfico: retirados.
- Un coche asomaba al paso oeste de Sarthou: la fila empieza 4 m después.
- Tres pruebas de C1, B3 y B5 daban por hecho que no había nada al norte de C1,
  y la de C1 contaba un solo empalme de la Corte. Actualizadas al estado nuevo;
  no se ha rebajado ninguna.

## Vistas

20 cámaras (`scripts/viario-c2/camaras.json`, `camaras.csv`), antes y después,
en Alta y Eco: `antes/`, `despues/` y `comparativas/`. "Antes" es la rama con
C1 y sin C2.

Limitación: el encuadre es idéntico, pero la resolución cambia entre tandas
porque el visor escala la ventana al tamaño del panel (antes: 932×699 y
587×440; después: 1036×777 y 932×699). Las comparativas las igualan.

## Archivos compartidos modificados

- `src/viario/plan.js`: registra el lote `c2`.
- `scripts/fidelidad/recorridos.mjs` y `tablas.mjs`: lote `c2`.
- `test/centre.test.mjs`, `test/viario-b3.test.mjs`, `test/viario-b5.test.mjs`,
  `test/viario-c1.test.mjs`.
- Los catálogos de `data/` se regeneraron y no cambian.
