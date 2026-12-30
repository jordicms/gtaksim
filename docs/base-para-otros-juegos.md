# La ciudad como base para otros juegos

29 de diciembre de 2026. Cómo pueden otros juegos (vista desde arriba, con niebla, estilo dibujo animado) usar Benicàssim sin las misiones de Brisa, y qué falta para separarla del todo. Las cuentas salen de los `import` del juego compilado sobre `a0af086b`.

**Hechos los pasos 1, 2 y 3:** la prueba `test/frontera.test.mjs`, la entrada `src/ciudad.js` y el corte de las 16 importaciones. Los pasos 4 a 7 esperan a que lo decida el usuario.

**Hay tres maneras de usar la ciudad:** un [sector](sectores.md), listo para cualquier motor, con el suelo, los árboles y las obras ya puestos; un recorte, que es una carpeta de datos o de mallas para three.js (apartado 0), o `src/ciudad.js`, que es la ciudad de Brisa funcionando (apartado 2).

## En resumen

- **La ciudad ya está casi suelta.** El mapa y el suelo no importan `sim.js` en ningún sitio. Tampoco importa ya nada del juego, salvo en los archivos que llevan de los dos y están sin partir (`sim.js`, `render.js`, `litoral.js`).
- **Lo difícil son dos archivos:** `src/sim.js`, que junta los choques con las misiones, y `src/render.js`, que junta el dibujo de la ciudad con el coche, las cámaras y las marcas de misión.
- **Separar no hará la ciudad más ligera.** De 13 MB de programa, lo que es solo juego son unos 0,2 MB. Lo que se gana es orden y una entrada que no cambia. La memoria del iPhone es otro trabajo.
- **Orden recomendado:** primero la entrada, sobre el código de hoy. Después se corta por detrás, sin que los otros juegos lo noten.

## 0. Un recorte para otro juego

```bash
node scripts/recorte.mjs --sitio="Sant Tomàs" --radio=150 --salida=/ruta/del/juego/ciudad
```

```bash
node scripts/recorte.mjs --zona=-1600,-420,-760,60 --nivel=mallas --salida=/ruta/del/juego/ciudad
```

El sitio puede ser un barrio, un comercio o una calle. Sirve en todo el término, y `--zona=todo` saca la ciudad entera. Hace falta Chrome para pintar las láminas; con `--sin-laminas`, no. Las demás opciones están al principio de `scripts/recorte.mjs`.

### Cuál conviene

| | Recorte de datos | Recorte de mallas | `src/ciudad.js` |
|---|---|---|---|
| Quién dibuja | El juego, a su estilo | El juego, con las paredes ya hechas | Brisa |
| Se ve como | Lo que haga el juego | Brisa a media distancia | Brisa, con materiales, luz y vegetación |
| Va bien para | Vista desde arriba, dibujo propio, mapas, webs | Una acción en unas pocas calles, con luz propia | Pasear por toda la ciudad como en Brisa |
| Necesita three.js | No | No, aunque es lo cómodo | Sí, la versión de Brisa |
| Choques | Con los contornos, los hace el juego | Igual | Hechos |
| Para subir de versión | Se repite la orden | Se repite la orden | Se cambia la versión fijada y se compila |

En la duda, el recorte: pesa poco, no ata al código de Brisa y no gasta más memoria que lo que el juego cargue.

### Qué sale

- `recorte.json`: número de formato, versión de la ciudad, créditos, zona, comercios, láminas y la lista de baldosas.
- `baldosas/i_j.json`: lo de cada cuadrado de 180 m. Son los mismos sectores de Brisa, así que dos recortes que se tocan casan.
- `baldosas/i_j.bin.gz`: sus mallas, solo en ese nivel.
- `singular-N.bin.gz`: la iglesia, la torre, el Voramar y las villas que haya en la zona.
- Las láminas en WebP y `leer.js`, que lo lee todo y no necesita nada más.

