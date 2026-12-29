# La ciudad como base para otros juegos

29 de diciembre de 2026. Cómo pueden otros juegos (vista desde arriba, con niebla, estilo dibujo animado) usar Benicàssim sin las misiones de Brisa, y qué falta para separarla del todo. Las cuentas salen de los `import` del juego compilado sobre `a0af086b`.

**Hechos los pasos 1 y 2:** la prueba `test/frontera.test.mjs` y la entrada `src/ciudad.js`. Los pasos 3 a 7 esperan a que lo decida el usuario.

## En resumen

- **La ciudad ya está casi suelta.** El mapa y el suelo no importan `sim.js` en ningún sitio. Hay 16 importaciones de la ciudad hacia el juego por cortar, y casi todas piden una función pequeña o una lista de puntos.
- **Lo difícil son dos archivos:** `src/sim.js`, que junta los choques con las misiones, y `src/render.js`, que junta el dibujo de la ciudad con el coche, las cámaras y las marcas de misión.
- **Separar no hará la ciudad más ligera.** De 13 MB de programa, lo que es solo juego son unos 0,2 MB. Lo que se gana es orden y una entrada que no cambia. La memoria del iPhone es otro trabajo.
- **Orden recomendado:** primero la entrada, sobre el código de hoy. Después se corta por detrás, sin que los otros juegos lo noten.

## 1. Inventario

| Grupo | Archivos | Programa | Qué es |
|---|---|---|---|
| Ciudad | 2.218 | 9,8 MB | `viario/`, `parcelas*/`, `acabado/`, `campo/`, `costa/`, `costuras/`, `flora/`, `laderas/`, `singulares/`, `calleviva/`, `trazado/`, casi todo `graphics/` y los edificios y calles sueltos de `src/` |
| Datos | 13 | 1,8 MB | Los de `data/` que van dentro del programa. El mapa va aparte |
| Mezcla | 20 | 0,35 MB | La tabla de abajo |
| Juego | 54 | 0,2 MB | Visitas a interiores, álbum, carrera, avioneta, bici, coches que se conducen, tráfico, GPS, minimapa, mandos y paneles |

Nombres que engañan:

- `jobs.js` es ciudad: la cola del trabajador que levanta fachadas. Las misiones están en `sim.js`.
- Los `*Shops.js` y `shops.js` son ciudad: rótulos y escaparates. Lo que lleva al jugador a una tienda está en `shopRoutes.js` y `trips.js`.
- `momentos.js`, `alivio.js` y `resolution.js` son ciudad: luz y calidad.

### Los que mezclan

| Archivo | Ciudad | Juego |
|---|---|---|
| `sim.js` | Choques, puentes, red de calles, aparcados, hora | Misiones, conducir, tráfico, diálogos, garaje |
| `render.js` | Lienzo, sol, sombras, niebla, sectores, qué se dibuja | Coche, cámaras, ruta, meta, carrera, interiores |
| `main.js` | Abrir los paquetes y montar la ciudad | Menús, HUD, mandos, audio, bucle |
| `graphics/game.js`, `acabado/piloto/salida.js`, `pantalla.js` | Materiales, árboles, acabado | Leen el estado del jugador y buscan botones de la página |
| `acabado/gente`, `coches` y `vida` (`indice.js`) | Terrazas, aparcados, aves | Figura del jugador, tráfico, ciclista |
| `litoral.js` | Bancos, árboles, piezas de fachada | Coches y personas |
| `trips.js`, `venues.js`, `shopRoutes.js` | Puntos que hay que dejar libres | Viajes, interiores, rutas |
| `vehicles.js`, `contact.js`, `impactView.js`, `aircraft.js` | Medidas y color de los aparcados, avionetas quietas | Garaje, golpes, avioneta que vuela |
| `viario/traffic.js`, `paseo.js`, `art.js` | Semáforos, líneas de paso, aceras, piezas | Carriles y frenadas; bancos que se rompen |

### Lo que hay que cortar

Importaciones de la ciudad hacia el juego:

