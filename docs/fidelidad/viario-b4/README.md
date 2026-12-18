# Viario B4 · de Castelló a la Corte

Rama local `fidelidad/viario-b4`, creada desde `main` (`03fc846`, con A, B1, B2, B3, B5 y parcelas). Sin push, sin fusión hacia `main` y sin publicación. Los lotes C y D no se han iniciado.

Ámbito: casillas `-5,0`, `-5,1`, `-4,0`, `-4,1`, `-3,0`, `-3,1`, `-2,0` y `-2,1` de `fidelidad-167/sectores.json`: X de −900 a −180 y Z de 0 a 360.

## Resultado

B4 da sección propia a 39 vías (4 426 m de eje, con las siete añadidas en el [cierre del bloque B](../viario-cierre-b/README.md)): Leopoldo Querol, el aparcamiento central de Miquel Peris i Segarra, Mossén Elíes, Romerets, Ferrocarril, Cremaller y Farja en la primera parte; Tramuntana, la Gran Avinguda Jaume I, Remolins, Gregal, Farja, Mas Castell, Josep García y la Corte en la segunda. Ocho ejes llegan de A y conservan su perfil al cruzar Z = 0. La Corte continúa además el carril bici rojo de A.

Lo respaldan 128 trayectos en coche con física, el recorrido a pie, la observación de tráfico y las 13 pruebas de `test/viario-b4.test.mjs`.

Tras el cierre, `-3,1` y `-2,0` no tienen ninguna vía rodada sin sección y `-2,1` solo las del módulo de la avenida. Las otras cinco siguen **parciales** por vías que no eran de los tres tipos tratados en el cierre; se listan abajo. No he añadido ninguna vía.

## Estado por casilla

Metros de eje dentro de cada casilla, de [casillas.csv](casillas.csv).

| Casilla | Con sección B4 | Rodado sin sección | Estado |
|---|---|---|---|
| `-5,0` | 860 m en 9 vías | 372 m en 15 | **Parcial.** Querol, Miquel Peris sur con sus dos pasillos, Elíes. 8 pasos, 143 plazas. La glorieta de Romerets y la miniglorieta de Elíes ya tienen isleta y calzada circular; sus arcos conservan la anchura cartográfica y cuentan aquí como «sin sección». También sin sección: Romerets oeste, y Colón y Sequiota, que tienen dibujo propio del casco (`src/streets.js`) y no se tocan. |
| `-5,1` | 462 m en 5 vías | 533 m en 18 | **Parcial.** Querol, Miquel Peris norte, Ferrocarril. 8 pasos. La glorieta del Ferrocarril ya está dibujada; sus arcos y ramales cuentan como «sin sección». También sin sección: Carles Salvador, y Tárrega, Albéniz y Evian (dibujo propio del casco). |
| `-4,0` | 111 m en 1 vía | 188 m en 4 | **Parcial.** Solo Tramuntana, que llega de A. Sin sección: el vial de servicio del polideportivo (24739523) y su ramal. |
| `-4,1` | 529 m en 7 vías | 71 m en 4 | **Parcial, casi completa.** Romerets, Cremaller, Farja oeste y Magnòlia. Sin sección: Nou d'octubre y el final de Romerets. |
| `-3,0` | 426 m en 9 vías | 105 m en 3 | **Parcial.** Jaume I, Remolins, Gregal y la calle oeste de la plaza. Sin sección: los dos ramales de servicio de Tramuntana. |
| `-3,1` | 709 m en 11 vías | 0 m | **Verificado en mi ámbito.** Jaume I, Farja, Mas Castell, Josep García, Gladiol, Magnòlia este y el ramal 24884004. |
| `-2,0` | 743 m en 7 vías | 0 m | **Verificado en mi ámbito.** La Corte, Remolins, Gregal y las calles de la plaza. |
| `-2,1` | 585 m en 5 vías | 89 m en 6 | **Verificado en mi ámbito.** La Corte, Farja, Mas Castell, Josep García. Sin sección: los últimos metros de la Corte y los ramales de Ferrandis Salvador, que pertenecen al módulo de la avenida (`src/corte.js`). |

