# Primera versión jugable

22 de diciembre de 2026. Lista corta de lo que falta para que alguien abra Brisa en el móvil, entienda qué hacer y juegue unos 20 minutos seguidos sin ayuda.

**Regla hasta cerrarla:** no se abren calles ni fachadas nuevas. Solo se arregla lo que estorbe en estos recorridos.

## Qué se juega

Cinco misiones que ya existen, en este orden:

| | Misión | Dónde | Cómo se va |
|---|---|---|---|
| 1 | La lata azul | Estación, Bayer y teatro | Bici |
| 2 | A telón abierto | Teatro | A pie |
| 3 | Álbum de las villas | Paseo, hasta el Voramar | Bici |
| 4 | La maleta perdida | Torreón y Voramar | Coche |
| 5 | Subida al Bartolo | Montaña | Coche |

El paseo libre y las otras cinco misiones siguen disponibles, en un segundo grupo.

## Qué falta

| | Trabajo | Por qué | Hecho cuando | Tamaño |
|---|---|---|---|---|
| 1 | **Que aguante en un teléfono real** | El reinicio que se vio en el móvil sigue sin causa conocida. Todo lo medido después es simulado | 20 minutos seguidos en iPhone y en Android sin reinicio, con el diagnóstico activado | Depende de lo que salga |
| 2 | **Empezar con un objetivo** | Se empieza en bici en Sant Tomàs sin nada que hacer. En horizontal ni siquiera se avisa de que hay misiones | Al bajar del vuelo se ofrece La lata azul, con la ruta marcada y opción de paseo libre | Pequeño |
| 3 | **Misiones en bici** | Al pasar a la calle, La lata azul sigue pidiendo aparcar un coche. La salida está a unos 600 m de la estación y a 116 m del teatro | La lata azul y el álbum se completan en bici, sin saltos entre el inicio y la primera misión | Mediano |
| 4 | **Enlazar una misión con la siguiente** | Al terminar sale un aviso breve y se queda en paseo libre | La pantalla final ofrece la siguiente misión, repetir o pasear | Pequeño |
| 5 | **Ordenar el menú** | Hay diez misiones en cinco apartados y la primera del juego no destaca | Arriba, las cinco en orden y la siguiente resaltada. Debajo, el resto | Pequeño |
| 6 | **Limpiar los recorridos** | Hay señales y muretes que cortan el paso en bici | Las cinco misiones se terminan sin chocar con nada mal colocado | Pequeño |
| 7 | **Sonido** | Empieza apagado y nada invita a encenderlo | Se ofrece al empezar y se recuerda la elección | Pequeño |

El dinero se suma, pero no compra nada. Para esta versión basta con mostrar las misiones completadas y dejar los euros fuera.

## Orden

1. Publicar lo que hay y probarlo en el teléfono, con `?diagnostico=1` en el enlace. Es lo único que puede cambiar el plan.
2. Mientras tanto, 2, 3 y 4: juntos forman el primer rato de juego.
3. Después 5, 6 y 7, y una partida completa de principio a fin.

## Fuera de esta versión

- El resto de calles y fachadas, B1, B2, D4 y las zonas D y E.
- WebGPU, el salto de la bici y el mando físico.
- Una tienda o cualquier uso del dinero.
- Nuevas misiones, personajes o vehículos.

## De dónde sale

Una partida nueva en móvil simulado, vertical y horizontal, sobre `cbd46eb4`, y el código de las misiones. No se han completado las cinco misiones a mano. Lo pendiente del teléfono está en [Estabilidad móvil](rendimiento-movil/README.md) y los cortes de la bici, en [cortes.md](bici/cortes.md).
