# Castelló y la entrada al Camp de Farja

[Informe de D1](README.md) · [Pruebas](pruebas.md) · [Vista general de la calle](comparar.html#camp-farja)

## Observación y ajuste

Al salir de Bodolz por Jutge Manuel Gual, el GPS hace dos giros en muy poco espacio. La trayectoria de la Pinar se aparta hasta unos 2,17 m de la guía pero sigue en el cruce de la avenida. Una comprobación más exigente detectó que faltaban las dos vueltas de bordillo. En la primera versión el asfalto del fondo disimulaba la falta de caras en la malla de calzada. En el caso del Cala, el centro llegó a salirse de esa malla durante 15 pasos de simulación. El control de golpes por sí solo no habría detectado el problema.

- En la [vista desde la avenida](https://www.google.com/maps/@?api=1&map_action=pano&pano=atZoUHl8eqMYia_TK95E4Q&heading=126&pitch=-16&fov=100) se ven los dos bordillos curvos antes de la cebra, con la plaza a la izquierda y a la derecha la esquina que da a la entrada de Marabrasa. El acceso al centro de salud queda más adelante.
- En la [vista hacia Castelló](https://www.google.com/maps/@?api=1&map_action=pano&pano=B6yOeYE7HxmiuAGSdKyuZQ&heading=253&pitch=-23&fov=102) se reconoce la raya amarilla del lado sur. Ambas vistas de Google Street View son de noviembre de 2024. El visor identifica la calle como Estadi. Se conserva el identificador de Camp de Farja del juego, vía 23920893.
- La [ortofoto de julio de 2024](../ortofotos.md) sirve para estimar la tangencia con Castelló en Z ≈ 398,5 y 419,7 y con el ramal en X ≈ −1008,5. El dibujo de las curvas interpola entre esos puntos. Al pie del olivo se han recortado las dos franjas de loseta que antes tapaban parte del firme. El primer bolardo público de la vuelta sur quedaba 31 cm dentro de la calzada. Se ha desplazado unos 87 cm al interior del andén, de (−1016,00, 413,32) a (−1015,39, 413,94). El anclaje es una adaptación de un elemento preexistente del juego. La foto no acredita esa posición exacta. El margen de lectura es del orden de medio metro y las cotas del bordillo son de la simulación. El paso peatonal y las dos aproximaciones siguen en sus sitios.

## Comparación en el motor

Se usaron [dos posiciones suplementarias](cruce/camaras.json) cercanas a los emplazamientos de las fotos. En cada pareja se fijaron el ojo y la proyección. Los encuadres del juego comparten entre sí los parámetros de cámara. La lente y la altura del fotógrafo de calle pueden diferir. Estas dos vistas se cuentan aparte de las 112 del comparador.

| Cámara | Calidad | Base 5d29e3a | Ensayo 22367e1 | D1 02aa7ef |
|---|---|---|---|---|
| Mirando a la plaza | Alta | [Abrir](cruce/base-Alta-plaza-cruce.webp) | [Abrir](cruce/ensayo-Alta-plaza-cruce.webp) | [Abrir](cruce/final-Alta-plaza-cruce.webp) |
| Mirando a la plaza | Eco | [Abrir](cruce/base-Eco-plaza-cruce.webp) | [Abrir](cruce/ensayo-Eco-plaza-cruce.webp) | [Abrir](cruce/final-Eco-plaza-cruce.webp) |
| Mirando a Castelló | Alta | [Abrir](cruce/base-Alta-estadi-curva.webp) | [Abrir](cruce/ensayo-Alta-estadi-curva.webp) | [Abrir](cruce/final-Alta-estadi-curva.webp) |
| Mirando a Castelló | Eco | [Abrir](cruce/base-Eco-estadi-curva.webp) | [Abrir](cruce/ensayo-Eco-estadi-curva.webp) | [Abrir](cruce/final-Eco-estadi-curva.webp) |

[Poses y control del ensayo](cruce/ensayo.json) · [Poses y control final](cruce/final.json)

## Huella en el giro

Se conserva la trayectoria del guion, incluidos el ritmo de 4,11 m/s y los cuatro modelos. Para X del vehículo entre −1031 y −1011 se comprueban a 60 Hz el centro y las cuatro esquinas contra la unión de triángulos y cuadriláteros de asfalto del lote. La columna del ensayo recoge las posiciones exteriores detectadas en terminal en `22367e1`. En el navegador se exigen cero en la revisión final. Por cada fotograma presentado dentro de esa banda se contrastan también los cuatro puntos inferiores de las suspensiones dibujadas.

| Vehículo | Posiciones por perfil | Fuera en el ensayo | Fuera al cierre | Apoyos dibujados por perfil | Margen ciclista (m) |
|---|---:|---:|---:|---:|---:|
| Levante GT | 1630 | 137 | 0 | 220 | 0,213 |
| Pinar | 1610 | 131 | 0 | 216 | 0,176 |
| Cala | 1690 | 161 | 0 | 224 | 0,252 |
| Serra | 1625 | 137 | 0 | 216 | 0,195 |

La última columna es el margen mínimo de las esquinas al lado interior de la doble raya de Bodolz antes de la línea transversal. Más allá de ella el giro atraviesa el paso ciclista de cuadrados. Las lecturas son iguales en Alta y Eco. Es una holgura de geometría en el juego, sin valor de medición de campo. Se sondearon 11 secciones de cada uno de los dos andenes curvos, incluidos los desembarcos. Cada control comprueba la altura a pie, la ausencia de obstáculos en el centro y la separación del borde exterior respecto a las huellas de edificio. No se asignó sentido nuevo, ni se cambió una velocidad, un acceso o un sólido privado.

[Resultados por vehículo](conduccion.json) · [Procedimiento reproducible](../../../../scripts/viario-d1/conduccion.mjs) · [Prueba de aceras](../../../../test/viario-d1.test.mjs)
