# Brisa · Plan de trabajo

El objetivo es poder reconocer Benicàssim conduciendo o caminando y mantener el juego fluido mientras se cargan los barrios. La etiqueta `v0.11.0` conserva la entrega de referencia. Los archivos HTML y la carpeta web se reconstruyen con `npm run build`.

## Cómo retomar el desarrollo

1. Comprueba `git status -sb` y los últimos commits. Respeta las modificaciones sin confirmar. Trabaja en una rama temática desde `main`.
2. Elige un tramo o una mejora comprobable. Apunta las vistas de referencia, el encuadre, la hora y los límites de la reconstrucción. Distingue la posición cartográfica de las dimensiones inferidas.
3. Ejecuta `npm run check` y `npm run measure`. Revisa la versión autónoma y el servidor local con `?fps`. Prueba Alta y Eco. Compara los mismos encuadres con la misma hora y revisa errores de WebGL.
4. Registra aquí el resultado y lo que falte. Haz un commit por cambio independiente. Integra en `main` al completar las pruebas. Reserva las etiquetas para entregas. Conserva los cambios en local hasta que se decida el remoto.

## Objetivos por área

| Área | Criterio para darla por terminada |
|---|---|
| 1. Repositorio | Compilar desde una copia limpia, conservar el historial y excluir los resultados regenerables. |
| 2. Materiales y luz | Revisar sombras, asfalto, reflejos, niebla, arena y agua de día, al atardecer y de noche en varias cámaras. |
| 3. Vegetación | Mantener la silueta de los árboles al cambiar de distancia, variar especies y eliminar solapes con calzada y fachadas. |
| 4. Costa | Revisar cada tramo desde Voramar a la Ratlla. Situar aceras, carriles bici, playas, pasos, cerramientos y accesos con referencias fechadas. |
| 5. Casco urbano | Revisar fachadas, plazas, números de plantas y usos de planta baja. Recorrer Sant Tomàs, Bayer, Santa Àgueda y estación. |
| 6. Interior | Comprobar pendientes, desmontes y conexiones en Montornés, la Parreta, el Refugi, el Desert y el Bartolo. |
| 7. Tráfico y personas | Probar prioridades, cruces, giros, peatones y bloqueos en recorridos repetibles. |
| 8. Conducción | Ajustar giro, adherencia, frenada y colisiones en llano y en pendiente. Probar teclado y táctil. |
| 9. Jugabilidad | Validar misiones completas, interacción con personajes, accesos e interiores seleccionados. |
| 10. Rendimiento | Medir tiempos de fotograma y memoria en rutas largas. Comparar vueltas, calidad alta y Eco en equipos identificados. |

## Cobertura pendiente

La base municipal es cartográfica. Persisten fachadas generadas, cotas aproximadas, mobiliario sin colisión y zonas sin contraste visual. En Heliòpolis se han trabajado unos 400 m. Las vistas de Sant Tomàs y las villas son reconstrucciones parciales. El historial y las fuentes se detallan en el README.

## Registro

- Base importada y comprobada. El HTML del primer commit coincide byte a byte con la entrega 0.11 y pasan 48 pruebas. Las versiones antiguas permanecen fuera del repositorio.
- Entorno de montaña. Incorporados pinos, frutales y matorral con geometría compartida, detalle de laderas por pendiente y altura y bruma ajustada. Verificados nueve encuadres con cámara y hora fijas, el viaje de Els Terrers al Desert y la conducción tras el cambio. Pasan 51 pruebas.
- En la ruta de `npm run measure`, los búferes de geometría del Desert pasan de 110,72 a 78,18 MiB y los del Bartolo de 115,49 a 78,28 MiB. En Els Terrers se obtienen 86,90 MiB tanto en la ida como en la vuelta. La medición excluye texturas y otros costes de GPU. Queda por medir el tiempo de fotograma en equipos distintos.
- La vegetación es una aproximación procedural. Las siluetas de planos cruzados se distinguen a corta distancia y faltan transiciones entre algunos suelos. La carretera y las laderas requieren revisión de pendientes.

## Siguiente tramo

Revisar el encuentro entre calzada, arcén y terreno en la carretera del Desert. Partir de M → 21 a las 10:25 y recorrer las primeras curvas en los dos sentidos. Localizar y corregir huecos, cambios bruscos de pendiente y cortes rectos entre materiales. Comprobar la altura de las ruedas respecto a la superficie, capturar el antes y el después y repetir en Eco. Después, volver a la costa y ampliar el tramo revisado de Heliòpolis con referencias de calle. Documentar las zonas sin evidencia suficiente.
