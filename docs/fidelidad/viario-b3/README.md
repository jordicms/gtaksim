# Viario B3 · estación y ensanche

Rama local `fidelidad/viario-b3`, creada desde `main` (`ec1f4ec`, con A, B1, B2 y parcelas). Sin push, sin fusión hacia `main` y sin publicación. B4 no se ha iniciado. B5 va en la misma rama, en commits aparte: ver [../viario-b5/README.md](../viario-b5/README.md).

Ámbito: casillas `-5,-2`, `-4,-2`, `-3,-2` y `-2,-2` de `fidelidad-167/sectores.json` (X de −900 a −180, Z de −360 a −180).

## Resultado

El ensanche al norte del lote A tiene ahora sección propia en 18 vías (2685 m de eje): calzada, aceras, bocas, vados, siete pasos y los cordones de aparcamiento que se ven en la ortofoto. Los seis ejes que llegan de A cruzan Z = −180 sin salto de bordillo ni de cota. Lo respaldan 104 trayectos en coche con física, el recorrido a pie y las 13 pruebas de `test/viario-b3.test.mjs`.

No todo queda resuelto. La glorieta de Estació, Creus, Correus, los viales del polideportivo, Lleida, Terramar y el norte de Escoin están revisados contra la ortofoto pero siguen con la sección general. Ver «Pendiente».

## Estado por casilla

Metros de eje dentro de cada casilla, de [casillas.csv](casillas.csv).

| Casilla | Con sección B3 | Rodado sin sección | A pie | Pasos | Plazas | Estado |
|---|---|---|---|---|---|---|
| `-5,-2` | 520 m en 6 vías | 819 m en 19 vías | 379 m | 5 | 4 | **Parcial.** Verificado: Clot, Pérez Bayer, Borriana oeste, Asín oeste y los dos brazos de Estació que llegan de A. Revisado sin sección: arcos sur de la glorieta (cuatro piezas de 10 a 25 m), Creus, Correus y los viales del polideportivo (316359140, 317109209, 317109201). |
| `-4,-2` | 709 m en 6 vías | 191 m en 6 vías | 308 m | 1 | 4 | **Parcial.** Verificado: Asín, Borriana (dos tramos), Martí, Alacant, Tirant. Revisado sin sección: Lleida (tres piezas) y Terramar. |
| `-3,-2` | 719 m en 9 vías | 0 m | 58 m | 1 | 21 | **Verificado en mi ámbito.** Jaume I, Oceania, Asín este, Martí este, Borriana este, Alacant este, y los arranques de Amèrica, Europa y Las Vegas. |
| `-2,-2` | 737 m en 6 vías | 89 m en 3 vías | 0 m | 0 | 0 | **Parcial.** Verificado: Amèrica (dos piezas), Europa, Las Vegas, Àfrica, Escoin sur. Revisado sin sección: Escoin norte (24883320, 24883332) y el ramal de Europa (24883392). |

«Revisado» significa que la tira de ortofoto y la vista del juego muestran la misma organización (sentido, anchura aproximada, sin aceras o con ellas) y que no he tomado medidas de sección propias.

## Secciones

Tabla completa en [secciones.csv](secciones.csv), vados en [accesos.csv](accesos.csv). Todas las medidas son **lecturas sobre PNOA** (vuelo 2024-07, mosaico a 0,15 m por píxel, consultado el 2026-12-18) en tiras enderezadas de [evidencia/](evidencia/), con un error de lectura de ±0,5 m. Ninguna es medida de campo.

Observado en la ortofoto:

