# Modelos de Brisa

Obras nuevas de Brisa modeladas por código para esta rama. El identificador local **LicenseRef-Brisa-Original** indica creación propia para uso, modificación y redistribución, incluido uso comercial, con Brisa. La rama no publica los modelos ni cambia la licencia del resto del proyecto. Ninguna malla contiene recursos de terceros o de otros juegos.

| Archivo | Autoría y fuente reproducible | Piezas | Triángulos | Bytes GLB / gzip −9 |
|---|---|---|---:|---:|
| [bench.glb](models/bench.glb) | Brisa · [bench](../../src/graphics/assets/furniture.js) | Madera, bastidor y tornillos | 3 940 | 147 796 / 41 503 |
| [bin.glb](models/bin.glb) | Brisa · [bin](../../src/graphics/assets/furniture.js) | Listones, chapa, aro y cubeta | 5 504 | 219 340 / 55 927 |
| [palm.glb](models/palm.glb) | Brisa · [palm](../../src/graphics/vegetation/palm.js) | Tronco normalizado al centro y una hoja en +X | 2 046 | 232 612 / 60 706 |

Con Node 22 o superior, `node scripts/graphics/models.mjs` regenera los tres GLB sin conexión usando el exportador de Three incluido en las dependencias del juego. `palm.glb` es un juego de dos piezas que utiliza las matrices del arbolado original. El recuento por ejemplar crece con las hojas.

Las fotografías ya presentes mantienen sus autorías y condiciones de [MATERIALES.md](../../MATERIALES.md). No se vuelven a licenciar.