| Quién | Qué pide | Arreglo |
|---|---|---|
| `viario/parking.js`, `filasCasco.js`, `c8/plan.js` | `trips` (185 KB) y `venues`, para no aparcar sobre una llegada | Una lista de puntos en `src/llegadas.js`, que usen los dos |
| `corte.js`, `viario/parking.js`, `ferrocarril.js`, `acabado/coches` | Modelo, medidas y color de `vehicles` | Un archivo de coches aparcados |
| `viario/sites.js` | `parkedAt` de `contact` | Con el anterior |
| `viario/route.js`, `lote.js`, `plan.js`, `signs.js` | Semáforos y líneas de paso de `viario/traffic`; `ahead` de `pursuit` | Pasarlas al lado de la ciudad |
| `art.js` | `bindProp` de `impactView` | Que el juego lo enganche desde fuera |
| `pinar.js` | `clubAircraft` de `aircraft` | Separar las avionetas quietas |

Hay otra dependencia que no sale en los `import`: el dibujo recibe `s`, el estado entero de la partida. `render.js` lee 28 cosas suyas, y muchas no existirán en otro juego (`photos`, `lab`, `race`, `tour`, `job`). Es el corte más largo.

## 2. La entrada

Un archivo, `src/ciudad.js`, y nada más se importa desde fuera:

```js
import {abreCiudad} from '…/src/ciudad.js'
const ciudad=await abreCiudad({lienzo,datos:'./ciudad/',sitio:[x,z],hora:11.5,alcance:110,
  niebla:{densidad:.03,color:'#b9c2c4'},vida:{gente:true,aparcados:true},alAvanzar:texto=>{}})
```

| | Qué hace |
|---|---|
| `centro(x,z)` | Alrededor de dónde se carga, se detalla y se dibuja. Se llama en cada cuadro |
| `camara` | La de Three.js. La coloca el juego antes de pintar; la ciudad no la toca |
| `altura(x,z)`, `suelo(x,z)`, `suelo(personaje)` | El terreno; con acera y puentes; en el piso en el que está ese personaje |
| `libre(x,z,radio)`, `hueco(x,z,radio)` | Si se cabe, y el sitio libre más próximo |
| `mueve(personaje,dx,dz)` | Anda con choques y resbala por las paredes. El personaje es `{x,z,radio}`; se le actualizan `x`, `z` e `y`. Puede haber varios, cada uno en su piso de un puente |
| `calle(x,z)` | Nombre, ancho, eje y rumbo de la vía más próxima |
| `ponHora(h,dia)`, `ponReloj(minutos)`, `hora` | La hora, y cuánto corre por segundo. Con `momentos` al abrir se cambian los del sol |
| `ponAlcance(metros)` | Lo que se dibuja y lo que se carga: 95 m más en Alta y 75 m en Eco |
| `ponNiebla({densidad,color})` | Con color tapa el cielo. Sin nada vuelve la bruma de Brisa |
| `pon(objeto,{choca})`, `quita(objeto)` | Objetos propios. `choca` es una lista de esquinas o `{x,z,radio}` |
| `pinta(dt)`, `mide(ancho,alto)` | Dibuja un cuadro; cambia el tamaño |
| `montando`, `sectores` | Si falta algo a la vista por levantar, y cuánto hay cargado |
| `await llega()` | Al abrir o tras un salto: monta deprisa lo que se ve, 15 s como mucho. Va detrás de la portada del juego |
| `creditos` | El primero, siempre a la vista. Los demás, en algún sitio del juego |

`npm run build` deja en `web/` lo que hay que copiar a la carpeta `datos`: `ciudad.json`, `zones/`, `detalle.ktx2` y las imágenes `relieve`, `cubiertas` y `huerta`, con sus versiones `-movil`. `ciudad.json` no se publica con Brisa. El otro juego se compila con esbuild y el añadido `sinListas` de `scripts/listas.mjs`.

**Muestra:** `ejemplos/ciudad.js`, con vista desde arriba, niebla, un personaje y un cono con choque. Se compila con `node ejemplos/compila.mjs`. `node scripts/entrada.mjs` la abre en un navegador y comprueba que anda, choca, pinta y se recupera si se pierde la gráfica.

**En Brisa no cambia nada.** Comparado con fotos iguales en seis sitios: lo único que varía son los reflejos, que ya variaban de una vez a otra sin tocar nada. Quien abre la ciudad así deja un objeto en `s.ciudad`, y `render.js`, `graphics/game.js` y el acabado solo miran ahí si existe.

Pendiente:

