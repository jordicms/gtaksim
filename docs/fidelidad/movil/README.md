# Móvil: qué frenaba el juego y cuánto se ha ganado

Lo que frena un teléfono es el procesador, no la gráfica: bajar puntos casi no ayudaba. Se ha quitado trabajo que no se veía, y las fotos de antes y después salen iguales.

## Antes y después

Perfil de móvil con el procesador frenado, seis segundos en marcha por sitio. «Antes» es el juego de partida con el medidor puesto (`155d0ec5`).

Freno 4, parecido al del iPhone medido. Mediana de cinco vueltas alternadas, tres de ellas con el ordenador tranquilo:

| | Imágenes por segundo | Trabajo por imagen | Imágenes lentas (peor 5 %) |
|---|---|---|---|
| Sant Tomàs | 59 → 60 | 13,0 → 10,7 ms | 26 → 22 ms |
| Castelló | 59 → 60 | 12,6 → 9,6 ms | 26 → 22 ms |
| Ferrandis | 56 → 60 | 13,5 → 8,1 ms | 29 → 20 ms |
| Playa | 59 → 60 | 12,8 → 9,1 ms | 28 → 21 ms |
| Urbanización | 60 → 60 | 8,6 → 5,9 ms | 24 → 20 ms |

Freno 6, un teléfono más lento. Mediana de tres vueltas alternadas:

| | Imágenes por segundo | Trabajo por imagen | Imágenes lentas (peor 5 %) |
|---|---|---|---|
| Sant Tomàs | 42 → 54 | 22,4 → 17,6 ms | 36 → 27 ms |
| Castelló | 46 → 57 | 20,4 → 15,6 ms | 36 → 25 ms |
| Ferrandis | 38 → 56 | 24,8 → 14,1 ms | 47 → 25 ms |
| Playa | 43 → 58 | 22,0 → 14,2 ms | 41 → 22 ms |
| Urbanización | 59 → 60 | 13,3 → 9,5 ms | 28 → 21 ms |

| Memoria en la gráfica | Antes | Después |
|---|---|---|
| Al empezar | 268 MB | 242 MB |
| Tras un paseo por diez sitios | 369 MB, y seguía ahí | 280 MB a los 45 s |

## Qué se ha hecho

- **Medidor.** `?diagnostico=1` dice en qué se va cada imagen y lleva un botón «Copiar».
- **Reglas del juego.** Solo se miran los coches aparcados cercanos, y nadie se coloca dos veces.
- **Órdenes a la gráfica.** Las luces apagadas, lo escondido y los lotes vacíos ya no se mandan.
- **Montaje.** Las casas, el suelo y los locales se montan a trozos de 4 ms como mucho.
- **Alivio por pasos.** Si el teléfono no llega a 50 imágenes, baja poco a poco la gente y los coches de lejos, la distancia, las cosas menudas y el minimapa. Vuelve solo cuando sobra.
- **Memoria.** Lo que lleva 45 s sin verse sale de la gráfica. La lámina de escaparates lejanos es más pequeña.
- **Listas de lo que no se ve.** Dieciséis calles nuevas, y rehechas las quince de antes. En ordenador, las llamadas de dibujo de las nuevas bajan a menos de la mitad en casi todas. Il·lustració ya está por debajo de 1 ms (0,7–0,8).

## Estimado

- El freno del procesador imita a un teléfono: no es un teléfono. Falta el informe del iPhone.

## Pendiente

- La memoria de la página casi no baja: unos 590 MB. Las mallas se guardan por si el teléfono pierde la gráfica.
- La primera vez que salen los rótulos `kinesis` hay un parón de 46–82 ms a freno 4.
- La lámina de escaparates lejanos pierde algo de detalle. A 30 y 60 m no se aprecia; en una calle con muchas tiendas juntas no se ha mirado.

## Fotos

Sin recorte (antes) y con él (después), en el mismo instante y en Alta: `creus`, `colon`, `ilustracio`, `ferrandis-94-noche`, `ferrandis-110` y `ferrandis-186`. Tienen que verse iguales.

## Cómo se mide

`scripts/acabado/movil.mjs [freno]`, `alterna.mjs`, `relevo.mjs`, `memoria.mjs movil`, `oculto.mjs` y `faltas.mjs`.
