# La ciudad como base para otros juegos

29 de diciembre de 2026. Plan para que otros juegos (vista desde arriba, con niebla, estilo dibujo animado) usen Benicàssim sin las misiones de Brisa. Aquí no se ha cambiado código. Las cuentas salen de los `import` del juego compilado sobre `a0af086b`.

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

## 2. Entrada limpia

Un archivo, `src/ciudad.js`, y nada más se importa desde fuera:

```js
const ciudad=await abreCiudad({lienzo,sitio:[x,z],hora:11.5,momentos,alcance:260,niebla:{densidad,color},
  vida:{gente:true,aparcados:true,jugador:false},movil,datos:'./ciudad/',alAvanzar})
ciudad.centro(x,z)                       // alrededor de dónde se carga y se detalla
ciudad.camara                            // la de Three.js: la mueve el juego
ciudad.altura(x,z); ciudad.suelo(x,z)    // terreno; y con acera y puentes, para los pies
ciudad.libre(x,z,radio)                  // si se cabe
ciudad.mueve(cuerpo,dx,dz)               // andar resbalando por las paredes
ciudad.calles.cerca(x,z)                 // la calle más próxima
ciudad.ponHora(h); ciudad.ponAlcance(m); ciudad.ponNiebla({densidad,color})
ciudad.pon(objeto,{choca:poligono}); ciudad.quita(objeto)
ciudad.pinta(dt); ciudad.mide(ancho,alto); ciudad.cierra()
ciudad.creditos                          // hay que enseñarlos
```

Lo que hace hoy `juego-nuevo/src/ciudad.js` y lo que falta:

| Necesidad | Hoy | Falta |
|---|---|---|
| Abrir | Repite el arranque de `main.js` con 12 archivos sueltos | Los pasos que ahorran memoria en el móvil (`abrePozo`, `sueltaPlano`, `guardaLejos`), la espera por partes y recuperarse si se pierde la gráfica |
| Página | Tres elementos escondidos para que el dibujo encuentre sus botones | Que no busque nada en la página, y que use el tamaño del lienzo y no el de la ventana |
| Cámara | Usa `vista.arrival`, el enganche del vuelo de llegada | Un enganche propio. En el móvil, este deja sin comprimir 1.100 m más de suelo |
| Centro | Se carga alrededor del jugador de Brisa | Poder decirlo. Con la cámara lejos del jugador se cargaría otro sitio |
| Altura | `map.street.height`: solo el terreno | Acera y puentes |
| Choques | `s.walkable`, atado al nivel del jugador | Preguntar por cualquier personaje y añadir obstáculos propios |
| Hora | `s.ponHora` | Nada. `ponMomentos` va antes de abrir |
| Alcance | Escribe en `alivio.dibujo` | Que baje también lo que se carga. Hoy solo baja lo que se dibuja: se siguen cargando 335 m en Eco y 545 m en Alta |
| Niebla | La pisa en cada cuadro y busca el cielo entre los objetos | Una opción de verdad |
| Objetos propios | `escena.add`. Por el código, les valen las sombras guardadas | Quitar la figura del jugador de Brisa |
| Mover al jugador | `s.tick`, que lleva las misiones dentro | `mueve`, sin partida |
| Compilar | Saca `zones` y `graphicsPack` contando llaves en `index.html` | Un `web/ciudad.json` que los traiga |
| Cerrar | No se puede | Soltar escena, trabajador y avisos |

Tres límites que conviene aceptar en la primera versión:

- **Una ciudad por página.** Hay estado común en varios archivos (`alivio`, `turnos`, `momentos`).
- **Tejados en vista desde arriba.** Nada los aparta si tapan al personaje. Es una función nueva, para después.
- **Dibujo animado.** Los materiales se crean en unos 70 archivos: no conviene tocarlos uno a uno. Lo primero a probar es un filtro final con contornos y pocos tonos en `optics.js`, que ya recibe color y profundidad.

## 3. Pasos

Cada paso es una entrega y Brisa queda jugable al acabarlo. Conviene empezar con la ciudad cerrada: los pasos 3 a 5 tocan archivos que ahora usan varias ramas.

| | Paso | Pruebas que lo protegen | Riesgo |
|---|---|---|---|
| 1 | **Poner la frontera.** Una prueba que lee los `import` y lleva la lista de excepciones de hoy. Solo puede encoger | La propia prueba | Ninguno |
| 2 | **Entrada y `ciudad.json`** sobre el código de hoy, con centro, cámara, niebla y alcance propios. `juego-nuevo` pasa a usarla | `loading`, `graphics-game`, `momentos`, `stream`. Nueva: abrir la entrada en un navegador, andar y pintar | Bajo. Brisa no la usa todavía |
| 3 | **Cortar las 16 importaciones** | `trazado`, `streets`, `familias`, `viario-continuidad`, `shops`, `nord`, `vehicles`, `airfield` | Bajo. Las listas tienen que salir en el mismo orden: si no, cambian los aparcados |
| 4 | **Partir `sim.js`:** choques, puentes, red, aparcados y hora a la ciudad. `simulation()` los recibe hechos | `trazado`, `game`, `contact`, `carretera`, `traffic`, `sin-trafico`, `trips` y `npm run conduccion` | **Alto.** Las respuestas del trazado se guardan al compilar y se leen por orden al abrir. Lo que salga de `simulation()` tiene que seguir dentro de esa lectura: si no, se recalcula y tarda más, o falla al abrir |
| 5 | **Partir `render.js`:** la ciudad dibuja con centro, hora, tiempo y vida. Coche, cámaras, ruta e interiores pasan a una capa del juego | `graphics-game`, `acabado-piloto`, `acabado-coches`, `gente`, `daylight`, `antelar`, `envios`, y fotos iguales en seis sitios | **Alto.** El orden en cada cuadro importa: luz, acabado, sombras |
| 6 | **Brisa entra por `src/ciudad.js`.** `main.js` deja de montar la ciudad por su cuenta | `npm run check` y los recorridos de publicar | Medio. Toca el arranque del móvil: hay que probarlo en un iPhone |
| 7 | **Mover archivos** a `src/ciudad/` y `src/juego/`, si aún hace falta | `npm run check` | Medio. Choca con cualquier rama abierta y no da nada que no dé la prueba del paso 1 |

Los pasos 1 y 2 bastan para empezar otro juego en ordenador. Con el 6, Brisa y los demás usan la misma puerta y no se estropea sin que se note. El 7 lo dejaría fuera.

Decisiones pendientes:

- **Dónde vive la ciudad.** Recomiendo este mismo repositorio, fijado por versión como hace `juego-nuevo`. Sacarla a otro obliga a mantener dos copias mientras se termina.
- **Si la gente de las terrazas y los coches aparcados son ciudad.** Aquí se tratan como ciudad que se puede apagar (`vida`).

## Qué no se ha comprobado

No se ha ejecutado `juego-nuevo` con el código de hoy: está fijado en `2864601d`, 118 cambios atrás. Los límites de la cámara, el alcance y los objetos propios salen de leer el código. Falta medir en un iPhone cuánta memoria se ahorra al cargar menos metros.