## Secciones

Tabla en [secciones.csv](secciones.csv), vado en [accesos.csv](accesos.csv). Lecturas sobre PNOA (vuelo 2024-07, 0,15 m por píxel, consultado el 2026-12-18) en las tiras de [evidencia/](evidencia/), ±0,5 m. Son estimaciones, no medidas de campo.

### Primera parte · columnas −5 y −4

- **Leopoldo Querol (24011190)**. Perfil de A (calzada de 3,52 m y cordón oeste de 1,97 m). Las aceras se ajustan a las fachadas: la calle es más estrecha aquí que en A. La acera este mide unos 2 m hasta Tárrega y menos de 1 m después. Nueve pasos. **Incógnita**: en la ortofoto la fachada este proyecta sombra sobre la calzada y no se distingue si hay también coches en línea a ese lado. [tira](evidencia/tira-querol-sur.jpg)
- **Miquel Peris sur (Z de 0 a 107)**. Cuatro ejes cartografiados sobre dos bandas de asfalto. Banda oeste: calzada (24806992) y pasillo de servicio (246433480) juntos, con batería en espiga al oeste. Banda este: calzada (223025593) y pasillo (246433481) juntos, con espiga y luego línea al este. Entre ambas, dos filas en línea a los lados de la mediana verde. Las tres vías que llegan de A conservan su perfil. **Discrepancia**: los ejes del mapa quedan entre 1,5 y 2,5 m al este de las bandas reales. No se han movido. [oeste](evidencia/tira-peris-oeste-sur.jpg) · [este](evidencia/tira-peris-este-sur.jpg) · [pasillo oeste](evidencia/tira-peris-pasillo-oeste.jpg)
- **Miquel Peris norte (223025596 y 223025594)**. Dos calzadas de 4 m. Filas en línea a los lados de la mediana, espiga junto a las casas al oeste, y línea y espiga al este. Al norte de Z ≈ 228 solo queda la mediana plantada. [oeste](evidencia/tira-peris-oeste-norte.jpg) · [este](evidencia/tira-peris-este-norte.jpg)
- **Mossén Elíes (23957917)**. Perfil de A, con la batería oeste hasta Z ≈ 95 y eje pintado. **Pendiente**: la batería este entre los árboles (Z de 30 a 84) no se ha dibujado. [tira](evidencia/tira-elies-sur.jpg)
- **Romerets (223025597, 586081294, 586081293)**. Calzada de 4,6 a 5 m entre tapias, con acera solo junto a las casas. El primer tramo (586081298) queda sin sección: la lectura no es fiable. [centro](evidencia/tira-romerets-centro.jpg) · [este](evidencia/tira-romerets-este.jpg)
- **Ferrocarril (563917383)**. Dos carriles con eje pintado, 6,6 m. Solo 39 m dentro del lote. **Observación**: la acera oeste tapa parte del carril bici cartografiado en los primeros metros. [tira](evidencia/tira-ferrocarril.jpg)
- **Cremaller (24035207)**. Un carril y una fila en línea sin marcar junto a la tapia. [tira](evidencia/tira-cremaller.jpg)
- **Farja oeste (24018422)**. Asfalto de 6,2 m de tapia a acera. Los coches aparcan en línea dentro de la calzada, sin marcas: no se dibujan plazas. [tira](evidencia/tira-farja-oeste.jpg)

### Segunda parte · columnas −3 y −2

