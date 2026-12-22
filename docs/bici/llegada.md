# La llegada desde el aire

Mientras se carga el juego, la cámara llega a Benicàssim desde el mar, baja hacia el centro y acaba en los ojos de quien va en la bici, en Carrer Sant Tomàs.

| | |
| --- | --- |
| ![El vuelo desde el mar](llegada-1-mar.jpg) | ![Llegada al centro, todavía con la ciudad ligera](llegada-2-centro.jpg) |
| ![El juego ya cargado, desde la misma cámara](llegada-3-relevo.jpg) | ![Final de la bajada, detrás del ciclista](llegada-4-calle.jpg) |

## Qué se ve

1. **La portada**, como hasta ahora.
2. **El vuelo.** Aparece sobre la portada en cuanto hay 320 KB de datos ligeros. La cámara avanza según lo que ya ha cargado.
3. **El relevo.** Con la calle lista, la imagen ligera se funde con la del juego desde la misma posición.
4. **La bajada**, de 2,4 s, hasta el manillar.

Desde que la calle está lista, una tecla, un toque o un botón del mando saltan a la bici. Si se pulsa antes, durante la carga, se entra sin bajada.

## Cuándo no aparece

- En los enlaces a otro sitio, misión, interior, ruta o prueba.
- Con el ajuste del sistema de reducir movimiento o el ahorro de datos.
- En aparatos con menos de 3 GB de memoria, si el navegador lo indica.
- Sin WebGL 2 o sin dibujo en segundo plano (`OffscreenCanvas`).
- En navegadores automáticos, salvo con `?llegada=1`.
- Con `?llegada=0`.

En esos casos queda la portada de siempre. También queda si faltan los datos ligeros o falla el dibujo. Si falla el juego, el vuelo se retira y sale el mensaje con «Volver a intentar».

## Cómo está hecho

El vuelo se dibuja en un proceso aparte del navegador, con su propio WebGL 2 y sin Three.js. La página pasa varios segundos ocupada construyendo la ciudad. Si el vuelo se dibujara en ella, se quedaría parado.

El vuelo y el juego comparten la tarjeta gráfica. Por eso, mientras se construye la ciudad, el vuelo va a 30 imágenes por segundo y a un máximo de 600.000 píxeles (400.000 en móvil). En el relevo vuelve al ritmo y la resolución completos. Sin este límite, el juego tardaba cerca de 1 s más en escritorio.

| Archivo | Qué hace |
| --- | --- |
| `src/llegada/ruta.js` | Recorrido, avance según la carga y bajada |
| `src/llegada/portada.js` | Decide si se muestra y coloca el vuelo sobre la portada |
| `src/llegada/trabajador.js` | Dibuja en segundo plano |
| `src/llegada/escena.js` | Relieve, edificios, árboles, mar y cielo |
| `src/llegada/paquete.js`, `marco.js` | Formato de los datos ligeros |
| `src/llegada/bajada.js` | Relevo y bajada dentro del juego |
| `scripts/llegada.mjs` | Prepara los datos en cada compilación |
| `scripts/llegada-suelo.mjs` | Pinta las dos imágenes del suelo |

Los datos ligeros llevan el relieve, 5.535 edificios como cajas, los árboles y dos imágenes del suelo. En la web van en `llegada.gz` y el modo sin conexión también los guarda. `Brisa.html` los lleva dentro.

## Por qué no se ha partido la página

El `index.html` ocupa 11 MB en disco, pero GitHub Pages ya lo envía comprimido: se descargan 5,6 MB. Separar los datos pesados ahorraría cerca del 14 %.

La mayor parte de la espera no es descarga. Con 100 Mb/s, la página está completa en 0,6 s y el juego tarda unos 6,5 s más en construir la ciudad. Partir el archivo no adelantaría ese momento, y complicaría la copia autónoma y el modo sin conexión. Se han separado solo los datos que hacen falta para ver algo enseguida.

## Medidas

Mediana de vueltas alternas entre la versión con bici sin llegada («antes») y la misma con llegada: siete en escritorio y cinco en móvil. Escritorio: 1280 × 720 y 100 Mb/s. Móvil: pantalla de 390 × 844, 20 Mb/s y procesador a la mitad. Todo en un Mac con M4, sin nada guardado de visitas anteriores.

| | Escritorio, antes | Escritorio, con llegada | Móvil, antes | Móvil, con llegada |
| --- | --- | --- | --- | --- |
| Portada | 0,13 s | 0,14 s | 0,22 s | 0,16 s |
| Benicàssim en 3D | 7,10 s | **0,27 s** | 14,18 s | **0,65 s** |
| Se puede jugar | 7,10 s | 7,17 s | 14,18 s | 14,51 s |
| En la bici, si no se pulsa nada | 7,10 s | 10,01 s | 14,18 s | 17,53 s |
| Descargado hasta poder jugar | 6,91 MB | 7,23 MB | 6,79 MB | 7,08 MB |
| Memoria de JavaScript, ya jugando | 176 MB | 176 MB | 160 MB | 160 MB |
| Pico de memoria del navegador | 2.239 MB | 2.319 MB | 2.140 MB | 2.195 MB |

- **Lo que cambia es la espera:** la ciudad se ve casi desde el principio. Poder jugar no llega antes.
- **En móvil tarda 0,3 s más.** Casi la mitad es la descarga de los datos ligeros.
- **Si no se pulsa nada**, el relevo y la bajada añaden unos 3 s. Una tecla o un toque los evitan.
- El pico de memoria sube unos 80 MB en escritorio y 55 MB en móvil. Incluye todos los procesos del navegador.

Se repite con `node scripts/llegada-medir.mjs escritorio|movil <vueltas> <carpeta>?<consulta> …`.

## Comprobaciones

`node scripts/llegada-pagina.mjs` prueba en el navegador, uno a uno: llegada completa, salto con tecla, pulsación antes de tiempo, toque en vertical y apaisado, enlaces directos y movimiento reducido, datos ligeros ausentes, error de carga, `Brisa.html` sin servidor y web sin conexión.

`test/llegada.test.mjs` comprueba además que ni el vuelo ni la bajada atraviesan edificios.

## Pendiente

- Verla en un teléfono real, sobre todo en iPhone. Si su navegador no admite el dibujo en segundo plano, saldrá la portada.
- El tiempo hasta poder jugar sigue dependiendo de lo que tarda en construirse la ciudad. La llegada lo hace más llevadero, no más corto.
