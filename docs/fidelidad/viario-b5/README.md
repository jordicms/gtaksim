# Viario B5 · conexión litoral

Misma rama local que B3, `fidelidad/viario-b3`, en commits aparte. Sin push, sin fusión hacia `main` y sin publicación. B4 y los lotes C y D no se han iniciado.

Ámbito: casillas `-1,-2`, `0,-2`, `0,-1`, `-1,1` y `0,1` de `fidelidad-167/sectores.json`. Son tres piezas separadas: al norte del Torreón (X de −180 a 180, Z de −360 a −180), sobre la playa (X de 0 a 180, Z de −180 a 0) y al sur (X de −180 a 180, Z de 180 a 360).

## Resultado

B5 añade poco viario porque casi todo el ámbito es paseo, playa o mar, o ya estaba resuelto. Solo la casilla `-1,-2` tenía calles rodadas sin tratar: la Corte norte y los finales de Europa y Las Vegas, que ahora enlazan A con B3 sin saltos. La avenida de Ferrandis Salvador (`-1,1`) ya tenía un tratamiento propio y detallado, que he contrastado con la ortofoto y no he duplicado. En las otras tres casillas no hay nada que dibujar y lo dejo indicado como «no aplicable». No he añadido ninguna vía.

Lo respaldan 36 trayectos en coche con física, el recorrido a pie y las 15 pruebas de `test/viario-b5.test.mjs`.

## Estado por casilla

Metros de eje dentro de cada casilla, de [casillas.csv](casillas.csv).

| Casilla | Con sección B5 | Rodado sin sección | A pie | Estado |
|---|---|---|---|---|
| `-1,-2` | 234 m en 3 vías | 0 m | 302 m | **Verificado en mi ámbito.** La Corte (181 m), final de Europa (30 m) y final de Las Vegas (23 m). Dos pasos, 23 plazas, 2 vados. El paseo de Bernat Artola y el paseo transversal 24034297 siguen transitables. |
| `0,-2` | — | 0 m | 0 m | **No aplicable.** Sin ningún eje, rodado o peatonal. Es playa y mar al este del paseo. Comprobado desde el paseo: vistas `artola-sur` y `artola-norte`. |
| `0,-1` | — | 0 m | 275 m | **No aplicable para viario rodado.** Solo paseo peatonal (586081088, 586081085, 169409397 y el arranque de la tarima). Transitable de punta a punta. Vistas `litoral-este` y `litoral-oeste`. |
| `-1,1` | — | 179 m en 1 vía | 377 m | **Verificado, sin cambios.** Ferrandis Salvador ya está resuelta por `src/corte.js`. Ver abajo. Tarima, escaleras y vial de servicio transitables. |
| `0,1` | — | 0 m | 0 m | **No aplicable.** Sin ningún eje. Playa y mar. Comprobado desde la tarima: vista `tarima-sur`. |

`sectores.json` anota 275 m de ejes en `0,-1` y 557 m en `-1,1`. Coinciden con la suma de vías a pie y rodadas que aquí se desglosa. Las casillas con 0 m registrados (`0,-2` y `0,1`) no tienen efectivamente ningún eje dentro de sus límites: lo comprueba la prueba «las casillas sin eje rodado no reciben vías, plazas ni pasos».

## Secciones

Tabla en [secciones.csv](secciones.csv), vados en [accesos.csv](accesos.csv). Lecturas sobre PNOA (vuelo 2024-07, 0,15 m por píxel, consultado el 2026-12-18) en las tiras de [evidencia/](evidencia/), ±0,5 m. No son medidas de campo.

- **La Corte (169409381)**. Conserva el perfil de A al norte de Z = −180: calzada de 3,19 m y cordón oeste de 2,04 m, interrumpido en los dos pasos y en las bocas de Las Vegas y Europa. **Discrepancia resuelta en el [cierre del bloque B](../viario-cierre-b/README.md)**: la ortofoto muestra unos 6,2 m entre bordillos y el juego tenía 4,7. La primera lectura la atribuyó al bordillo este; el perfil numérico mostró que el desplazado era el **oeste**, 1,5 m más lejos del eje. El tramo lleva ahora ese ensanche de Z = −360 a −180, y A lo continúa hasta la boca de la Torre. [tira](evidencia/tira-corte.jpg)
- **Europa (23995891)** y **Las Vegas (24034795)**. Misma sección que en B3 hasta su encuentro con la Corte.
- **Ferrandis Salvador (24842276)**. Lectura: cordón en línea al lado de tierra con bordillo a unos −5,5 m, dos carriles, aparcamiento en espiga al lado del mar con bordillo a unos +7 m, y un paso en Z ≈ 280. El módulo existente coloca el bordillo de tierra entre −5,4 y −5,55 m y el del mar entre 6,05 y 7,99 m, con el mismo paso. Coincide dentro del error de lectura. [tira](evidencia/tira-ferrandis.jpg)
- **Carril bici**. No se distingue ninguno en la Corte norte ni hay vía ciclista cartografiada en el ámbito. El de Ferrandis Salvador es del módulo existente y no cambia.

## Accesos desde la Corte y Bernat Artola

