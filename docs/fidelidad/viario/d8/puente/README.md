# Puente de Seixa sobre la vía

[Antes y después](comparar.html) · [Ficha de D8](../README.md)

El Camí de Seixa a la Pastora cruza la vía por un puente de 44 m, en (−1554, 1224), casilla `−9,6`. Antes la cruzaba a nivel.

## Qué dicen las fuentes

La nota anterior calculaba que el camino subía unos 7 m. No es así: **la que va hundida es la vía**. El modelo del terreno del IGN la sitúa en una zanja de hasta 8 m entre el barranco y Z 1540. El camino solo sube uno o dos metros por encima del campo.

| Dato | Valor en el juego | Fuente |
|---|---|---|
| Fondo de la zanja | de 38,2 a 39,9 m | MDT05, ±0,5 m |
| Taludes | 1 a 1,7 desde 10 m del eje | MDT05, algo más tendidos en la realidad |
| Tablero | de 46,4 m a levante a 48,6 m a poniente | MDT05 en los dos extremos |
| Largo y ancho | 43,8 m y 9,2 m, con calzada de 6 m | Mapa y ortofoto |
| Altura libre sobre la vía | unos 6,6 m | Resultado de lo anterior y de un canto estimado |

Las vallas que ya traía el mapa coinciden con el borde de la zanja.

## Qué se ha hecho

- La vía va hundida desde el puente de la CV-147 hasta Z 1550, por D7, D8 y E5. El puente de la CV-147 y el enlace de la N-340 no cambian.
- El tablero, con pretiles, pilares y estribos. Los tres pasos a dos alturas comparten ahora las mismas reglas.
- Una rampa corta a cada lado, con menos del 9 % de pendiente.

**La Pastora no se ha movido.** En la ortofoto se une a Seixa en (−1637, 1225), más allá de la rampa, igual que en el mapa.

**La Via Verda no pasa por debajo.** En la ortofoto llega a nivel a los dos extremos del puente y lo usa para cruzar.

## Estimado

- Canto del tablero, pilares, estribos y altura de los pretiles. En la ortofoto solo se ven desde arriba.
- Grava de la zanja.

## Pendiente

- El juego no tiene trenes en marcha. Se ha comprobado que a pie y en bici se pasa por la vía bajo el puente.
- La catenaria, que se ve en la ortofoto, no está dibujada.
- En el barranco, Z 640, la vía real va sobre un viaducto. En el juego el barranco sigue sin su hondura.

## Comprobado

[Pruebas](../../../../../test/viario-puente-seixa.test.mjs): apoyo de las rampas, altura libre, cruce a pie, en bici y en coche por arriba, paso a pie y en bici por debajo, y tráfico en los dos sentidos. Las rutas `TossaletAlPuente` y `PuenteATossalet` de D8 lo cruzan con los cuatro vehículos.

## Fuentes

- **Terreno.** Modelo digital MDT05 del [IGN/CNIG](https://centrodedescargas.cnig.es), por su servicio WCS, consultado el 22 de diciembre de 2026. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [scne.es](https://www.scne.es).
- **Ortofoto.** PNOA Máxima Actualidad, vuelo de julio de 2024. Mismas condiciones.