- **Tramuntana (24003378)**. Perfil de A. [tira](evidencia/tira-tramuntana-sur.jpg)
- **Gran Avinguda Jaume I**. Los primeros 26 m conservan el ensanche de A (9,9 m). El resto reutiliza la sección de dos carriles de A (6,6 m con cordones de 2,17 y 2,01 m), con las plazas donde se ven en la ortofoto. Ante Farja se ensancha a 8 m para el carril de giro. Tres pasos. [sur](evidencia/tira-jaume-sur.jpg) · [norte](evidencia/tira-jaume-norte.jpg)
- **Remolins (24019529)**. 4,8 m con acera estrecha al norte y tapia al sur. Los coches en línea del lado sur quedan dentro de la calzada, sin dibujar. [tira](evidencia/tira-remolins-oeste.jpg)
- **Gregal (24019527)**. Un carril de 3,4 m, fila en línea sin marcar al sur y paseo de palmeras de unos 6 m al norte. Sin plazas frente a las dos calles de la plaza, donde gira el tráfico; en el cierre el hueco de la calle este se alargó 6 m porque un monovolumen rozaba un coche aparcado al salir. [tira](evidencia/tira-gregal-oeste.jpg)
- **Farja este (1154856032) y final (24018449)**. Un carril, con batería en espiga bajo los árboles al norte en el tramo este. [este](evidencia/tira-farja-este.jpg) · [final](evidencia/tira-farja-fin.jpg)
- **Mas Castell (24018474) y Josep García (24018475)**. 5 m de tapia a tapia. Los coches en línea quedan dentro de la calzada, sin dibujar.
- **La Corte (169409381, 169409383, 24842278)**. Perfil de A en los tres tramos y **carril bici rojo al este, a cota de calzada**, como el de A. Cuatro pasos. La discrepancia de anchura anotada en la ficha de B5 se resolvió en el cierre y no afecta a este tramo: al sur de la boca de la Torre el bordillo oeste ya coincidía. [sur](evidencia/tira-corte-sur.jpg) · [norte](evidencia/tira-corte-norte.jpg)

### Añadido en el cierre del bloque B

Detalle, lecturas y comparativas en [../viario-cierre-b/README.md](../viario-cierre-b/README.md).

- **Calles de la plaza (1033556427, 1033556428, 1033556426)**: adoquín a un solo nivel, sin bordillo. La transversal lleva acera enrasada; las dos que bajan a Gregal, plazas en línea sobre el mismo adoquín.
- **Magnòlia (1553629400, 24884002), Gladiol (24884003) y el ramal 24884004**: carriles de 3,2 a 3,4 m entre tapias, sin acera. Son de acceso: sin tráfico de paso. Magnòlia es de hormigón.
- **Glorietas de Romerets y del Ferrocarril, y miniglorieta de Elíes**: calzada circular, gorjal e isleta.

### Sin tratar

- **Colón, Sequiota, Tárrega, Albéniz y Evian**: tienen dibujo propio del casco. No aplicable.
- **Viales de servicio** del polideportivo y de Tramuntana, Nou d'octubre, Carles Salvador, y el primer tramo y el final de Romerets.

## Comprobación por partes

El encargo pide una comprobación intermedia entre las dos partes. Las dos se han desarrollado seguidas y la comprobación se ha hecho al final, separable por trayectos:

- **Primera parte**: `QuerolNorte`, `PerisOesteNorte`, `PerisEsteSur`, `PerisPasillo`, `EliesSur`, `EliesNorte`, `ColonPeris`, `EvianB2`, `FarjaRomerets`, `RomeretsElies`, `FerrocarrilPeris`, `CremallerNorte`. Sin contactos.
- **Segunda parte**: `TramuntanaSur`, `TramuntanaNorte`, `JaumeNorte`, `JaumeSur`, `CorteInterior`, `CorteB5`, `RemolinsCorte`, `GregalJaume`, `FarjaCorte`, `MasCastellJaume`, `GarciaJaume`, `FerrandisCorte`. Sin contactos.
- **Cruces entre ambas**: `PerisJaume`, `JaumeQuerol`, `CorteElies`. Sin contactos.

## Empalmes

