# Modelos de Brisa

Obras nuevas de Brisa modeladas por código para esta rama. El identificador local **LicenseRef-Brisa-Original** indica creación propia para uso, modificación y redistribución, incluido uso comercial, con Brisa. La rama no publica los modelos ni cambia la licencia del resto del proyecto. Ninguna malla contiene recursos de terceros o de otros juegos.

| Archivo | Autoría y fuente reproducible | Piezas | Triángulos | Bytes GLB / gzip −9 |
|---|---|---|---:|---:|
| [bench.glb](models/bench.glb) | Brisa · [bench](../../src/graphics/assets/furniture.js) | Madera, bastidor y tornillos | 3 940 | 147 796 / 41 503 |
| [bin.glb](models/bin.glb) | Brisa · [bin](../../src/graphics/assets/furniture.js) | Listones, chapa, aro y cubeta | 5 504 | 219 340 / 55 927 |
| [palm.glb](models/palm.glb) | Brisa · [palm](../../src/graphics/vegetation/palm.js) | Tronco normalizado al centro y una hoja en +X | 2 046 | 232 612 / 60 706 |

Con Node 22 o superior, `node scripts/graphics/models.mjs` regenera los tres GLB sin conexión usando el exportador de Three incluido en las dependencias del juego. `palm.glb` es un juego de dos piezas que utiliza las matrices del arbolado original. El recuento por ejemplar crece con las hojas.

Las fotografías ya presentes mantienen sus autorías y condiciones de [MATERIALES.md](../../MATERIALES.md). No se vuelven a licenciar.

## Benicàssim v2

Los 50 GLB de [collection](collection/index.json) derivan de los 25 diseños propios en las versiones semirrealista y low-poly entregadas por el autor de Brisa en `Benicassim_assets_3D_v2.zip`. Identificador interno `LicenseRef-Brisa-Benicassim-v2`. El autor permite usarlos, adaptarlos y mejorarlos en este proyecto. No se asigna CC0 ni se concede una licencia de redistribución pública independiente. El ZIP, los Blender, copias de seguridad, generadores originales y GLB cartoon se mantienen fuera del repositorio y de la entrega del juego.

El [inventario de originales](../../docs/graphics/collection.json) registra el hash del ZIP y de cada GLB. El [registro de importación](../../docs/graphics/import.json) permite comprobar los derivados. Se conservan las mallas, colores, normales, clasificaciones PBR y centros de los bujes. La compactación reutiliza los materiales en lotes, cuantiza atributos, acorta los extremos de las patas del pícnic y gira el perfil low-poly de los neumáticos. El laboratorio incluye los 50 derivados. La candidata jugable incorpora únicamente los dos del banco de paseo. El cargador general de Brisa puede seguir abriendo los originales con su jerarquía completa.

La compresión y el decodificador de meshoptimizer 0.22.0 son obra de Arseny Kapoulkine, bajo [licencia MIT](MESHOPT-LICENSE.txt). El decodificador procede de Three. Solo el importador requiere el codificador.
