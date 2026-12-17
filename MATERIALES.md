# Materiales de Brisa

## Qué cambia al acercarte

En las paredes opacas, la luz rasante revela el grano del revoco, el dibujo de la piedra y el relieve del ladrillo. Los rótulos iluminados y el vidrio conservan sus propios acabados. Un azulejo y una teja tienen tamaños distintos en el mundo aunque ocupen la misma resolución en memoria.

El detalle fino se suaviza entre 27 y 116 metros. Al alejarte siguen visibles el contorno del edificio, los patios, las bandas de sombra, la profundidad de las ventanas y el color estimado de cada cubierta. Los tejados inclinados y los casetones comparten su silueta entre niveles de detalle. En calidad Alta el área de sombras se amplía al despegar y se vuelve a concentrar alrededor del coche al aterrizar. Eco mantiene las formas y las sombras dibujadas en los materiales.

Para comparar las dos versiones abre **Brisa-Relieve.html** junto a **Brisa.html**. La galería incluye el vuelo desde la Ratlla, los sillares de la Torre de Sant Vicent, la galería de Villa Elisa y el ladrillo de Montemar. Las capturas son del juego. En las vistas aéreas, el enlace lleva al trayecto desde la Ratlla. Sube a la avioneta y pulsa **G** para seguir la costa.

## Procedencia de los materiales

