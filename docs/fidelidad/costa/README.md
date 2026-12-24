# El mar, la playa, las piscinas y el césped

Parejas de antes y después en Alta, con el acabado puesto. «Antes» es `0ff9a3b3`.

## Mar (`mar/`)

**Hecho.** El color sale de la profundidad: arena clara bajo el agua en la orilla, turquesa y azul mar adentro, con manchas oscuras de fondo. Oleaje en dos escalas que se borra con la distancia para que no se repita el dibujo, reflejo del cielo que tenga el juego en ese momento, camino del sol y de la luna, y espuma de encaje que sube y baja por la arena (`src/costa/mar.js`, `src/costa/olas.js`). También hay espuma alrededor de las rocas.

**Coste.** Dibujar solo el mar, en ms, antes → ahora:

| Vista | Alta | Móvil |
|---|---|---|
| Orilla a ras | 0,62 → 0,81 | 0,37 → 0,40 |
| Desde lo alto | 1,45 → 1,97 | |
| Desde el aire | 1,07 → 1,47 | 0,71 → 0,65 |

**Estimado.** El perfil del fondo y dónde están las manchas oscuras: no hay carta de profundidades en el proyecto.

## Arena y espigones (`arena/`)

**Hecho.** La arena tiene grano, ondas del viento, pisadas, rodadas de la máquina que la alisa y una franja mojada que sigue a la misma ola que la espuma (`src/costa/arena.js`). Los espigones son bloques de cantera con caras planas y tres formas (`src/costa/roca.js`), más oscuros y verdes donde los moja el mar. Orilla y rocas están en el mismo sitio.

**Coste.** Dibujar solo la arena, antes → ahora: en Alta, 0,60 → 0,76 ms en la orilla y 0,63 → 0,88 junto al paseo. En móvil, igual (0,37 → 0,39 y 0,58 → 0,60). Con el espigón delante, todo el cuadro pasa de 4,36 a 4,47 ms en Alta.

**Estimado.** Por dónde pasa la máquina, cuánta pisada hay y la forma de cada bloque.

## Lo que hay en la playa (`playa/`)

**Hecho.** Madera con veta en pasarelas, tarimas y mesas; metal, pintura y lona en duchas, torres, aseos y toldos (`src/costa/playa.js`). Duchas con columna y rociador, sombrillas de gajos con varillas y toallas de rayas. Cada cosa sigue donde estaba.

**Coste.** Todo el cuadro ante el chiringuito: 8,9 → 9,4 ms en Alta y 6,5 → 6,7 en móvil. La diferencia es menor que lo que varía una misma medida.

**Estimado.** Los colores de sombrillas y toallas.

**Pendiente.** No hay papeleras de playa en los datos del juego y no se han inventado.

## Piscinas (`piscinas/`)

**Hecho.** Se ven el fondo y las paredes de gresite a través del agua, con la refracción, las luces que baila el sol en el fondo y el reflejo del cielo (`src/costa/piscina.js`). Borde de piezas de piedra y franja oscura en la línea de agua. De noche se encienden los focos de las de más de 95 m² y de una de cada cuatro pequeñas. Sin mallas nuevas para el vaso.

**Coste.** Solo las piscinas: 0,70 → 0,82 ms de cerca y 0,34 → 0,46 desde el aire en Alta; 0,42 → 0,46 en móvil.

**Estimado.** El fondo a 1,4 m, el color del gresite y qué piscinas tienen focos.

## Césped (`cespedes/`)

**Hecho.** Las losas pintadas de verde son ahora césped con brizna y rodales, el mismo de los jardines (`cespedDeSuelo`, en `src/flora/seto.js`): hoteles de Vilamar, Ribalta, rotondas, paseo y campos de fútbol. Los verdes grisáceos, que son baldosa o pista deportiva, no cambian.

**Coste.** Aceras, calzadas y césped juntos bajan: 2,05 → 1,54 ms ante Los Pinos en Alta y 1,35 → 1,28 en móvil.

**Estimado.** El tono. No se sabe qué campos de fútbol son de hierba artificial.
