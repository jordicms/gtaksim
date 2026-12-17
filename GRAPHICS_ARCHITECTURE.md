# Arquitectura gráfica de Brisa

## Frontera con el juego

Punto de partida local `main@eba9f1c`. En Brisa una unidad equivale a un metro. El eje vertical es +Y y el frente de los modelos móviles apunta a −Z. Hay una red de calles y un único plano de colisiones para las distintas representaciones. La cámara consulta ese mismo plano. Cambiar la silueta visual de una barandilla nunca debe cambiar un paso peatonal.

| Recorrido por el código | Qué se puede sustituir | Qué debe seguir siendo del juego |
| --- | --- | --- |
| `main` → `survey`, `airfield` → `sim`, `navigation`, `geo` | Cámara, presentación, luces | Índice de polígonos, cotas de los pasos, carriles y destinos. `simulation` usa edificios, obstáculos, coches aparcados, puestos y mesas. El GPS usa la red, no los triángulos de Three. |
| `render.createView` → `world.buildWorld` | Acabado de instancias, cielo y último pase | Altura de pies y ruedas, `s.blocked` al acercar la cámara, visibilidad en vuelo, controles, HUD e interiores. `world.obstacles` también filtra decoración. |
| `art.Batch` → `impactView.bindProp` → `interaction.furniture` | Malla por familia y material compartido | Registro por nombre, x, z y ángulo en el lote original. Un impacto escribe la matriz, invalida la esfera y puede mandar un banco roto a y = −500. `dispose` desengancha el dibujo y una nueva alta recupera la pose. Duplicar el registro anularía el anterior. |
| `litoral.part`, `litoral.crowd` | Recurso rígido conocido | Se fusionan posición, normal, índice, color y el atributo `finish` de cada pieza. Las articulaciones, luces, daños, ropa y suspensión leen nombres y desplazamientos locales. `levante` sí conserva nodos del GLB y busca pivotes de ruedas y dirección. |
| `world`, `avenue`, `residential`, `region` | Las instancias de Banco y Papelera y las piezas comunes de palmera | Varios bancos se dibujan con cajas sueltas y hay palmeras genéricas con cilindros. Compartir la misma forma primitiva no identifica su función. No sustituir todos los tubos del mundo. |
| `forest`, `botany`, `instances` | Copas, troncos, color, viento y atlas | `pairInstances` sustituye a `pairTrees` y permuta matrices y colores en el sitio. Los dos prefijos opuestos cubren la lista inicial. Las copas comparten atributos con el tronco. Una posición en el búfer puede cambiar de árbol. |
| `blocks`, `fronts`, `roofs` | Acabados comunes de muros, vidrio y cubiertas | Los bajos, alzados, balcones y excepciones se resuelven por zona. Las UV codifican también planta, familia, paño, capa y giro. Reproyectarlas indiscriminadamente rompería escaparates y cubiertas. |
| `materials`, `pbr`, `finishes`, `surfaceTypes`, `surfaceMaps`, `relief` | Parámetros físicos, normales, desgaste y mezcla de detalle | El mapa de calzada guarda el ancho transversal en `across`. El alfa del atlas urbano distingue letras y vidrio. Seis capas lineales de WebP codifican luz, normal XY y rugosidad. Se conserva la carga neutra y las 12 páginas próximas de `shopFocus`. |
| `sky`, `lighting`, `optics`, `mirrors` | Relleno, exposición, niebla, filtros y reflejos | Un único reloj rige el cielo, el mar y las luces. La sonda local alterna dos cubos de 128 px, con capa 1 y seis caras completas. Los espejos usan otra pasada. La sombra solar de 2048 se ancla al texel y amplía su alcance en vuelo. |

## Candidata jugable para revisión

