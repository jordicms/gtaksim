# Luz del día: el sol en posiciones fijas

Las sombras se movían a la vista cuando corría la hora: el paseo libre gasta 1,6 minutos por segundo y el día entero pasa en un cuarto de hora. Desde el 28 de diciembre (`ba83dd1e`) la ciudad no hace correr el reloj, pero con `?reloj` seguía pasando, y cambiar de momento en el menú daba un salto.

## Cómo queda

Hay nueve posiciones al día: amanecer, mañana, media mañana, mediodía, tarde, media tarde, atardecer, anochecer y noche.

| | Hora quieta (la ciudad) | Hora en marcha (`?reloj`) |
|---|---|---|
| Sombras | Quietas | Quietas en cada momento |
| Color de la luz y cielo | Los del momento | Cambian poco a poco |
| Paso de un momento a otro | Al elegirlo, tras el velo de los viajes | Una nube tapa el sol unos dos segundos y medio |

## Dónde se decide

Todo está en `src/momentos.js`:

- `momentos`: las posiciones. `ponMomentos([{desde,nombre,h}…])` las cambia por otras antes de abrir el juego.
- `s.ponHora(minutos)`: fija la hora.
- `s.reloj=true`: la hace correr. Las misiones de siempre no cambian.

## Qué depende del sol

- **De la posición fija:** los dos mapas de sombra (el de cerca y el de lejos), la luz sobre fachadas y árboles y la sombra de los toldos.
- **Del sol del cielo, que sigue la hora:** el disco, su brillo en el mar, los reflejos de los coches, las farolas y los tonos de tarde y noche.
- El mapa de sombras se rehace igual que antes: en ordenador se guarda lo que no se mueve y se rehace al avanzar dos metros; el de lejos, al avanzar quince o cada 45 cuadros.
- No hay texturas nuevas ni mapas más grandes.

## Estimado

Con la hora en marcha, el disco del sol y la dirección de las sombras no coinciden del todo: se llevan como mucho hora y cuarto. De noche la luna guarda una sola sombra.

## Qué se ha mirado

En el juego, en ordenador y calidad Alta, siguiendo la dirección de la luz cuadro a cuadro:

- **Hora quieta:** seis segundos parado y 48 m andando por Sant Tomàs, sin ningún cambio. En parado solo se mueven las hojas.
- **Hora en marcha, al pasar de las 12:15:** un solo cambio, de 18 grados, con la luz del sol a cero.
- **Otra hora en el menú, de mediodía al atardecer:** un solo cambio, con el velo puesto.
- **Mañana, mediodía, atardecer y noche en Sant Tomàs y en la playa:** sombras enteras y sin rayas en los muros.

Falta mirarlo en un teléfono de verdad.
