# Fluidez: lo unido, los parones, la memoria y el arranque

Nada de esto cambia lo que se ve, así que no hay fotos: `faltas.mjs` pasa por 172 sitios en móvil y otros 172 en ordenador sin una sola falta. Todo se ha medido en un ordenador compartido con otros cuatro agentes: los tiempos salen inflados y solo valen comparados entre sí.

## Antes y después

«Antes» es `cf5a4a10`. Móvil imitado, con el procesador frenado 4 veces donde se dice.

| | Antes | Después |
|---|---|---|
| Órdenes a la gráfica por imagen, Sant Tomàs | 1.544 | 1.379 |
| … Montornés | 1.238 | 1.062 |
| … El Refugi | 964 | 877 |
| Triángulos por imagen, Montornés | 686.000 | 551.000 |
| Peor imagen al cruzar Montornés, freno 4 | 157 ms | 38 ms |
| Imágenes de más de 33 ms en ese tramo | 34 | 2 |
| Pintar las hojas de un árbol la primera vez, freno 4 | 59–94 ms | 0–2 ms |
| Parada a los 4 segundos de empezar | 2,4 s | 0,4 s |
| Trazar las calles al arrancar, mediana de seis | 8,0 s | 5,3 s |
| Memoria de la página, al rato de jugar | 653 MB | 598 MB |
| … tras cruzar el sur y Montornés | 798 MB | 723 MB |
| Fachadas del paseo sin sitio en la reserva (móvil) | 246 puntos | 60 puntos |
| Volver a entrar en la web | 17,8 MB bajados | 0,2 MB |
| Entrar tras publicar otra versión | 7,7 MB de página | 5 MB |

## Qué se ha hecho

- **Órdenes a la gráfica.** El terreno lejano y la arena se dibujan por losas, solo las que se ven. Los datos solo se suben si cambian.
- **Reserva de fachadas.** Se reparte por hojas en vez de fija. Cabe el paseo sin gastar más.
- **Parones.** Los sectores se levantan a ratos y el trabajador empaqueta las paredes y pinta las hojas de los árboles. El parón de los rótulos `kinesis` era eso: las hojas del pino.
- **Memoria.** Lo que queda lejos se guarda comprimido, sin perder nada, y vuelve 340 m antes de poder verse. Al cruzar la ciudad a 30 m/s, en un salto y en avioneta no llega nada tarde.
- **Arranque.** El trazado hace menos cuentas y da lo mismo, dato a dato. Los sombreadores se piden juntos y por adelantado. En la web, el mapa y los modelos van aparte y no se bajan dos veces.
- **Peatones.** Nadie sale a andar por la autopista.

## Segundo encargo: la unión, las fachadas y la memoria del móvil

### 1. La unión

Frente a `cf5a4a10`, las dos versiones alternadas y en los dos órdenes.

| Órdenes a la gráfica en ordenador | Antes de unir | Unido | Arreglado |
|---|---|---|---|
| Sant Tomàs | 365 | 666 | 304 |
| Castelló | 266 | 531 | 272 |
| Ferrandis | 336 | 525 | 346 |

Los rótulos de dos caras habían dejado de esconderse donde no se ven. Ahora se reconocen otra vez.

Lo que cuesta de más cada imagen, en milisegundos. Es la media de los dos órdenes, porque la segunda página siempre sale peor. Entre paréntesis, solo el procesador; en móvil va sin el freno de 4.

| | Móvil | Ordenador |
|---|---|---|
| Sant Tomàs | −0,5 (−1,5) | −0,1 (+1,7) |
| Castelló | +0,2 (+0,2) | −0,3 (+0,6) |
| Ferrandis | −0,3 (0,0) | 0,0 (−1,2) |
| Montornés | −0,5 (0,0) | −1,6 (+0,3) |
| El Refugi | +0,2 (+0,1) | −3,0 (−0,7) |
| Trinimar | +0,2 (+0,2) | −1,3 (−0,6) |
| La Ratlla | −0,2 (0,0) | +0,4 (0,0) |