- **Clot (71810138)**. Un carril de 3,2 m. Al este, bloques separadores y el aparcamiento del mercado, sin acera. Al oeste, acera arbolada hasta 6,6 m del eje. El sendero cartografiado 72212259 coincide con esa acera y queda bajo ella. [tira](evidencia/tira-clot.jpg)
- **Pérez Bayer (316359130)**. Un carril de 3,2 m, cordón de 2,2 m al este junto al seto y acera arbolada al oeste hasta 6,5 m. [tira](evidencia/tira-bayer.jpg)
- **Borriana oeste (317109207)**. Calzada de 3,8 m ± 0,5 con dos aceras. Se toman 3,9 m para que quepan los dos sentidos del mapa. En el primer tramo las casas llegan a la calzada y no hay acera. [tira](evidencia/tira-borriana-oeste.jpg)
- **Borriana este (24003246)**. 5,9 m hasta la tapia sur, con coches en línea sin marcar. Acera solo al norte. [tira](evidencia/tira-borriana-este.jpg)
- **José Asín Osés (23972443)**. 5,4 m. Al norte, paseo arbolado de unos 7 m hasta el fin del aparcamiento (X ≈ −722) y después acera de 1,3 m. [tira](evidencia/tira-asin.jpg)
- **Francisco Ramón Martí (24003241)**. 6,0 m con coches en línea al sur, sin marcar. [tira](evidencia/tira-marti.jpg)
- **Alacant (24003245)** 5,0 m y **Àfrica (24034798)** 4,8 m, de tapia a tapia, sin aceras.
- **Amèrica (24034796)** 5,2 m con aceras de menos de un metro. Su giro (1553629397), 4,8 m sin aceras.
- **Europa (23995891)** 5,4 m y **Las Vegas (24034795)** 4,8 m. Fachadas a ras de calzada al norte y acera al sur de 0,7 a 1 m.
- **Gran Avinguda Jaume I (467794289)**. Dos carriles con cordón a ambos lados, interrumpido en el paso de Z ≈ −254. Coincide con el perfil de A.

Decidido por continuidad, no por lectura:

- **Ejes de A** (Tirant 24002847, Oceania 24003243, Escoin 24034631, Estació 23920891 y 69908686, Jaume I). Conservan las medidas de A al norte de Z = −180. En Oceania la ortofoto sugiere una calzada de unos 5,6 m frente a los 3,2 m de A. No lo cambio: es una discrepancia que hay que resolver junto con A.
- Los tipos de A (`tirant`, `oceania`, `gran`, `station`, `moll`, `lane`) llevan reglas ligadas a su propio tramo. En B3 esos ejes usan el tipo común y la cuña de Jaume I queda limitada a A.

Inferido, no medido:

- El tipo de pavimento de cada acera.
- Escoin como «solo destino» también en B3, igual que en A.
- La posición exacta de cada vado: viene de las parcelas, no de la ortofoto.

## Empalmes con A

De `test/viario-b3.test.mjs` («cota y colisión coinciden a ambos lados de Z = −180»): en el punto del límite el bordillo está a la misma distancia del eje en los dos lotes, y a 0,1 m a cada lado la cota de acera difiere menos de 0,03 m.

| Eje | Calzada a cada lado | Observación |
|---|---|---|
| Jaume I | 6,6 / 6,6 m | Cordones de A (2,17 y 2,01 m) continuos al cruzar. |
| Tirant lo Blanc | 3,0 / 3,0 m | La banda sin pintar de A sigue 25 m, hasta Martí. |
| Oceania | 3,2 / 3,2 m | Ver la discrepancia anotada arriba. |
| Mossén Escoin | 3,32 / 3,32 m | Tráfico por el centro del callejón, como en A. |
| Estació (23920891 y 69908686) | perfil de A | Brazos de la glorieta. |

Contraste con las correcciones recientes de A3–A5 (parcelas): la entrada medida de la parcela 22175 queda al norte de Z = −180. Su vado pasa a B3 y A deja de registrarlo, para que no se rebaje dos veces. El resto de entradas medidas no cambia.

## Glorieta de Estació, polideportivo y Torre Sant Vicent

