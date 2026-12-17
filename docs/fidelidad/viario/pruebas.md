# Comprobación jugable y coste del lote A

[Volver al lote A](README.md) · [Comparador](comparacion.html) · [Maniobras y tráfico](maniobras.md) · [Cámaras](camaras.md) · [Encuentros con fincas](encuentros.md)

Pruebas del 17 de diciembre de 2026 sobre la rama local `fidelidad/viario-a`. El término «base» designa el juego normal de `38723bf`, con las mejoras gráficas ya activas. La versión de prueba añade solo la intervención de calles del lote A y su acceso desde las rutas guiadas.

## Partidas completas en navegador

Dos salidas en Alta desde **Brisa.html sin conexión** y otras dos en Eco desde la **web servida en localhost**. Chrome 159.0.8154.107 sin interfaz, GPU Apple M4 por ANGLE Metal, WebGL 2, KTX2 y DPR 1. Alta a 1280 × 720 con cuatro muestras y Eco a 844 × 390 con entrada táctil emulada. Es el mismo ordenador. El resultado no certifica el rendimiento de un móvil físico.

Se abre una sesión nueva por recorrido con los parámetros del [juego habitual](../../../src/main.js). Tras el arranque se leen los cambios del objetivo visible, se guarda una captura en cada cambio y se descarga el JSON que ofrece el juego al finalizar. Los seis tramos del coche y los quince de la ruta peatonal se siguen desde el inicio hasta la llegada, sin recolocar al jugador, pausar ni adelantar el reloj. En la ruta peatonal se activa **Correr** al inicio. La caminata a velocidad normal se ensaya aparte en la simulación.

| Informe JSON | m | s | Desvío máx. m | FPS | p95 ms | p99 ms | > 50 ms | Peor ms | Captura |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| [Alta · coche](recorridos/Alta-corte.json) | 683 | 90,41 | 0,413 | 59,9 | 19 | 20,5 | 1 | 99,8 | [Tramuntana](recorridos/Alta-corte.jpg) |
| [Alta · a pie](recorridos/Alta-centro.json) | 1793 | 294,21 | 0,166 | 60 | 19,5 | 21,75 | 2 | 90 | [Paseo y torre](recorridos/Alta-centro.jpg) |
| [Eco · coche](recorridos/Eco-corte.json) | 683 | 90,42 | 0,416 | 59,9 | 19 | 20,75 | 1 | 99,5 | [Torre Sant Vicent](recorridos/Eco-corte.jpg) |
| [Eco · a pie](recorridos/Eco-centro.json) | 1793 | 294,21 | 0,166 | 59,9 | 18,75 | 20,5 | 5 | 122,4 | [Jaume I](recorridos/Eco-centro.jpg) |

**9 de los 46 057 intervalos registrados superaron los 50 ms**. El más largo duró 122,4 ms en Gran Avinguda Jaume I (Eco, a pie). La cola y el contador de fallos de sectores marcaban cero en las lecturas al final de cada tramo. En navegador se utilizó el Levante GT con el motor clásico. La prueba independiente de las cuatro carrocerías usa Rapier.

Los FPS, percentiles y pausas se calculan con [tourMeter](../../../src/tourMeter.js), que cuenta intervalos visibles completos y agrupa los percentiles en incrementos de 0,25 ms. La tabla usa tiempo simulado. Los informes enlazados conservan además tiempo medido, tramos, sectores y cola de carga. El desvío mide distancia a la guía. Las capturas del navegador pueden contribuir a los picos. Las cuatro pasadas miden la versión de calles, ya que las rutas guiadas nuevas no existían en la base. La comparación entre versiones se realiza con cámaras equivalentes.

## Mismo encuadre antes y después

[104 parejas con parámetros, diferencia de matrices y contadores](camaras.csv) · [72 series de tiempos](fotogramas.csv) · [Protocolo de captura](camaras.md)

**Coste por vista**. Son 52 posiciones por perfil y versión. Se calcula cada variación dividiendo la mediana de A por la de la base y restando uno. Se usa el rango más próximo superior de [las métricas del motor](../../../src/graphics/diagnostics/metrics.js). Para las 52 observaciones ordenadas se toman la 26.ª en la mediana y la 50.ª en el p95 de cada columna. Las llamadas y los triángulos incluyen los pases contabilizados por el motor. La memoria suma los buffers únicos de geometría en CPU. No mide ni la VRAM total ni el consumo completo del proceso.