En móvil todo queda dentro de 0,3 ms. En ordenador, la imagen entera también queda dentro de 1 ms, pero en Sant Tomàs el procesador sale 1,6 y 1,7 ms peor en dos tandas. No se ha podido ver en qué se va. El ruido del ordenador cargado es de unos 2 ms.

**Sin medir:** la Torre, la Corte, Miquel Peris y Carles Sarthou contra `631498aa`. El ordenador estaba con batería y se dormía a mitad de las medidas. Los cuatro sitios ya están en `sitios.mjs`.

### 2. Reserva de fachadas

| Móvil, tope 6 MB | Antes | Después |
|---|---|---|
| Peor punto (torres de Ferrandis) | 8,4 MB | 5,4 MB |
| Punto corriente | 4,0 MB | 2,3 MB |
| Punto cargado | 5,2 MB | 3,2 MB |
| Puntos sin sitio, de 2.876 | 60 | 0 |

En el ordenador las fachadas conservan la lámina entera: quedan 24 puntos de 2.876 sin sitio en Ferrandis, entre Z 3820 y 4130.

Medido antes de unir `calles-vivas` y `acabado-torre`: la Torre, la Corte y els Romerets están por comprobar con el formato nuevo.

### 3. Memoria del móvil

A los 75 segundos de juego, con lo lejano ya guardado.

| | Antes | Después |
|---|---|---|
| Texturas en la gráfica | 153,5 MB | 83,5 MB |
| Mallas en la gráfica | 59,0 MB | 53,4 MB |
| Objetos del juego | 328,6 MB | 316,7 MB |
| Datos de las mallas en memoria | 296,5 MB | 288,6 MB |

- Las diez láminas grandes (rótulos, fachadas, carpinterías) se aprietan en marcha a la cuarta parte. Se tarda algo más de un minuto, en el trabajador. Si se pierde el contexto, se rehace solo.
- Cambia el 0,06 % de los puntos como mucho: una barandilla calada y un árbol, los dos lejos.
- Los objetos del juego bajan poco. Son planos, alzados y mapa repartidos en millones de listas pequeñas, y ninguna pasa de 12 MB. Bajar más pide cambiar cómo se guardan los planos.

## Para comparar en el teléfono

| En la dirección | Qué quita |
|---|---|
| `losas=no` | El terreno por losas |
| `envios=no` | Subir solo lo que cambia |
| `hojas=no` | La reserva nueva de fachadas |
| `pasos=no` | Levantar los sectores a ratos |
| `guardado=no` | Guardar comprimido lo lejano |
| `antelar=no` | Pedir los sombreadores por adelantado |
| `llamadas=no` | Las listas de dibujo que no se repiten |
| `compacta=no` | Las fachadas con volumen en menos sitio |
| `prensa=no` | Apretar las láminas grandes |
| `aprieta=no` | Colores y normales en dos bytes |

El trazado más rápido y las descargas aparte no llevan interruptor: el resultado es el mismo.

## Estimado

- El freno del procesador imita a un teléfono, no lo es. Falta un informe del iPhone con esta versión.
- La memoria es la que cuenta Chrome. Safari cuenta de otra forma.

- En Bora Bora, la Ratlla y Ferrandis no se puede afirmar si el móvil gana o pierde frente a «antes»: las diferencias (hasta 1 ms) son como las de comparar el juego consigo mismo (hasta 1,9 ms), con el ordenador saturado.
- Las paradas y el arranque salen de una o dos pasadas; la memoria, de una a tres.

## Pendiente

- **Memoria.** Los objetos del juego: quedan unos 317 MB.
- **iPhone.** Apretar las láminas depende de leerlas de la gráfica: hay que verlo en el teléfono.
- **Arranque.** Lo que más tarda ya es levantar la ciudad y leer los alzados. El paso siguiente sería dejar hecho el trazado al compilar.

## El color que no existía

