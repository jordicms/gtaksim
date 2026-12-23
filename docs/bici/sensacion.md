# Cómo se siente la bici

Valores elegidos y dónde se cambian. La física está en `src/bici.js`, la vista y la cámara en `src/bikeView.js` (`gaze`) y el sonido en `src/bikeUI.js` (`rolling`).

![Curva a la izquierda en Sant Tomàs, con el acabado nuevo](sensacion-curva.jpg)

<img src="sensacion-movil.jpg" alt="La misma curva en el móvil, en primera persona" width="260">

## Qué se nota

| | Qué hace | Valor |
| --- | --- | --- |
| Arranque | La primera pedalada cuesta y cada una empuja con la biela en horizontal | Hasta un 40 % de diferencia; se va a 21 km/h |
| Pedaleo | La cadencia sale de la velocidad y de cuatro piñones que cambian solos | 19 rpm al salir, 85 rpm a 39 km/h |
| Al soltar | Las bielas se paran en dos décimas y descansan en horizontal | |
| Freno | Las manetas muerden poco a poco y la bici cabecea | De 37 a 0 km/h en 2,1 s |
| Curva | La bici empieza a tumbarse un poco antes de girar y se endereza sin pasarse | 34° como mucho |
| Manillar | Tarda más en entrar cuanto más deprisa se va | De 0,13 s parada a 0,31 s a 36 km/h |
| Bordillo | Dos golpes, uno por rueda, con recorrido de brazos | 2 a 4 cm |
| Subir un bordillo de 11 cm | Quita velocidad en una décima, no de golpe | Cerca de un 10 % |
| Bajarlo | Da el golpe y no frena | |

Los tiempos de aceleración de la [ficha general](README.md) se mantienen. Sin pedalear se rueda un poco menos en adoquín y baldosa.

## Suelos

| Suelo | Vibración (0 a 1) | Sonido |
| --- | --- | --- |
| Asfalto | 0,05 | Rumor bajo |
| Hormigón | 0,13 | Rumor con juntas separadas |
| Baldosa | 0,30 | Juntas seguidas |
| Adoquín | 0,78 | Traqueteo grave, el más fuerte |
| Tierra | 0,55 | Crujido ancho |
| Arena | 0,30 | Siseo |

- El suelo sale del mapa: tipo de calle, sección medida, aceras, carriles bici y paseos. Cinco calles pintadas con adoquín sin constar en los datos van en una lista corta (`paintedSetts`).
- En Carrer dels Dolors el pavimento es de losa grande, pero el mapa lo da como adoquinado y suena así.
- El mapa no tiene badenes con relieve. Un resalte de entre 3 y 4,5 cm da un toque sin frenar, y las rampas de los vados no golpean.

## Cámara

| | Tope |
| --- | --- |
| Balanceo en curva, primera persona | 8,6° |
| Balanceo en curva, desde atrás | 2,6° |
| Cabeceo total, frenando y con bordillo | 2,5° |
| Temblor en adoquín | 0,1° |
| Campo de visión, de parada a fondo | 5,5° más |

Con `prefers-reduced-motion` todo eso vale cero: la cámara solo avanza, gira con la bici y sube los bordillos con suavidad.

## Independencia de los fotogramas

Los muelles usan su solución exacta y el temblor avanza con los metros, por debajo de 12 Hz para que a 30 se vea igual. En una vuelta de 7,5 s con curva, contracurva, bordillo y frenada:

| Frente a 60 | Posición | Balanceo |
| --- | --- | --- |
| 30 fotogramas | 13 cm | 0,3° |
| 120 fotogramas | 8 cm | 0,2° |

## Por dónde pasa

`node scripts/bici.mjs`, antes y ahora: carril bici 100 % y 100 %, Vía Verde 100 % y 100 %, paseos 90 % y 90 %, peatonales 80 % y 79 %. El guion no esquiva los postes del eje, y que los roce o se pare depende de centímetros. En los tramos donde cambiaba el resultado, repetidos desde nueve posiciones de salida, llega 43 de 81 veces antes y 41 ahora.

## Pendiente

- Escucharlo con altavoces y auriculares. El volumen de cada suelo se ha medido, no oído.
- Probarlo en un teléfono de verdad.
- Con `?acabado`, el ciclista inclina el cuerpo y pedalea con estos cambios, pero no dobla los codos en los bordillos. Puede leer `ride.arms` y `ride.seat` (metros), `ride.nod` (radianes) y `ride.effort` (0 a 1).
