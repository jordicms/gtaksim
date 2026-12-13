# Brisa · Plan de trabajo

El objetivo es poder reconocer Benicàssim conduciendo o caminando y mantener el juego fluido mientras se cargan los barrios. La etiqueta `v0.11.0` conserva la entrega de referencia. Los archivos HTML y la carpeta web se reconstruyen con `npm run build`.

## Cómo retomar el desarrollo

1. Comprueba `git status -sb` y los últimos commits. Respeta las modificaciones sin confirmar. Trabaja en una rama temática desde `main`.
2. Elige un tramo o una mejora comprobable. Apunta las vistas de referencia, el encuadre, la hora y los límites de la reconstrucción. Distingue la posición cartográfica de las dimensiones inferidas.
3. Ejecuta `npm run check` y `npm run measure`. Revisa la versión autónoma y el servidor local con `?fps`. Prueba Alta y Eco. Compara los mismos encuadres con la misma hora y revisa errores de WebGL.
4. Registra aquí el resultado y lo que falte. Haz un commit por cambio independiente. Integra en `main` al completar las pruebas. Reserva las etiquetas para entregas. El remoto es jordicms/gtaksim. El flujo de Pages compila y publica tras integrar en main. Verifica el resultado en Actions.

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

La base municipal es cartográfica. Persisten fachadas generadas, cotas aproximadas, mobiliario sin colisión y zonas sin contraste visual. En Heliòpolis se han trabajado 692 m. Las vistas de Sant Tomàs y las villas son reconstrucciones parciales. El historial y las fuentes se detallan en el README.

## Registro

- Base importada y comprobada. El HTML del primer commit coincide byte a byte con la entrega 0.11 y pasan 48 pruebas. Las versiones antiguas permanecen fuera del repositorio.
- Entorno de montaña. Incorporados pinos, frutales y matorral con geometría compartida, detalle de laderas por pendiente y altura y bruma ajustada. Verificados nueve encuadres con cámara y hora fijas, el viaje de Els Terrers al Desert y la conducción tras el cambio. Pasan 51 pruebas.
- En la ruta de `npm run measure`, los búferes de geometría del Desert pasan de 110,72 a 78,18 MiB y los del Bartolo de 115,49 a 78,28 MiB. En Els Terrers se obtienen 86,90 MiB tanto en la ida como en la vuelta. La medición excluye texturas y otros costes de GPU. Queda por medir el tiempo de fotograma en equipos distintos.
- La vegetación es una aproximación procedural. Las siluetas de planos cruzados se distinguen a corta distancia y faltan transiciones entre algunos suelos. La carretera y las laderas requieren revisión de pendientes.
- Carretera del Desert. Integrados 12,19 km de trazado en 13 tramos. Se han revisado ambos sentidos, el acceso lateral, la vista elevada, el perfil del coche, la noche y Eco. El HTML autónomo ha cargado 42 sectores sin fallos en el destino 21.
- Pasan 54 pruebas. Las 4.064 secciones tienen cinco muestras de separación del terreno cada una. En los 4.062 puntos interiores recorridos en ambos sentidos, los apoyos teóricos de las ruedas quedan a menos de 5 mm de la superficie calculada. El resultado depende del perfil estimado y no valida la altimetría real.
- La geometría del Desert ocupa 79,08 MiB en la ruta de medición, frente a los 78,18 MiB anteriores. Els Terrers se mantiene en 86,82 MiB al principio y al volver. Quedan por contrastar el peralte, los accesos, la pintura y las balizas con imágenes de calle.
- Viajes. Nueve vistas con J, teclas 1 a 9, navegación B y N, 25 destinos y selección libre con GPS. Probada la reapertura del enlace de Carrer de Severo Ochoa.
- Tráfico. Contacto inelástico con masas estimadas, sin inversión automática de marcha. Prueba de alcance durante 120 pasos con acelerador y un solo impacto en Mohino.
- Heliòpolis. Ampliación hasta la coordenada local Z 3391,6. Referencia de Street View del cruce de Mohino de noviembre de 2024. Quedan por contrastar las fincas adyacentes. 62 pruebas superadas y 442 archivos de sectores verificados. En la ruta de medición se registran 82,76 MiB de geometría en Heliòpolis y 87,23 MiB en Els Terrers tanto al salir como al regresar.
- Impactos. Nueva prueba repetible en Mohino con la tecla 0. Se han comprobado el giro descentrado, los contactos en cadena, el desplazamiento del obstáculo de un vehículo aparcado en Ferrandis y la reparación. El daño de la carrocería representa la zona del golpe más fuerte. Falta modelar la rotura de piezas de los coches y las colisiones con más elementos fijos.
- Mobiliario, peatones y conducción. Bancos rompibles, papeleras, motos y bolardos abatibles, esquiva y recuperación peatonal. Menor resistencia en terreno abierto y arena. 70 pruebas y 442 sectores verificados. Comprobados el viaje 0 en alta y Eco y el reinicio con R. En la medición de geometría, Els Terrers registra 87,27 MiB en ida y vuelta.