Se han usado seis materiales fotográficos de [Poly Haven](https://polyhaven.com/license) publicados bajo [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Son muestras de construcción. El tono se adapta al alzado de cada edificio.

| Uso | Material | Autoría | Ancho de repetición |
|---|---|---|---:|
| Enlucido | [Painted Plaster Wall](https://polyhaven.com/a/painted_plaster_wall) | Amal Kumar | 2 m |
| Ladrillo visto | [Red Brick](https://polyhaven.com/a/red_brick) | Rob Tuytel | 1,4 m |
| Mampostería | [Old Stone Wall](https://polyhaven.com/a/old_stone_wall) | Charlotte Baglioni | 2 m |
| Baldosa de terraza | [Terracotta Floor Tiles](https://polyhaven.com/a/terracotta_floor_tiles) | Dimitrios Savva | 2,1 m |
| Teja curva | [Roof 09](https://polyhaven.com/a/roof_09) | Rob Tuytel | 4 m |
| Hormigón | [Concrete Floor 01](https://polyhaven.com/a/concrete_floor_01) | Rob Tuytel | 2 m |

El archivo **relieve.webp** contiene seis filas independientes. Cada fila guarda luminosidad con oclusión ambiental, dos componentes de la normal OpenGL y rugosidad. Los cuatro canales se empaquetan por separado en gris para conservar el detalle de las normales. Al leerlos, el motor reconstruye el tercer componente en el sistema de referencia de cada cara. Los modelos con iluminación Lambert usan el relieve y la luminosidad. Los materiales estándar también utilizan la rugosidad.

Cada capa mide 512 × 512 en ordenador y 256 × 256 con puntero grueso. Las seis juntas ocupan aproximadamente 8 MiB o 2 MiB en la GPU con sus niveles de detalle. Si la descarga se retrasa, el juego empieza con una superficie neutra y la sustituye al terminar. Si la imagen falla, se conservan los colores, el grano procedural y el dibujo de las fachadas.

## Cubiertas y paisaje aéreo

**Obra derivada de [PNOA MA 2024](https://pnoa.ign.es/pnoa-imagen/visualizadores-y-servicios-web) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) [scne.es](https://www.scne.es).** Ortofotos del Sistema Cartográfico Nacional distribuidas por el IGN. [Condiciones de reutilización](https://www.ign.es/resources/licencia/Condiciones_licenciaUso_IGN.pdf) y [descripción del servicio WMS](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetCapabilities).

Se han consultado 33 recortes de la capa `OI.OrthoimageCoverage`. El mosaico identifica julio de 2024 y 25 cm de resolución de origen en cinco consultas de control en el Torreón, Eurosol, Voramar, el interior y el Grau. El procesado utiliza muestras de 0,5 a 1,5 m. La geometría sigue el Catastro. El desplazamiento aparente de las cubiertas respecto a la planta se estima con los bordes de 1.260 referencias, la altura aproximada y la dirección que comparten los edificios vecinos. Solo se corrige el punto en que se muestrea la imagen.

- **data/cubiertas.json** guarda estimaciones de color para 21.851 de los 22.760 volúmenes del plano de origen. Se conserva el diseño propio de las cubiertas identificadas a mano. Si cambia el plano, la comprobación de su firma evita que un recorte se aplique a otro edificio.
- **cubiertas.webp** contiene 11.712 recortes de luminosidad ajustados a los ejes de cada cubierta. Se atenúan las sombras intensas, la vegetación y los píxeles de agua. Los tejados a cuatro aguas de 46 volúmenes y los diez casetones sugeridos por la imagen son aproximaciones.
- **data/cumbreras.json** registra 798 perfiles adicionales. El color de la teja y la diferencia de luminosidad entre las dos mitades de una cubierta ayudan a elegir el eje. Para cubiertas grises se exige que el contraste se repita en varias casas alineadas. Las azoteas de las hileras comparten altura de pretil y se omiten los tramos entre viviendas contiguas. Se han interpretado 17 manchas oscuras como lucernarios y 26 claras como pequeñas cajas de ventilación. El tipo de remate, las pendientes y las alturas son aproximados. Si cambia un contorno, el registro de la imagen o un alzado protegido de la fila, se omite el grupo completo.
- **data/solados.json** contiene las zonas de césped, grava y pavimento de 2.694 patios. Se excluyen del muestreo los edificios, los vasos de piscina, los reflejos y las sombras intensas. Se agrupan las muestras en paños orientados según el eje largo de cada parcela. Se estiman el ancho y el color del borde de 2.330 piscinas. Solo se eleva la terraza si cabe dentro de la finca, deja las calles y los accesos libres y el desnivel lo permite. Las baldosas, las escaleras y el mobiliario son diseños del juego.
- **data/medianeras.json** identifica cada separación una sola vez por los vértices de una parcela del Catastro y las distancias a sus extremos. Las dos parcelas deben compartir el lado. Se conservan los huecos del viario, las puertas y los itinerarios peatonales y se recorta el contorno junto a las piscinas. Se estiman los setos a partir de varias muestras verdes del PNOA. Para el resto se reutilizan acabados de los cierres de esa parcela o se estima el material por el color.
- **data/rellanos.json** guarda el primer piso visible en cada columna y el modelo de ventanas de la hilera. Las alturas se calculan sobre los contornos del Catastro con las cubiertas del juego. Se reutilizan 186 referencias sin copiar rótulos ni números. La posición de las ventanas, los balcones de 425 fachadas y las variaciones de persianas son aproximaciones.
- En [Pintor Ribera](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0265957,0.0369914&heading=263&pitch=7&fov=88) se han tomado como referencia los testeros y [los garajes y las celosías](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0265957,0.0369914&heading=143.49&pitch=14.55&fov=88) de noviembre de 2024. Las [escaleras de Pintor Murillo](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0252583,0.0356794&heading=183.39&pitch=10.12&fov=75) y [las verjas y los colores](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0252864,0.0355215&heading=112.01&pitch=-0.06&fov=85) corresponden a vistas de julio de 2013. Se ha contrastado la planta con las ortofotos de 2024 del PNOA. La forma de los huecos, las entradas, la posición de las barandillas, el pavimento y los tonos son interpretaciones. Las imágenes de calle se han usado como referencia visual.
- **data/balconadas.json** agrupa 383 volúmenes del Catastro en 67 conjuntos. El generador comprueba el espacio de cada galería y el contacto con una pared alta. Compara anchura y altura libre con las de los módulos del paseo. Las esquinas siguen el contorno original. Las variaciones de persianas, toldos, paños de cristal y luz interior son interpretaciones.
- Los [bloques del paseo](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0474916,0.0673449&heading=24&pitch=17&fov=88) de septiembre de 2018 guían los pasamanos oscuros y los cerramientos blancos. El [verde de Sant Roc en julio de 2013](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0397657,0.0519431&heading=49&pitch=21&fov=59) se ve mucho más claro [desde el cruce](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0403125,0.0520332&heading=124&pitch=23&fov=85) y [desde les Barraques](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0404511,0.0523925&heading=192&pitch=18&fov=74) en noviembre de 2024. Las dos torres blancas se han contrastado con [el ático de arcos](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0395401,0.053829&heading=269&pitch=19&fov=77) y [la vista entre los pinos](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0392546,0.0535878&heading=325&pitch=20&fov=90). Materiales y geometría creados en el juego.
- **Sant Roc.** La [piedra y el ladrillo](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0397657,0.0519431&heading=60&pitch=0&fov=75), el [hierro y la celosía](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0396155,0.0520569&heading=60&pitch=0&fov=88) y el [jardín](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0395126,0.0521362&heading=61&pitch=0&fov=75) se dibujaron en 3D tras consultar Street View de julio de 2013. Las piscinas conservan el trazado catastral más reciente. Se reutilizan las texturas de ladrillo y piedra del juego y las franjas de los toldos de las hileras. Los restos de las pistas de enfrente se han estimado con la ortofoto. Pueden haber cambiado desde el vuelo.
- **huerta.webp** cubre el vuelo a tres metros por píxel. Se han ajustado el color y el contraste, suavizado la orilla y enmascarado la proyección lateral de los edificios altos para evitar duplicados. Se combina con la cartografía vectorial a medida que se aleja la cámara.
- Se han seleccionado 12.926 posibles copas dentro de parcelas ajardinadas por su color y variación de luz. Al cargar un barrio se descartan coincidencias con edificios, piscinas, árboles, escaparates, carreteras y zonas modeladas a mano. La selección indica posibles masas de vegetación. La especie y la altura son recreaciones.

La web solicita los dos archivos aéreos al subir a la avioneta. Si faltan, se conserva la representación vectorial. **Brisa.html** incluye los materiales y las imágenes para jugar sin red. Las panorámicas de Street View sirven para contrastar proporciones, colores y accesos. Las imágenes de Google quedan fuera del paquete.

## Cómo repetir la preparación

Una compilación normal usa los archivos ya preparados. Basta con `npm ci` y `npm run build`. Las descargas de originales son opcionales y se guardan fuera del juego. Solo para regenerar los materiales se necesitan ImageMagick, `cwebp` y, si se van a descargar las fuentes, `curl`.

```sh
node scripts/materiales.mjs ../brisa-materiales --descargar
node scripts/cubiertas.mjs ../brisa-ortofotos --descargar
npm run familias
node scripts/cumbreras.mjs ../brisa-ortofotos
node scripts/solados.mjs ../brisa-ortofotos
node scripts/medianeras.mjs ../brisa-ortofotos
node scripts/balconadas.mjs
node scripts/rellanos.mjs
node scripts/calles.mjs
npm run build
node --test test/materiales.test.mjs test/cumbreras.test.mjs test/solados.test.mjs test/medianeras.test.mjs test/balconadas.test.mjs test/rellanos.test.mjs
```

[El inventario de materiales](assets/materiales.json) y [el de ortofotos](assets/pnoa.json) identifican las fuentes por SHA-256. El mosaico de máxima actualidad puede cambiar. Si lo hace, la herramienta se detiene para evitar mezclar vuelos inadvertidamente. Es posible trabajar sin red con una copia de las fuentes y sin la opción `--descargar`.

Para probar la llegada tardía, un WebP dañado, una pantalla táctil emulada y el juego sin conexión, ejecuta `npm run superficies` con el servidor local de `npm start` en otra terminal. `npm run avioneta` comprueba además la entrada en cabina, la carga de las dos imágenes aéreas y el regreso al coche.

Para repetir la galería desde las dos compilaciones, coloca en cada carpeta de vuelo las capturas del mismo recorrido generadas por `BRISA_CAPTURAS=carpeta npm run avioneta`. Ambas versiones del juego deben conocer los mismos destinos.

```sh
BRISA_ANTERIOR=../anterior/Brisa.html \
BRISA_VUELO_ANTES=../vuelo-anterior \
BRISA_VUELO_AHORA=../vuelo-actual \
node scripts/comparar.mjs ../comparativa Brisa-Relieve.html relieve
```
