# C4 · segunda lectura del cruce de Jaume I, la Corte y Comín

[Comparar 28 vistas](comparar.html) · [Otras 7 vistas del STOP y la reserva](../c4n/comparar.html) · [22 referencias de calle](calle.md) · [Recorridos](recorridos.md) · [Método y fuentes](../metodo.md)

Base local `8ed4d16`. Intervención hasta `19e4e7b`, antes de abrir C5. En las siete tomas de detalle la referencia intermedia es `b5c8d79`. La [primera ficha](../../viario-c4/README.md) sigue siendo el registro histórico. Las nuevas tablas corresponden a esta segunda lectura. El encuentro posterior con C5 reajusta el perfil compartido de Conde Bau.

## Qué se puede reconocer

El [plano del Ayuntamiento](https://turismo.benicassim.es/wp-content/uploads/2021/04/PLANO_BENICASSIM_2021.pdf#page=1) sitúa las calles y los accesos a la playa. Las cifras de calzada y las alineaciones de las copas se han estimado sobre el vuelo de julio de 2024. Las letras V remiten a [la vista y su fecha](calle.md).

| Casilla | Referencias y cambios | Límites de la interpretación |
|---|---|---|
| −5,−5 | V7 y V9. Dos calles de sentido único entre Juan Carlos y Barcelona, con aceras claras de franjas rojas. Árboles a ambos lados, cordón discontinuo al sur. | La elevación de Comín hacia el oeste es más pronunciada en el juego. Queda la parte de los servicios ajena a estas calles. |
| −4,−5 | V5, V8, V16–18. STOP, separación pintada de los giros en Barcelona, centro discontinuo en Comín y cordón al sur. Eje útil de Colòmbia desplazado al norte, entre tapias y coches. | La sección de Barcelona al completo se estudia con el siguiente tramo. La sombra tapa parte de los fustes. |
| −3,−5 | V1–5, V13–16. Tres carriles, flechas, doble continua y cuñas de transición entre 9,90 y 6,60 m en Gran Avinguda. Cuatro puntos de detención, tres pasos semaforizados y aparcamiento interrumpido en las bocas. | El ciclo de 46 s es el del juego. No se ha medido la fase real ni se modela la lógica de ámbar intermitente. Las entradas a los aparcamientos sirven de destino. |
| −2,−5 | V6, V15. Cordones delimitados a ambos lados de Comín, una dirección al interior y dos alineaciones de sombra. | Se han omitido conos y cortes temporales. |
| −1,−5 | V10–12, V19–22. Continuidad del pavimento y la cebra de la Corte, marcas amarillas, plazas sin pintar en Conde Bau y reserva de Pilar Coloma con bandas laterales azules y cierre en aspa. | Se mantiene el enlosado del paseo. La ocupación accesible y la caseta estacional quedan fuera del ensayo. |
| 0,−5 | Control de borde de playa y agua. | Sin viario rodado que añadir. |

La prueba inicial encontró vehículos parados hasta 77,4 s y salidas por servicios sin continuidad. Se han reservado los accesos locales, sin borrar los destinos para el GPS. En Barcelona se distinguen los tres nodos del grafo y se comparte su turno, porque las dos bocas a 7,52 m no admiten una segunda cola durante el giro. Los vehículos se detienen en la franja del STOP. En Jaume I el carril del GPS y el del tráfico responden a la maniobra de la flecha. La Corte enlaza los dos trozos del rebaje, también dentro de C2.

## Geometría y coordinación

[18 secciones](secciones.csv) · [Recuento por casilla](casillas.csv) · [11 accesos](accesos.csv) · [Piezas públicas](mobiliario.csv) · [Altimetría](cotas.csv) · [Avisos de lindero](lindes.csv)

Las cotas del terreno entre extremos de Comín central dan +1,47 % frente a +1,44 % del MDT05. Al oeste son +3,95 % frente a +2,54 %. En Colòmbia occidental son −3,90 % frente a −2,89 %. Se mantiene la superficie continua del mapa. La segunda lectura no toca cercas, alturas de puerta ni parcelas.

El muestreo no encuentra cruce con una huella de planta baja. Sí hay avisos catastrales, con coordenadas y distancias en la tabla. Destacan el lindero de Colòmbia en (−844,33, −902,18), 2,20 m de exceso proyectado, y la doble fila de Conde Bau junto a (−170,76, −886,10), hasta 2 m. En la Corte el máximo lateral es 1,56 m en (−92,24, −732,51). Se requiere contrastar el uso público del retranqueo antes de colocar un cierre en esas bandas.

## Validación

- Los seis puestos de tráfico observaron 26 vías y los 13 pasos fueron atravesados. La espera máxima tras el cambio fue de 24,55 s en Comín. Son observaciones de una ventana de 95 s por puesto.
- 2.754 m de acera transitables sobre la línea de muestreo. En 53 puntos hubo que desplazarse dentro de la sección. Los trece pasos, ocho enlaces de acera y cuatro itinerarios a comercios pasan el control.
- Los 92 recorridos (23 trayectos × 4 vehículos) completaron 18811,16 m con Rapier, sin daños ni contacto registrado. El desvío máximo respecto a la trayectoria del guion fue de 1,85 m.
- `npm run check` pasó 787 pruebas antes del agrupamiento de las tres bocas. Después del ajuste pasaron las 51 pruebas de C2, C4, Villas y colas. Se comprueba de nuevo la continuidad al añadir C5.
- [Mediciones](mediciones.csv) en las 28 parejas por perfil. La mediana de intervalos se mantuvo en 16,7 ms. Alta pasó de 364 a 375 llamadas y de 1.158.456 a 1.251.723 triángulos. Eco pasó de 202,5 a 210 llamadas y de 674.969 a 725.021 triángulos. La geometría subió 0,52 y 0,50 MiB, respectivamente. Son medianas por encuadre. En el [suplemento](../c4n/mediciones.csv), los siete puntos quedan libres a pie en ambos perfiles.