- **Cerrar.** No se puede soltar la ciudad sin cerrar la página.
- **Si se pierde la gráfica,** la ciudad vuelve sola, pero algunos cristales quedan oscuros hasta que se anda un trecho: el reflejo no se rehace en el acto.
- **Niebla.** Al fondo de la calle asoma una franja fina sin velar. Falta ver qué pieza es.
- **Gente que anda y tráfico.** Los mueve la partida de Brisa, que aquí está parada. Sí sale la gente de las terrazas, la playa y las plazas.
- **Móvil.** No bajan solos los puntos ni el alcance cuando va lento, como hace Brisa.
- **Escaparates.** En una calle llena no caben todos: los que sobran se quedan con la fachada sencilla y vuelven a probar cada 10 s. Con la cámara a más de 125 m no sale ninguno.
- **`juego-nuevo`** sigue con su propio archivo: pasará a este al cambiar de versión.

Tres límites que conviene aceptar en la primera versión:

- **Una ciudad por página.** Hay estado común en varios archivos (`alivio`, `turnos`, `momentos`).
- **Tejados en vista desde arriba.** Nada los aparta si tapan al personaje. Es una función nueva, para después.
- **Dibujo animado.** Los materiales se crean en unos 70 archivos: no conviene tocarlos uno a uno. Lo primero a probar es un filtro final con contornos y pocos tonos en `optics.js`, que ya recibe color y profundidad.

## 3. Pasos

Cada paso es una entrega y Brisa queda jugable al acabarlo. Conviene empezar con la ciudad cerrada: los pasos 3 a 5 tocan archivos que ahora usan varias ramas.

| | Paso | Pruebas que lo protegen | Riesgo |
|---|---|---|---|
| 1 ✓ | **Poner la frontera.** Una prueba que lee los `import` y lleva la lista de excepciones de hoy. Solo puede encoger | La propia prueba | Ninguno |
| 2 ✓ | **Entrada y `ciudad.json`** sobre el código de hoy, con centro, cámara, niebla y alcance propios | `entrada`, `loading`, `graphics-game`, `momentos`, `stream` y `node scripts/entrada.mjs` | Bajo. Brisa no la usa todavía |
| 3 | **Cortar las 16 importaciones** | `trazado`, `streets`, `familias`, `viario-continuidad`, `shops`, `nord`, `vehicles`, `airfield` | Bajo. Las listas tienen que salir en el mismo orden: si no, cambian los aparcados |
| 4 | **Partir `sim.js`:** choques, puentes, red, aparcados y hora a la ciudad. `simulation()` los recibe hechos | `trazado`, `game`, `contact`, `carretera`, `traffic`, `sin-trafico`, `trips` y `npm run conduccion` | **Alto.** Las respuestas del trazado se guardan al compilar y se leen por orden al abrir. Lo que salga de `simulation()` tiene que seguir dentro de esa lectura: si no, se recalcula y tarda más, o falla al abrir |
| 5 | **Partir `render.js`:** la ciudad dibuja con centro, hora, tiempo y vida. Coche, cámaras, ruta e interiores pasan a una capa del juego | `graphics-game`, `acabado-piloto`, `acabado-coches`, `gente`, `daylight`, `antelar`, `envios`, y fotos iguales en seis sitios | **Alto.** El orden en cada cuadro importa: luz, acabado, sombras |
| 6 | **Brisa entra por `src/ciudad.js`.** `main.js` deja de montar la ciudad por su cuenta | `npm run check` y los recorridos de publicar | Medio. Toca el arranque del móvil: hay que probarlo en un iPhone |
| 7 | **Mover archivos** a `src/ciudad/` y `src/juego/`, si aún hace falta | `npm run check` | Medio. Choca con cualquier rama abierta y no da nada que no dé la prueba del paso 1 |

Los pasos 1 y 2 bastan para empezar otro juego en ordenador. Con el 6, Brisa y los demás usan la misma puerta y no se estropea sin que se note. El 7 lo dejaría fuera.

Decisiones tomadas de partida, a falta de que el usuario diga otra cosa:

- **Dónde vive la ciudad.** En este mismo repositorio, fijado por versión como hace `juego-nuevo`. Sacarla a otro obliga a mantener dos copias mientras se termina.
- **La gente de las terrazas y los coches aparcados** son ciudad que se puede apagar (`vida`).

## Qué no se ha comprobado

No se ha ejecutado `juego-nuevo` con el código de hoy. No se ha probado la entrada en un iPhone, ni medido cuánta memoria se ahorra al cargar menos metros.
