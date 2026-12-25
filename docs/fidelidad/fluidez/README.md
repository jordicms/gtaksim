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

El trazado más rápido y las descargas aparte no llevan interruptor: el resultado es el mismo.

## Estimado

- El freno del procesador imita a un teléfono, no lo es. Falta un informe del iPhone con esta versión.
- La memoria es la que cuenta Chrome. Safari cuenta de otra forma.

- En Bora Bora, la Ratlla y Ferrandis no se puede afirmar si el móvil gana o pierde frente a «antes»: las diferencias (hasta 1 ms) son como las de comparar el juego consigo mismo (hasta 1,9 ms), con el ordenador saturado.
- Las paradas y el arranque salen de una o dos pasadas; la memoria, de una a tres.

## Pendiente

- **Torres de Ferrandis (Z 3820–4130).** En móvil siguen sin caber todas las fachadas: harían falta 8,4 MB y el tope es de 6.
- **Memoria.** Quedan unos 320 MB de objetos del juego (planos, alzados y mapa) y 160 MB de texturas en la gráfica.
- **Arranque.** Lo que más tarda ya es levantar la ciudad y leer los alzados. El paso siguiente sería dejar hecho el trazado al compilar.