En `prueba/brisa-candidata`, `npm run candidata` genera primero los dos juegos normales y después dos copias con el nombre `Brisa-Candidata.html`, en la raíz y en `web/`. Para las copias, `scripts/graphics/candidate.mjs` redirige únicamente el import de `./render.js` que hace `src/main.js`. El adaptador llama al mismo `createView`. La simulación, los viajes, el reloj, las cámaras, las misiones y la configuración de nitidez siguen en sus módulos de origen. Se conserva el worker y se comprueba la igualdad de los paquetes de la compilación. La única pareja de GLB adicional corresponde al banco v2. La vegetación cercana y la papelera se generan localmente. El resto de la biblioteca se utiliza en la exposición.

La copia de revisión se abre con la propuesta activa. La tecla **Y** o **Pausa → Ajustes → Gráficos** cambia el dibujo durante la partida. Se puede entrar directamente en la referencia con `?vista=botavara&graficos=actual`. El estado dura hasta recargar la página. El control de gráficos es independiente de Alta y Eco. El aviso usa un elemento con `role="status"` para dejar `output#perf` a disposición del medidor. La edición autónoma se puede probar con la red desactivada. `npm run candidata:web` sirve la edición web en [127.0.0.1:5239](http://127.0.0.1:5239/?vista=botavara) y `npm run candidata:check` comprueba ambos caminos en Chrome.

En la candidata se conserva el radio del juego, el ajuste dinámico de la resolución y el posprocesado de cada calidad. Eco mantiene los pinos, cipreses, setos, matorrales y hierba de la ciudad y reduce el alcance de las demás sustituciones. El vuelo deja libres los lotes de primer plano. Los retrovisores y la sonda de reflexión se actualizan antes de la sustitución en pantalla. El laboratorio mantiene Medio y Ultra y el control independiente de las técnicas, fuera de la interfaz de la partida.

Al salir en coche a menos de 3 m/s, la primera copia de un lote puede incluir una instancia con cobertura nula en color y profundidad. Así se preparan los programas de la transición antes de acelerar. Entre 9 y 17 m/s se acorta progresivamente el alcance de los modelos cercanos. A partir de 17 m/s se dibujan los lotes de la ciudad y se cancelan las solicitudes incompletas. Las piezas ya preparadas quedan disponibles para frenar, con el mismo límite de caché. Los sectores siguen retirando sus instancias y apagar la propuesta libera las sustituciones. Estos umbrales afectan solo al dibujo.

## Sectores y propiedad de recursos

- `stream` indexa el primer vértice en celdas de **180 m**. Amplía el límite por los vértices restantes y calcula distancia al borde. La agenda cambia al desplazarse 24 m, cambiar de calidad o despegar. El primer plano hasta 175 m prima sobre el límite de tres celdas o 2,1 ms por fotograma. También hay lotes estáticos de 64, 320 y 360 m. No todo el mundo se descarga con un sector.
- En suelo, dibujo / carga / retención / detalle miden 450 / 545 / 645 / 165 m en Alta y 260 / 335 / 415 / 95 m en Eco. En vuelo alto pasan a 628 / 727 / 790 / 56 y 425 / 519 / 568 / 37 m. `horizon` y `longView` completan el fondo. El modo de nitidez móvil se determina aparte en `resolution`.
- `residency` prepara la receta y `jobs` serializa los pedidos. El worker transfiere los atributos de `shell` o `skyline` y los registros de 11 valores de `details`. Ante un viaje se cancelan los pendientes y se ignoran los resultados viejos. La envolvente a menos de 105 m se resuelve en el hilo principal. La sustitución lejana tiene 32 m de histéresis.
- `files` comprueba el SHA-256 del gzip y mantiene hasta 64 entradas web. Al faltar un paquete, `worker` y la ruta local producen el mismo detalle. Los adornos se piden 42 m antes del radio y se sueltan 94 m después. Al retirar un sector se libera cada instancia y la geometría no compartida. Los materiales con `sharedBlock` pertenecen al nivel superior.
- `scripts/build.mjs` empaqueta juego, mapa, GLB y worker. La web solicita texturas, paquetes y ortofotos por separado. El archivo autónomo incorpora los datos, genera los adornos y mantiene la vista cenital sin WebGL 2. `scripts/pages.mjs` usa una lista explícita de archivos de publicación.
- `stream.update` admite un sexto argumento opcional para el perfil del laboratorio. El flujo de la partida conserva las llamadas del mapa a `updateTrees` y `updateFences` y el control de `count`. Después de la permutación, la presentación lee el prefijo vigente de cada lote y los colores de ese mismo fotograma. Los cerramientos siguen siendo propiedad de la ciudad. `test/graphics-vegetation.test.mjs` mueve la cámara entre dos posiciones sobre el `woodland` de la revisión instalada.

## Recursos y ciclo de vida

`src/graphics/assets/catalog.js` resuelve un nombre de geometría en una ficha y una pieza. `catalog.replace(id,cambios)` produce otra biblioteca aislada. El anclaje se expresa en unidades del autor, la escala en metros por unidad y los giros en radianes YXZ. La matriz final es instancia × giro × escala × traslación del anclaje negativo × transformación del nodo. Para una palmera, el tronco usa el centro de la altura normalizada y la hoja la base de su raquis. La cápsula del banco y el círculo de la papelera son descripciones del contrato de interacción. No se registran obstáculos nuevos.

`modelSource` lee HTTP o un diccionario de GLB gzip en base64. El GLB autónomo debe ser autocontenido. En HTTP se admite también glTF de texto con imágenes y binarios relativos. `decodeModel` conserva la escena de GLTFLoader, mapas y clips, acepta decodificadores opcionales y libera la referencia al analizador. `rigidParts` crea una lista de primitivas sin perder materiales. Rechaza animaciones, morphs, pieles e instanciación anidada. Para personajes se usa `instantiate()` con SkeletonUtils y un mixer por ejemplar.

Cada `acquire(url,{signal,budget})` de `modelStore` devuelve un préstamo con `release()` idempotente. El último consumidor puede abortar una descarga. Si el decodificador ya trabaja, se descarta y libera el resultado tardío. Geometrías, materiales y texturas pertenecen al almacén, que expulsa primero los recursos inactivos menos usados. Un ejemplar puede retirarse antes del préstamo con `dispose()`. El límite de caché no interrumpe objetos activos. Los topes por ficha sí rechazan modelos individuales excesivos. El presupuesto de transferencia comprueba el archivo principal. Los recursos externos de un glTF con dependencias requieren control adicional en la entrega. Para la ciudad se prefieren GLB autocontenidos.

## Biblioteca propia Benicàssim v2

Para repetir la importación, desde la raíz y con las dependencias del juego instaladas, define `BRISA_ASSETS` como la ruta al ZIP del autor. Solo se leen los GLB cuyos nombres coinciden con la colección. Se puede pasar también la ruta como primer argumento. No se necesita el ZIP para usar la rama ya preparada.

```sh
node scripts/graphics/audit.mjs
BRISA_CAPTURAS=/tmp/brisa-v2 node scripts/graphics/render-audit.mjs
npm ci --prefix scripts/graphics/tools --ignore-scripts
node scripts/graphics/import.mjs
node --test test/graphics-collection.test.mjs test/graphics-import.test.mjs
```

El importador especializa estas mallas rígidas sin mapas. Descarta los UV libres de uso, retiene normales y agrupa por función. Cada buje conserva el origen de la escena ya orientada. El color lineal queda en `COLOR_0`. Los cuatro bytes normalizados de `_BRISA` contienen rugosidad, metalicidad, canal de superficie o de luz e intensidad relativa. La pintura admite una capa transparente. Cada accesor de posiciones usa enteros con signo de 16 bits y escala uniforme en el nodo, las normales usan 8 bits con signo y los índices 16 sin signo. Meshopt reordena vértices e índices por primitiva y comprime los flujos. Si un original nuevo incluyera piel, animación o mapas, la especialización se detendría para conservarlos por la ruta general.

## Presentación de las instancias

`presentation` observa los lotes existentes y los hijos de los sectores que se van incorporando a la escena. El índice incluye los límites completos y margen para el desplazamiento del mobiliario. Cada pase se delimita con `before` y `after` en un bloque try/finally. Mientras la carga está pendiente, falta un recurso o se desactiva la técnica se conserva el original. Solo se oculta un lote durante la presentación que tenga sustituciones válidas. Aun entonces se leen las matrices del lote del juego. Al salir del sector se retiran los vínculos.

El límite de sustitución combina distancia de ficha, diámetro físico proyectado por el FOV y la altura del búfer, calidad, velocidad y vuelo. Se anticipa la consulta hasta 76 m al conducir o 180 al volar. En la franja del 78 al 100 % del límite se cruzan los dos niveles. La vegetación en un destino de color con MSAA usa la cobertura de las submuestras para suavizar los bordes de las hojas. El mapa de sombras y los destinos de una muestra conservan el descarte ordenado complementario. Las instancias restantes del lote siguen usando el material original. Las nuevas se agrupan por primitiva con búferes de capacidad creciente. El atributo de mezcla se mantiene fuera de las geometrías originales. Los shaders se componen con clave propia y conservando el callback anterior.

En `assets/city.js` se elige una biblioteca inmutable para la vista de ciudad. El ajuste de escala admite tres factores adicionales, solo en el espacio local del modelo. La referencia de Litoral sigue registrando los impactos. El banco gira π alrededor de Y y recupera las dimensiones y la asimetría del asiento de Brisa. La versión de madera de la papelera agrupa cuatro acabados en una llamada mediante el atributo de material de v2. El canal 12 distingue las duelas. La textura de fronda sirve tanto para una copa completa como para las veinte piezas de avenida.

## Vegetación mediterránea

En las vistas de ciudad, `presentation` utiliza la hora de simulación en segundos. La franja de distancia determina cuándo pueden cambiar de nivel la vegetación y el mobiliario. Dentro de ella se aplican dos umbrales según el nivel anterior y el fundido dura hasta 125 ms de simulación, incluso si se deja de andar. Así se evitan las siluetas dobles en las ramas y los puntos visibles entre los listones del banco. Una permutación de `pairInstances` cambia la versión de la matriz y anula el fundido anterior. Al entrar en un sector, cambiar de cámara sin tiempo transcurrido o tomar una foto con el reloj congelado se elige un único nivel. La mezcla se guarda en el búfer temporal que ya usaba cada lote.

Las formas de pino y olivo adaptan las curvas de `scripts/props.py` del lote v2 al origen de los árboles de Brisa. Se prolongan las ramas hasta las ramillas en vez de añadir hojas a un volumen opaco. El ciprés se ahúsa desde la parte central. Los setos, el matorral y los grupos de hierba tienen formas distintas. Una misma semilla reproduce cada árbol. La variación de escala, tono e inclinación del lote se conserva. Los tallos de hierba incluidos en los matorrales gestionados usan la cota de raíz y nunca generan posiciones nuevas en la ciudad.

El generador difiere el trabajo hasta el siguiente fotograma y comprueba la cancelación. Cada especie comparte la geometría y una textura de recorte de 256², sin descarga. Se mantienen los impostores lejanos de `forest` y la permutación de sus prefijos en los cambios de distancia. La etiqueta de bosque distingue un matorral de los setos recortados de avenida. La banda de transición del tronco y la copa de pino, olivo y ciprés comparte escala y posición. El viento de los extremos de hoja usa el mismo reloj y fase al dibujar color y sombra. Las palmeras de avenida se benefician de esa deformación. Otras plantas dibujadas directamente sobre geometría anónima siguen como en el juego.

## Acabados

`materials/surfaces.js` usa las medidas de las seis filas de `surfaceTypes`. Define 16 recetas de acabado. Los parámetros de rugosidad son ajustes artísticos. La biblioteca comparte el material por receta y el ruido lineal de 128². La madera del banco tiene la veta longitudinal y los listones de la papelera la tienen vertical. Las demás superficies procedurales también se pueden estudiar en el visor. El catálogo no cambia el modelo de oleaje del mar ni los shaders particulares de cada calle.

`facadeControl` amplía el punto de muestreo de `relief` conservando las derivadas, los ejes locales, el enmascarado de vidrio y letras y el enlace al atlas de carga tardía. En el revoco y el hormigón se puede mezclar otra muestra desplazada. No se duplica la junta del ladrillo o de la teja. `materials/shader.js` enlaza extensiones sin perder la clave ni el callback anterior. Cuando se actualice Three es necesario recompilar los shaders en el navegador.

## Banco de vehículos y colección v2

El catálogo mantiene dos índices independientes. Los nombres de geometría de Brisa identifican las piezas de la escena actual. Los identificadores `collection.*` apuntan a nodos completos de los derivados v2. El inspector fija la distancia y permite elegir la referencia cuando existe un modelo equivalente en el juego. La palmera de avenida sigue teniendo un tronco y veinte hojas con sus propias matrices.

`collectionView` asigna la geometría de cada primitiva a un lote. Ordena el detalle por tamaño proyectado, conserva un margen para el LOD anterior y cuenta el precio completo de los modelos cercanos durante la transición. Los techos de 0, 58 000, 165 000 y 410 000 triángulos se refieren a detalle semirrealista en exposición. El nivel base, las pasadas de sombra y el entorno se contabilizan aparte. Si falla el LOD superior se intenta el bajo y después queda el recurso de reserva. El visor permite reintentar.

`vehicleRig` calcula la batalla y la vía en los bujes originales. Da ángulos distintos a las dos ruedas delanteras mediante la geometría de Ackermann, hace rodar las cuatro según distancia y radio y desplaza verticalmente la caja hasta 6,5 cm. La dirección, altura, freno, luces, intermitentes y marcha atrás son pruebas visuales. La pintura es un color por instancia, las luces son emisivas y el parabrisas semirrealista usa un pase transparente. No hay fuerzas, daños, nuevos colisionadores, cámaras interiores ni cambios en el garaje. Una futura adaptación de +Z a −Z debe girar la raíz una sola vez y conservar las piezas móviles.

## Exposición del paseo

Las siete cámaras y la disposición en metros de `showcase/layout.js` pertenecen solo al laboratorio. La geometría del paseo se agrupa en lotes, sin registrar las referencias en los sistemas de impactos ni de tráfico. Las personas usan un estado propio. La terraza, el jardín, la playa y los vehículos se pueden desactivar por separado. El muelle y las villas son una composición para inspección, sin correspondencia cartográfica. Las dos imágenes comparten posición, lente, hora y semillas. El original del mapa se compara por separado en los recorridos.

El orden de preferencia del detalle usa tamaño proyectado, coste y retención del modelo anterior. Tras un cambio de encuadre se resuelve de inmediato. En movimiento, la cobertura de 210 ms también contabiliza los modelos salientes. Una banda de 10 m conserva las sombras próximas cuando el emisor queda detrás de la cámara. Las texturas de recorte se liberan con el lote. Por la noche se reutilizan las dos luminarias más cercanas y una de terraza. El resto del paseo usa huellas de luz sobre el pavimento.

Para obtener imágenes limpias con cámara comprobada, ejecuta `BRISA_CAPTURAS=/tmp/brisa-vistas node scripts/graphics/shots.mjs` tras generar el laboratorio. Admite `--paseo`, `--png` e identificadores de encuadre. Con `?prueba=1` se habilitan la muestra de intervalos, los temporizadores de GPU cuando están disponibles y la foto del lienzo antes de su presentación. `&memoria=1` añade el observador de reservas de WebGL.

## Medición reproducible

### Candidata y ciudad de referencia

El informe [city-base.json](docs/graphics/city-base.json) identifica la revisión y el árbol de la ciudad. Para las comparaciones el medidor recupera con `git show` los seis módulos donde se añadieron puntos de extensión (`botany`, `materials`, `optics`, `relief`, `render` y `stream`). Reconstruye el juego y su worker en memoria. Exige que el SHA-256 del HTML resultante coincida con una compilación aparte de la revisión indicada. Una discrepancia detiene el ensayo. Se puede especificar esa compilación mediante `BRISA_ORIGINAL` y la revisión correspondiente con `BRISA_REFERENCIA`. Cuando el controlador de Chrome usa una versión distinta de Node, `BRISA_BUILD_NODE` debe apuntar al ejecutable de compilación para reproducir los bytes gzip del worker.

Tras compilar la candidata, ejecutar de uno en uno desde la raíz de la copia de prueba. Los ficheros de medición son temporales y dos ejecuciones podrían compartirlos.

```sh
export BRISA_CAPTURAS="$(mktemp -d)"
node scripts/graphics/benchmark.mjs --candidate --city --paired "$BRISA_CAPTURAS/alta.json"
node scripts/graphics/benchmark.mjs --candidate --city --paired --eco "$BRISA_CAPTURAS/eco.json"
node scripts/graphics/benchmark.mjs --candidate --city "$BRISA_CAPTURAS/partida.json"
node scripts/graphics/benchmark.mjs --candidate --city --paired --reverse "$BRISA_CAPTURAS/alta-inversa.json"
node scripts/graphics/benchmark.mjs --candidate --city --paired --eco --reverse "$BRISA_CAPTURAS/eco-inversa.json"
node scripts/graphics/benchmark.mjs --candidate --city --pixels "$BRISA_CAPTURAS/vistas.json"
node scripts/graphics/comparison.mjs "$BRISA_CAPTURAS/vistas.json"
BRISA_CAPTURAS="$BRISA_CAPTURAS/actual" node scripts/graphics/benchmark.mjs --candidate --city --pixels --actual "$BRISA_CAPTURAS/actual.json"
BRISA_CAPTURAS="$BRISA_CAPTURAS/normal" node scripts/graphics/benchmark.mjs --city --pixels "$BRISA_CAPTURAS/normal.json"
```

`--paired` alterna original, propuesta, propuesta y original en cuatro sesiones autónomas, con dos vueltas por sesión. `--reverse` invierte el orden. `--city` incluye Heliòpolis con aceleración, Els Terrers y los olivos de Cremaller. Desde `ddf7bb4` la décima vista mira por encima de las casas de Vicent Fuentes i Ramón. Con `fc8920e` se mide también la piscina de Remolins desde la acera y se fotografían les Agulles, Fleming y Sant Roc. En las fotos de cubiertas se toman la cámara alta y la inclinación de cada destino de `trips`. Las cuatro pruebas de tres vueltas sin `--paired` cruzan calidad y tipo de entrega. En cada tramo dinámico se comprueba que el vehículo o el avión se ha desplazado.

`--pixels` deja la simulación quieta, espera a los modelos y compara matrices de cámara y proyección, pose, reloj y resolución antes de leer los píxeles. `--actual` comprueba el dibujo de reserva de la copia de revisión contra la ciudad. `scripts/graphics/comparison.mjs` comprueba los hashes de la edición y de los PNG antes de empaquetar los pares en WebP al 96 %. Las diferencias numéricas proceden de los PNG. Guardar `Brisa-Comparativa.html` junto a `Brisa-Candidata.html` para poder saltar de una vista a la partida.

La referencia de `6b81a99` en `docs/graphics/city-base.json` añade a las fotos los destinos de las flores, el paso, los cinco jardines de Sant Roc y los setos de Andròmeda. Se mantienen los once destinos cronometrados. Las 36 vistas de cada calidad proceden del mapa. La referencia anterior, `fc8920e`, se conserva en `docs/graphics/rc-base.json`. Para reproducir las 32 fotos y las series anteriores se usa el código de la revisión `7754953` en otra copia.

### Pruebas con los mandos de la partida

`npm run candidata:check` comprueba el empaquetado y la alternancia de modelos con Y y con el menú táctil. Para reproducir las pruebas de la ciudad que esperan los nombres originales, se prepara un directorio temporal con los dos HTML de la candidata, los recursos de la web y enlaces de lectura al código. Así se conservan las compilaciones normales. Desde la raíz de esta rama, después de `npm run candidata`, ejecuta en una terminal

```sh
prueba="$(mktemp -d)"
mkdir "$prueba/web"
ln -s "$PWD"/{scripts,src,data,assets,node_modules,package.json} "$prueba/"
ln -s "$PWD"/web/{*.webp,*.ktx2,*.gz,zones} "$prueba/web/"
cp Brisa-Candidata.html "$prueba/Brisa.html"
cp web/Brisa-Candidata.html "$prueba/web/index.html"
echo "$prueba"
cd "$prueba"
PORT=5241 node scripts/serve.mjs
```

En otra terminal, sitúate en el directorio que imprimió `echo`. Ejecuta las pruebas una a una y detén el servidor al finalizar.

```sh
export BRISA_URL=http://127.0.0.1:5241/
BRISA_CAPTURAS="$PWD/vuelo-real" node scripts/avioneta.mjs --real
BRISA_CAPTURAS="$PWD/avenida" node scripts/paseo.mjs --completo
for prueba in mandos nitidez superficies retrovisores navegador avioneta circulacion recorrido
do
  BRISA_CAPTURAS="$PWD/$prueba" node "scripts/$prueba.mjs" || break
done
```

Para contrastar el vuelo y los recorridos guiados, se repiten `--real` y `--completo` desde una compilación limpia del mapa con su propio servidor local. La prueba de vuelo usa el reloj real del navegador y toma intervalos desde la salida en coche hasta el aparcamiento de la avioneta. Incluye los accesos por tierra. La modalidad ordinaria de `avioneta` adelanta el reloj para verificar los mandos, la ruta, el aterrizaje y la vuelta al coche. Las capturas del vuelo proceden de esta segunda modalidad. Los saltos a destinos del recorrido de costa tampoco se usan como medición de FPS.

El selector de `avioneta --real` ejecuta únicamente Alta. Para cronometrar también la maniobra táctil en Eco, en cada carpeta temporal de prueba se puede seleccionar esa única modalidad en una copia del guion. Se conservan las comprobaciones del original y se usa el HTML sin conexión. El vuelo incluye un tramo libre antes del regreso y tiene una duración diferente del guiado de Alta.

```sh
mkdir -p prueba-eco
cp scripts/palancas.mjs prueba-eco/
sed "s/cases=real?\['Alta'\]/cases=real?['Eco']/" scripts/avioneta.mjs > prueba-eco/avioneta.mjs
BRISA_CAPTURAS="$PWD/vuelo-tactil" node prueba-eco/avioneta.mjs --real
```

`paseo --completo` usa las rutas públicas de Brisa. Se puede separar en dos procesos añadiendo `--alta` o `--eco`. El coche es el Serra con Rapier. La ruta a pie se hace a paso rápido. En ambas se descarga el informe de la partida al terminar. El tamaño de ventana en Eco es de 844 × 390 con DPR 2, distinto de las mediciones de 180 intervalos y del vuelo en Eco con DPR 1.

### Protocolo común

1. Ejecuta `npm ci`, `npm run build` y `npm run measure`. Este último usa un lienzo simulado. Cuenta los bytes únicos de geometrías e instancias de todo el mundo cargado, incluso fuera de la vista. No mide ni los píxeles de los rótulos ni la memoria de Chrome.
2. En Apple Silicon usa Node arm64 para Playwright. Si esbuild se instaló para otro Node, reinstala las dependencias con el nativo o exporta `ESBUILD_BINARY_PATH="$PWD/node_modules/esbuild/bin/esbuild"` si el binario existente es ejecutable.
3. Ejecuta `node scripts/graphics/benchmark.mjs /tmp/brisa.json`. Opcionalmente indica el ejecutable con `BRISA_CHROME`. Con `--smoke` solo se comprueban 12 intervalos en dos combinaciones. La pasada larga mide las cuatro, una página por combinación, tres vueltas sin recarga. El servidor escucha en un puerto libre de 127.0.0.1. El autónomo se abre por file con la red deshabilitada.
4. `scripts/comparar.mjs` genera galerías fijas de dos compilaciones y congela la marca temporal. Es útil para el encuadre. Para medir se usa el reloj real de Chrome. El banco de pruebas recompila una copia con sondas y comprueba que la entrada de esbuild coincide con la que contiene cada HTML. No inyecta nada en el juego distribuido.

El reloj empieza en la navegación. El primer envío incluye la carga local y el montaje. Cada salto reinicia la población y espera colas de sector, worker, archivos y mapas pendientes con la simulación detenida. Se registran por separado la espera completa y el tiempo síncrono de construcción local de cada sector, sin la cola ni la envolvente del worker. Siguen 40 fotogramas de calentamiento y 180 intervalos entre envíos completos. Se acelera en Sant Tomàs de noche. El piloto recorre la línea original hasta Heliòpolis antes de medir el vuelo. El informe conserva inicio y fin, resolución real, hora, versión, perfil, renderizador, sectores, búferes y errores de formato.

Los FPS medios dividen intervalos por tiempo total. Los percentiles de tiempos y FPS instantáneos usan rango más cercano, sin descartar tirones. Los contadores se acumulan entre reinicios de Three para incluir la sombra, cubos, pantalla y filtros. La lectura tras forzar GC con DevTools separa heap de JS y almacenamiento externo. Los bytes de geometría son un subconjunto de los búferes. No se suman dos veces.

La memoria de GPU es una **estimación de reservas explícitas**. Cuenta cargas de buffers, formatos de textura, mips, capas y renderbuffers con MSAA. No incluye el swapchain, alineación interna, programas, cachés del controlador ni memoria unificada física. El tamaño en disco corresponde al HTML sin instrumentar. `resources` cuenta las demás respuestas HTTP de todo el recorrido. El servidor local no aplica compresión HTTP adicional.

Como contraste de Alta autónoma, `node scripts/graphics/benchmark.mjs --paired /tmp/abba.json` reproduce la referencia, la rama dos veces y la referencia otra vez. Con `--reverse` invierte el orden. Cada apertura tiene dos vueltas. Se leen seis archivos de la revisión original mediante Git, se recompilan el script principal y el worker y se verifica el SHA-256 completo antes de insertar las mismas sondas. Se necesita el mismo mapa y empaquetado. En este Mac el juego se construyó con Node 23.10.0 x64 y las medidas con Node 24.22.3 arm64. Para reproducir la compresión original, indica el primero en `BRISA_BUILD_NODE`. Si cambia el mapa hay que establecer otra referencia. La prueba se detiene si no coinciden los bytes.

Con `--paired --soak` se conservan tres vueltas por apertura. Cada fila incluye las medias de carga del sistema a 1, 5 y 15 minutos. La posición final de un trayecto en movimiento depende del tiempo empleado en dibujar los 180 intervalos.

Con `--pixels` se abren las dos versiones autónomas en Alta y Eco sin red. Se congela la simulación, se esperan 24 fotogramas tras estabilizar el encuadre y se lee el lienzo sin interfaz. Se guardan los hashes de PNG y las diferencias de RGB decodificado. `--pixels --repeat-base` repite la versión de referencia en las dos aperturas para verificar la variación del propio motor. Con `BRISA_CAPTURAS` también se guardan las imágenes.
