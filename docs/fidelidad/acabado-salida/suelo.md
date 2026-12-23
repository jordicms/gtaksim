# Suelo y mobiliario de Carrer Sant Tomàs

Toda la calle, de Z 11 a Z −520. Solo se ve con `?acabado`; sin él el juego no cambia. Alturas, choques y sitios son los de siempre. «Antes» es la prueba de acabado tal como estaba al empezar.

| | Antes | Nuevo |
|---|---|---|
| Entrada norte | ![](suelo-norte-antes.jpg) | ![](suelo-norte-nuevo.jpg) |
| Banco, tapa y sumidero | ![](suelo-banco-antes.jpg) | ![](suelo-banco-nuevo.jpg) |
| Alcorque y círculo | ![](suelo-alcorque-antes.jpg) | ![](suelo-alcorque-nuevo.jpg) |
| Calzada y bordillo | ![](suelo-calzada-antes.jpg) | ![](suelo-calzada-nuevo.jpg) |
| CaixaBank | ![](suelo-caixa-antes.jpg) | ![](suelo-caixa-nuevo.jpg) |
| Tramo sur | ![](suelo-sur-antes.jpg) | ![](suelo-sur-nuevo.jpg) |
| Cruce sur | ![](suelo-cruce-antes.jpg) | ![](suelo-cruce-nuevo.jpg) |
| Cruce sur, sin los trozos claros | ![](suelo-rigolas-antes.jpg) | ![](suelo-rigolas-despues.jpg) |
| Solar de la rotonda | ![](suelo-solar-antes.jpg) | ![](suelo-solar-nuevo.jpg) |

## Hecho

- **Acera:** losas de 40 cm con junta y relieve, bandas y círculos de adoquín, suciedad junto a casas, bancos y terrazas, alguna losa rota o repuesta. Llega hasta las fachadas, donde antes asomaba arena.
- **Calzada:** árido fino, rodadas, parches, grietas selladas, goteo de motor, rigola y pintura gastada.
- **Bordillos y tapas:** granito en piezas de un metro; registros, arquetas y sumideros.
- **Mobiliario:** 42 farolas, bancos, 17 bolardos e hitos, 13 postes de señal y 39 alcorques, con versión ligera de lejos. Los bancos se siguen derribando.
- **Árboles:** tres portes, más variedad de tamaño y color, hojas más pequeñas de cerca y hojas caídas.
- **Solares:** tierra con piedras, hierba seca y matas sin choque.
- **Cruce sur:** se quitan las bandas y bordillos que cruzaban el asfalto, y los tres trozos claros que quedaban. Eran rigola pintada en la calzada, no bordillo.

## De dónde sale

- **Del juego, sin tocar:** trazado, anchos, alturas, colores base, dibujo de bandas y círculos, y sitio de cada pieza.
- **Estimado:** despiece de losas y bordillos, desgaste, parches, grietas, sitio de tapas y sumideros, molduras de la farola, forma del banco, porte de los árboles, matas y suciedad.
- **No hay** papeleras, contenedores ni buzones en los datos de la calle, y no se han inventado.

## Coste

Medido con el ordenador muy cargado por otras tareas: sirve para comparar. Con la parte del suelo encendida y apagada, en alternancias cortas. Los árboles van aparte, con la prueba de la salida.

| | Límite | Ordenador | Móvil |
|---|---|---|---|
| Por cuadro, mediana, 1.ª vez | 1,5 / 0,3 ms | +1,8 ms | −0,3 ms |
| Por cuadro, mediana, 2.ª vez, con menos carga | | −0,7 ms | +0,1 ms |
| Triángulos | 150.000 / 25.000 | de −7.000 a +13.000 | de −6.000 a +1.000 |
| Llamadas | 15 / 5 | +1 | +2 |
| Carga | 0,5 s | 0,47 s | 0,46 s |
| Memoria, calculada | 10 MB | 10 MB | menos |

## Para poner fotos más adelante

`cambiarCapa` en `src/acabado/suelo/texturas.js` cambia el grano de `calzada`, `acera` o `tierra` por una foto con licencia libre.

## Pendiente

- Repetir la medida con el ordenador libre: la primera pasó el límite y la segunda no.
- Probarlo en un teléfono de verdad.
