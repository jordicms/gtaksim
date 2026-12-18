# Cierre del bloque B · tipos de sección y anchura de la Corte

Rama local `fidelidad/cierre-b`, creada desde `main` (`5dcecb4`). Sin push, sin fusión hacia `main` y sin publicación. El mapa de alcance no se ha tocado. Los lotes C, D y E no se han iniciado.

Encargo: solo dos puntos de la lista de recomendaciones.

1. Los tipos de sección que faltaban en las casillas parciales de B: calles de coexistencia a un solo nivel, glorietas y carriles estrechos de doble sentido.
2. La discrepancia de anchura de la Corte, que afectaba a A, B4 y B5.

Los tres roces conocidos (`--conocidos`) y el resto de recomendaciones quedan como estaban, por indicación expresa.

## Resultado

- **La Corte**: 124 m de A y 180 m de B5 pasan de 4,7 a 6,2 m entre bordillos.
- **Siete vías nuevas con sección en B4** (633 m de eje): tres calles de adoquín de la plaza y cuatro carriles estrechos.
- **Tres glorietas dibujadas** en B4: Romerets, Ferrocarril y la miniglorieta de Elíes.
- Casillas: `-3,1` y `-2,0` quedan sin ninguna vía rodada sin sección, y `-2,1` solo con las del módulo de la avenida. `-4,1` baja de 174 a 71 m sin sección y `-3,0` de 167 a 105 m.

