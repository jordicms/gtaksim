# Brisa · Parcelas y edificios de Benicàssim

**Ronda desde `5d29e3a`** · [Estado y reservas por casilla](ab3/README.md) · [Reconocer 16 lugares sin pistas](ab3/comparar.html#prueba) · [Ver 28 puntos de A y B3](ab3/comparar.html#a1-enlacecreus/breve) · [Cierre selectivo de A](ab3/a.md) · [Pruebas](ab3/validacion.md) · [Avisos para viario](ab3/viario.md) · [Plano de accesos y pasajes](ab3/margenes.html)

## Archivo de la ronda anterior

[Abrir el comparador anterior](comparar.html) · [Recorrido de A](recorrido.md) · [Referencias](fuentes.md) · [Accesos y cotas](umbrales.md) · [Integración con el viario](integracion.md) · [Juego local](../../../Brisa.html?ruta=centro-mar)

Para jugar desde esta copia, ejecutar `npm run build` en la raíz y abrir `Brisa.html`. El comparador funciona sin servidor. Al arrastrar la separación se conserva la cámara. El selector de calidad alterna Alta y Eco. La ficha desplegable incluye posición y giro de cámara, el número de sectores y la carga de dibujo. En [vistas.js](vistas.js) están las coordenadas sin redondear. Las referencias externas sí requieren conexión.

## Continuidad de la revisión

La rama `fidelidad/arquitectura-167` parte de `main` local, `8ed4d166c5b427eacfa4a1eb264d28c91af1b119`. Contiene 7e3596f, d7d1e45 y afb5750, la primera integración de parcelas d644dc5 y las correcciones a75a818. La base de las nuevas comparaciones es esa versión unificada.

La copia anterior en `fidelidad/parcelas-a` estaba en 38723bf. Se ha comparado en lectura. Las intervenciones que ya constan en la versión unificada se conservan, incluidas las correcciones de [integración](integracion.md). De la revisión posterior se recuperan los trabajos del 52 y el frente de la finca contigua, con sus fuentes y las observaciones que faltaban enlazar en el recorrido. Se mantiene la comprobación de proximidad a la rampa para que la altura de rodadura en el puente de la Comba siga intacta.

Se cuentan 167 claves únicas de 180 m por lado según la parte entera inferior de X/180 y Z/180. Se revisan los elementos que cortan el perímetro aunque comiencen fuera. En A, las nueve celdas intersectan 1447 partes de edificios, 440 parcelas y 209 líneas del viario, sin repetir índices entre casillas. Una parte de edificio no equivale a una vivienda. Los totales no miden fidelidad.

## Primera comprobación tras la unificación

[La Corte desde el aparcamiento](comparar.html#a6-kobra9) · [Garaje](comparar.html#a6-kpaso2) · [Galerías del edificio contiguo](comparar.html#a6-kserie2)

En A6–A7 se han comparado 106 encuadres de la Corte, cada uno en ambas calidades de gráficos mejorados a 1376 × 774. Se han desechado otros cuatro por desplazamiento de la cámara al cambiar los obstáculos. La selección incluye las dos fincas, la entrada principal, las dos pendientes y las vistas desde las piscinas. Se comprueba cada par al terminar la carga de sectores, con el mismo punto de vista, orientación, hora y campo visual. Las cifras de dibujo son muestras, no una medición de velocidad. [Medidas y límites de la primera intervención](recorrido.md#la-corte-52-y-el-jardín-de-la-torre-contigua--a6-y-borde-de-a7).
