# La bici

La visita normal empieza en Carrer Sant Tomàs montado en una bici, en primera persona. Se puede bajar, caminar, coger un coche de la calle y volver a la bici.

Mientras carga, la cámara llega desde el mar: [la llegada desde el aire](llegada.md).

![Primera persona girando en Sant Tomàs](sant-tomas.jpg)

## Controles

| | Teclado | Táctil | Mando |
| --- | --- | --- | --- |
| Pedalear | W o ↑ | Mantener un dedo en la escena | RT |
| Girar | A y D, o ← y → | Deslizar el dedo a los lados | Palanca izquierda |
| Frenar | S o ↓ | Deslizar hacia abajo | LT |
| Ir hacia atrás con los pies | S, ya parado | Igual, ya parado | LT, ya parado |
| Ponerse de pie | Mayús | Deslizar hacia arriba | A |
| Derrapar | Espacio y girar | Abajo del todo y a un lado | B y girar |
| Timbre | H | Botón Timbre | X |
| Mirar | Arrastrar el ratón | Segundo dedo | Palanca derecha |
| Cambiar de cámara | C o V | Botón Vista | LB |
| Bajar o subir | E | Botón A pie | Y |

- El derrape va en Espacio porque la C ya cambia de cámara en todo el juego.
- En el móvil se puede girar inclinando el teléfono. Se activa en **Ajustes** y toma como centro la postura que tengas en ese momento.
- La primera vez salen tres ayudas cortas. Se van al hacer lo que explican y no vuelven.
- Los controles del coche no cambian. El mando solo se usa en bici y a pie.

## Física

`src/bici.js` tiene una física propia. No pasa por la del coche.

| Medida | Referencia | Brisa |
| --- | --- | --- |
| 0 a 2 s | 16 km/h | 15,8 km/h |
| 0 a 4 s | 29 km/h | 29,5 km/h |
| 0 a 6 s | 37 km/h | 36,7 km/h |
| 0 a 7 s | unos 38 km/h | 38,1 km/h |
| De 16 a 0 km/h | cerca de 1 s | cerca de 1 s |
| De pie, a fondo | sin dato | unos 48 km/h |

Qué se nota en cada suelo, en los bordillos y en las curvas, con sus valores: [cómo se siente la bici](sensacion.md).

- **Al soltar**, rueda y pierde velocidad poco a poco. Baja más deprisa en arena o tierra.
- **Al girar**, el radio se abre con la velocidad y la bici se inclina lo que corresponde a esa curva.
- **Las cuestas** suman o restan velocidad. En la más dura del término todavía se avanza.
- **Los bordillos** dan un golpe y restan impulso. En las escaleras se va al paso.
- **Las paredes** se rozan si se llega en ángulo y paran la bici si se llega de frente. Un choque no la abolla ni mueve los coches aparcados.
- **El timbre** avisa: los peatones se apartan antes.

## Cámara

- La cabeza corrige parte de la inclinación y no cabecea con cada pedalada.
- Si el sistema pide reducir el movimiento, la cámara no se inclina ni gira sola hacia la curva.
- Desde atrás se ve al ciclista pedalear, apoyar el pie y ponerse de pie.
- El velocímetro del manillar solo se redibuja cuando cambia el número.

## Por qué no es un coche más del garaje

La bici es un vehículo propio aparte. En **Garaje** hay un botón para cogerla, y desde ella se elige cualquier coche. No entra en la lista de modelos por tres motivos:

1. Las misiones, los recados, la subida al Bartolo y los récords usan el coche del garaje. Con la bici en la lista habría que excluirla en todos.
2. La lista guarda modelo y pintura. Así, lo que cada persona tenía guardado sigue valiendo.
3. Los coches del tráfico salen de la misma lista.

Los enlaces con `?coche=`, `mision`, `interior`, `ruta`, `vista` o `punto` empiezan como antes. Con `?coche=bici` se empieza en bici.

## Por dónde se puede ir

`node scripts/bici.mjs` recorre los trazados del mapa con pedal, freno y manillar, sin esquivar nada, y apunta dónde se para.

| Trazado | Metros probados | Recorrido |
| --- | --- | --- |
| Vía Verde | 809 | 100 % |
| Paseos | 119.355 | 93 % |
| Zonas peatonales | 7.989 | 80 % |
| Carriles bici | 19.904 | 75 % |

El carril bici se queda en el 75 % casi todo por un obstáculo: una señal plantada en el eje del carril de 5,3 km, que corta uno de los dos sentidos. Una persona la rodea. La lista completa está en [cortes.md](cortes.md).

## Lo que cuesta dibujarla

Mediana de seis tandas alternas en el mismo sitio (`node scripts/bici-fluidez.mjs`):

| Caso | Bici | Coche |
| --- | --- | --- |
| Móvil, Eco, primera persona o interior | 11,5 ms | 11,5 ms |
| Móvil, Eco, desde atrás | 11,6 ms | 12,3 ms |
| Escritorio, Alta, primera persona o interior | 22,5 ms | 23,4 ms |
| Escritorio, Alta, desde atrás | 20,9 ms | 24,3 ms |

Se midió con otras sesiones usando la máquina. Los tiempos sirven para comparar, no como medida absoluta.

## Capturas

| | |
| --- | --- |
| ![Desde atrás en la Corte](corte.jpg) | ![Torre de Sant Vicent](paseo.jpg) |
| ![Bajo el puente de la Vía Verde](via-verde.jpg) | ![Sant Tomàs de noche](noche.jpg) |

![Móvil apaisado](apaisado.jpg)

<img src="vertical.jpg" alt="Móvil vertical, girando" width="300">

Se repiten con `node scripts/bici-capturas.mjs escritorio|vertical|apaisado|enlaces <carpeta>`.

## Pendiente

- Probar en un teléfono real: tacto del pulgar, inclinación, permiso de movimiento en iPhone y temperatura.
- Probar un mando físico. Solo se ha comprobado la lectura de botones y palancas con datos simulados.
- El salto no está hecho.
- El paso inferior de les Oliveres solo admite peatones. En bici hay que bajarse.
