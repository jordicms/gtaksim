# Avinguda de Ferrandis Salvador · los dos extremos

La avenida entera con el mismo acabado: al norte de Z 397 a 1045 y al sur de Z 2806 a la rotonda, en Z 4279. Son siete tramos nuevos, unos 2.350 m, y ya no se nota dónde empezaba lo hecho.

| Antes | Después |
|---|---|
| ![Unión del norte](ferrandis-ext-union-norte-antes.jpg) | ![Unión del norte](ferrandis-ext-union-norte-despues.jpg) |
| ![Locales del 60](ferrandis-ext-60-antes.jpg) | ![Locales del 60](ferrandis-ext-60-despues.jpg) |
| ![Villas del norte](ferrandis-ext-villas-antes.jpg) | ![Villas del norte](ferrandis-ext-villas-despues.jpg) |
| ![Unión del sur](ferrandis-ext-union-sur-antes.jpg) | ![Unión del sur](ferrandis-ext-union-sur-despues.jpg) |
| ![Bora Bora y los bloques](ferrandis-ext-bora-antes.jpg) | ![Bora Bora y los bloques](ferrandis-ext-bora-despues.jpg) |
| ![Parada de Bassot](ferrandis-ext-bassot-antes.jpg) | ![Parada de Bassot](ferrandis-ext-bassot-despues.jpg) |
| ![Paseo de La Ratlla](ferrandis-ext-ratlla-antes.jpg) | ![Paseo de La Ratlla](ferrandis-ext-ratlla-despues.jpg) |
| ![Mohino, de noche](ferrandis-ext-noche-antes.jpg) | ![Mohino, de noche](ferrandis-ext-noche-despues.jpg) |

## Medido

- **Sección:** la ortofoto del PNOA, enderezada sobre el eje de la avenida y con los bordes del juego dibujados encima, en cuatro ventanas de 240 m: Z 400, 2806, 3140 y 3700. Aceras, carril y paseo se van 0,3 m como mucho, así que se conservan los anchos que ya se pisaban.
- **Carril bici:** rojo en todo el norte. Al sur de Z 2806 es de hormigón gris y solo va en rojo junto a los pasos. Ese cambio existe en la calle.
- **Dónde está escrito:** `src/viario/ferrandis-extremos/perfil.js`. Lo comprueba `test/ferrandis-extremos.test.mjs`: sin huecos, sin bandas pisadas y sin salto con el tramo central.

## Hecho

- **Suelo:** aceras, bordillos, carril y pasos con botones. El paseo del sur lleva losa grande con cintas claras, como en la ortofoto.
- **Muro de la arena, farolas y cierres:** vallas, celosías, balaustres, tapias y setos en volumen, en los mismos sitios que los del juego. No se mueve ningún cierre, acceso ni obstáculo.
- **Fachadas:** unas 1.500 caras, con las 200 que solo se ven desde la playa.
- **Locales:** tienen interior los que ya estaban en los datos con dirección en la avenida (40 a 62, 194 a 308). No se añade ninguno.

## Estimado

- Color, barandillas y huecos de los bloques sin registro medido, y el estilo de cada valla.
- Despiece de las losas dentro de cada paño y modelo de las farolas.

## Pendiente

- **De La Corte a Z 397 y más allá de la rotonda:** siguen con el suelo del juego.
- **Paradas, señales, bancos, palmeras y pinos:** son los de siempre.
- **`vista.js`:** las listas de estos tramos se hacen al unir.

## Coste

Alternando con y sin acabado, 30 s por sitio y versión, con otros agentes trabajando. Milisegundos de más por cuadro en la tarjeta, por la media:

| Sitio | Móvil, partida | Móvil, ahora | Ordenador, partida | Ordenador, ahora |
|---|---:|---:|---:|---:|
| Norte, el 60 (Z 870) | 0,70 ± 0,08 | 0,98 ± 0,12 | 1,8 ± 0,2 | 2,0 ± 0,6 |
| Bora Bora (Z 2925) | 0,94 ± 0,09 | 1,32 ± 0,11 | 1,2 ± 0,3 | 1,2 ± 0,2 |
| La Ratlla (Z 3900) | 0,67 ± 0,10 | 1,21 ± 0,12 | 1,9 ± 0,3 | 3,4 ± 0,3 |

- **Se pasa del tope en La Ratlla:** unos 0,5 ms más en móvil (tope, 0,3) y 1,5 ms en ordenador (tope, 1). En Bora Bora, 0,4 ms más en móvil. En el norte se cumple.
- **De qué es, en La Ratlla:** la obra y las fachadas de estos tramos son 0,29 ± 0,11 ms en móvil y nada medible en ordenador. El asfalto común del acabado, que antes no llegaba allí, son otros 0,33 ± 0,14 ms en móvil. En ordenador no se ha encontrado una sola parte que lo explique.
- **Procesador:** entre −0,7 y +0,5 ms en móvil respecto a la partida, dentro del ruido.

## Fuentes

PNOA 2024 CC-BY 4.0 scne.es, solo para medir. Catastro, para plantas y alturas.