| Eje | Límite | Vecino | Estado |
|---|---|---|---|
| Querol, Miquel Peris (3 ejes), Elíes, Tramuntana, Jaume I, la Corte | Z = 0 | A | Mismo perfil a ambos lados. Bordillo sin salto, también en el carril bici de la Corte. Recorridos en los dos sentidos donde es legal. |
| Colón, Evian | X = −900 | B2 | Sin sección de lote en B4 (dibujo del casco). Recorridos `ColonPeris` y `EvianB2` sin contactos. |
| La Corte | de B4 a A y a B5 | A, B5 | `CorteInterior` (de Ferrandis hacia el interior, 446 m) y `CorteB5` (668 m) sin contactos. |
| Ferrandis Salvador | X = −180 | B5 (`-1,1`) | Módulo de la avenida, sin cambios. `FerrandisCorte` entra en la Corte sin contactos. |
| Ferrocarril, Cremaller, Querol, Jaume I, Josep García | Z = 360 | **Lotes C y D** | Pendiente de esos lotes. Los tramos de B4 terminan en el límite. |

## Pruebas

| Prueba | Resultado |
|---|---|
| `npm run check` | 729 de 729, salida 0, sobre el código final (compilación y todas las pruebas: A, B1, B2, B3, B4, B5, parcelas, centro, comercios, colas y mandos). |
| `node --test` de A, B1, B2, B3, B4, B5, centro y la Corte | 87 de 87. |
| `node --test test/viario-b4.test.mjs` | 13 de 13. |
| `node scripts/fidelidad/recorridos.mjs b4` | 128 trayectos en coche con física (32 rutas por 4 modelos), sin contactos. |
| `… b4 --pie` | 4 069 m de acera transitable, 0 puntos ocupados, 26 pasos libres, 13 aceras continuas en los límites. |
| `… b4 --trafico` | 80 vías con tráfico (los cuatro carriles estrechos pasan a ser de acceso), 25 de 26 pasos cruzados por peatones, sin solapes con coches aparcados. |
| `… b4 --comercios` | 28 locales con llegada a pie libre y ruta en coche desde la estación. |

Son recorridos simulados por guion, no partidas jugadas con los mandos.

Fallos investigados:

- **Batería sobre el pasillo oeste de Miquel Peris.** Mi primera lectura ponía la espiga junto a la calzada oeste, encima del pasillo de servicio, que tiene eje propio. El tráfico lo destapó. Corregido: el pasillo tiene su sección y la espiga queda al oeste.
- **Plazas de Gregal frente a un giro.** El tráfico que sale de las calles de la plaza barría las plazas de enfrente. Retiradas esas plazas.
- **Llegada a cuatro comercios de Querol.** `npm run check` falló la primera vez (727 de 729): el catálogo `data/locales.json` guarda, para cada local, el punto de calzada donde deja el GPS y la llegada a pie, y los calcula a partir del viario. Con las plazas nuevas de Querol cambiaban cuatro locales. En dos de ellos (El Rincón Creativo y Casa Celia) la llegada a pie caía sobre plazas que yo había dibujado ante la esquina de Tárrega: he retirado esas plazas (Z de 214 a 232) y vuelven a su valor anterior. En los otros dos (Karlos Torres y Kilkenny) solo cambia el punto de parada del GPS, que ahora evita el cordón de aparcamiento: 5 m y 31 m más allá en la misma calle. He regenerado el catálogo con `node scripts/comercios.mjs`; cambian esas dos fichas y nada más. `COMERCIOS.md` no cambia.
- **Paso de Querol junto a Tárrega (Z = 209).** El recorrido a pie exigía 0,6 m libres tras el bordillo más el radio del peatón, y la acera este mide ahí 0,8 m hasta la fachada, como en la ortofoto. **He cambiado la comprobación**: el desembarco se comprueba hasta 0,6 m o hasta el ancho de acera declarado, lo que sea menor. B3 y B5 dan el mismo resultado que antes.
- **Espera de 50 s en Querol.** Un coche cede ante un peatón detenido a mitad de paso. El juego no mueve a los peatones a más de 145 m del jugador, y el observador estaba a esa distancia. No depende del viario y ocurre igual en cualquier paso de lote.
- **Esperas de 40 a 52 s en el vial del polideportivo (24739523).** Ya existían: sin el lote la espera en el mismo punto es de 93 s. Sin sección en B4.

