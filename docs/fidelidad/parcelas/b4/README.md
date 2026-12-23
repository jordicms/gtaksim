# Benicàssim a pie de calle · B4

[Comparador](comparar.html#41-vuelta4) · [Solo desde la calle](comparar.html#41-vuelta4/calle) · [Interiores](comparar.html#42-trinchera/interior) · Accesos para viario: [B4.1 y B4.2](viario.md), [este](viario-este.md), [oeste](viario-oeste.md), [sur](viario-sur.md) · [Punto de partida](base.md)

B4 son ocho casillas al sur de A. Las ocho están ya en el juego.

| Casilla | Primera comparación sugerida | Vistas | Fichas |
|---|---|---:|---|
| B4.1 · −5,0 | [Querol con Colón](comparar.html#41-vuelta4) y [la villa del torreón](comparar.html#41-torreta) | 15 | [Frentes](b41.md) · [Fuentes](fuentes-41.md) |
| B4.2 · −4,0 | [El pórtico de Tramuntana 20](comparar.html#42-atrio) y [los lunetos del 14](comparar.html#42-catorce) | 18 | [Frentes](b42.md) · [Fuentes](fuentes-42.md) |
| B4.3 · −3,0 | [Tramuntana 13 y 15](comparar.html#43-tram-15) y [Jaume I 104](comparar.html#43-jaume-104) | 45 | [Frentes](b43.md) · [Fuentes](fuentes-43.md) |
| B4.4 · −2,0 | [Las torres de la Corte 68](comparar.html#44-corte-torres) y [Gregal 12 y 14](comparar.html#44-gregal-pareja) | 22 | [Frentes](b44.md) · [Fuentes](fuentes-44.md) |
| B4.5 · −5,1 | [La esquina de Querol y Tárrega](comparar.html#45-terracota) y [Querol 44](comparar.html#45-querol44) | 33 | [Frentes](b45.md) · [Fuentes](fuentes-45.md) |
| B4.6 · −4,1 | [Farja 30](comparar.html#46-farja-ocre) y [Magnòlia 15](comparar.html#46-magnolia-15) | 29 | [Frentes](b46.md) · [Fuentes](fuentes-46.md) |
| B4.7 · −3,1 | [Gladiol](comparar.html#47-gladiol-ocre) y [Jaume I 130](comparar.html#47-jaume-130) | 45 | [Frentes](b47.md) · [Fuentes](fuentes-47.md) |
| B4.8 · −2,1 | [Las torres de la Corte](comparar.html#48-corte-torre) y [los pinos de Ferrandis](comparar.html#48-ferrandis-pinos) | 38 | [Frentes](b48.md) · [Fuentes](fuentes-48.md) |

## Cómo mirar las parejas

El comparador se abre sin servidor. Se arrastra la línea o se pulsa **Antes** y **Después**. Las flechas del teclado cambian de vista y el selector mantiene el encuadre entre Alta y Eco. Los enlaces abren la referencia exterior. No se incluye ninguna foto ajena.

De las 245 vistas, 5 son interiores, todas de B4.2. Están tomadas dentro de fincas privadas para comprobar escaleras, porches y rampas, y no tienen por qué verse desde la calle.

## Cómo se han obtenido

- En B4.1 y B4.2, **Antes** es `e798151`, la entrega de A y B3. **Después** es `51494cc`, con B4.1 y B4.2 integradas. Entre ambas hay también cambios de viario y de otras ramas, así que una pareja puede mostrar diferencias ajenas a las fincas.
- En B4.3 a B4.6, **Antes** es `51494cc` y **Después** es la rama de cada entrega, antes de unirlas. Las parejas no muestran las calles de D2 ni la entrega vecina.
- En B4.7 y B4.8, **Antes** es `3b5e95b` y **Después** es su rama, antes de unirla. Las parejas no muestran las calles de D3 ni las fachadas de B5.
- Las cámaras originales de B4.1 y B4.2 se perdieron. Se han vuelto a situar el 21 de diciembre de 2026 a partir de la posición y el rumbo de las referencias o, donde no servían, a mano. No coinciden necesariamente con las que se usaron al escribir las fichas.
- En cada pareja y calidad se ha comprobado que coinciden posición, giro, campo visual, hora y tamaño del lienzo. Datos de cámara y recuentos: [B4.1 y B4.2](vistas.js), [este](vistas-este.js), [oeste](vistas-oeste.js), [sur](vistas-sur.js).
- Las capturas son de 1376 × 774 píxeles. El lienzo es de 1376 × 774 en Alta y 1169 × 657 en Eco.

Para repetir las de B4.1 y B4.2, desde la raíz de una copia del juego ya compilada:

```bash
BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

La carpeta debe existir. En un Mac con Apple Silicon y un Node de Intel, Chrome arranca traducido con Rosetta y la carga no termina. Se evita indicando en `BRISA_CHROME` un guion que lance Chrome con `arch -arm64`, o el Chromium arm64 de Playwright, que es el usado aquí. Para la versión anterior se ejecuta este mismo guion desde aquella copia.

## Balance de la ronda

Mediana del cambio por vista entre las dos versiones de cada entrega. Un valor negativo es menos carga.

| Casilla | Vistas | Triángulos, Alta | Llamadas, Alta | Triángulos, Eco | Llamadas, Eco |
|---|---:|---:|---:|---:|---:|
| B4.1 | 15 | −0,27 % | +0,58 % | −0,34 % | +1,17 % |
| B4.2 | 18 | −1,67 % | −0,53 % | −1,73 % | −0,39 % |
| B4.3 | 45 | +1,31 % | −0,28 % | +0,82 % | 0,00 % |
| B4.4 | 22 | +1,91 % | −1,15 % | +2,19 % | −0,64 % |
| B4.5 | 33 | −0,28 % | +0,80 % | −0,02 % | +0,92 % |
| B4.6 | 29 | +3,06 % | +0,52 % | +3,82 % | 0,00 % |
| B4.7 | 45 | −6,63 % | +0,95 % | −6,08 % | +3,39 % |
| B4.8 | 38 | −11,96 % | −3,94 % | −9,26 % | −3,08 % |

En B4.1 y B4.2, la vista donde más suben las llamadas en Eco es [Querol 24 · El patio cerrado](comparar.html#41-ausencia-eco), de 239 a 245. Son recuentos del fotograma completo en estos encuadres. Al repetir tres vistas con las mismas cámaras, los triángulos variaron hasta un 2 % y las llamadas hasta un 4,4 %, según los sectores que quedaban cargados. Las medianas dentro de ese margen se consideran iguales. B4.6 sube, sobre todo por la hilera de cipreses de Farja, y B4.7 y B4.8 bajan con claridad. B4.4 en Eco queda en el límite. No miden fluidez ni memoria en un teléfono.

## Qué queda abierto

- Los patios y traseras sin referencia frontal siguen siendo aproximaciones. Cada ficha indica lo estimado.
- La pasarela del barranco ya tiene tablero, largueros y pasamanos: [acabado de la zona B](../acabado-zona-b/README.md). El cauce sigue sin hundirse.
- Los portones de B4.1 que dan a una acera sin rebaje están descritos en la [entrega a viario](viario.md#b41--querol-peris-elíes-segarra-y-colón).
- La plaza de B4.4 (CP 5855) y la obra contigua (CP 5854) ya están hechas: [acabado de la zona B](../acabado-zona-b/README.md).
- Los accesos tapados de B4.3 a B4.8 están resueltos en el viario: [B4.3 a B4.6](../../viario-b4/portones.md#b43-a-b46--resueltos), y los siete portones de Jaume I y las puertas de Farja, sin coches delante. Se conservan los de Elíes 68 y Querol 24, donde el coche es real.
- CP 5711, 5712 y 5713 solo llevan cierre: en julio de 2024 no había casa. CP 5688, 5866 y 5477 ya la tienen: [acabado de la zona B](../acabado-zona-b/README.md).