```js
import {abreRecorte} from './ciudad/leer.js'
const ciudad=await abreRecorte('./ciudad/')
for(const b of ciudad.cerca(x,z,200)){       // solo las baldosas próximas
  const datos=await ciudad.datos(b),mallas=await ciudad.mallas(b)
}
ciudad.altura(x,z)                            // el terreno, donde ya hay datos
```

Los créditos de `recorte.json` hay que enseñarlos en el juego, el primero siempre a la vista. El mapa es de OpenStreetMap (ODbL).

**En cada baldosa de datos** (las listas vacías no salen; metros y radianes):

| Lista | Qué lleva |
|---|---|
| `edificios` | Contorno `p`, alto `h`, cota `base`, plantas, huecos, caras de calle `frentes`, color si se conoce y `locales`: qué comercio hay en cada tramo de cara. `vuela`: empieza en alto. `singular`: lo tapa su malla aparte. `aparte`: en Brisa tiene dibujo propio |
| `calles`, `vias`, `muros`, `costa` | Líneas cortadas justo en el borde de la baldosa. Las calles, con nombre, tipo y ancho |
| `suelos`, `piscinas`, `pasos` | Parques, campos y pistas; piscinas; pasos de peatones |
| `arboles`, `muebles`, `aparcados`, `toldos` | Sitio, tipo y giro. Los coches, sin modelo |
| `piezas`, `caras`, `rotulos`, `pinturas` | Lo hecho a mano en el Ajuntament, el teatro, el Moll y Pérez Bayer |
| `singulares` | Dónde va cada edificio singular y su archivo |
| `suelo` | Altura del terreno en centímetros, cada 6 m |

**En las mallas**, cada capa (`tops`, `town`, `skin`, `shops`, `gallery`, `carpentry`) se dibuja con la lámina de su nombre; `tops` va solo con color. En las láminas, lo medio transparente es cristal. Dos avisos:

- `skin` repite plantas dentro de una lámina con varias filas. Hay que elegir la fila en el sombreador, con los números de `pisos`: `fila=floor(v/porLamina)`, y la V buena es `1-(fila+.984-.968*fract(v))/filas`.
- `detalle` son piezas sueltas de once números: forma (0 una caja de un metro; 1 el balcón), color, sitio, tamaño y giros en orden YXZ. El balcón y el banco van en `comunes.bin.gz`.

### Cuánto ocupa

En MB. Los datos, comprimidos como los envía un servidor web. Con 30 m de ciudad alrededor, salvo Walking Fibers, que pide 48.

| Zona | Casas | Baldosas | Datos | Láminas | Total datos | Mallas | Láminas | Total mallas |
|---|---|---|---|---|---|---|---|---|
| Benidoom, 113 × 137 m | 450 | 6 | 0,06 | 0,44 | **0,6** | 0,85 | 2,25 | **3,2** |
| Walking Fibers, 840 × 480 m | 2.183 | 28 | 0,25 | 1,35 | **1,7** | 3,86 | 3,73 | **7,8** |
| Heliòpolis, 250 m alrededor | 729 | 14 | 0,06 | 0,08 | **0,1** | 3,38 | 1,56 | **5,0** |
| Montornés, 250 m alrededor | 754 | 20 | 0,13 | 0,01 | **0,1** | 3,66 | 1,46 | **5,3** |
| Ciudad entera | 22.784 | 1.249 | 4,79 | 2,93 | **8,7** | 88,92 | 4,48 | **98,2** |

- El nivel de mallas incluye también los datos. En los totales entran además los edificios singulares (0,1 MB la iglesia, 0,9 MB todos).
- Con la ciudad entera un juego no baja los 98 MB: solo `recorte.json`, las láminas y las baldosas próximas. La mayor pesa 1,33 MB de mallas y la mitad pesan menos de 0,1.
- La ciudad entera tarda minuto y medio en salir. Las demás, unos segundos.

