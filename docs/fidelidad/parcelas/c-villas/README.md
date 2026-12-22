# Benicàssim a pie de calle · les Vil·les y el norte

[Fuentes](fuentes.md) · [Notas para las calles](viario.md)

Son dieciocho casillas: X de −5 a 0 y Z de −7 a −5. Quince tienen edificios. Las tres de X = 0 son playa.

| Casilla | Ficha | Volúmenes | Parejas |
|---|---|---:|---:|
| −1,−7 | [Torres y villas del norte del paseo](c-1-7.md) | 57 | 7 |
| −1,−6 | [Villas y bloques del centro del paseo](c-1-6.md) | 42 | 7 |
| −1,−5 | [Los Príncipes y el sur del paseo](c-1-5.md) | 55 | 7 |
| −2,−5 | [Bloques de Jorge Comín y Conde Bau](c-2-5.md) | 98 | 6 |
| −3,−5 | [Jaume I, la Parreta y Colòmbia](c-3-5.md) | 170 | 8 |
| −4,−5 | [La Bartola y el oeste de Jorge Comín](c-4-5.md) | 129 | 6 |
| −5,−5 | [Barcelona y el extremo oeste de Colòmbia](c-5-5.md) | 3 | 2 |
| −2,−6 | [Los bloques de Mas de Sirera y Conde Bau](c-2-6.md) | 36 | 6 |
| −3,−6 | [Mas Vell, Los Pinos y Mercadona](c-3-6.md) | 36 | 7 |
| −4,−6 | [Bonterra Park](c-4-6.md) | 64 | 6 |
| −5,−6 | [Extremo oeste de Bonterra](c-5-6.md) | 2 | 2 |
| −2,−7 | [València, Albufera y Bisbe Serra](c-2-7.md) | 109 | 8 |
| −3,−7 | [Vilaroig y la residencia de Oviedo](c-3-7.md) | 57 | 7 |
| −4,−7 | [Joan Fuster y Vilaroig](c-4-7.md) | 100 | 8 |
| −5,−7 | [Carles I y el jardín de la piscina](c-5-7.md) | 7 | 3 |
| 0,−5 | [Playa](c-0-5.md) | 0 | – |
| 0,−6 | [Playa](c-0-6.md) | 0 | – |
| 0,−7 | [Playa](c-0-7.md) | 0 | – |

Las casillas de X = −5 tienen entre dos y siete volúmenes, y por eso llevan menos parejas. Algunas fincas pasan de una casilla a otra. Cada una se cuenta en la casilla donde cae el centro de su volumen.

**Fincas de Voramar.** 31 volúmenes de la fila Z = −7 están en fincas que cruzan la linde norte y se hacen en la entrega de Voramar: 1581, 1586 (hotel Vista Alegre), 1594, 1595, 1626, 1637, 1654 y 1656. En esta rama siguen genéricos hasta unir las dos.

## Qué cambia

- Cada volumen tiene color, plantas, huecos, balcones, remate y cubierta propios en lugar de la fachada genérica.
- Cada finca con frente a la calle tiene su cierre: muro, reja, seto, pilares y puertas. Se quita la valla deducida donde hay cierre propio.
- Los comercios, sus rótulos y sus llegadas siguen en su sitio.
- Los cierres se han metido hacia la finca donde la calzada o la acera del juego pisan la linde. Casi siempre es menos de un metro. En la esquina más afectada, en Font de la Parreta, son 3,2 m. [Detalle](viario.md#aceras-medidas-que-entran-en-la-finca).

## Qué se conserva de antes

| Qué | Por qué |
|---|---|
| Entrada, recepción, muro calado y piscina de Bonterra | Ya se habían modelado con fotografías. |
| Entrada de Mercadona, terraza del Mesón del Pollo, soportales de Bisbe Serra y lavadero | Forman parte de locales visitables. |
| Quince casas de Jorge Comín (finca 1373) y sus jardines | Coinciden con la fotografía. |
| Lidl y Burger King (finca 1271) | Tienen modelo propio. |
| Villa Ana (finca 1486) | Tiene modelo propio. |

## Cómo leer las fichas

**Hecho** se apoya en una fotografía de fachada o en una vista de calle. **Estimado** se ha deducido de la ortofoto o de la finca vecina. **Pendiente** necesita otra vista o depende de las calles.

Cada pareja usa la misma cámara, hora y tamaño, en calidad Alta. «Antes» es `b5140c63`. Para repetirlas, desde una copia ya compilada:

```bash
BRISA_PUNTOS=docs/fidelidad/parcelas/c-villas/camaras.json BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

## Archivos compartidos

| Archivo | Cambio |
|---|---|
| `src/villas.js` | El muro deducido del paseo no se dibuja entre Z −1246 y −833, donde hay cierres medidos. |
| `test/balconadas.test.mjs` | La lista de balcones sustituidos incluye los BU 1734, 1738, 1747, 1749, 1751, 1753, 1760, 2144, 2314, 2320 y 2321. |
| `test/viario-voramar.test.mjs` | La prueba del pretil descuenta también el tramo del paseo medido aquí. |
| `data/medianeras.json` | La medianera de la 1419 con la 1420 empieza 30 cm antes, según el nuevo cierre. |
| `test/parcelas.test.mjs` | El recuento de laterales suma los jardines deducidos y los medidos. Aquí pasan a medidos 23. |
