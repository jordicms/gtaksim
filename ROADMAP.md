# Brisa · Plan de trabajo

El objetivo es poder reconocer Benicàssim conduciendo o caminando y mantener el juego fluido mientras se cargan los barrios. La etiqueta `v0.11.0` conserva la entrega de referencia. Los archivos HTML y la carpeta web se reconstruyen con `npm run build`.

## Relevo · 14 de diciembre de 2026

**Empieza por la iteración 4.** Reproduce en Mohino un alcance entre dos coches en movimiento. El GT debe poder desviar al otro coche. Tras un golpe leve, el conductor debe recuperar el carril si está libre. Tras un golpe grave, el coche averiado debe permanecer como obstáculo. Mantén el experimento en el viaje **0** hasta medirlo.

### Punto de partida verificado

- El código publicado es [`1ef931a`](https://github.com/jordicms/gtaksim/commit/1ef931a3dae49eee1e507fc28fb79b19147138ed) en [`main`](https://github.com/jordicms/gtaksim/tree/main). La [publicación en Pages](https://github.com/jordicms/gtaksim/actions/runs/49176789327) pasó 85 pruebas y verificó 442 sectores. Este relevo solo modifica el plan. Si hay cambios posteriores, revisa la diferencia con esa referencia antes de empezar.
- En este espacio de trabajo el repositorio está en **`juego/`**. Desde un clon, usa la raíz que contiene `package.json`, `src/` y `test/`. Las copias HTML anteriores quedan fuera del flujo de desarrollo. Genera las dos ediciones desde el código fuente.
- Rapier 0.21.0 se carga bajo demanda en el viaje **0**. El resto de Benicàssim usa la física clásica. En el laboratorio los vehículos de Alcance y Cadena parten parados. Vuelco, Frenada y Derrape se ejecutan sin tráfico. El ensayo de tráfico en movimiento aún no existe.
- Abre [Alcance](https://jordicms.github.io/gtaksim/index.html?vista=impactos), [Frenada](https://jordicms.github.io/gtaksim/index.html?vista=impactos&prueba=frenada) o [Derrape](https://jordicms.github.io/gtaksim/index.html?vista=impactos&prueba=derrape). **G** ejecuta, **Z** cambia de ensayo, **H** muestra colisionadores, **0** reinicia y **R** sale y repara. **X** alterna el motor en Alcance y Cadena o el bloqueo trasero en Derrape. **Espacio** frena y **Mayús** acciona el freno de mano con Rapier.
- Referencias de la iteración 3 en el juego. Frenada desde 72 km/h en 16,3 m y 1,6 s. Derrape con bloqueo de 26° y 3,3 m, frente a 6° y 0 m sin bloqueo. El umbral para contar distancia de derrape es de 8°. Los tiempos de simulación del registro se midieron con filas inicialmente detenidas.

### Cinco bloques en orden de trabajo

| Prioridad | Trabajo pendiente | Criterio de cierre |
|---|---|---|
| 1 · Tráfico en Mohino | Añadir el ensayo de la iteración 4 descrito abajo. | Reproducir circulación libre, alcance leve y avería a 30, 60 y 144 Hz. |
| 2 · Activación por proximidad | Pasar vehículos entre el seguimiento de rutas y Rapier al acercarse y alejarse del GT. Empezar por un solo tramo. | Conservar posición, orientación, velocidad, daño e identidad sin duplicar coches. Repetir entradas y salidas y comprobar que el número de cuerpos vuelve al inicial. |
| 3 · Rendimiento y móvil | Comparar 5 y 16 vehículos en movimiento con los ensayos de coches parados. Probar Alta y Eco, teclado y táctil. | Registrar equipo, mediana y p95 por paso, tiempos de fotograma y memoria en ida y vuelta. Documentar la prueba en móvil físico o marcarla pendiente antes de decidir la extensión a otras zonas. |
| 4 · Daños y entorno | Acumular impactos en caras distintas, modelar piezas desprendibles y revisar la respuesta de mobiliario y peatones. | Dos impactos sucesivos dejan efectos distinguibles. Reparar y cambiar de zona limpia restos y colisiones residuales. |
| 5 · Costa reconocible | Continuar desde Mohino hacia el Bassot y Pintor Tasio. | Comparar vistas repetibles con referencias fechadas. Documentar qué se ha contrastado y qué sigue siendo aproximado. |

### Iteración 4 · Guía de implementación

1. **Empieza por una prueba que falle.** Añade en [test/rapier.test.mjs](test/rapier.test.mjs) un caso con un coche que circule delante del GT en el mismo sentido. Fija posición, velocidad, carril y mandos. Comprueba primero que avanza sin contacto y no se duerme. Usa el ensayo actual de Alcance como control.
2. **Aísla el escenario.** En [src/lab.js](src/lab.js) incorpora `trafico` a `scenario`, `inputs` y `sample`. Conecta [src/labUI.js](src/labUI.js), [src/page.html](src/page.html) y [src/style.css](src/style.css). El enlace previsto es `?vista=impactos&prueba=trafico`. Conserva la carga diferida y la salida a Alcance clásico si Rapier falla.
3. **Da el control del movimiento a un solo sistema.** En [src/sim.js](src/sim.js), `population` omite los coches de ensayo mientras existe `lab.engine` y `simulate` omite los contactos clásicos. En [src/rapier.js](src/rapier.js), `createTrial` crea los cuerpos una vez, `traction` frena los secundarios hasta dormirlos y `update` copia su estado al juego. Asignar solo `v.v` no pone en marcha el cuerpo. Inicializa su velocidad física y separa el control de los coches que circulan del de los estacionados.
4. **Deja que el golpe cambie la trayectoria.** Usa la ruta para calcular dirección y velocidad deseadas. Limita la corrección durante el deslizamiento. Recupera el carril progresivamente cuando haya espacio y el estado del coche lo permita. Consulta [src/contact.js](src/contact.js) para conservar el significado de `waiting`, `damage` y `slide`. Mide la velocidad relativa al contacto, el desplazamiento lateral máximo y el tiempo de recuperación.
5. **Comprueba el ciclo completo.** El laboratorio termina al bajar del GT, al superar 100 m desde la salida o al separarse más de 12 m del eje. Ajusta la maniobra para que termine dentro del tramo. Prueba reinicio, rescate, viaje rápido, fallo de carga y descarga tardía. Al salir deben desaparecer los cuerpos temporales y volver el tráfico habitual.

**Entrega mínima del bloque 1.** Una prueba sin impacto, otra descentrada con recuperación y otra con inmovilización. Compara los resultados a las tres frecuencias de presentación manteniendo los 60 pasos de simulación por segundo. Comprueba que no hay teletransporte, inversión artificial de marcha ni doble aplicación de daño. Conserva los cinco ensayos actuales. Deja la activación general por proximidad para el bloque 2.

### Cómo ejecutar y entregar

Desde la raíz del repositorio, revisa primero el estado y conserva cualquier trabajo local. Con el árbol limpio, crea una rama temática desde `origin/main`. El flujo de Pages usa Node 22.

```sh
git status -sb
git fetch origin
git log -5 --oneline origin/main
git switch -c mejora/trafico-mohino origin/main
npm ci
node --test test/rapier.test.mjs test/contact.test.mjs test/impact.test.mjs
npm run pages
npm run impactos
npm run measure
node scripts/serve.mjs
```

- En el relevo pasaron las 28 pruebas de la selección anterior. `npm run pages` compila, lanza la batería completa y prepara `dist/`. [scripts/impactos.mjs](scripts/impactos.mjs) mide simulación en Node. Añade la variante en movimiento conservando la referencia estática. `npm run measure` mide geometría y descarga de sectores. Para evaluar fluidez, mide también en navegador.
- Abre [web local](http://127.0.0.1:5198/?vista=impactos&fps) y [autónomo local](http://127.0.0.1:5198/autonomo?vista=impactos&fps). Tras editar, recompila con `npm run build` y recarga. Verifica los modos Alta y Eco y revisa errores de WebGL.
- Actualiza el registro con pruebas, resultados y límites. Sube el código fuente y los tests a `main` tras integrar la rama. El [flujo de Pages](.github/workflows/pages.yml) publica `dist/` automáticamente. Comprueba Actions y el ensayo en la URL pública. Reserva las etiquetas para entregas.

## Próximo tramo de costa

Avanzar desde el final de la sección de Mohino hacia el Bassot y Pintor Tasio. Contrastar el acceso al paseo, la parada de autobús y los cerramientos con imágenes fechadas. Revisar adelantamientos, recuperaciones en curvas y daños de varios impactos en caras distintas.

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
