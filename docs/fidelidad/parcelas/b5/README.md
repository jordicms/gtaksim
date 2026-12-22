# Benicàssim a pie de calle · B5

[Comparador](comparar.html#51-corte55) · [Fuentes](fuentes.md) · [Umbrales](umbrales.csv) · [Notas para viario](viario.md)

B5 son cinco casillas entre A y el mar. Dos tienen edificios y tres son playa.

| Casilla | Código | Primera comparación sugerida | Vistas | Ficha |
|---|---|---|---:|---|
| −1,−2 | 51 | [La torre blanca del 55](comparar.html#51-corte55) y [la verja de Venecia](comparar.html#51-artola28-verja) | 37 | [La Corte y Bernat Artola](b51.md) |
| −1,1 | 58 | [La torre redonda del 21](comparar.html#58-ferrandis21) y [la puerta del 27](comparar.html#58-ferrandis27) | 19 | [Ferrandis Salvador](b58.md) |
| 0,−1 | 52 | [Hacia la Torre](comparar.html#52-litoral-oeste) | 3 | [No aplicable](b52.md) |
| 0,−2 | 59 | [Hacia tierra](comparar.html#59-orilla-norte-tierra) | 3 | [No aplicable](b59.md) |
| 0,1 | 50 | [Hacia tierra](comparar.html#50-orilla-sur-tierra) | 3 | [No aplicable](b50.md) |

El código es el prefijo de las vistas y de las fuentes. No es el orden de trabajo.

## Cómo mirar las parejas

El comparador se abre sin servidor. Se arrastra la línea o se pulsa **Antes** y **Después**. Las flechas del teclado cambian de vista y el selector mantiene el encuadre entre Alta y Eco. Los enlaces abren la referencia exterior. No se incluye ninguna foto ajena.

- **Antes** es `3b5e95b`. **Después** es esta rama. No hay cambios de otras entregas entre las dos.
- En cada pareja y calidad coinciden posición, giro, campo visual, hora, tamaño del lienzo y sectores cargados.
- Las 70 posiciones están en [camaras.json](camaras.json). Se publican 65. Las otras cinco quedan tapadas por un vehículo o un seto, o repiten otra vista.

Para repetirlas, desde la raíz de una copia ya compilada:

```bash
BRISA_PUNTOS=docs/fidelidad/parcelas/b5/camaras.json BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

La carpeta debe existir. En un Mac con Apple Silicon hay que indicar en `BRISA_CHROME` un Chromium arm64.

## Balance

Mediana del cambio de cada cámara entre las dos versiones. Un valor negativo es menos carga.

| Casilla | Cámaras | Triángulos, Alta | Llamadas, Alta | Triángulos, Eco | Llamadas, Eco |
|---|---:|---:|---:|---:|---:|
| −1,−2 | 39 | +2,15 % | −1,17 % | +2,55 % | 0,00 % |
| −1,1 | 22 | −1,92 % | −1,27 % | −3,41 % | −1,22 % |
| 0,−1 | 3 | −0,14 % | −0,98 % | +0,38 % | 0,00 % |
| 0,−2 | 3 | **+4,22 %** | +0,32 % | +2,82 % | 0,00 % |
| 0,1 | 3 | −1,44 % | +1,88 % | −0,35 % | 0,00 % |

La casilla 0,−2 es la única que supera el 3 %, y solo en Alta. No tiene geometría nueva propia: desde la arena se ven las torres y los cierres de −1,−2. Suman entre 48 000 y 65 000 triángulos en escenas que, mirando al mar, parten de 1,0 a 1,5 millones.

Los recuentos son del fotograma completo. No miden fluidez ni memoria en un teléfono. Se repiten con `node scripts/parcelas-b5/coste.mjs antes despues`.

## Comprobación

`npm run check` completo sobre el código final: 1075 pruebas, ningún fallo. Las siete de B5 están en `test/parcelas-b5.test.mjs`.

## Archivos compartidos

| Archivo | Cambio |
|---|---|
| `src/villas.js` | La valla deducida del paseo se omite en el tramo con cierres medidos. |
| `src/corte.js` | La valla deducida de la avenida se omite entre el 18 y el 27. |
| `src/blocks.js` | Un paño de balcones deducido cede si la cara declara `ownTerraces`. Hoy solo lo hace la cara de Venecia (BU 1205), donde se dibujaban dos terrazas superpuestas. |
| `test/balconadas.test.mjs` | Comprueba que ese paño, y solo ese, queda sustituido. |
| `test/viario-voramar.test.mjs` | El paño que unía Tamarindos con la valla deducida lo sustituye la tapia de Ordesa. La prueba exige que la unión siga cerrada y que el resto de muros no cambie. |
| `test/parcelas-b3.test.mjs` | La cuenta de 31 vados heredados se limita a las fincas de B3. La Corte 38 y 40 usan el mismo mecanismo y suman dos. |
| `test/parcelas-b4.test.mjs` | Las filas de B4 se eligen por identificador. Antes se elegían por la marca `b4`, que B5 también usa porque abarata el dibujo de los muros. |

## Qué queda abierto

- **Frentes a la playa de Ferrandis Salvador.** No hay vistas desde la arena. Alturas, material y huecos son estimados.
- **Cierre del 21 y pasarela.** El trazado de la pasarela pisa la esquina de la finca. El cierre se ha retirado y hay que reponerlo cuando se corrija la traza. [Detalle](viario.md#bajada).
- **Paso de Ordesa a La Corte 55.** El juego lo dibuja más ancho que el hueco entre lindes. Los cierres se separan hasta 1,3 m. [Detalle](viario.md#b51).
- **Bordillos de la avenida.** Dejan entre 0,3 y 1,3 m hasta la linde catastral. Los cierres se han retranqueado hasta 1,2 m. [Detalle](viario.md#bordillos).
- **Solar al norte de Europa 2.** En 2024 tenía una malla metálica. No se ha dibujado.
- **Traseras y patios** sin vista de calle: aproximaciones sobrias. Cada ficha dice cuáles.
- **Villa El Barco** conserva su modelo anterior. No se ha contrastado de nuevo.
