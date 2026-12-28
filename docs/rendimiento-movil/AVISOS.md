# Versión y avisos de fallos

## Qué versión se está jugando

La portada y Pausa → Ajustes enseñan la fecha y las ocho primeras letras del cambio publicado. Al abrir, la página compara la suya con `version.json`, que nunca se guarda. Si hay otra más nueva se vuelve a cargar una vez. Con la partida en marcha solo aparece el botón **Hay una versión nueva · Actualizar**.

`sw.js` lleva la versión dentro, así que se instala de nuevo con cada publicación, y confirma siempre la página con la red. La copia guardada solo se usa sin conexión o si la red tarda más de nueve segundos.

## Avisos a Sentry

Van activos en la web publicada mientras haya fallos por cerrar (28 de diciembre de 2026). Se apagan en Pausa → Ajustes → **Avisos de fallos**. En local, sin https, en los ensayos (`?ensayo`) y en los navegadores automáticos no se envía nada. El proyecto es **gtabenicassim**, entorno `produccion`, y la versión es `brisa@` más las ocho letras.

| Aviso | Qué significa |
| --- | --- |
| Error JavaScript, promesa rechazada o fallo al arrancar | Excepción observada. `clase` dice cuál y `memoria` si es por falta de memoria. |
| Pérdida de contexto WebGL | El teléfono quitó la gráfica al juego. |
| Fallo de carga de sector | Falló una descarga. Puede haberse dibujado con los datos locales. |
| Posible interrupción | La vez anterior se cerró sola estando a la vista, hace menos de dos minutos. Admite falsos positivos. |
| Descarte | El navegador dice que cerró la página él. |

Cada aviso lleva `etapa`: página, programa, mapa, modelos, ciudad, coche, bajada o jugando. Es lo último que se llegó a hacer. `segundos` es lo que duró y `seguidas` cuántas veces se ha cerrado sin una partida de cinco minutos entre medias.

Se envían navegador, sistema, medidas del juego, posición redondeada en el mapa y tipos de eventos. No se envían textos de errores, direcciones de página, identificadores ni capturas. Sentry recibe la IP. Hay un aviso de cada tipo por cinco minutos y una cola de cuatro durante un día.

Una interrupción no demuestra falta de memoria. Si el teléfono borra lo guardado, no llega el aviso.

Pruebas: `node --test test/mobile-*.test.mjs`. El diagnóstico local (`?diagnostico=1`) es aparte y no envía nada.
