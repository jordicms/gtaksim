# Cierre de viario C · revisión de C4 y extensión a Voramar

Base local `8ed4d16`. La revisión de [C4](c4r/README.md) cubre los encuentros de Jaume I, Jorge Comín, Colòmbia y la Corte. Tiene su propio registro y queda fuera de las sumas de extensión. En [el método](metodo.md) y [las ortofotos](ortofotos.md) se detallan fuentes y precisiones. Para revisar una diferencia, abrir el comparador del bloque en local y seleccionar Alta o Eco. La primera columna enlaza cada parte, incluidas las coordenadas, las medidas y las reservas.

| Parte | Casillas | Eje con sección (m) | Pasos | Plazas estimadas | Vados | Viajes | Coche (m) | A pie (m) | Pares Alta + Eco |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| [C5](./c5/README.md) · [comparar](./c5/comparar.html) | 6 | 1197 | 9 | 121 | 2 | 52 | 10996 | 822 | 52 |
| [C6](./c6/README.md) · [comparar](./c6/comparar.html) | 6 | 2676 | 16 | 193 | 10 | 60 | 11004 | 1191 | 74 |
| [C7](./c7/README.md) · [comparar](./c7/comparar.html) | 5 | 2084 | 4 | 102 | 8 | 84 | 12294 | 848 | 84 |
| [C8](./c8/README.md) · [comparar](./c8/comparar.html) | 5 | 1051 | 4 | 89 | 15 | 72 | 10906 | 1008 | 100 |
| [C9](./c9/README.md) · [comparar](./c9/comparar.html) | 8 | 1170 | 7 | 70 | 4 | 84 | 23425 | 2201 | 110 |
| Suma redondeada | 30 | 8178 | 40 | 575 | 39 | 352 | 68625 | 6070 | 420 |

Se han examinado las 30 celdas que faltaban. El [mapa de alcance](../alcance.png) distingue 15 con sección, 8 parciales y 7 sin calzada. Se mantienen los caminos y los servicios interiores sin sección pública acreditada. La longitud de paso del jugador acumula las pruebas y puede repetir calles. Cada par visual corresponde a una pose y un perfil.

## Validación sobre el conjunto

- Primera ejecución de `npm run check` con C5–C9 y la revisión de C4, 835 de 843. Los ocho fallos revelaron problemas de linde, llegada de fachada, acceso al hotel y directorio. Se ajustaron arcenes y mobiliario, huecos y plazas de aparcamiento. Se restauró el acceso a pie sin trasladar destinos ni modificar los umbrales de las pruebas. Véanse `42b21c4` y `206e997`.
- Verificación de parcelas, continuidad y Voramar, 61 de 61. Repetición de cinco comprobaciones de viajes, directorio, GPS, recorrido guiado y paseo fotográfico, 5 de 5. Se renovaron las 129 vistas de C6–C8 afectadas por la revisión conjunta.
- Segunda ejecución de `npm run check` con las fuentes de `f983257`, 843 de 843, cero fallos, cero omitidas y cero canceladas. La máquina compartida estuvo bajo carga durante parte de la prueba. Su duración no sirve para estimar la velocidad de juego. El cuadro de cada ficha indica tiempo por fotograma y carga visible en ambas calidades.
- Todos los trayectos de comprobación llegaron sin daños del vehículo. El conductor automático de control sin frenado por peatón produjo siete roces en C9. En doce pasadas adicionales con cesión en la Pedrera hubo ocho detenciones y cero contactos. Se conserva la prueba original y el registro de los roces. En C5 hubo un contacto aislado en la primera serie que no se repitió. Las esperas máximas y las reservas se especifican por bloque.
- Tras las correcciones no se detecta intersección de sección con huellas de edificio en el control de linderos. Siguen existiendo proyecciones sobre parcelas catastrales. Cada `lindes.csv` identifica los puntos a contrastar con el equipo de parcelas. Los avisos no autorizan desplazar un cerramiento.
