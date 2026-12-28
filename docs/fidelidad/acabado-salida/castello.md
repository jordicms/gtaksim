# Avinguda de Castelló

La avenida entera, de la salida de Sant Tomàs (Z 8) hasta el final de las casas (Z 572). Va en cuatro tramos para que solo se cargue lo cercano. Se ve con `?acabado`.

| Tramo | Z | Ficha |
|---|---|---|
| Norte | 8 a 152 | `src/acabado/calles/castello-nord/` |
| Medio | 152 a 286 | `src/acabado/calles/castello-mig/` |
| Corts | 286 a 410 | `src/acabado/calles/castello-corts/` |
| Sur | 410 a 572 | `src/acabado/calles/castello-sud/` |

El final sur y Claudio, añadidos después. En Claudio el «antes» es sin acabado: con él, el poste no salía. (Vistas `sud-*` y `claudio` de `scripts/acabado/vistas-calles-2.mjs`.)

## Hecho

- **Fachadas:** en volumen, con los huecos, colores y remates que ya estaban medidos. Vuelven ventanas que tapaba el muro viejo en los cuerpos salientes.
- **Locales:** los de los cuatro tramos, uno por uno, y los laterales de los que hacen esquina. Género propio en zapatería, joyería, colchones, electrodomésticos, aire acondicionado y telas.
- **Suelo:** calzada, bordillos y acera de losa con su retícula roja. Las rayas de borde ya no cruzan las bocas de las calles.
- **Mobiliario:** farolas de brazo, bancos de listones, alcorques y el corro de la escultura. De noche las farolas alumbran acera y fachadas.
- **Final sur, de Z 492 a la rotonda:** calzada, bordillos y acera como en el resto, tapas y nueve farolas. De noche ya se ve por dónde se va.
- **Claudio:** poste de barbero que gira y se enciende de noche.
- **Árboles:** los de la avenida, con su sitio y su tamaño de antes.

## Coste

Fachadas: caben en lo reservado (15 MB en ordenador, 6 en móvil). El tramo medio, el más lleno, usa el 83 % de los vértices de revoco.

Recorrido completo en coche, a unos 100 km/h, con y sin acabado en la misma tanda y con otros agentes trabajando en el ordenador:

| | Sin | Con |
|---|---|---|
| Ordenador, media por imagen | 14 a 17 ms | 19 a 20 ms |
| Ordenador, imágenes de más de 50 ms | 6 a 8 | 12 a 20 |
| Perfil móvil, media por imagen | 6 ms | 7 a 8 ms |
| Perfil móvil, imágenes de más de 50 ms | 2 a 3 | 2 a 5 |

Con el ordenador más cargado hubo tandas peores: hasta 46 ms de media con acabado y 23 sin él. **Hay que repetir la medida con el ordenador libre.** Los tirones más largos salen en los mismos puntos con y sin acabado: son palmeras y bancos del juego que se preparan al aparecer. De lo propio, el paso más largo medido es de 31 ms. Después de esa tabla se aligeraron los rótulos; la medida final se hizo con el ordenador saturado (22 a 26 ms sin, 29 a 36 ms con) y no demuestra mejora.

## Fachadas ya montadas

Las 541 fachadas de la calle se montan al compilar (`scripts/montadas.mjs`) y se descargan hechas, en 34 casillas de 48 m: 0,6 MB en móvil y 1,9 en ordenador. Con `?hechas=no` se construyen en el aparato, como en el resto de la ciudad.

Medido el 28 de diciembre sobre `b41b6a8b`, en móvil simulado con el procesador ×4 y red de 25 Mb/s, llegando desde Montornés. Mediana de cuatro tomas de cada, alternadas y sin nada más en marcha:

| | Montadas | `hechas=no` |
|---|---|---|
| Velo fuera | 3,5 s | 3,3 s |
| Nada pendiente | 8,0 s | 11,1 s |
| Juego por cuadro, en marcha | 11,5 ms | 11,6 ms |
| El 1 % peor | 19,5 ms | 18,9 ms |
| Cuadros de más de 25 ms | 0 | 0 |

La calle termina de aparecer tres segundos antes y el velo tarda dos décimas más. En marcha no cambia nada, así que no se montan más calles. Heliòpolis, además, serían 111 MB.

## Estimado

- Desgaste, manchas, cortinas, luces encendidas y horarios de los locales.
- Interiores y género concreto: siguen el oficio de cada local, no una foto.
- Laterales y traseras sin medir, y la esquina alta del bloque de colores del sur.
- Especie de los árboles.
- Siete de las nueve farolas del sur: sitio, número y modelo. Las otras dos, las del lateral, están en los datos.
- Medidas y giro del poste de Claudio.
- Embaldosado del camino de Kids&Us: antes era rojizo y ahora sigue la acera. Sin contrastar.

## Pendiente

- **Sur:** los árboles y la fachada de paneles de colores son los del juego.
- **Neutral y Silvia Guirado:** su entrada no sale en el dibujo del juego ni se distingue en las vistas. No se ha inventado.
- **Palmeras del inicio:** siguen siendo las del juego.
- Las bocacalles están en [su ficha](bocacalles.md). El resto de esas calles sigue como estaba.
- Probar en un teléfono de verdad.

## Archivos comunes tocados

- `calles/indice.js`: las cuatro calles.
- `suelo/plano.js`, `firmes.js`, `piezas.js`, `mobiliario.js`, `indice.js`: ejes de la avenida, zonas donde se quita la pintura, sus piezas y el firme por pasos cortos.
- `fachada/tramo.js`, `alzado.js`: muros viejos que tapaban ventanas; huecos de bajo repetidos sobre un local.
- `locales/letras.js`: el mapa de rótulos estaba lleno y dejaba algunos sin dibujar. Ahora es de 2048 × 2048 (antes 832 de alto) y solo sube lo nuevo.
- `locales/indice.js`: altura de los bajos en cuesta, dibujo propio de los laterales y un sitio más para locales anchos.
- `locales/bajo.js`, `interior.js`, `fichas.js`: retoques por local, géneros nuevos y menos peso en los locales anchos.
- `piloto/arbol.js`, `recorte.js`, y fuera del acabado `src/castelloView.js`. Sin `?acabado` esa vista no cambia.
- `test/locales-acabado.test.mjs`: Neutral y Silvia Guirado constan como locales sin entrada dibujada.

Ningún cierre ni huella cambia.

## Pruebas

- `npm run rapida`: 427 correctas y arranque en navegador.
- `test/shops.test.mjs` y `test/nord.test.mjs`: 23 correctas.
- Nuevas, en `test/acabado-castello.test.mjs`: cinco, en menos de un segundo.
- Sin pasar: `npm run check`.