### Los dos juegos que ya la usan

Benidoom y Walking Fibers tienen su propio programa de recorte, que importa archivos internos nuestros. `test/juegos.test.mjs` vigila esos nombres. Comparado con lo que tienen publicado:

- **Walking Fibers:** salen todas sus casas menos una, que ha cambiado de contorno desde su versión.
- **Benidoom:** las mismas capas, con un 1 % de diferencia como mucho en el número de puntos.

Pasarse al recorte es cambiar su programa por la orden y leer estos nombres. No se ha hecho: es cosa de cada juego.

### Qué no lleva

El suelo, la estación, las obras a mano y los árboles del monte sí van en los [sectores](sectores.md).

- **Suelo dibujado.** Van las calles con su ancho y la altura del terreno. El juego pinta calzadas, aceras y playa.
- **El detalle de cerca de Brisa** en las fachadas, ni sus materiales.
- **Obras a mano de fuera del centro** (el parque Aquarama, las gradas, las pérgolas): sale su volumen, si el Catastro lo tiene. La estación sale en los datos con su contorno, y en las mallas falta. También faltan ahí las casas marcadas `aparte`.
- **Árboles plantados por regla** en el monte y los campos. Van los medidos en la ortofoto y los de las calles.
- **Gente, tráfico y modelos de coche.**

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

### Lo que se ha cortado

Eran 16 importaciones de la ciudad hacia el juego. No queda ninguna, y `test/frontera.test.mjs` no deja que vuelvan. El juego sigue encontrando cada nombre donde estaba.

| Qué pedía la ciudad | Dónde está ahora |
|---|---|
| Los viajes y los interiores, para no aparcar sobre una llegada | `src/llegadas.js`, con los puntos en `data/llegadas.json` |
| Modelo, medidas, color y choque de los coches parados | `src/coches.js` |
| Semáforos | `src/viario/semaforos.js` |
| Por dónde anda la gente | `src/viario/peatones.js` |
| El punto de delante en un recorrido (`ahead`) | `src/geo.js` |
| Las avionetas aparcadas | `src/avioneta.js` |
| Apuntar bancos y papeleras que se derriban | Lo hace el registro que pasa el juego, con `engancha` |

`data/llegadas.json` sale de los viajes con `npm run llegadas`, que va dentro de `npm run comercios`. Si se añade un viaje y no se pasa, la prueba lo dice.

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

**Muestra:** `ejemplos/ciudad.js`, con vista desde arriba, niebla, un personaje y un cono con choque. Se compila con `node ejemplos/compila.mjs`. `node scripts/entrada.mjs` la abre en un navegador y comprueba que anda, choca, pinta y se recupera, con sus reflejos, si se pierde la gráfica.

**En Brisa no cambia nada.** Comparado con fotos iguales en seis sitios: lo único que varía son los reflejos, que ya variaban de una vez a otra sin tocar nada. Quien abre la ciudad así deja un objeto en `s.ciudad`, y `render.js`, `graphics/game.js` y el acabado solo miran ahí si existe.

Pendiente:

- **Cerrar.** No se puede soltar la ciudad sin cerrar la página.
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
| 1 ✓ | **Poner la frontera.** Una prueba que lee los `import` y llevaba la lista de excepciones. Ya está vacía | La propia prueba | Ninguno |
| 2 ✓ | **Entrada y `ciudad.json`** sobre el código de hoy, con centro, cámara, niebla y alcance propios | `entrada`, `loading`, `graphics-game`, `momentos`, `stream` y `node scripts/entrada.mjs` | Bajo. Brisa no la usa todavía |
| 3 ✓ | **Cortar las 16 importaciones** | `trazado`, `streets`, `familias`, `viario-continuidad`, `shops`, `nord`, `vehicles`, `airfield` | Bajo. Las listas tienen que salir en el mismo orden: si no, cambian los aparcados |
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