- Física, iteración 1. Rapier 3D 0.21.0 bajo demanda en el viaje 0. Se comparan dos coches y los cerramientos de Mohino con el motor clásico. Ensayo automático G, cambio X y depuración H. En el ensayo a 60 pasos por segundo se observaron 13,00 m y 106° con Rapier frente a 17,33 m y 136° con el clásico. Ambos resultados coinciden con la comprobación visual en navegador. Se ha probado la versión autónoma en Eco. Pasan 76 pruebas y se verifican 442 sectores.
- Rendimiento. En la última tanda local de 24 rondas por motor, la mediana del coste por paso fue 0,272 ms con Rapier y 0,128 ms con el clásico. El tiempo varía con la carga del equipo. No extrapolar a tráfico denso ni a móviles.

- Física, iteración 2. El viaje 0 permite elegir Alcance, Cadena y Vuelco. Se simulan gravedad, suspensión de cuatro apoyos, desniveles y giro de la carrocería. Los coches en reposo pueden dormir y despertar por impacto. En la cadena se dañaron los cuatro vehículos de la fila. La rampa temporal produjo 3,9 m de altura y 156° de inclinación máxima. Se comprobaron la versión web en alta y la autónoma en Eco. Pasan 80 pruebas y se verificaron 442 sectores.
- Rendimiento de la iteración 2. En la tanda local de Rapier con 5 y 16 vehículos, las medianas fueron 0,44 y 1,03 ms por paso y los percentiles 95 fueron 1,37 y 2,78 ms. Las cifras corresponden a una fila inicialmente detenida. Falta medir vehículos en circulación y dispositivos móviles.

- Física, iteración 3. El Levante GT en Mohino aplica fuerzas en las cuatro huellas de contacto. Incorpora reparto de carga dinámico, freno de mano, marcas de derrape y dos ensayos sin tráfico. Desde 72 km/h se detiene en 16,3 m y 1,6 s. En el giro de prueba alcanza 26° y 3,3 m de derrape con bloqueo trasero, frente a 6° y 0 m sin bloqueo. Se reproducen las mismas mediciones a 30, 60 y 144 Hz. Revisados ambos ensayos en el navegador.
- La tanda local de Rapier con 5 y 16 coches registra medianas de 0,15 y 0,38 ms por paso y percentiles 95 de 0,26 y 0,83 ms. La fila parte detenida y los resultados dependen del equipo. No incluyen renderizado ni carga de sectores.

## Siguiente iteración

Probar Rapier con tráfico en movimiento en un tramo acotado. Medir tiempos de simulación, comprobar el retorno al carril tras un alcance y evitar saltos de posición al activar o retirar cuerpos cerca del jugador. Verificar los controles en un móvil físico antes de extender Rapier al mapa. Mantener el modo clásico para comparar.

## Siguiente tramo

Avanzar desde el final de la sección de Mohino hacia el Bassot y Pintor Tasio. Contrastar el acceso al paseo, la parada de autobús y los cerramientos con imágenes fechadas. Revisar adelantamientos, recuperaciones en curvas y daños de varios impactos en caras distintas.