| Perfil | Magnitud | Mediana base | Mediana A | Variación | p95 base | p95 A |
|---|---|---:|---:|---:|---:|---:|
| Alta | Llamadas de dibujo | 421 | 429 | +1,90 % | 846 | 862 |
| Alta | Triángulos | 1 400 340 | 1 577 184 | +12,63 % | 2 123 605 | 2 241 744 |
| Alta | Geometría en MiB | 154,12 | 157,53 | +2,21 % | 163,82 | 166,92 |
| Eco | Llamadas de dibujo | 260 | 274 | +5,38 % | 603 | 605 |
| Eco | Triángulos | 891 353 | 993 650 | +11,48 % | 1 335 426 | 1 415 331 |
| Eco | Geometría en MiB | 133,44 | 136,84 | +2,55 % | 140,64 | 144,05 |

El mayor aumento relativo de triángulos está en la cámara de control **moll**, con 361 805 adicionales en Alta (+33,15 %) y 160 129 en Eco (+23,79 %). [La vista vial](comparacion.html#vial/Alta/par) muestra la misma zona desde otra posición. A la hora de juntar las dos ramas conviene volver a medir la estación y Sant Tomàs con las nuevas fincas visibles. El incremento de la mediana de memoria de geometría ronda los 3,4 MiB por perfil.

**Cadencia en reposo**. Se tomaron las cámaras constitucio, dolors-plaza, vial, tirant, jaume-eje, corte, peatonal, rotonda y torre. Cada una pasó dos veces por versión y perfil, invirtiendo el orden de cámaras y versiones en la segunda ronda. Con el sector ya cargado y la simulación detenida, se dejaron 20 fotogramas de estabilización y otros 20 tras la lectura de la imagen. Se cronometraron 90 intervalos de `requestAnimationFrame` por serie con comprobación de la cámara al final.

| Perfil | Muestras por versión | FPS base → A | Mediana ms base → A | p95 ms base → A | Máximo ms base → A |
|---|---:|---:|---:|---:|---:|
| Alta | 1 620 | 60,0 → 60,0 | 16,7 → 16,7 | 16,7 → 16,8 | 16,8 → 16,8 |
| Eco | 1 620 | 60,0 → 60,0 | 16,7 → 16,7 | 16,8 → 16,7 | 16,8 → 16,8 |

Ninguno de los 6 480 intervalos superó los 50 ms. El refresco de 60 Hz limita la comparación de cadencia. No se puede inferir el margen de GPU de las centésimas de diferencia ni trasladar la estabilidad en reposo al desplazamiento. Para valorar el aumento de trabajo conviene mirar primero los triángulos y las llamadas.

## Funcionalidad y regresiones

Desde la raíz de la copia de trabajo, con las dependencias del proyecto instaladas, se pueden repetir estas comprobaciones.

```sh
npm run check
node --test test/viario-a.test.mjs
node scripts/viario-a.mjs
node scripts/viario-a.mjs --trafico
node scripts/viario-a.mjs --guiado
npm run historias
```

| Control | Resultado |
|---|---|
| Compilación y pruebas de proyecto | **663 de 663** correctas, ninguna omitida ni cancelada. El ejecutor de pruebas tardó 160,07 s. Se generaron ambas versiones del juego. |
| [Pruebas del lote](../../../test/viario-a.test.mjs) | Nueve pruebas incluidas en las 663. Cubren borde y ejes, sentidos, fondo de saco, aparcamiento, pasos y rebajes, parcelas, obstáculos, fases y las dos rutas. |
| [Conducción con Rapier](maniobras.md) | 28 maniobras con GT, Pinar, Cala y Serra, 112 llegadas sin choque. Se incluyen ambos sentidos de Sant Tomàs y Jaume I, la entrada y salida de Joaquín Ibáñez y las dos bocas de la Corte. |
| Tráfico en modo libre | 15 ventanas de 95 s simulados, 40 vías observadas, 29 pasos completados. Sin vehículos observados a contramano ni uso de accesos locales de paso. |
| Guía con Rapier y recorrido a pie | Seis llegadas de seis, con desfases de salida para probar la espera del semáforo. Incluye la caminata completa en 577,17 s. |
| Historias | Nueve partidas con los tres sellos de La lata azul, A telón abierto y Tres tintas. Cuatro coches con y sin tráfico en el entorno habitual y GT sin tráfico en Terrazas. |
| Comparador desde disco | Chrome a 1440 × 980 y 390 × 844. Se probaron selectores, las dos presentaciones, el deslizador y la navegación en ambos anchos. En escritorio se abrió además cada una de las 36 parejas en ambos perfiles. Sin desbordamiento horizontal ni solicitudes HTTP durante la comparación local. |

### Coincidencia entre geometría y movimiento

Además de las aserciones se hicieron los siguientes barridos sobre el plano ya generado. Son controles por muestreo y no garantizan todas las trayectorias libres posibles.

- **Coches**. 392 arcos con punto medio en A, repartidos entre 66 vías conectadas. Muestreo cada 0,42 m por el carril ordinario con radio de 1,02 m en los sentidos permitidos. Cero puntos bloqueados. Los giros de la avenida y los enlaces de destino se comprobaron también por recorrido. Se verificó por separado que Pouet y la alameda no ofrecieran camino en coche al paseo.
- **Pasos**. 29 travesías barridas cada 0,05 m con radio de 0,38 m, libres y con resalte modelado menor de 0,04 m en la línea. Una sola representación de cada cruce de la base. El cruce exclusivamente ciclista de Tramuntana se distingue de la cebra próxima.
- **Peatones**. 145 itinerarios de actores con unos 6 538 m acumulados, 26 642 muestras a intervalos máximos de 0,28 m y radio de 0,31 m. Ninguna muestra bloqueada. En 24 caminos de la costa se verificó la superficie de paso con radio de 0,34 m cada 0,19 m. Sobre el recorrido guiado a pie se usó radio de 0,395 m cada 0,09 m.
- **Aparcamiento y viajes rápidos**. Los 93 coches de la capa nueva tienen emplazamiento y colisión correspondientes. Ningún solapamiento inicial con otro coche aparcado ni bloqueo de las 298 llegadas a pie de A, 172 de comercios, verificadas con radio de 0,32 m. El conjunto de pruebas comprueba los enlaces y las llegadas en coche y a pie, incluidos los 79 destinos del callejero.
- **Linderos**. Se comprobaron 195 puntos del borde exterior de acera frente a los quince portones, la holgura delante de cada cierre y el encuentro con los rebajes. Se conserva la geometría privada de la base y se dejan [los puntos de cruce](encuentros.md) para la prueba conjunta.

### Incidencias resueltas y límites del ensayo

Una primera comprobación de integración devolvió ocho fallos. El estacionamiento del Moll interfería con un acceso. Las reservas se ajustaron a las puertas y a sus aproximaciones. El cálculo de aparcamiento intervenía demasiado pronto en la generación de familias y linderos. Se trasladó al paso posterior a la obtención de los cierres. Los cambios de red exigieron reconciliar el GPS, el directorio, el callejero y sus llegadas. Se corrigieron solo los puntos afectados. Se revisó además la cota de pisada en la transición del paseo. Las ocho comprobaciones pasan en el resultado final.

En la salida norte del aparcamiento de la Corte, el Pinar rozaba la fila opuesta al iniciar el giro. Se adelantó 0,49 m el comienzo de esa curva concreta. La trayectoria recta por la Corte se conserva. La salida se repitió con los cuatro vehículos. En [la prueba de la variante Terrazas](../../../test/centre.test.mjs) se incluyeron los nuevos aparcados comunes al comparar las posiciones completas entre las dos ediciones. Se mantienen los recuentos anteriores por zona.

**Pendientes**. Las 140 vías excluidas del motor se inventariaron en planta, sin recorrer a mano cada escalera o paso interior. La observación del tráfico es finita. Dentro de las ventanas de 95 s se acreditaron 13 de las 14 reanudaciones. En el [seguimiento complementario de Jaume I](maniobras.md) se confirmó la última en verde a los 118,05 s. No se ha medido el ciclo real del cruce. Las comprobaciones de linderos y cotas usan las fincas de la base común. La prueba con la actualización del otro agente corresponde al punto de revisión conjunto.

## Identificación de las compilaciones

El HTML autónomo pasa de 16 467 216 a 16 528 440 bytes, un aumento de 61 224 bytes (+0,37 %). El comparador y sus capturas quedan en documentación. La versión web necesita sus recursos en la misma carpeta. Los dos productos se generan localmente y están excluidos de Git.

| Fichero probado | SHA-256 |
|---|---|
| Base · Brisa.html | `7c00d6d20addbbed375e93e671b571c869ec6703942189fe284dc9d6011beaba` |
| A · Brisa.html | `59ea71359d2670ea3c5cc36bc23b1aafaec21d81d4335198e6dde0577f0a58e2` |
| A · web/index.html | `15af51097284730880d035db3362c099343c1f4f09e5fd6c97f14951be91e138` |
