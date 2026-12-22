# D2 · Dos llegadas a Aquarama y el paso a Els Terrers

[Volver a la ficha de D2](README.md) · [Estudio previo](estudio.md) · [Mediciones](lecturas.md) · [Fotos de calle](calle.md) · [Trazas y controles](controles.json)

Pruebas sobre `02aa7ef`, con D1 y sin modificar el motor para D2. Origen de los trayectos en coche en la [salida 12 de D1](../d1/jugar.html), X = −1056,40 y Z = 713,40. Las distancias siguen la red. Los puntos entre paréntesis indican X y Z locales en metros.

## Aquarama

**Mantener de momento las dos llegadas que ya funcionan.** En la entrada norte se ve un STOP de salida en [V9](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0486121,0.0521153&heading=154&pitch=-9&fov=105&pano=7pG1qC3bpnfYlUPddrbzew) y un cartel para personal que remite a los clientes hacia el sur en [V10](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0486121,0.0521153&heading=183&pitch=-8&fov=58&pano=7pG1qC3bpnfYlUPddrbzew). Son dos ángulos de la misma foto de noviembre de 2024. [Aquarama](https://aquarama.net/) localiza el parque en la N-340 y [su información al visitante](https://aquarama.net/faqs/) confirma que hay aparcamiento. Falta confirmar qué acceso utilizan los visitantes y el régimen actual de las cancelas.

| Destino en el juego | Ida | Vuelta | Con la puerta norte cerrada en la simulación |
|---|---:|---:|---|
| [Aparcamiento](vistas.html#aparcamiento), vía 26209638, (−1082,00, 1111,40) | 413,67 m | 434,74 m | Se interrumpen ambas rutas. La red interior queda aislada. |
| [GPS de la ficha](../../../../src/shopRoutes.js), vía lateral 23945576, (−1096,91, 1121,98) | 411,84 m | 411,84 m | Conserva las dos distancias. El tramo final sigue a pie 4,80 m hasta (−1092,15, 1122,64). |

La posición de la ficha (−1078,53, 1128,76) tampoco coincide con las dos anteriores. El paso a través de la [puerta norte](vistas.html#puerta) enlaza el lateral y el estacionamiento por 26209633. Entra por 26209634. A la vuelta recorre 26209635, 26209636 y de nuevo 26209635. El tramo de entrada atraviesa la línea Z = 1049 cerca de (−1073,04, 1049,00). Ahí aparece un salto de **21,2 cm** en el juego. Hay otros dos en la salida y el lateral. Las [tres discontinuidades](lecturas.md#relieve) ya están en la base `5d29e3a`. Antes de estrechar o pintar la boca, probar el apoyo de las cuatro ruedas, el giro y el STOP en ambos sentidos. Conservar la cota de los interiores de [Buddha](../../../../src/sala.js) y del [parque](../../../../src/parque.js).

### Qué ocurre al cerrar el acceso

1. El punto de coche es común a **25 viajes** del [catálogo](../../../../src/trips.js), incluido `local-aquarama`. En la simulación se comprobó que las posiciones de llegada a pie y en coche están libres en los 25 casos. El ensayo del corte usa una sola pareja de puntos común a todos. La lista bajo `aquarama.viajes` permite repetir la selección por posición incluso si cambia el orden de las fichas.
2. En la consulta de [navegación](../../../../src/navigation.js) se excluyó solo el eje 26209633 con un corte temporal en memoria. Desde la salida 12 se avanzan 324,94 m y se termina a 75,56 m en línea recta del coche aparcado. A la inversa se avanzan 96,03 m y faltan 324,14 m en línea recta. Son rutas interrumpidas. No sumar los huecos al recorrido como si se pudiera pasar.
3. Partiendo del nodo interior del portón y omitiendo ese eje, el recorrido de enlaces salientes y el de entrantes dan los mismos 85 nodos y 14 vías interiores. No existe una salida alternativa conectada en la red actual. Los [diez destinos comerciales](llegadas.csv) mantienen sus rutas de ficha en ambos sentidos porque usan otras paradas.
4. Si cambia la entrada al parque, repetir también la visita de ida y vuelta, el destino del aparcamiento, la misión `ultimo-pase` y las [pruebas del parque](../../../../test/parque.test.mjs). No bastaría con comprobar una búsqueda por nombre.

### Posible entrada sur, fuera de D2

Las fotos [V18](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0471245,0.0492093&heading=148&pitch=-9&fov=105&pano=2DBzgNariFqrrz0oZOzbGg) y [V20](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0467802,0.0490453&heading=55&pitch=-11&fov=105&pano=-lN-SU3KKW9Phm0dAO9HAQ) muestran la malla, el muro y el arbolado. Más adelante se ven un rebaje en [V21](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0467802,0.0490453&heading=147&pitch=-5&fov=86&pano=-lN-SU3KKW9Phm0dAO9HAQ) y dos portones en [V22](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0466141,0.0491652&heading=50&pitch=-10&fov=98&pano=_32-koAWegX2vNAnuosMPw) y [V23](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0466141,0.0491652&heading=13&pitch=-8&fov=81&pano=_32-koAWegX2vNAnuosMPw). Antes de proponer un enlace hay que reconocer las hojas y el separador del árbol en Gimeno Tomás, alrededor de (−1091, 1361), en −7,7 de E. Es un control exterior.

| Final de ramal interior | X, Z | Distancia recta al eje 586081262 | Decisión provisional |
|---|---|---:|---|
| 558288213 | −1111,60 · 1354,20 | 8,07 m | Descartar la prolongación recta frente al cerramiento. |
| 558248503 | −1105,10 · 1355,80 | 7,99 m | Mantener el fondo del estacionamiento. |
| 558248502 | −1097,90 · 1357,40 | 8,08 m | Verificar árbol, malla y separación. No deducir una entrada recta. |
| 558248504 | −1086,90 · 1360,00 | 8,05 m | Estudiar el giro hacia el hueco visible y la conexión con la acera. |

La última proyección llega a (−1088,73, 1367,83), con cotas de juego 29,97 y 30,02 m a ambos extremos. Con el acceso norte cortado hay rutas de 685,70 m hasta esa proyección desde D1 y de 257,50 m desde el ramal hasta la plaza. A la vuelta hay 272,51 y 685,70 m. **Las dos partes siguen desconectadas.** En los cuatro huecos cabe un disco de 1,35 m de radio en el modelo actual. Eso omite obstáculos de las fotos y el barrido de un coche al girar. No se ha añadido ningún enlace, modificado el cierre ni supuesto un derecho de paso. Si se confirma el itinerario público, coordinar el acceso exterior antes de restringir la entrada norte.

## Del STOP de Frares a la madera

[Final en T](vistas.html#frares-mar) · [Cebra](vistas.html#cruce) · [Espejo](vistas.html#espejo) · [Estrechamiento](vistas.html#estrecho) · [Escalera](vistas.html#escalera) · [Paseo](vistas.html#madera)

En [V65](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0423165,0.0592974&heading=139&pitch=-12&fov=97&pano=pMcStCIVSPHhnHp2lam08g) se ve el STOP de Frares. La cebra que cruza Ferrandis y la bici roja está **8,6 m al sur** de la boca, según la red y [el levantamiento del juego](../../../../src/survey.js). Se aprecia el desfase en [V66](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0422200,0.0595983&heading=231&pitch=-10&fov=98&pano=cEIj35eMErclWW119Cg7ag) y [V67](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0419954,0.0591809&heading=54&pitch=-11&fov=94&pano=GotFhKUGGCd5DdmaR-RUXQ). La trayectoria a pie no sigue recta desde el carril del coche.

| Recorrido hacia el mar | Distancia acumulada en el ensayo | Encuentro que hay que respetar |
|---|---:|---|
| Salir del lado de tierra (−139,80, 1038,90) y cruzar por 586081048 | 12,47 m | Llegar a (−127,35, 1039,60) tras la calzada y la bici. Conservar la prioridad del paso. |
| Girar a la izquierda hacia el espejo | 20,77 m | Volver hasta Z = 1031,30 por la acera del lado mar. |
| Seguir 34437794 entre las fincas | 46,62 m | Llegar a (−101,50, 1031,20) sin cortar paredes ni desplazar puertas. |
| Recorrer 145788277 en orden inverso al eje almacenado | 55,57 m | Conservar el quiebro del acceso a la escalera hasta (−97,60, 1029,10). |
| Enlazar 145788272 y 34437795 con la madera de 1585525383 | 62,10 m | Llegar a (−91,10, 1028,50) y poder regresar. |

**Ancho.** Los 2,75 m de la red exceden el hueco estimado. El [corte 68](secciones.csv) está a 16 m del origen de 34437794. Al recorrer el eje cada 10 cm la distancia mínima entre los anillos del [parcelario](../../../../data/plots.json) se obtiene a 22,40 m, cerca de (−106,00, 1031,22). Hay 0,717 m a la izquierda hasta 5265 y 0,783 m a la derecha hasta 5095, unos **1,50 m entre lindes**. El mínimo entre proyecciones de edificios está en otro punto, a 10,40 m, cerca de (−118,00, 1031,26), con 1,91 m entre 18528 y 17502. Los milímetros indican la posición del cálculo. El ancho libre real puede ser menor por revocos, barandilla o desplomes. Confirmarlo con arquitectura y en calle.

**Altura.** [V70](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0421523,0.0594692&heading=139&pitch=-10&fov=98&pano=R2o0jva82VgeLmpWmdBa8A) muestra el frente de la bajada. [V72](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.0418930,0.0597408&heading=315&pitch=-5&fov=98) es una vista histórica desde la playa con pasamanos. El terreno del juego solo desciende de 0,115 a 0,076 m entre los extremos de los 8,95 m de escalera. Faltan cota de coronación y desembarco, número de peldaños y ancho útil. El [paseo de madera](https://turismo.benicassim.es/playas/playa-elsterrers/) no demuestra que este acceso concreto disponga de rampa.

**Prueba de partida.** El personaje siguió los once puntos de `accesoMar.puntos` de [controles.json](controles.json) en ambos sentidos. Cada recorrido sumó 62,10 m en 625 avances de 50 ms a un máximo de 2 m/s, sin bloqueo. La mayor variación de apoyo en un avance fue 11,6 cm. Repetir tras medir el desnivel, conservando el paso en los dos sentidos y la continuidad longitudinal del paseo. No declarar accesible esta bajada mientras falten esas mediciones.
