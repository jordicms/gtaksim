# Coches

Solo con `?acabado`, en `src/acabado/coches/`. Valen para toda la ciudad, no solo para Sant Tomàs.

- **Modelos:** seis, de dos lotes con licencia CC BY 4.0 ([créditos](../../../CREDITOS.md)). Cala es compacto o utilitario; Serra, berlina o familiar; Pinar, furgoneta o monovolumen.
- **Descartados del lote:** todoterrenos, camioneta, deportivo y cupé, por americanos o por recordar a una marca.
- **Dónde se ven:** aparcados, tráfico y el coche que conduce el jugador. La cabina es la de siempre, con el capó del color del coche.
- **Conservan:** tamaño, choques, rutas, abolladuras, luces, intermitentes, giro de ruedas y suspensión.
- **Detalle:** unos 7.000 triángulos hasta 20 m, 3.100 hasta 55 m y 600 más lejos. En móvil las distancias son la mitad y el mapa de textura también.
- **Repetir la preparación:** `scripts/acabado/coches/hacer.sh lote.glb furgoneta.glb carpeta`. Los dos GLB originales no están en el repositorio.

**Coste** (`medir.mjs coches`, 1440×900): 132.000 triángulos y 33 llamadas menos que antes. El tiempo por cuadro no cambia de forma apreciable. El archivo del juego crece 1,1 MB.

**Estimado:** reparto de colores (blanco 30 %, grises 29 %, negro 12 %…) y de modelos. Matrículas con signos que no se leen.

**Pendiente:** interior de la cabina, el GT, autobuses y coches especiales siguen como estaban. No se desprenden piezas en los golpes. Falta verlo en un teléfono de verdad.
