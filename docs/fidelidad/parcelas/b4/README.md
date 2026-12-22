# Benicàssim a pie de calle · B4

[Comparador](comparar.html#41-vuelta4) · [Solo desde la calle](comparar.html#41-vuelta4/calle) · [Interiores](comparar.html#42-trinchera/interior) · [Accesos para viario](viario.md) · [Punto de partida](base.md)

B4 son ocho casillas al sur de A. Este índice cubre las dos primeras, que ya están en el juego. Las otras seis se documentarán aquí cuando se integren.

| Casilla | Primera comparación sugerida | Vistas | Fichas |
|---|---|---:|---|
| B4.1 · −5,0 | [Querol con Colón](comparar.html#41-vuelta4) y [la villa del torreón](comparar.html#41-torreta) | 15 | [Frentes](b41.md) · [Fuentes](fuentes-41.md) |
| B4.2 · −4,0 | [El pórtico de Tramuntana 20](comparar.html#42-atrio) y [los lunetos del 14](comparar.html#42-catorce) | 18 | [Frentes](b42.md) · [Fuentes](fuentes-42.md) |

## Cómo mirar las parejas

El comparador se abre sin servidor. Se arrastra la línea o se pulsa **Antes** y **Después**. Las flechas del teclado cambian de vista y el selector mantiene el encuadre entre Alta y Eco. Los enlaces abren la referencia exterior. No se incluye ninguna foto ajena.

De las 33 vistas, 5 son interiores. Están tomadas dentro de fincas privadas para comprobar escaleras, porches y rampas, y no tienen por qué verse desde la calle.

## Cómo se han obtenido

- **Antes** es `e798151`, la entrega de A y B3. **Después** es `51494cc`, con B4.1 y B4.2 integradas. Entre ambas hay también cambios de viario y de otras ramas, así que una pareja puede mostrar diferencias ajenas a las fincas.
- Las cámaras originales de la ronda se perdieron. Se han vuelto a situar el 21 de diciembre de 2026 a partir de la posición y el rumbo de las referencias o, donde no servían, a mano. No coinciden necesariamente con las que se usaron al escribir las fichas.
- En cada pareja y calidad se ha comprobado que coinciden posición, giro, campo visual, hora y tamaño del lienzo. [Datos de cámara y recuentos](vistas.js).
- Las capturas son de 1376 × 774 píxeles. El lienzo es de 1376 × 774 en Alta y 1169 × 657 en Eco.

Para repetirlas, desde la raíz de una copia del juego ya compilada:

```bash
BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

La carpeta debe existir. En un Mac con Apple Silicon y un Node de Intel, Chrome arranca traducido con Rosetta y la carga no termina. Se evita indicando en `BRISA_CHROME` un guion que lance Chrome con `arch -arm64`, o el Chromium arm64 de Playwright, que es el usado aquí. Para la versión anterior se ejecuta este mismo guion desde aquella copia.

## Balance de la ronda

Mediana del cambio por vista entre las dos versiones. Un valor negativo es menos carga.

| Casilla | Vistas | Triángulos, Alta | Llamadas, Alta | Triángulos, Eco | Llamadas, Eco |
|---|---:|---:|---:|---:|---:|
| B4.1 | 15 | −0,27 % | +0,58 % | −0,34 % | +1,17 % |
| B4.2 | 18 | −1,67 % | −0,53 % | −1,73 % | −0,39 % |

La vista donde más suben las llamadas en Eco es [Querol 24 · El patio cerrado](comparar.html#41-ausencia-eco), de 239 a 245. Son recuentos del fotograma completo en estos encuadres. Al repetir tres vistas con las mismas cámaras, los triángulos variaron hasta un 2 % y las llamadas hasta un 4,4 %, según los sectores que quedaban cargados. Las medianas de la tabla caen dentro de ese margen, así que el coste se considera igual, ni mejor ni peor. No miden fluidez ni memoria en un teléfono.

## Qué queda abierto

- Los patios y traseras sin referencia frontal siguen siendo aproximaciones. Cada ficha indica lo estimado.
- La pasarela del barranco sigue [a nivel del agua](comparar.html#42-pasarela4), sin canto ni protecciones.
- Los portones de B4.1 que dan a una acera sin rebaje están descritos en la [entrega a viario](viario.md#b41--querol-peris-elíes-segarra-y-colón).
