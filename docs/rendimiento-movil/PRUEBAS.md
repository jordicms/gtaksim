# Cómo reproducir y recoger el fallo

## Desde el móvil

Hace falta abrir **esta rama** en Safari o Chrome. La versión pública no incluye estos cambios. En la web de prueba, abre Pausa → Ajustes → **Activar diagnóstico**. Ese botón inicia una navegación deliberada. También funciona añadir `?diagnostico=1` al enlace de esta versión. En la edición autónoma `Brisa-Diagnostico.html` ya está activo. La previsualización de archivos de iOS puede no ejecutar la aplicación. Para iPhone y para probar la instalación conviene servir la carpeta `web/` desde un origen HTTPS de pruebas autorizado.

1. Juega como cuando se producía el fallo. Deja una sola pestaña del juego abierta. La pastilla de FPS indica que se está registrando.
2. Si se reinicia, toca la pastilla y revisa **Sesión anterior**. En una PWA reabierta desde el icono puede hacer falta activar otra vez el diagnóstico. Mantén el mismo navegador, origen y modo de instalación. Evita borrar datos o pasar a navegación privada.
3. Pulsa **Compartir** para guardar el JSON en Archivos o **Descargar JSON**. No requiere conectar el teléfono. El juego no envía los registros. Incluyen fechas, navegador, posición en el juego, métricas y errores. Anota también modelo, versión del sistema, modo de ahorro, orientación y qué hacías justo antes.
4. Si necesitas volver al lugar, abre Pausa → Ajustes → **Recuperar el paseo anterior**. Se ofrece en móvil si hay un paseo libre válido de menos de 24 horas. Se recuperan posición, orientación, hora y cámara con el coche del garaje parado. Si el punto ya no es transitable se usa la carretera válida próxima. Misiones, daños, coches prestados, interiores, vuelo, carreras y escenas especiales no se reanudan.
5. Para medir carga sostenida, toca los FPS → **Pruebas automáticas** → **Breve**, **33 min** o **63 min**. La prueba inicia un paseo nuevo, fuerza el perfil táctil y no escribe el punto de recuperación. Deja la pestaña visible. Al acabar toca **Descargar resistencia**. «Parar» sirve para obtener un resultado parcial.

El registro guarda hasta 48 eventos y 18 muestras a intervalos de dos segundos, con 300 tiempos de fotograma por ventana. Escribe aproximadamente cada 15 s y ante transiciones importantes. Si se bloquea el almacenamiento, se puede exportar la sesión viva. Si el proceso termina entre escrituras, pueden faltar los últimos segundos. Una sesión sin cierre es una pista. Puede corresponder a otro documento del mismo origen, un cierre del navegador o una terminación. Una pérdida de WebGL sin recuperación indica lo que observó el canvas, no la causa de la pérdida.

## Protocolo en dispositivo físico

Repetir en Safari de iPhone, Chrome de Android y en la aplicación instalada. Primero en Eco, después en Automático. Registrar por separado Máxima estabilidad. No mezclar pruebas con y sin ahorro de batería.

| Paso | Operación | Resultado que se debe comprobar |
| --- | --- | --- |
| 1 | Permanecer 3 minutos en Sant Tomàs sin tocar | Se estabilizan los recursos con la cola vacía. Sin reinicio. |
| 2 | Andar por la plaza y mirar comercios, terrazas y muretes con ambos pulgares | El segundo dedo controla la cámara sin soltar el primero. No se dispara la acción de tocar. |
| 3 | Conducir desde la Ratlla hacia el aeroclub. Girar, acelerar y soltar una palanca cada vez | La dirección no resta aceleración. El dedo que sigue pulsado conserva el control. |
| 4 | Hacer diez vueltas por Sant Tomàs, Torreón, Gran Avinguda 217 y Voramar. Viajar rápido, subir y bajar del coche | Comparar el mismo punto con la cola ya vacía. Creados menos retirados debe coincidir con activos. |
| 5 | Pasar por Alta, Eco, Automático y Máxima estabilidad. Girar diez veces entre vertical y horizontal, también con palancas pulsadas | El HUD sigue legible, ningún mando queda enganchado. Comprobar márgenes de cámara frontal, indicador de inicio y pantalla completa si el navegador la ofrece. |
| 6 | Cambiar de aplicación, bloquear y volver, y navegar atrás y adelante cinco veces | Sin saltos de tiempo ni sonido de fondo. Al aparecer el menú, pulsar Continuar. Verificar posición, cantidad de workers y resolución. |
| 7 | Probar el ensayo breve. Si existe WEBGL_lose_context, solicita una pérdida de contexto una vez y su recuperación a los 800 ms | Un evento simulado, una pérdida y una restauración sin navegación. Si WebGL no vuelve, probar «Seguir en vista cenital». |
| 8 | En HTTPS, recargar una vez tras la instalación, pedir Guardar todos los sectores sin conexión y esperar el recuento. Cerrar y abrir sin red | La página y el mapa deben abrir. Revisar también la apertura después de volver a tener red. |
| 9 | Con el diagnóstico activo, caminar, esperar 20 s, cerrar el navegador y volver al mismo origen | El registro anterior sigue disponible. El paseo se recupera voluntariamente. Cerrar manualmente no reproduce una expulsión del proceso por el sistema. |