- **Glorieta**. Recorrida entera por tres rutas (Bayer → Clot, Estació → Clot, Estació → Bayer norte), sin contactos. Sus arcos sur no tienen sección: son piezas de 10 a 25 m con radios que la maquinaria de lotes no dibuja bien.
- **Polideportivo**. Los viales de servicio conservan su trazado y sus entradas desde Clot y Asín. Ruta Clot → polideportivo y polideportivo → Torre Sant Vicent sin contactos.
- **Torre Sant Vicent**. Rutas Torre → Asín y Asín → Torre por Tirant y Oceania, sin contactos ni saltos de GPS.

## Pruebas

| Prueba | Resultado |
|---|---|
| `npm run check` | 716 de 716, salida 0, sobre el código final (compilación y todas las pruebas: A, B1, B2, B3, B5, parcelas, centro, colas y mandos). |
| `node --test test/viario-b3.test.mjs` | 13 de 13. |
| `node scripts/fidelidad/recorridos.mjs b3` | 104 trayectos en coche con física (26 rutas por 4 modelos), sin contactos con bordillos, fachadas ni coches. Un roce con un peatón ambiental en Escoin, contado aparte. |
| `… b3 --pie` | 2080,5 m de acera transitable, 8 puntos ocupados por mobiliario o coches con paso alrededor, 7 pasos libres, 12 aceras continuas a ±6 m de los límites con A y B5. Anota la acera de A ocupada que se explica abajo. |
| `… b3 --trafico` | 44 vías con tráfico, 7 de 7 pasos cruzados por peatones, ningún solape con aparcados. Esperas máximas: 80 s en Terramar y 62 s en Tirant. Con `--sin-lote`: 39 s en Tirant y 17 s en Escoin. |
| `… b3 --comercios` | 7 locales con llegada a pie libre y ruta de GPS continua. |
| Pruebas de A, B1 y B2 | Siguen pasando. Tres recuentos de B2 y uno de A se han generalizado: ver «Archivos compartidos». |

Son recorridos simulados por guion, no partidas jugadas con los mandos.

Fallos investigados, sin rebajar comprobaciones:

- **Borriana oeste**. La primera versión la dejaba en un solo carril y los coches se encontraban de frente (53 s de espera). Con 3,9 m caben los dos sentidos y la espera baja a 0,9 s.
- **Vado doble de la parcela 22175**. A y B3 lo registraban a la vez. Ahora cada entrada medida pertenece al lote donde está su puerta.
- **Roce en Escoin**. No era el bordillo: un peatón ambiental camina por el callejón. El guion cuenta esos roces aparte y sigue deteniéndose ante cualquier otro contacto.
- **Terramar (80 s)**. En el mapa, Terramar termina 9 m antes de Borriana. Los coches llegan al fondo de saco, dan la vuelta y se estorban. El espacio de circulación es idéntico con y sin B3. No añado el enlace: es un dato del mapa.
- **Tirant (62 s, 39 s sin B3)**. Un coche espera para entrar en Asín mientras pasa tráfico. Ya ocurría antes.
- **Contacto anterior a B3**, igual con `--sin-lote`: de Bayer a Clot por el aparcamiento, el modelo «pinar» roza en (−837,6, −286,1) sobre el vial de servicio 316359140. Se reproduce con `--conocidos`.
- **Acera de A ocupada**. En la acera oeste de Jaume I, a 6 m del límite y dentro de A (Z ≈ −174), un elemento de mobiliario ocupa todo el ancho de 1,4 m. Ya estaba. El recorrido a pie lo anota y exige continuidad solo del lado de B3.

## Vistas

Mismas 37 cámaras antes y después, en Alta (1382 × 1036) y Eco (870 × 652), a 1,2 m y a las 15:43: [camaras.csv](camaras.csv), [antes/](antes/), [despues/](despues/) y una comparativa por cámara en [comparativas/](comparativas/). Son vistas de sonda (jugador colocado por guion), no recorridos jugados.