**El bloque B no queda verificado entero.** Siguen parciales `-5,0`, `-5,1`, `-4,0`, `-4,1` y `-3,0` de B4 por vías que no son de estos tres tipos (viales de servicio, Nou d'octubre, Carles Salvador, extremos de Romerets), y las cuatro casillas parciales de B2, que no he tocado: ver «No hecho».

## 1 · La Corte

Lectura sobre PNOA (vuelo 2024-07, 0,15 m por píxel) en [evidencia/tira-corte.jpg](evidencia/tira-corte.jpg) y perfil numérico de la ortofoto, ±0,5 m. Son estimaciones, no medidas de campo.

| Tramo | Bordillo oeste real | En el juego antes | Ahora |
|---|---|---|---|
| Norte de la boca de la Torre, Z de −61 a −180 (A) | ≈ 3,1 m del eje; tapia a ≈ 4,5 m | 1,6 m | 3,1 m |
| Z de −180 a −360 (B5) | ≈ 3,1 m del eje; tapia a ≈ 4,6 m | 1,6 m | 3,1 m |
| Sur de la boca de la Torre (A sur y B4) | ≈ 1,6–1,7 m | 1,6 m | sin cambio |

**Corrección de la ficha de B5**: allí anoté que el bordillo desplazado era el este. El perfil muestra que es el oeste. El lado este no cambia en estos tramos.

Cómo está hecho: una franja de calzada de 1,5 m al oeste (`wides`), con la acera detrás hasta la tapia. El eje del mapa, los carriles de tráfico y las marcas no se mueven. La esquina con la Torre y la señal de aparcamiento de A se han recolocado sobre el bordillo nuevo. La acera oeste de A conserva sus alcorques y queda transitable: 0 puntos ocupados.

**Observación no aplicada**: al sur de la boca de la Torre la calzada real parece unos 0,7 m más ancha hacia el este (borde de carril a ≈ 2,3 m, banda roja hasta ≈ 4,8–5,0 m). Está dentro del error de lectura y moverlo obliga a rehacer las marcas del carril bici de A. Lo dejo anotado.

Comparativas: [cruce con la Torre](comparativas/corte-cruce-torre.jpg), [A norte](comparativas/corte-a-norte.jpg), [final de A](comparativas/corte-a-fin.jpg), [B5 sur](comparativas/corte-b5-sur.jpg), [B5 norte](comparativas/corte-b5-norte.jpg), [Europa](comparativas/corte-b5-europa.jpg), [Las Vegas](comparativas/corte-b5-vegas.jpg).

## 2 · Tipos de sección

Lecturas sobre la misma ortofoto, ±0,5 m, en [evidencia/](evidencia/). Estimaciones.

### Coexistencia a un solo nivel · calles de la plaza

Tipo nuevo `b1-adoquin`: adoquín rosado de fachada a fachada, sin bordillo, con las plazas sobre el mismo pavimento. Tipo `b1-ras` para la transversal: calzada de asfalto con aceras enrasadas.

| Vía | Calzada | Lados | Aparcamiento | Evidencia |
|---|---|---|---|---|
| 1033556427 (oeste, 50 m) | 3,4 m | 6,9 m al oeste | Línea sin marcar al oeste, 6 plazas | [tira](evidencia/tira-plaza-oeste.jpg) |
| 1033556428 (transversal, 171 m) | 3,2 m | 3,6 y 4,5 m | Ninguno. Dos pasos | [tira](evidencia/tira-plaza-centro.jpg) |
| 1033556426 (este, 72 m) | 3,0 m | 4,8 y 4,1 m | Línea sin marcar a ambos lados, 12 plazas | [tira](evidencia/tira-plaza-este.jpg) |

**Estimado**: el tono del adoquín y el despiece son genéricos del juego; no proceden de ninguna foto. **Incógnita**: si hay bolardos o alcorques que separen las plazas; no se distinguen.

Comparativas: [oeste](comparativas/plaza-oeste.jpg), [centro](comparativas/plaza-centro.jpg), [centro-este](comparativas/plaza-centro-este.jpg), [este](comparativas/plaza-este.jpg).

### Carriles estrechos de doble sentido

Magnòlia (1553629400 y 24884002, 157 m), Gladiol (24884003, 125 m) y el ramal 24884004 (58 m). Entre tapias, de 3,2 a 3,4 m, sin acera. El mapa los da de doble sentido y con esa anchura dos coches no se cruzan.

Decisión: sección con la anchura real y vías **de acceso**: se puede entrar andando o en coche, pero el tráfico de paso y el GPS no las usan. Magnòlia se dibuja de hormigón (`b1-hormigon`), como se ve en la ortofoto; Gladiol y el ramal, de asfalto.

**Incógnita**: si Gladiol tiene sentido único señalizado. No se ve en la ortofoto.

Comparativas: [Magnòlia oeste](comparativas/magnolia-oeste.jpg), [Magnòlia este](comparativas/magnolia-este.jpg), [Gladiol](comparativas/gladiol.jpg), [ramal](comparativas/ramal.jpg).

### Glorietas

Módulo nuevo `src/viario/glorieta.js`: calzada circular, gorjal adoquinado con línea discontinua e isleta con bordillo. La isleta es obstáculo para coches y peatones.

| Glorieta | Centro (X, Z) | Isleta | Gorjal | Borde exterior | Evidencia |
|---|---|---|---|---|---|
| Romerets | −806,8 · 113 | 4,5 m | 6,7 m | 11,5 m | [orto](evidencia/orto-glorieta-romerets.jpg) |
| Ferrocarril | −805,1 · 296,7 | 5,3 m, ajardinada | 7,8 m | 13,8 m | [orto](evidencia/orto-glorieta-ferrocarril.jpg) |
| Elíes | −753,4 · 148 | solo la base de la farola, 1,2 m | — | 7,5 m | [orto](evidencia/orto-glorieta-elies.jpg) |

Los arcos del mapa conservan su anchura cartográfica y su tráfico; por eso las tablas los siguen contando como «sin sección». **No dibujado**: las aceras exteriores con su curva real y las isletas triangulares de los brazos. El borde exterior es el encuentro del disco de asfalto con las aceras que ya había.

Comparativas: [Romerets](comparativas/glorieta-romerets.jpg), [Romerets norte](comparativas/glorieta-romerets-norte.jpg), [Ferrocarril](comparativas/glorieta-ferrocarril.jpg), [Ferrocarril sur](comparativas/glorieta-ferrocarril-sur.jpg), [Elíes](comparativas/glorieta-elies.jpg).

## Comprobaciones

Sobre el código final de la rama.

| Comprobación | Resultado |
|---|---|
| `npm run check` | 729 de 729, salida 0. |
| `node --test` de A, B1, B2, B3, B4, B5, centro y la Corte | 87 de 87. |
| `node scripts/fidelidad/recorridos.mjs b4` | 128 trayectos en coche con física (32 rutas por 4 modelos), sin contactos. Cinco rutas nuevas: las tres calles de la plaza, Magnòlia–Gladiol y el ramal. |
| `… b4 --pie` | 4 069 m de acera transitable, 0 puntos ocupados, 26 pasos libres, 13 aceras continuas en los límites. |
| `… b4 --trafico` | 80 vías con tráfico, 25 de 26 pasos cruzados por peatones. |
| `… b4 --comercios` | 28 locales alcanzables; sin cambios en el catálogo. |
| `… b5` | 36 trayectos, sin contactos. `--pie`: 349 m, 2 pasos, 4 aceras continuas. `--trafico`: 4 vías, 2 de 2 pasos. |
| `… b3` | 104 trayectos, sin contactos. |

Las 20 cámaras de [camaras.csv](camaras.csv) están capturadas antes (`main`, `5dcecb4`) y después, en Alta y Eco: [antes/](antes/), [despues/](despues/), [comparativas/](comparativas/).

### Fallos investigados

- **Roce al salir de la calle este de la plaza**: un monovolumen tocaba un coche aparcado en Gregal al girar. El hueco sin plazas de Gregal se alargó 6 m (pierde 2 plazas). No se relajó ninguna comprobación.
- **Pruebas de B4**: dos fallaban porque fijaban el estado anterior (ninguna vía de acceso; dibujo sin capas de pavimento). Se actualizaron al comportamiento nuevo.
- **Plazas de las calles de adoquín sobre asfalto**: visto al revisar las comparativas; ahora usan el mismo adoquín.

## Archivos compartidos modificados

| Archivo | Cambio |
|---|---|
| `src/viario/curbs.js` | Ensanches (`wides`, `extra()`), con el de A norte; bordillo enrasado en los tipos nuevos. |
| `src/viario/surfaces.js` | Franja de calzada del ensanche; pavimentos de adoquín y hormigón. |
| `src/viario/lote.js` | Opciones de lote `wides` y `rings`; la isleta es obstáculo. |
| `src/viario/junctions.js` | Esquina de la Corte con la Torre, sobre el bordillo nuevo. |
| `src/viario/sites.js` | Señal de aparcamiento de la Corte, 0,8 m al oeste. |
| `scripts/fidelidad/camaras.mjs` | Admite cámaras libres, sin vía de referencia. |
| `scripts/viario-b4/recorridos.json`, `test/viario-b4.test.mjs` | Rutas nuevas y pruebas actualizadas. |

Las tablas de B4 y B5 están regeneradas y sus fichas, actualizadas.

## No hecho

- **B2**: sus cuatro casillas parciales son calles del casco con dibujo propio (`src/streets.js`), no de estos tres tipos. Tampoco he tratado la glorieta de Font Tallada con Ausiàs March (`-7,1`).
- **Vías de B4 fuera de los tres tipos**: viales de servicio del polideportivo y de Tramuntana, Nou d'octubre, Carles Salvador y los extremos de Romerets.
- **Glorietas**: aceras exteriores e isletas de los brazos.
- **La Corte al sur de la Torre**: posible ensanche de 0,7 m al este, sin aplicar.
- **Los tres roces conocidos** (`--conocidos`) y el resto de recomendaciones: sin tocar, por indicación expresa.
- **Mapa de alcance**: sin actualizar. Con el criterio actual, B4 seguiría como parcial.
