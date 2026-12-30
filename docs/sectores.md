# Benicàssim por sectores

Diez trozos de ciudad con sitios reconocibles y uno más con lo que queda entre ellos. Cada uno es una carpeta que se copia a otro proyecto y se abre con cualquier motor: Unity, Godot, Unreal, Blender o three.js.

```bash
npm run sectores -- --salida=/ruta/sectores
```

```bash
npm run sectores -- --salida=/ruta/sectores --solo=casco,voramar
```

Hace falta Chrome. No se guardan en el repositorio, porque pesan mucho: se sacan con la orden. Se puede lanzar en varias tandas a la vez con `--solo` y acabar con `--indice`, que junta las fichas en `indice.json`.

## Los sectores

| Carpeta | Sector | Se reconoce por | Cuadrados | Edificios | Entero | Por cuadrados, comprimido |
|---|---|---|---|---|---|---|
| `casco` | Casco antiguo y estación | Sant Tomàs, la iglesia, la estación | 40 | 3.388 | 142 MB | 29 MB |
| `voramar` | Les Vil·les y Voramar | Hotel Voramar, Villa Elisa, Villa Ana, Villa El Barco, l’Almadrava | 112 | 2.873 | 214 MB | 43 MB |
| `torre` | Torre Sant Vicent | la Torre, la rotonda del Torreón, els Terrers | 41 | 3.155 | 268 MB | 50 MB |
| `aquarama` | Aquarama y els Terrers | Aquarama, el club de tenis, el paseo marítimo | 38 | 1.960 | 163 MB | 30 MB |
| `heliopolis` | Heliòpolis | los campings, el Palmerar, la avenida Jaume I | 50 | 4.919 | 344 MB | 60 MB |
| `serradal` | El Serradal y la Ratlla | la calle Mohíno, la avenida Doctor Fleming, la playa del Serradal | 118 | 2.506 | 229 MB | 43 MB |
| `montornes` | Montornés y la Parreta | les Palmes, la avenida de la Parreta | 143 | 2.966 | 242 MB | 49 MB |
| `montemolino` | Montemolino | la urbanización de la colina | 18 | 302 | 30 MB | 6 MB |
| `refugi` | El Refugi | les Creuetes, el camino del Desert | 203 | 339 | 101 MB | 28 MB |
| `desert` | Desert y Bartolo | el convento, la cruz del Bartolo | 196 | 66 | 93 MB | 27 MB |
| `enlaces` | Campos y carreteras | la AP-7, la N-340, los campos entre barrios | 515 | 310 | 228 MB | 66 MB |

- Los límites siguen avenidas, la vía, la N-340 y los huecos sin casas. Están en `scripts/recorte/sectores.mjs`.
- Cada cuadrado de 180 m es entero de un sector, el que tiene más casas en él. Por eso el borde va a escalones, y dos sectores vecinos casan sin hueco ni repetición.
- El sector sirve para diseñar. Para cargar, mejor cuadrado a cuadrado.

## Qué hay en cada carpeta

| Archivo | Para qué |
|---|---|
| `casco.glb` | Todo el sector en un archivo, con las texturas dentro. glTF 2.0 sin extensiones |
| `casco-lejos.glb` | Lo mismo de lejos: volúmenes con su color y terreno. Para el fondo o los sectores vecinos |
| `casco-choques.glb` | Volúmenes y terreno cada 6 m, sin dibujo, para el motor de física |
| `casco.json` | La ficha: sitios con nombre, entradas, vecinos, calles, comercios y la lista de cuadrados |
| `baldosas/i_j.glb` | Cada cuadrado por separado y ligero. Usa dos extensiones que three.js ya lee: `KHR_mesh_quantization` y `EXT_mesh_gpu_instancing` |
| `datos/i_j.json` | Contornos y alturas de las casas, calles, árboles y muebles, el terreno y por dónde se puede andar |
| `laminas/` | Las texturas de `baldosas/` |

Junto a las carpetas van `indice.json`, con todos los sectores, y `leer.js`, un lector pequeño para juegos web.

Dentro del GLB, cada cuadrado es un nodo con hasta cinco mallas: `Suelo`, `Edificios`, `Obras`, `Mobiliario` y `Vegetacion`. Los árboles, los bancos y los balcones son nodos sueltos con su nombre, para poder cambiarlos por otros.

## La ficha

- **`puntos`**: `id` fijo (`iglesia`, `estacion`, `torre`, `voramar`…), nombre, tipo y sitio. `aPie` es el punto libre más próximo para dejar a un personaje y `mira`, hacia dónde queda el sitio.
- **`entradas`**: cada calle que cruza el límite, con el sector al que va, su ancho y el rumbo. Las calles que no tienen nombre en el mapa salen como «Benicàssim» o «Passeig».
- **`andable`**, en los datos: un bit por metro, con los choques de Brisa a ras de suelo. No cuenta lo de encima ni lo de debajo de un puente.

Los ángulos son en radianes: 0 mira al sur (+z) y π/2, al mar (+x). El código y los juegos usan el `id`, no las coordenadas.

## En un juego web

```js
import {abreSector} from './sectores/leer.js'
const casco=await abreSector('./sectores/casco/')
const {aPie:[x,z],mira}=casco.punto('iglesia')
for(const b of casco.cerca(x,z,250))new GLTFLoader().load(casco.carpeta+b.malla,g=>escena.add(g.scene))
await casco.lee(casco.cerca(x,z,60))
casco.anda(x,z);casco.altura(x,z)
```

Los servidores web envían comprimidos los `.json`, pero no siempre los `.glb`. Hay que activarlo: bajan a una cuarta parte.

## En otro motor

- Se importa `casco.glb`. Mide en metros y tiene la altura en Y. Unity, Unreal y Blender giran los ejes al importar.
- Todos los sectores comparten origen, así que se colocan solos. Si el juego usa uno, conviene moverlo para que quede cerca del cero.
- `casco-choques.glb` va como malla estática de choque, sin dibujar.

Probado al generarlos: Blender 5.2 y three.js. **No se han abierto en Unity, Godot ni Unreal.**

## Qué no lleva

- **El mar, el cielo, la luz y la noche.** Los pone el juego. El nivel del mar es la altura cero.
- **El detalle de Brisa al acercarse:** materiales con relieve, reflejos y los adornos de calle del acabado.
- **Coches, gente y animales.** El sitio de los aparcados va en los datos.
- **Un plan de navegación.** Va `andable`, con el que cada motor puede hacer el suyo.

## Créditos

Los rótulos llevan nombres de comercios reales. Un juego que se publique puede preferir cambiarlos: están en las láminas `comercios`, `comercios-centro` y `comercios-galeria`.

Van en cada GLB y en cada ficha, y hay que enseñarlos en el juego, el primero siempre a la vista. El mapa es de OpenStreetMap (ODbL).
