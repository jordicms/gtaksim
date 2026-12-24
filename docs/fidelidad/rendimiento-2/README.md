# Fluidez, segunda ronda

Medido sin ventana en un Mac compartido con otros agentes (carga de 10 a 25), alternando antes y después. En los viajes, antes es `0ff9a3b3`; en lo demás, `b64926c8`, que ya llevaba el arreglo de los viajes. Las cifras valen para comparar, no como tiempos de un equipo libre.

| | Ordenador, antes | después | Perfil móvil, antes | después |
|---|---|---|---|---|
| Viaje a Heliòpolis, peor cuadro a la vista | 277 ms | 34 ms | 378 ms | 18 ms |
| Viaje al casco | 218 ms | 50 ms | 344 ms | 21 ms |
| Viaje a Voramar | 270 ms | 23 ms | 561 ms | 13 ms |
| Viaje a Montornés | 467 ms | 15 ms | 98 ms | 6 ms |
| Viaje a Castelló | 417 ms | 34 ms | 329 ms | 9 ms |
| Arranque hasta poder jugar, mejor pasada | 14,3 s | 11,6 s | 12,0 s | 10,6 s |
| Página web comprimida | 8,4 MB | 6,8 MB | igual | igual |
| Objetos creados por las reglas del juego, por cuadro | 1.557 KB | 300 KB | sin medir aparte | 250 KB |
| Objetos creados en total, por cuadro | 4,5–6,2 MB | 2,8 MB | 3,4 MB | 2,5 MB |
| Llamadas de dibujo en Sant Antoni | 670 | 160 | 150 | 118 |
| Llamadas en la plaza de la iglesia | 484 | 161 | 155 | 114 |
| Llamadas en el Ajuntament | 544 | 149 | 153 | 95 |
| Llamadas en el sur de Castelló | 602 | 253 | 182 | 146 |
| Memoria en la página / en la tarjeta | sin medir | sin medir | 582 / 270 MB | 578 / 270 MB |

## Qué se ha hecho

- **Viajes.** Un velo corto tapa la llegada mientras se monta lo cercano, repartido entre cuadros. El juego no avanza hasta que hay suelo. Se ve la calle en 0,4–2,6 s en ordenador y 0,2–1,5 s en móvil.
- **Arranque.** El plan de calles descarta por cercanía antes de medir, con resultado idéntico. En la web, los modelos de coches y gente se piden aparte; `Brisa.html` los lleva dentro.
- **Memoria por cuadro.** Puentes, personas, coches aparcados y piezas quietas se recorren sin crear listas de paso.
- **Recorte.** Cuatro tramos más, quince en total. Ninguna falta en 66 parejas de fotos en ordenador y 32 en móvil.

## Qué se probó y se quitó

- Pedir los sombreadores antes del primer dibujo: el arranque empeoraba unos 2 s en las cuatro vueltas.
- Encoger la lámina de escaparates en móvil (46 MB): está llena, y cada fachada tiene solo 216 puntos de ancho.

## Pendiente

- Con el velo puesto siguen quedando cuadros largos, de hasta 470 ms con el ordenador cargado. No se ven, pero están.
- Al levantarse el velo, personas y coches entran unos instantes después, y en Voramar también algunas sombras de árbol.
- En móvil no sobra memoria que se pueda soltar sin perder detalle. De unos 180 sombreadores preparados, 148 se ven y 30 son del coche propio, la cabina o piezas escondidas.
- Todo está medido en Chrome sin ventana con perfil móvil, no en un teléfono.

## Fotos

Con y sin recorte en el mismo instante: `sant-antoni`, `esglesia`, `esglesia-noche`, `ajuntament` y `castello-sud`. Al levantarse el velo y con todo acabado: `viaje-casco`, `viaje-castello` y `viaje-voramar`.

## Cómo se mide

En `scripts/acabado/`: `viaje.mjs`, `llegadas.mjs`, `arranque.mjs`, `basura.mjs`, `memoria.mjs`, `ahorro.mjs`, `oculto.mjs` y `faltas.mjs`.