La prueba automática larga hace 3 minutos de reposo y 15 o 30 ciclos de 120 segundos. Incluye paseos en la plaza, subir y bajar, conducción con acelerador, tandas de viajes rápidos, cambios de perfil y revisitas espaciadas. Usa la simulación habitual y tiempo activo real. Un atasco o choque puede acortar el recorrido, por eso el informe incluye metros y velocidad máxima en m/s. La fase de perfiles alterna Estable, Automático y Eco. Alta, las rotaciones y las interrupciones reales forman parte de la comprobación manual. El ensayo breve dura 69 segundos. El botón de descarga final incluye las muestras de toda la prueba, que se conservan en memoria solo hasta cerrar la página.

## Reproducción local

Desde la raíz del proyecto con sus dependencias instaladas, ejecutar `npm run check`. Genera `Brisa.html`, `Brisa-Diagnostico.html` y `web/`. Para uso local en el ordenador, `node scripts/serve.mjs` solo escucha en 127.0.0.1. Rutas de la compilación web:

- `/?diagnostico=1` para el registro.
- `/?ensayo=breve`, `/?ensayo=30` o `/?ensayo=60` para resistencia.
- `/?ensayo=comparar` para tres vueltas a cuatro posiciones. Tocar «Descargar comparativa» al terminar y ejecutar `node scripts/informe-movil.mjs ARCHIVO.json despues` para separar las capturas del informe. Usar `antes` únicamente en la copia de referencia.
- `?sincache=1` evita el registro de un nuevo service worker. Uno instalado previamente puede seguir interceptando peticiones. Para aislar la PWA usar un origen limpio o la edición autónoma.

El script existente `npm run mandos` necesita Chrome con permisos de automatización. Recorre cuatro tamaños de pantalla y prueba los gestos por puntero. No reproduce la presión de memoria del teléfono. Para aislar las pruebas de este cambio usar `node --test test/mobile-engine.test.mjs`.

### Comparación de memoria sin GPU

`node --expose-gc scripts/auditar-movil.mjs` obtiene un perfil por muestreo de las asignaciones. Con `--vueltas` comprueba tres recorridos completos y salida con cero sectores. Usa el mapa, simulación y geometrías de producción, un canvas simulado, texturas de relieve neutras, generación síncrona y recogida de basura explícita. Los MiB de canvas son dimensiones por cuatro bytes, no memoria asignada por WebKit. El contador de materiales cuenta objetos distintos, no programas compilados.

Para ejecutar la misma sonda contra la base exacta sin cambiar de rama, usar un directorio temporal nuevo dentro de `dist` para resolver las mismas dependencias. Los datos y modelos de la rama no se han modificado.

```sh
mkdir -p dist
base=$(mktemp -d "$PWD/dist/base.XXXXXX")
mkdir -p "$base/scripts"
git archive 8ed4d16 src data package.json | tar -xf - -C "$base"
ln -s "$PWD/assets" "$base/assets"
cp scripts/auditar-movil.mjs "$base/scripts/"
node --expose-gc "$base/scripts/auditar-movil.mjs" --vueltas
node --expose-gc scripts/auditar-movil.mjs --vueltas
```

Para las capturas de referencia usar el commit `ac38153`, que añade la medición sobre `8ed4d16`. Mantener el mismo navegador, tamaño, DPR, modo autónomo o web y carga del equipo. Las capturas son del canvas 3D sin HUD. Los vehículos y peatones se siguen moviendo. Inspeccionar primero alzados, balcones, rotulación y elementos cercanos.

### Geometría y resistencia sin navegador

Copiar también `scripts/captura-geometria.mjs` en la carpeta de scripts de la copia temporal. Ejecutar `node --expose-gc "$base/scripts/auditar-movil.mjs" --capturas=/tmp/antes-` y `node --expose-gc scripts/auditar-movil.mjs --capturas=/tmp/despues-`. Se producen cuatro PNG por versión. La cámara, la luz y el alcance de 190 m son fijos en ambas. El rasterizador de CPU evalúa las mallas reales, instancias y colores de vértice, sin materiales transparentes, shaders, rótulos ni tráfico. Sirve para detectar desplazamientos y pérdidas de detalle geométrico. No mide la fidelidad final de las texturas.

`node --expose-gc scripts/auditar-movil.mjs --minutos=30 > recorrido.json` ejecuta la simulación y el streaming con reloj real y escribe el progreso por la salida de error. Cada ciclo de 120 s combina la plaza, subir y bajar en el centro, acelerar hacia el aeroclub, saltos rápidos alternando Estable y Eco, y revisitas en Eco. Se intenta actualizar la escena cada 100 ms y se avanza la física en subpasos de hasta 1/60 s. El tiempo de simulación se limita a 100 ms por actualización como en el juego. Bajo carga pueden omitirse acciones o perderse tiempo simulado. No se incluyen renderizado, descompresión web ni workers. La prueba comprueba en cada actualización que los sectores creados menos los retirados coinciden con los activos y exige que al liberar la escena no quede ninguno.
