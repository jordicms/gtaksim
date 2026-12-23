# Fachadas en volumen en todo Carrer Sant Tomàs

De Z 10 a Z −520, en las dos aceras, con esquinas y medianeras que se ven desde la calzada. Solo con `?acabado`; la tecla U alterna antes y después. Son 783 caras de 274 cuerpos de edificio: 507 con registro medido y 276 estimadas. Los bajos comerciales no se tocan por debajo de la imposta.

| Antes | Después |
|---|---|
| ![Z −84, izquierda: balcones, puertas en arco y tejas](fachadas-i84-antes.jpg) | ![Z −84, izquierda: balcones, puertas en arco y tejas](fachadas-i84-despues.jpg) |
| Z −84, izquierda: balcones, puertas en arco y tejas | |
| ![Z −132, izquierda: remate ondulado, rejas y bloque de ladrillo](fachadas-i132-antes.jpg) | ![Z −132, izquierda: remate ondulado, rejas y bloque de ladrillo](fachadas-i132-despues.jpg) |
| Z −132, izquierda: remate ondulado, rejas y bloque de ladrillo | |
| ![Z −132, derecha: bloques altos de ladrillo](fachadas-d132-antes.jpg) | ![Z −132, derecha: bloques altos de ladrillo](fachadas-d132-despues.jpg) |
| Z −132, derecha: bloques altos de ladrillo | |
| ![Z −180, derecha: balcones de planta curva](fachadas-d180-antes.jpg) | ![Z −180, derecha: balcones de planta curva](fachadas-d180-despues.jpg) |
| Z −180, derecha: balcones de planta curva | |
| ![Z −300, izquierda: antepecho calado, crestería y puerta en arco](fachadas-i300-antes.jpg) | ![Z −300, izquierda: antepecho calado, crestería y puerta en arco](fachadas-i300-despues.jpg) |
| Z −300, izquierda: antepecho calado, crestería y puerta en arco | |
| ![Z −420, izquierda: bloque con terrazas metidas](fachadas-i420-antes.jpg) | ![Z −420, izquierda: bloque con terrazas metidas](fachadas-i420-despues.jpg) |
| Z −420, izquierda: bloque con terrazas metidas | |
| ![Z −460 hacia el sur: desaparecen las franjas amarillas que volaban](fachadas-s460-antes.jpg) | ![Z −460 hacia el sur: desaparecen las franjas amarillas que volaban](fachadas-s460-despues.jpg) |
| Z −460 hacia el sur: desaparecen las franjas amarillas que volaban | |
| ![Z −540, izquierda: final de la calle](fachadas-i540-antes.jpg) | ![Z −540, izquierda: final de la calle](fachadas-i540-despues.jpg) |
| Z −540, izquierda: final de la calle | |

## Hecho

- Todas las caras medidas que se ven desde la calle, incluida la casa con porche (21310). Fuera solo quedan astillas de menos de 12 cm.
- Piezas nuevas: antepechos calados, balaustradas, cresterías, azulejo verde, lamas de madera, terrazas metidas, puertas en arco, toldos, hastiales y forja con dibujo.
- Placas de calle, rótulos y banderolas siguen siendo los de siempre.
- Las casas del fondo tienen versión ligera hasta 240 m. Cerca se usa la completa.

## Observado

Sale del registro de cada casa: ancho, alturas, sitio y tamaño de los huecos, balcones, miradores, remates, zócalos, bajantes y colores.

## Estimado

- 276 caras sin registro: retornos cortos, laterales, traseras y medianeras. Van sobrias y llevan `estimado:true`. Las medianeras conservan el color que ya tenía el edificio; el resto sigue a la fachada medida de al lado. Sus ventanas y puertas son inventadas.
- En las medidas: molduras, despiece de la piedra, dibujo del hierro, cortinas, luces encendidas, cables, aire acondicionado, antenas, porteros y desgaste.
- El antepecho de la esquina redonda de CaixaBank, que continúa el de sus dos lados.

## Coste

| | Límite | Ordenador | Límite | Perfil móvil |
|---|---|---|---|---|
| Triángulos, peor punto | 150.000 | unos 148.000, con su sombra | 25.000 | 22.400 |
| Llamadas | 15 | 14 | 5 | 5 |
| Por cuadro | 1,5 ms | sin confirmar: +1 a +7 ms | 0,3 ms | sin confirmar: +0,5 a +3,5 ms |
| Construir toda la calle | 0,5 s | 0,15 a 0,5 s, repartidos | 0,5 s | no medido aparte |
| Memoria gráfica | 10 MB | 14,9 MB (antes, unos 50) | 10 MB | 5,7 MB (antes, unos 19) |

- **Los tiempos por cuadro no valen como dato.** Se midieron con el ordenador muy cargado por otras tareas. Hay que repetirlos con el equipo libre: `node scripts/acabado/medir.mjs fachadas` y `node scripts/acabado/medir.mjs fachadas movil`.
- **La memoria no crece con las calles:** solo se guarda lo que rodea al jugador. En ordenador se queda en 14,9 MB: 7,9 de vértices, 2,6 de índices y 4,4 de huellas de luz y desgaste. Bajar a 10 obligaría a acortar la vista detallada o a quitar resolución a los muros. No hay descargas.
- Se construye por pasos de hasta 10 ms al llegar de golpe y de 1 ms de camino. En ordenador hay un tope de triángulos a la vista: las casas más próximas llevan el detalle completo.

## Pendiente

- Medir los tiempos con el ordenador libre y probarlo en un teléfono de verdad.
- Sin `?acabado` siguen las franjas amarillas que vuelan en Z −460. Vienen del registro de ese edificio, que repite la faja de los bajos una planta más arriba.
- Si cambian los registros de la calle: `node scripts/acabado/fachadas.mjs sant-tomas` rehace la lista de caras. Si solo cambian las piezas, basta `node scripts/acabado/reserva.mjs`, que dice si cabe todo.
