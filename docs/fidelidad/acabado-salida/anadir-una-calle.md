# Añadir una calle al acabado

El acabado (`?acabado`) se activa calle a calle. Cada una tiene su carpeta en `src/acabado/calles/<id>/`. Lo demás de `src/acabado/` es común y no hace falta tocarlo.

## Pasos

1. **Crea la ficha:** `src/acabado/calles/<id>/calle.js`. Copia la de [Bayer](../../../src/acabado/calles/bayer-sur/calle.js), que es la más corta. La de [Sant Tomàs](../../../src/acabado/calles/sant-tomas/calle.js) usa todas las opciones.
2. **Genera sus caras:** `node scripts/acabado/fachadas.mjs <id>` (admite varias a la vez). Mira desde la calzada qué paredes se ven y escribe `caras.js` al lado. Repítelo si cambian las casas.
3. **Regístrala:** una línea en `src/acabado/calles/indice.js`. Es el único archivo que comparten todas las zonas. Añádela al final: el orden decide de quién es una pieza cuando dos calles se tocan.
4. **Comprueba que cabe:** `node scripts/acabado/reserva.mjs <id>` dice cuánto se usa de lo reservado.
5. **Míralo:** `npm run build` y `node scripts/acabado/foto.mjs tus-vistas.json 01`. Repite con `movil`.
6. **Pasa** `node --test test/acabado-calles.test.mjs test/fachada.test.mjs test/acabado-suelo.test.mjs`.

## Qué lleva la ficha

| Campo | Para qué |
|---|---|
| `marco` | Rectángulo donde manda el acabado. Se apaga en 24 m alrededor. También enciende la luz de sus farolas |
| `fachadas` | `mirar` (nombre de la vía y tramo), `marco` de las casas y `propias`, para lo que se elija a mano en una |
| `suelo` | `kind` de la vía, `tramo` y ancho de `acera`. `bordillos`, si los suyos son de otro color |
| `suelo.cruces`, `suelo.limpiar` | Zonas todo asfalto, y bandas, bordillos o rigolas sueltas que se quitan |
| `suelo.vias` | Ids de las vías que son suyas, si `kind` no basta para distinguirlas |
| `suelo.soloAceras` | Con `vias`: donde los datos no traen acera, no se inventa. Para bifurcaciones y medianas |
| `suelo.adoquin`, `cintas`, `franjas`, `losa`, `tono` | Calzada de adoquín en espiga, cintas claras, bandas que cruzan, despiece de la acera y color de lo que se rellena |
| `suelo.ejes` | `[{id,p,w,acera,sinRigola}]`: el eje de una vía que el juego pinta sin medir. `sinRigola`, si el bordillo va más allá de `w` por los aparcamientos. Sin él, la losa y el adoquín no saben hacia dónde van. Ejemplo: [Les Creus](../../../src/acabado/calles/creus/calle.js) |
| `suelo.tonoEn`, `suelo.explanadas` | Otro color de relleno según el sitio, y paños de losa donde los datos dejan tierra |
| `fachadas.alzados` | Alzado apuntado a mano para una cara sin registro. La clave es la de `caras.js` |
| `mobiliario.propias` | Piezas de la calle: `formas`, `vidrios` y `sitios(survey,dentro)`. Con `quita` se retira la antigua de alrededor |
| `mobiliario` | Qué piezas nuevas quiere: farolas, bancos, bolardos, señales, alcorques, tapas |
| `locales` | `direccion`, para reconocer los suyos. `vueltas`, los que doblan la esquina |
| `terrazas`, `vida` | Mesas, palomas y vencejos. `terrazas.muebles` coloca mesas y sillas propias. Se pueden dejar fuera |
| `fachadas.medir` | Función que describe una cara sin registro medido: `(block,i,desde)`. Si no devuelve nada, vale la estimación general |
| `terrazas.plan` como función | Recibe `survey` y devuelve `{shades,dining}`, para elegir solo las mesas del tramo |
| `montar` | Generador para lo que la calle dibuja por su cuenta: palmeras, toldos, arena. Ejemplo: [Ferrandis](../../../src/acabado/calles/ferrandis/montar.js) |
| `fachadas.mirar.trozos` | Parte una vía larga que empieza fuera del tramo |
| `fachadas.mirar.fondo` | Hasta qué distancia del eje se buscan casas; 42 m si no se dice. El paseo usa 75 por los jardines |
| `fachadas.mirar.tambien` | `{clave:altura}`: caras que entran siempre, aunque el guion no las vea. Sirve para pisos altos lejanos |
| `luces` | Luces propias, `[x,y,z,'terrace']`, que se suman al mapa de farolas |
| `fachadas.acorta` | `[ordenador, móvil]`: cuántos metros cuenta cada uno. Más de 1, las fachadas llegan menos lejos |
| `suelo.sinSolera` | Junto a una calzada sin acera sigue la tierra, sin firme |

Las urbanizaciones no llevan ficha: usan el [acabado ligero](../ligero/README.md).

Lo que no se pone no se cambia: queda como en el juego de siempre.