Cambios más visibles: [Clot](comparativas/clot-sur.jpg), [Pérez Bayer](comparativas/bayer-sur.jpg), [Asín](comparativas/asin-oeste.jpg), [Borriana](comparativas/borriana-este.jpg), [Jaume I](comparativas/jaume-norte.jpg), [Europa](comparativas/europa-oeste.jpg), [Las Vegas](comparativas/vegas-este.jpg), [Martí](comparativas/marti.jpg).

## Fuentes

- Ortofoto PNOA de máxima actualidad, WMS del IGN, capa `OI.OrthoimageCoverage`. Vuelo de julio de 2024, consultado el 2026-12-18. Atribución: «PNOA 2024 CC-BY 4.0 scne.es». Las 29 tiras de [evidencia/](evidencia/) son recortes enderezados a lo largo de cada eje. No se usan como textura.
- Trazados, sentidos y pasos: datos de OpenStreetMap ya incluidos en `data/benicassim.json`.
- Sin imágenes a pie de calle fechadas.

Herramientas comunes nuevas en `scripts/fidelidad/`: `tira.py` y `tiras.py` (tiras), `camaras.mjs`, `recorridos.mjs`, `tablas.mjs` y `pares.py`. Leen los datos de cada lote de `scripts/viario-<lote>/`.

## Archivos compartidos modificados

| Archivo | Cambio |
|---|---|
| `src/viario/plan.js` | Registra B3 y B5 en `plan.lots`. |
| `src/viario/curbs.js` | La cuña de Jaume I se aplica solo al tipo `gran` de A. Una entrada medida al otro lado del límite es del lote vecino. La boca de El Pouet se añade solo en A. |
| `src/viario/sections.js` | Un lote cartográfico puede marcar vías «guiadas», cuyo tráfico sigue la sección dibujada (Escoin). |
| `src/viario/lots.js` | La fusión de nodos admite ejes rectificados (la Corte, para B5). |
| `test/viario-a.test.mjs` | Recuento de vados: 23, con 22 medidos y 12 rebajes. El que falta está en B3. |
| `test/viario-b2.test.mjs` | Tres recuentos pasan de «los tres lotes» a «los lotes que haya». Ningún invariante se relaja. |

Sin cambios en parcelas, catálogo comercial, controles ni PWA.

## Dependencias de parcelas

- **Europa, Las Vegas y Borriana oeste**. Las fachadas llegan a la calzada en varios tramos. La acera se interrumpe donde la huella del edificio lo exige.
- **Pérez Bayer**. El cordón este solo conserva 4 plazas de las que caben: el resto choca con objetos del aparcamiento del mercado.
- **Parcela 22175**. A caballo del límite, con una entrada en cada lote.

## Pendiente

- Arcos sur de la glorieta de Estació, Creus y Correus, sin sección propia.
- Viales del polideportivo y contacto del modelo «pinar» en el 316359140.
- Lleida y Terramar: unos 4,2 y 4,8 m sin aceras, cerca de la sección general. Enlace de Terramar con Borriana, ausente en el mapa.
- Discrepancia de anchura en Oceania entre A y la ortofoto.
- Coches en línea sin marcar en Martí, Borriana este, Europa y Las Vegas: vistos en la ortofoto, no representados.
- Seis pasos cartografiados sobre vías sin sección (glorieta, Creus, viales del polideportivo, Lleida): siguen con el dibujo general.
- Arbolado y farolas, sin revisar uno a uno.
- Tramo jugado con mandos y comprobación táctil.

## Hashes

| Commit | Contenido |
|---|---|
| `1de4561` | Herramientas comunes de `scripts/fidelidad/`. |
| `1ce041c` | B3: secciones, plan, pruebas y cambios compartidos. |
| `88bf0e4` | B5: secciones, plan, pruebas, fusión de nodos en ejes rectificados. |
| El siguiente a `88bf0e4` | Esta ficha, tablas, tiras y vistas de B3. |

Base: `ec1f4ec` (`main`). Nada publicado ni fusionado.
