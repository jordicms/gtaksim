# Brisa · Plan de trabajo

El objetivo es poder reconocer Benicàssim conduciendo o caminando y mantener el juego fluido mientras se cargan los barrios. La etiqueta `v0.11.0` conserva la entrega de referencia. Los archivos HTML y la carpeta web se reconstruyen con `npm run build`.

## Iteración 4 · 14 de diciembre de 2026

Los cinco bloques del [relevo](https://github.com/jordicms/gtaksim/blob/2e09199/ROADMAP.md) tienen implementación y pruebas. **Rapier sigue limitado al viaje 0 de Mohino.** La validación en un móvil físico queda pendiente antes de ampliar su uso. El resto del juego conserva la física clásica.

Abre [Tráfico en Mohino](https://jordicms.github.io/gtaksim/index.html?vista=impactos&prueba=trafico&caso=leve) y pulsa **G** o **Ensayo**. Cambia de variante con **X**, de prueba con **Z** y muestra los límites con **H**. **0** vuelve al inicio y **R** o **Reparar** restablece el GT. [Viajes y controles](README.md) incluye enlaces a las cuatro llegadas nuevas y las referencias de calle fechadas.

| Bloque | Verificación |
|---|---|
| 1 · Tráfico | Libre, Leve y Grave dan el mismo resultado a 30, 60 y 144 Hz. Pruebas de adelantamiento, recuperación en curva, obstáculos y salida del ensayo. Los cinco ensayos originales permanecen disponibles. |
| 2 · Proximidad | En [Tramo](https://jordicms.github.io/gtaksim/index.html?vista=impactos&prueba=trafico&caso=tramo) hay cuatro conductores. Uno entra en Rapier y regresa al seguimiento de ruta. En treinta ciclos de prueba se recupera el número de cuerpos inicial. Se conservan identidad, pose en planta, velocidad y daños. |
| 3 · Rendimiento | Filas detenidas y en marcha de 5 y 16 coches, mediciones de simulación y navegador, y memoria en ida y vuelta. Comprobados teclado y entrada táctil emulada. |
| 4 · Daños y entorno | [Doble](https://jordicms.github.io/gtaksim/index.html?vista=impactos&prueba=trafico&caso=doble) registra daños en dos caras y tres piezas desprendidas. Se han probado la restauración de la malla, los restos, el mobiliario y la reacción de los peatones al tráfico. |
| 5 · Costa | Heliòpolis alcanza 1.030 m y 17 pasos. En los últimos 338 m se han revisado la parada, los cerramientos, el Bassot, el acceso a la playa y Pintor Tasio con vistas de noviembre de 2024. [Referencias y límites](README.md#referencias-de-heliòpolis). |

### Resultados del ensayo

El reloj de la prueba avanza 320 pasos de 1/60 s. Rapier realiza dos subpasos de 1/120 s. Las frecuencias de presentación de 30, 60 y 144 Hz se reproducen por software. El piloto de prueba desacelera al producirse el primer alcance.

| Variante | Velocidad relativa al contacto | Desvío lateral máximo | Resultado |
|---|---:|---:|---|
| Libre | Sin contacto | 0,014 m | El turismo mantiene 7 m/s. |
| Leve | 45 km/h | 0,52 m | Recupera el carril en 1,92 s. |
| Grave | 101 km/h | 0,82 m | El turismo se detiene y sigue siendo un obstáculo. |
| Doble | Dos contactos | — | El frontal conserva un 58 % y la trasera registra un 80 %. Se desprenden dos ópticas y la matrícula. |

La recuperación exige doce pasos consecutivos sin deslizamiento ni avería, a menos de 18 cm del carril de referencia, con el coseno del error de orientación por encima de 0,997 y la velocidad a menos de 0,6 m/s de la prevista. El daño total se limita al 100 %. Cada cara mantiene su propia deformación.

En Tramo la entrada ocurre por debajo de 18 m. La salida requiere superar 24 m, estar derecho sobre las cuatro ruedas y haber dejado de deslizar. Los coches fuera de ese radio siguen una ruta local. La prueba no activa el tráfico municipal completo en Rapier.

### Rendimiento reproducible

Equipo de prueba con Apple M4 y macOS. Se repitió `scripts/impactos.mjs` en Node 24.22.3 arm64 y con `npm run impactos` en Node 23.10.0 x64. Todas las parejas de la tabla indican **mediana / p95 en milisegundos por paso**. Se descartan dos rondas y se miden 1.920 pasos por fila. El número incluye al GT, que permanece frenado en las dos filas comparables. Los demás vehículos comienzan a 0 o 5 m/s. Cadena conserva el impacto y la separación de la referencia anterior.

| Vehículos | Ensayo | Node arm64 | Node x64 |
|---:|---|---:|---:|
| 5 | Cadena | 0,1741 / 0,2648 | 0,1546 / 0,2797 |
| 5 | Parada | 0,1476 / 0,2059 | 0,1308 / 0,2086 |
| 5 | En marcha | 0,1517 / 0,2009 | 0,1416 / 0,2335 |
| 16 | Cadena | 0,3872 / 0,4917 | 0,3353 / 0,4903 |
| 16 | Parada | 0,3115 / 0,3756 | 0,3465 / 0,5883 |
| 16 | En marcha | 0,3807 / 0,4515 | 0,6570 / 1,1195 |

En Alcance se midieron 100 km/h con los dos motores. El coche se desplazó 14,06 m y giró 82° con Rapier, frente a 17,33 m y 136° con la física clásica. La mediana de las 24 medias por ronda en Node arm64 fue 0,1479 ms por paso con Rapier y 0,0539 ms con el clásico. Los tiempos dependen de la carga del equipo. No se incluyen las descargas, el renderizado ni el cálculo de rutas en toda la ciudad.

Chrome 158.0.8127.108 arm64 sin interfaz, con ANGLE Metal en el M4 y escala 1. **Mediana / p95 en ms entre fotogramas** durante una ejecución por caso, con entre 307 y 324 intervalos. La web y el autónomo se sirvieron por HTTP local. La prueba de controles adicional abre el autónomo sin conexión.

| Escena | Alta · teclado · 1280 × 720 | Eco · táctil emulado · 844 × 390 |
|---|---:|---:|
| Leve | 16,7 / 16,8 | 16,7 / 16,7 |
| 5 parados | 16,7 / 16,8 | 16,7 / 16,7 |
| 5 en marcha | 16,7 / 16,7 | 16,7 / 16,8 |
| 16 parados | 16,7 / 16,8 | 16,7 / 16,7 |
| 16 en marcha | 16,7 / 16,8 | 16,7 / 16,8 |

Se tomó una lectura con los sectores cargados y tras solicitar la recolección de basura. Se repitió Leve en el regreso. Cada par muestra **memoria usada por JavaScript / almacenamiento de búferes en MiB**, según Chrome DevTools. Una vuelta no basta para descartar fugas a largo plazo. Las lecturas tampoco incluyen la memoria gráfica completa.

| Edición | Mohino | Desert | Vuelta a Mohino |
|---|---:|---:|---:|
| Web · Alta | 108,85 / 107,26 | 118,98 / 105,28 | 109,14 / 107,33 |
| Autónoma · Eco | 100,70 / 102,01 | 107,48 / 101,78 | 101,14 / 102,04 |

En `npm run measure`, la geometría única y las instancias de Els Terrers ocupan 87,77 MiB tanto antes como después de la ruta. Se midieron 82,71 MiB en Mohino, 80,60 en el Bassot, 80,58 en Pintor Tasio y 80,03 en el Desert. Estas cifras se obtienen en Node y excluyen las texturas.

### Repetir y publicar

Desde la raíz del repositorio que contiene `package.json`, usa Node 22 o superior. La carpeta se llama `juego/` en el espacio de trabajo original.

```sh
npm ci
npm run pages
npm run impactos
npm run measure
node scripts/serve.mjs
```

En otra terminal, con Chrome instalado, ejecuta `npm run recorrido` y `npm run navegador`. La [web local](http://127.0.0.1:5198/?vista=impactos&prueba=trafico&fps) y el [autónomo](http://127.0.0.1:5198/autonomo?vista=impactos&prueba=trafico&fps) se regeneran con `npm run build`. En Apple Silicon usa Node arm64 para las pruebas de Chrome.

Para integrar, conserva los cambios locales, trabaja en una rama desde `origin/main` y sube a `main` el código y las pruebas. [Pages](.github/workflows/pages.yml) comprueba el proyecto en Node 22 y despliega solo `dist/`. Comprueba la ejecución en [Actions](https://github.com/jordicms/gtaksim/actions) y el ensayo en la URL publicada. Reserva las etiquetas para entregas.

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

La base municipal es cartográfica. Persisten fachadas generadas, cotas aproximadas, mobiliario sin colisión y zonas sin contraste visual. En Heliòpolis se han trabajado unos 1.030 m hasta Pintor Tasio. Siguen pendientes los tramos restantes hacia la Ratlla y la revisión individual de fincas. Las vistas de Sant Tomàs y las villas son reconstrucciones parciales. El historial y las fuentes se detallan en el README.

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

- Física y costa, iteración 4. Comprobados los cinco bloques del relevo con 104 pruebas y 442 archivos de sectores. Chrome reprodujo las cuatro vistas nuevas en Alta y Eco, el doble alcance, el ciclo de proximidad y la reparación. En el HTML autónomo se comprobó también la vista táctil vertical a 320 × 640. La llegada a pie deja el GT en la banda de aparcamiento y la cebra libre. Las medidas y referencias de esta iteración figuran al principio del documento. Pendiente el móvil físico.