El aviso `THREE.Color: Unknown color madera` salía de una sola pieza: la puerta de la cochera del edificio 4786, en Les Palmes (Montornés). Su ficha pedía `madera`, que no está en la paleta, y la puerta se quedaba blanca.

| | Antes | Ahora |
|---|---|---|
| Huecos con un color que no existe, de 64.498 en toda la ciudad | 1 | 0 |
| Puerta de la cochera 4786 | blanca | `nogal`, marrón madera |

El tono exacto es estimado: la ficha solo decía que era de madera. `test/parcelas-h-centro.test.mjs` comprueba los colores de esta zona. No lleva parámetro para apagarlo, porque es una corrección y no cambia la velocidad.

## El trazado hecho al compilar: no compensa

Se ha pesado lo que devuelve `survey` guardado como texto y comprimido, sin tocar el juego.

| | Comprimido |
|---|---|
| El mapa que ya se descarga | 1,67 MB |
| El trazado entero, además del mapa | unos 7,3 MB |
| De eso, las vías (`viario`) | 5,1 MB |
| De eso, los obstáculos | 1,6 MB |

- Lleva más de 24.000 funciones dentro, sobre todo en las vías y los retranqueos. No se pueden guardar: habría que volver a crearlas al arrancar.
- Mirar qué casas toca cada zona (`cerca`, en `src/viario/lote.js`) es un 15 % del trazado en Node. Esa lista sí sería pequeña. No está hecha: antes hay que medir en el navegador si se nota.

## La reserva de fachadas con todas las ramas juntas

Calculada en una copia con esta rama, `acabado-torre-tercero` (`93a63b19`), `calles-vivas` (`1da2c8ce`), `edificios-grandes` (`7ce24847`) y `acabado-estacio` (`18eff1e6`): 177 calles con fachadas, 57.388 caras y 19.683 puntos.

| MB de fachadas | Móvil, antes | Móvil, ahora | Ordenador, antes | Ordenador, ahora |
|---|---|---|---|---|
| Punto corriente | 2,2 | 2,1 | 9,7 | 9,6 |
| 95 % de los puntos | 3,0 | 2,9 | 12,7 | 12,8 |
| Peor punto | 6,1 | 5,9 | 20,5 | 20,4 |
| Tope | 5,7 | 5,95 | 15 | 20,5 |
| Puntos donde no cabe todo | 5 | 0 | 205 | 0 |
| Versión publicada (`cf5a4a10`), fija en todas partes | 5,6 | | 14,6 | |

- Ya no hay un cupo por material: cada uno abre hojas cuando las necesita. Cambiar su tamaño ahorra poco, y en Ferrandis sur y Heliòpolis solo sirve subir el tope.
- Las matrices de las piezas van aparte del tope: hasta 0,5 MB en móvil y 1,2 en ordenador.
- **Piezas gigantes.** Dos fachadas de 81 × 52 m de Mas Vell pedían más que una hoja entera de algún material y no salían nunca, ni en móvil ni en ordenador. Ahora se parten.

Comprobado en el juego, contando las fachadas al alcance que se quedan sin poner:

| Sitio | Móvil | Ordenador |
|---|---|---|
| Mas Vell | 2 → 0 | 1 → 0 |
| Ferrandis, Z 4130 | 5 → 0 | 237 → 0 |
| Ferrandis, Z 4016 | 8 → 0 | 195 → 0 |
| Ferrandis, Z 3820 | 0 → 0 | 38 → 2 |
| Ferrandis, Z 3250 | 0 → 0 | 83 → 0 |
| Heliòpolis, 736,4008 | 0 → 0 | 262 → 0 |
| Apòstol | 0 → 0 | 91 → 0 |

En marcha, las llamadas y los triángulos cambian menos de un 3 %. Los tiempos no valen: el ordenador estaba muy cargado. En Heliòpolis, en ordenador, la media de los dos órdenes sale 1,2 ms peor por cuadro y pasaría del límite de 1; hay que repetirlo.
