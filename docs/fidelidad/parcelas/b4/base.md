# B4 · Punto de partida para las fincas y el viario

Rama local `fidelidad/arquitectura-b4` desde `e798151e36fb83ed75e30438d2cedceea80c9072`. Se conserva íntegra la rama de [A y B3](../ab3/README.md). La compilación inicial es idéntica a la de la entrega congelada. La coordinación con D1, `2603a3c`, queda para una base común posterior.

Se comprobaron las 167 claves únicas de la selección. Los números B4.1 a B4.4 siguen la fila Z = 0 de poniente a levante en la cuadrícula del juego. B4.5 a B4.8 siguen el mismo orden en Z = 1. En las dos fases se incluye cada finca que toca la casilla y los retornos necesarios para leer su esquina.

## Primer relevo a viario

Los inventarios se actualizan con cada intervención. Para recuperar las cifras de partida se puede consultar el primer commit de B4. X, Z e Y están en metros del juego. Las tres cifras decimales sirven para cotejar versiones. Las fotos y las ortofotos no tienen esa precisión.

- [Umbrales de las fincas](umbrales.csv). En la base hay 13 huecos que tocan B4, 12 en la Corte y Remolins y un portillo de Tramuntana que cruza Z = 0. En las primeras columnas se da el centro entre jambas sobre la cara exterior, la luz y el retranqueo hasta la hoja. Siguen las posiciones y cotas de los dos extremos vistos desde la calle. La Y de la hoja es la del terreno, con independencia de la altura de una rampa.
- [Rampas privadas](rampas.csv). La entrada de Remolins en CP 1088 mide 3,822 m. El centro está en X −352,496 y Z 29,559 a cota 3,624. La bajada comienza a 0,465 m del límite y termina a 20,938 m. Las cotas del pavimento dibujado son 3,660 y 0,967 m. Debe conservarse también el portillo de 1,411 m en −329,598 / 30,934. En CP 1087 hay otra pareja de 4,25 y 1,117 m. El portón de 4,25 m da a −298,320 / 32,779 a cota 3,118.
- [Referencia del viario B4](viario.csv). Solo se registra un punto en la tabla de puertas de bordillo de partida, en Josep García, BU 20918. Luz de 1,24 m, puerta en −284,358 / 340,658 a cota 1,766, sin rebaje. No equivale al inventario de puertas privadas. Ver el [estudio de calles y sus 43 tiras de ortofoto](../../viario-b4/README.md).
- [Portales, portones y persianas de la fachada](portales.csv). Cada registro señala el BU y la cara en la planta montada. Se distingue la función observada de la simple presencia de una persiana. La cota de suelo es la del umbral en el terreno. La de la hoja es la del arranque del dibujo. Las tres últimas columnas sitúan la puerta en planta, incluida la profundidad practicable del zaguán. Los huecos integrados en láminas comerciales indican el plano sólido de la fachada y la anchura del dibujo. Su rebaje interior no se ha medido. En los portales privados se comprueba la aproximación a pie hasta el exterior de la hoja cerrada.
- [Frentes comerciales](locales.csv). Hay 28 puntos de fachada en B4 y una llegada adicional en el límite de Ferrocarril. Las coordenadas de llegada del juego pueden estar al otro lado de la calle. El ancho corresponde al paño comercial asignado, sin deducir de él el ancho de la hoja. Se conservan las llegadas integradas.
- [Incidencias anteriores](../ab3/viario.md). Las discrepancias de Jaume I, Escoin y Europa están fuera de la intervención privada de esta ronda. No se corrigen cambiando sus lindes.

La vía próxima se busca hacia el exterior, con un límite de 18 m sobre la normal. Cuando tiene sección B4 se indica el borde de calzada y el trasdós de la acera, con sus cotas de terreno, el resalto del bordillo por separado y si coincide con una bocacalle. El lado se expresa en el sentido del trazado. El solape es la intersección lateral proyectada de un coche aparcado en la aproximación recta. Se indica un coche por fila. La última columna, `paso_conjunto`, da la mayor franja continua que queda al descontar todos los coches a la vez. Sin coches coincide con la luz. Ningún hueco se convierte automáticamente en vado.

Para reproducir el inventario se ejecuta `node scripts/parcelas-b4/encuentros.mjs` sin opciones para los umbrales o con `--portales`, `--rampas`, `--locales` o `--viario` para cada tabla.

## Coste anterior a las obras

Se midieron dos vueltas iguales en la escena pequeña de Node, sin GPU. Parten de los mismos cuatro controles de la entrega anterior. Se liberaron los 282 sectores creados. La geometría inicial ocupa 116,86 MiB y hay 79 lienzos iniciales. Son costes de geometría residente, independientes de los triángulos de cada encuadre. No miden la memoria total de un teléfono.

| Casilla | Clave | Punto X / Z | Sectores | Geometría en MiB | Materiales |
|---|---|---|---:|---:|---:|
| B4.1 | -5,0 | -810,88 / 90,05 | 21 | 166,83 | 1007 |
| B4.2 | -4,0 | -639,65 / 102,95 | 23 | 186,49 | 1027 |
| B4.3 | -3,0 | -450,97 / 90,03 | 24 | 204,38 | 1041 |
| B4.4 | -2,0 | -270,44 / 96,22 | 23 | 208,25 | 1023 |
| B4.5 | -5,1 | -803,04 / 270,29 | 22 | 158,10 | 1002 |
| B4.6 | -4,1 | -630,72 / 288,97 | 24 | 162,17 | 1016 |
| B4.7 | -3,1 | -445,10 / 269,77 | 23 | 176,65 | 1019 |
| B4.8 | -2,1 | -268,44 / 286,62 | 23 | 185,67 | 1011 |

La referencia de viario de la base deja 4 069 m de acera transitables en el ensayo, 26 pasos libres y 13 continuidades en los límites. Los 28 locales del guion son accesibles. Durante la visita con tráfico se usan 25 de los 26 pasos. Se cotejan por separado la geometría y la circulación.

## Repetir las mediciones

Desde la raíz del juego, los comandos escriben en la salida estándar.

```sh
node scripts/parcelas-b4/encuentros.mjs
node scripts/parcelas-b4/encuentros.mjs --rampas
node scripts/parcelas-b4/encuentros.mjs --locales
node scripts/parcelas-b4/encuentros.mjs --viario
node --expose-gc scripts/parcelas-a/memoria.mjs --b4 --compartidos
node scripts/fidelidad/recorridos.mjs b4 --pie --huecos
node scripts/fidelidad/recorridos.mjs b4 --comercios
node scripts/fidelidad/recorridos.mjs b4 --trafico
```