- De la Corte al paseo: el paseo transversal 24034297 (121 m) sale de la Corte en Z ≈ −228, entre los dos pasos, y llega a Bernat Artola. Transitable entero.
- Bernat Artola (24211330): 181 m peatonales dentro de la casilla, transitables. Sigue al norte hacia el lote C y al sur hacia A.
- Transición paseo–playa: la tarima 34437785 (253 m), sus ramales y las escaleras 24035040 siguen transitables. No se ha modificado su dibujo.

La prueba «el paseo, la tarima y las bajadas a la playa siguen siendo transitables» recorre cada vía peatonal del lote metro a metro.

## Empalmes

| Eje | Límite | Vecino | Estado |
|---|---|---|---|
| La Corte | Z = −180 | A | Mismo perfil y mismo cordón a ambos lados. Bordillo sin salto. |
| Europa | X = −180 | B3 | Misma sección. |
| Las Vegas | X = −180 | B3 | Misma sección. |
| La Corte | Z = −360 | **Lote C** (`-1,-3`) | Pendiente de C. El tramo de B5 termina en el límite con su nodo de corte. Recorrido en coche de B5 a C sin contactos. |
| Bernat Artola | Z = −360 | **Lote C** (`-1,-3`) | Paseo peatonal continuo, sin sección de lote. |
| Ferrandis Salvador | Z = 360 | **Lote D** (`-1,2`) | La avenida y su módulo siguen hasta Z ≈ 398. D debe partir de ahí. |
| Tarima | Z = 360 | **Lote D** (`-1,2`) | Continua. |
| Ferrandis Salvador | X = −180 | B4 (`-2,1`) | Seis metros de eje al oeste del límite, dentro del mismo módulo. |
| Ferrandis Salvador | Z = 180 | A (`-1,0`) | Rotonda del Torreón, de A. Sin cambios. |
| Paseo litoral | Z = 0 y X = 0 | A | Sin cambios. |

## Pruebas

| Prueba | Resultado |
|---|---|
| `npm run check` | 716 de 716, salida 0, sobre el código final (compilación y todas las pruebas: A, B1, B2, B3, B5, parcelas, centro, colas y mandos). |
| `node --test test/viario-b5.test.mjs` | 15 de 15. |
| `node scripts/fidelidad/recorridos.mjs b5` | 36 trayectos en coche con física (9 rutas por 4 modelos), sin contactos. Cruzan A/B5 y B5/C por la Corte, B3/B5 por Las Vegas y Europa, y recorren Ferrandis Salvador en los dos sentidos. |
| `… b5 --pie` | 349 m de acera transitable, 0 puntos ocupados, 2 pasos libres, 4 aceras continuas en los límites. |
| `… b5 --trafico` | 4 vías con tráfico, 2 de 2 pasos cruzados por peatones. Espera máxima de 8,5 s en Ferrandis Salvador y menos de 1 s en la Corte. |
| `… b5 --comercios` | No hay locales del catálogo dentro del lote. |

Son recorridos simulados por guion, no partidas jugadas con los mandos.

Fallos investigados, sin rebajar comprobaciones:

- **Corte de Z = −360 perdido**. La Corte tiene en A el eje rectificado junto a su parada, y la fusión de nodos entre lotes no contemplaba ese caso: devolvía solo los nodos de A. Ampliada en `src/viario/lots.js`.
- **Vado fantasma en el arranque**. La boca de El Pouet, propia de A, se proyectaba también sobre el tramo de B5 y aparecía en Z = −180. Limitada a A.

## Vistas

Mismas 14 cámaras antes y después, en Alta y Eco, a 1,2 m y a las 15:43: [camaras.csv](camaras.csv), [antes/](antes/), [despues/](despues/) y [comparativas/](comparativas/). Vistas de sonda, no recorridos jugados.

Cambios visibles: [la Corte sur](comparativas/corte-sur.jpg), [la Corte norte](comparativas/corte-norte.jpg), [final de Europa](comparativas/europa-fin.jpg), [final de Las Vegas](comparativas/vegas-fin.jpg). Las vistas de paseo, tarima y Ferrandis Salvador no deben cambiar.

## Fuentes

- Ortofoto PNOA de máxima actualidad, WMS del IGN. Vuelo de julio de 2024, consultado el 2026-12-18. Atribución: «PNOA 2024 CC-BY 4.0 scne.es». Ocho tiras en [evidencia/](evidencia/). No se usan como textura.
- Trazados, sentidos y pasos: OpenStreetMap, ya en `data/benicassim.json`.

## Archivos compartidos modificados

Los de B3, más `src/viario/lots.js` (ejes rectificados) y la guarda de la boca de El Pouet en `src/viario/curbs.js`. Ver la tabla de [../viario-b3/README.md](../viario-b3/README.md).

## Pendiente

- Aparcamiento en espiga de Ferrandis Salvador: no he comprobado plaza a plaza el dibujo del módulo existente.
- Mobiliario del paseo y de la tarima, sin revisar.
- Tramo jugado con mandos y comprobación táctil.

## Hashes

| Commit | Contenido |
|---|---|
| `1de4561` | Herramientas comunes de `scripts/fidelidad/`. |
| `1ce041c` | B3: secciones, plan, pruebas y cambios compartidos. |
| `88bf0e4` | B5: secciones, plan, pruebas, fusión de nodos en ejes rectificados. |
| El siguiente a `88bf0e4` | Ficha, tablas, tiras y vistas de B3. |

Base: `ec1f4ec` (`main`). Nada publicado ni fusionado. La ficha de B5 va en el commit posterior al de la ficha de B3.
