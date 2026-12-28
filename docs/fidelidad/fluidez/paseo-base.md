# Fluidez del paseo libre

## Qué probar

Abrir la misma compilación dos veces. En la primera, dejar que se vea el vuelo. En la segunda, usar `?diagnostico=1` para entrar directamente en la calle. Probar también `?perfil=auto&diagnostico=1`. Se mantiene el inicio habitual en Eco en el teléfono y Alta en el ordenador.

1. Salir en bici en Sant Tomàs, girar media vuelta y mirar las aceras, los rótulos y las plantas bajas. Probar una misión y un enlace directo a otra zona.
2. Recorrer Castelló, hacer una parada y volver en sentido contrario. Separar las pausas de más de 50 y 100 ms durante la marcha de las que quedan detrás del velo de viaje. Anotar cuándo aparecen montajes urgentes y cuándo falla el trabajador.
3. Viajar por Sant Tomàs, Torreón, Gran Avinguda 217 y Voramar. Al volver, comprobar que cada escaparate se ve una sola vez. Comparar varias vueltas tras dejar acabar el montaje.
4. En móvil, repetir con ahorro de batería y con la página al 75 % y al 100 %. Tras un tramo lento observar la recuperación de nitidez. Probar también Original y Nítida.
5. En ordenador, comparar Alta y Automático en ventana y pantalla completa. El tamaño real de la escena aparece en Ajustes al activar Automático. Revisar barandillas, letras y hojas con la cámara quieta y al girar.
6. Con el diagnóstico, comprobar en vertical y horizontal que se pueden tocar la pausa, Viajes y la misión. El contador debe dejar sitio a las tres ayudas de la bici. En un teléfono estrecho muestra las imágenes por segundo y el tiempo del juego en dos líneas.

## Cómo funciona

El juego puede proporcionar a `simulation` una función de colocación. El paseo libre elige el centro directamente. Se conserva el comienzo de misión por defecto para los demás consumidores. La bajada de la cámara mantiene la preparación de calles y suelo alrededor de la bici. En el primer cuadro se garantiza la cota del entorno y un mínimo de 60 m de detalle de pavimento en móvil y 80 m en ordenador. El resto se completa en turnos.

Los sectores, la preparación de programas, las fachadas, las tiendas y las calles comparten tiempo de procesador. Los trabajos visibles se reparten un turno de cada dos. Los otros turnos van a las tareas restantes. Si solo hay un grupo trabajando, tiene todos los turnos. Una urgencia puede adelantarse y consume parte del mismo tiempo. Un paso largo de un generador todavía puede sobrepasar el límite.

El índice de edificios conserva la identidad de cada lista de parcelas. Al retirar un sector se descartan sus registros incompletos y se sueltan las referencias a las mallas retiradas. Al regresar se reconstruye la geometría, pero el acabado solo registra las listas que le falten. El contador de recetas creadas y la memoria retenida miden cosas diferentes.

En Automático de ordenador, dos periodos lentos de cuatro segundos permiten aligerar Alta. A 30 Hz estables se mantiene la calidad. Si queda margen de CPU y el lienzo supera 2,64 millones de píxeles, se prueba a bajar la resolución antes de quitar efectos. El límite de prueba es el mayor entre 2,4 millones y el 62,5 % del área actual. Si el intervalo medio no mejora al menos un 6 %, vuelven los píxeles y se espera dos minutos para repetir esa prueba. La recuperación de calidad exige varios periodos buenos. Estos umbrales son hipótesis para contrastar en equipos reales.

La web distingue los paquetes imprescindibles de las decoraciones opcionales. Un 404 o 410 al pedir un paquete imprescindible ofrece recargar enseguida. Los fallos transitorios tienen dos reintentos, con esperas de 0,5 y 1,5 segundos, y un plazo de un minuto por paquete. Si falta el trazado se puede calcular en el dispositivo.

## Lectura del diagnóstico

El informe separa los intervalos visibles de los viajes con velo. El JSON añade `visibles`, `respuesta` y `dibujoGpu` a cada muestra. Los percentiles de cadencia usan hasta 900 intervalos visibles. Las órdenes de movimiento se miden desde el primer evento pendiente hasta el envío del cuadro que lee los mandos. Se guardan hasta 120 observaciones, sin las teclas ni los puntos de contacto. Queda fuera el tiempo hasta que el panel muestra la imagen.

El JSON identifica la compilación en `session.version`. En `session.pausas` se conservan los doce últimos intervalos de más de 50 ms y, aparte, el peor que se vio sin el velo. Cada entrada incluye el cuadro anterior y el posterior si se llegaron a medir sin interrupción. Se indica el sitio dentro del juego, el rumbo de la cámara en grados, el número de solicitudes en cola y los turnos de montaje con su plazo, duración y urgencia. Estos turnos ya están incluidos en el reparto del tiempo. Que una pausa coincida con una tarea no demuestra por sí solo que sea su causa.

Para comprobar un tirón, abrir el contador y buscar «Peor parón visible». Si el tiempo de montaje se pasa del asignado, contrastar esa misma calle en el sentido opuesto y con la cola vacía. Si casi todo figura como espera, comparar resolución y GPU con la misma cámara y el mismo perfil. El botón Descargar JSON conserva también los cuadros vecinos.

Cuando WebGL ofrece un reloj de GPU, se toma como máximo una muestra cada medio segundo con una única consulta pendiente. Se recogen hasta 60 lecturas después de cada cambio de perfil o tamaño. Si no hay lecturas válidas, el campo queda vacío. La espera entre cuadros también incluye tiempo de pantalla, navegador y sistema.

Las secuencias de tiempos impuestos sirven para comprobar las decisiones del regulador. Para comparar FPS y tirones hay que usar la misma versión, cámara, trayecto y dispositivo, con el equipo libre, y contrastar el resultado con una prueba de duración en teléfonos físicos.