- **Una bocacalle** se escribe en pocas líneas con [`bocas/boca.js`](../../../src/acabado/calles/bocas/boca.js).
- **En `vueltas` no van portales ni viviendas:** saldrían con el interior del comercio de al lado.
- **Faroles de pared:** `node scripts/acabado/faroles.mjs <id>` propone sitios. Solo donde los datos no traen farolas, y como estimados.
- **Fotos para las fichas:** `BRISA_ANCHO=1376` con `foto.mjs`.
- **Paredes que faltan:** `node scripts/acabado/costados.mjs [calles]` ordena las que se ven sin acabado (unos 45 s).
- **Coste por sitio:** `node scripts/acabado/medir.mjs todo pc|movil <sitio>`. Los sitios están en `RUTAS`, dentro del guion.

## Archivos de cada zona

- **Propios:** su carpeta en `calles/`, sus vistas para las fotos y su ficha en `docs/fidelidad/`.
- **Comunes, solo para añadir:** los retoques por local de `locales/fichas.js` y una línea en `calles/indice.js`.
- **Piezas nuevas** (otra farola, otro banco): la forma, en un archivo de su zona. Apuntarla en `suelo/mobiliario.js` es un cambio pequeño en un archivo común: dilo en la entrega.
- **No dupliques** luz, materiales ni mapas: todas las calles usan los mismos.

## Cómo se carga

| Qué | Entra | Se suelta |
|---|---|---|
| Suelo y mobiliario de la calle | 230 m | 300 m |
| Fachada lejana, sin piezas menudas | 258 m | 274 m |
| Fachada ligera | 124 m | 136 m |
| Fachada completa | 41 m | 50 m |
| Local ligero | 150 m | 185 m |
| Luz de farolas, cotas y usos del suelo | mapas fijos que siguen al jugador | |

Se construye a ratos de 1 ms por cuadro, o de 8 a 9 ms si se llega de golpe, y se sube a la tarjeta por tandas. Lejos de las calles registradas no se construye ni se dibuja nada.

## Presupuestos

Son para **todo lo que se tiene cerca a la vez**, no por calle.

| | Ordenador | Móvil |
|---|---|---|
| Vértices de fachada | 396.000 | 116.000 |
| Memoria de fachadas | 15 MB | 6 MB |
| Triángulos de fachada a la vista | 72.000 | 25.000 |
| Locales ligeros a la vez | 90 | 90 |
| Texturas por material | 16 como máximo; hoy, 12 | 16; hoy, 10 |
| Tiempo por cuadro | 1,5 ms por parte | 0,3 ms por parte |

- Si `reserva.mjs` dice «no cabe todo», no falla nada: lo más lejano se queda en una versión más sencilla. Para subirlo está `RESERVA`, en `src/acabado/fachada/tramo.js`.
- Tiempo: `node scripts/acabado/medir.mjs todo` y `todo movil`, con el ordenador libre.

## Cuidado con

- Texturas de datos que cambian en marcha: súbelas con `piloto/recorte.js`. La subida parcial de Three para el juego de 5 a 10 ms.
- Una calle que cruza a otra: `manda` decide a cuál se pega la acera del medio.
- Las caras sin registro medido salen estimadas y sobrias. Medirlas mejora más que cualquier retoque.
- Dos calles paralelas muy juntas no caben enteras. La que da la espalda y la calle en la que no se está piden sitio como si quedasen a más del doble (`relego`, en `tramo.js`).
- Si una fachada nueva pierde algo que la antigua tenía, mira si su registro lleva una pieza que falta en `fachada/anadidos.js`.

## Recorte de lo que no se ve

Con la calle terminada, `node scripts/acabado/oculto.mjs <calle>` apunta qué piezas no asoman desde cada casilla de 8 m y lo guarda en `vista.js`. Se enlaza en `calle.js` con `vista`. La llevan todas.

- Una pieza nueva o cambiada se dibuja siempre. Si se quita o se abre una casa, hay que repetir la lista de las calles desde las que se veía: lo que tapaba seguiría sin verse.
- Vale desde la bici, a pie y en coche. Con la cámara a más de 5,5 m del suelo se dibuja todo.
- Además, en el ordenador la sombra de lo que no se mueve se guarda y se reutiliza.
- Para saber si falta algo: `node scripts/acabado/faltas.mjs [pc|movil] [calle]` compara fotos del mismo instante en bici, a pie, de noche, desde la cabina y desde el aire. Hay que pasarlo después de repetir una lista.
- Para comparar: tecla O, `?acabado&recorte=no` o `node scripts/acabado/recorte.mjs [pc|movil] [sitio]`.

## Fluidez en toda la ciudad

Cada mejora se puede quitar desde la dirección para comparar, y `node scripts/acabado/ritmo.mjs [pc|movil] [mejora] [sitio]` mide el antes y el después alternando.

| Quitar con | Qué hace |
|---|---|
| `quieto=no` | Lo que no se mueve no recalcula su sitio en cada cuadro (`src/quieto.js`). Una pieza en el origen que lleva medio segundo quieta se mira por turnos: si va a moverse, mejor dentro de un grupo colocado. |
| `reparto=no` | El repaso del recorte y la búsqueda de sombras van a trozos entre varios cuadros. |
| `antelar=no` | Los sombreadores se preparan antes de verse (`src/programs.js`). Se mide con `scripts/acabado/estrenos.mjs`. |