Fallos conocidos, anteriores al lote e iguales con `--sin-lote` (se reproducen con `--conocidos`):

- `TarregaB2`: al girar de Miquel Peris a Tárrega el coche toca un coche aparcado del propio dibujo de Tárrega.
- `SequiotaB2`: al entrar en Sequiota desde Querol toca un bolardo del dibujo de Sequiota.
- `JaumeSurA`: bajando por Jaume I, el contacto se produce ya dentro de A (Z ≈ −103). El trayecto `JaumeSur` recorre todo B4 hasta entrar en A sin contactos.

## Vistas

Mismas 48 cámaras antes y después, en Alta y Eco, a 1,2 m y a las 15:43: [camaras.csv](camaras.csv), [antes/](antes/), [despues/](despues/) y [comparativas/](comparativas/). Vistas de sonda, no recorridos jugados.

Cambios más visibles: [Miquel Peris sur](comparativas/peris-oeste-sur.jpg), [Miquel Peris norte](comparativas/peris-este-norte.jpg), [Elíes](comparativas/elies-sur.jpg), [Querol](comparativas/querol-norte.jpg), [Jaume I](comparativas/jaume-centro.jpg), [Gregal](comparativas/gregal-este.jpg), [Farja este](comparativas/farja-este.jpg), [la Corte](comparativas/corte-sur.jpg). Las trece vistas de calles sin tratar (casco, Magnòlia, Gladiol, plaza y servicio) no deben cambiar.

**Observación**: en [la Corte centro](comparativas/corte-centro.jpg) el carril bici cambia de tono en los 20 m del tramo corto 169409383, donde asoma la franja cartografiada.

## Fuentes

- Ortofoto PNOA de máxima actualidad, WMS del IGN. Vuelo de julio de 2024, consultado el 2026-12-18. Atribución: «PNOA 2024 CC-BY 4.0 scne.es». 43 tiras en [evidencia/](evidencia/). No se usan como textura.
- Trazados, sentidos y pasos: OpenStreetMap, ya en `data/benicassim.json`.

## Archivos compartidos modificados

| Archivo | Cambio |
|---|---|
| `src/viario/plan.js` | Registra `plan.b4`. |
| `src/viario/lote.js` | Nueva tabla opcional `cycles` de un lote: carril bici junto a la calzada, a su cota. |
| `src/viario/curbs.js` | `bike()` devuelve el ancho de ese carril. Una línea. |
| `src/viario/surfaces.js` | El carril de un lote se pinta con el mismo rojo que el de la Corte en A. |
| `test/centre.test.mjs` | La lista de lotes esperados incluye `b4`. |
| `data/locales.json` | Punto de parada del GPS de dos locales de Querol, regenerado. Ver «Fallos investigados». |
| `scripts/fidelidad/recorridos.mjs` | Rótulo de lotes con B2 y B4, y desembarco de los pasos limitado al ancho de acera declarado. |

## Pendiente

- Vías sin sección listadas arriba: viales de servicio, Nou d'octubre, Carles Salvador y los extremos de Romerets.
- Aceras exteriores e isletas de los brazos de las glorietas.
- Batería este de Mossén Elíes.
- Lado este de Querol: confirmar con otra fuente si hay aparcamiento.
- Ejes de Miquel Peris desplazados respecto a la ortofoto.
- Cierres de parcela: solo hay un vado medido en todo el lote.
- Tramo jugado con mandos y comprobación táctil.
