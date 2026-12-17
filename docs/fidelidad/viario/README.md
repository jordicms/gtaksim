# Brisa · Calles del centro al Torreón

**Lote A listo para revisión visual local** · 17 de diciembre de 2026 · rama `fidelidad/viario-a`

[Abrir el comparador](comparacion.html) · [Jugar desde Sant Tomàs](../../../Brisa.html?ruta=centro-mar) · [Conducir desde la Corte](../../../Brisa.html?ruta=corte-estacio) · [Pruebas y coste](pruebas.md)

## Cómo probarlo

Abre **Brisa.html** desde el disco de la copia de trabajo. En **T → Ciudad → Rutas guiadas por la costa y el centro** hay dos salidas. Se pueden repetir en Calidad alta y Calidad eco. La tecla **G** permite parar y mirar alrededor. **X** alterna entre andar y correr. En pantalla táctil se usan el objetivo y el botón de correr. Para conducir o caminar libremente se puede salir de la ruta.

- **Sant Tomàs → Torreón**, 1,79 km a pie. El itinerario cruza frente a la iglesia, baja por Els Dolors y regresa a Sant Tomàs por Bad Salzdetfurth. Continúa por la Pau, la antigua estación, el Moll del Raïm y Mossén Elíes, pasa el polideportivo, se desvía al paso sur de Jaume I y cruza la Corte hacia la alameda. Pasa por el puente de Farcha, vuelve junto al parque y termina frente a la torre por la tarima. Merece la pena detenerse al cambiar de pavimento en la avenida y al abrirse la vista al mar.
- **La Corte → Plaça de l’Estació**, 683 m en coche. Desde la Corte se gira hacia el interior. En Torre Sant Vicent los dos tramos de calzada tienen ese sentido. Las bicicletas tienen su propia banda. Desde la Corte hasta el paseo se continúa a pie. Para ver tráfico ordinario hay que salir del recorrido guiado.
- **Comparación**. Usa el separador o las vistas emparejadas y cambia el perfil. El botón de referencia abre en el navegador la imagen real identificada en cada ficha. La distancia y el rumbo indican cuándo la cámara real está desplazada. Las 144 imágenes locales proceden de Brisa. La galería funciona sin red y se guarda fuera del juego.

En una copia recién extraída, con las dependencias del proyecto disponibles, `npm run build` genera tanto el autónomo como `web/index.html`. Desde la versión web se añaden `?ruta=centro-mar` o `?ruta=corte-estacio` a la URL de inicio. No hace falta activar el laboratorio.

## Criterio y alcance

Se partió de **main local `38723bfdfdce6baf462f61b6f2287ff9d97016c4`**, con los ancestros `7e3596f` (balconadas), `d7d1e45` (iteración 67) y `afb5750` (gráficos del juego habitual). Las vistas de referencia se guardaron antes de editar. La selección compartida de solo lectura contiene 167 claves únicas P1. Su SHA-256 es `8ba8a79df2ee9128b2a2ce6d6b1e75e93fef676e7db70020fd5df193b5669bf7`. A comprende nueve casillas. B, C, D y E conservan respectivamente 31, 50, 50 y 27, pendientes de la revisión conjunta.

- [Fuentes y observaciones](fuentes.md) identifica cuatro áreas de ortofoto, Catastro, el modelo del terreno, la red de partida y 66 vistas de calle fechadas. Las medidas de la reconstrucción son **estimaciones en metros** salvo el ancho publicado de Tirant lo Blanc. Una señal tapada, una sombra o el frente de un local no bastan para confirmar un tramo.
- [Secciones y sentidos](tramos.md) y [209 ejes en CSV](tramos.csv) distinguen lo modificado, lo conservado y los accesos locales. [Cámaras](camaras.md) sitúa 52 posiciones, incluidas las 36 del comparador. [Encuentros](encuentros.md) registra el límite de propiedad, las diferencias de cota y los puntos que dependen de la otra rama.
- La casilla es `[Math.floor(x/180), Math.floor(z/180)]`. Se han intersectado los segmentos completos con la cuadrícula, incluidos 27 ejes cuyo primer vértice está fuera. Hay 42 perfiles específicos y dos franjas ciclistas que se resuelven dentro de la sección de calle. Las 34 referencias puntuales de cruce se agrupan en 29 pasos. Las 178 posiciones de aparcamiento de esta intervención incluyen dos reservas azules. Se ocupan 93 en la partida inicial. El mobiliario y arbolado local suman 463 emplazamientos, incluido el poste central de la glorieta de la estación.
- **Verificado en este ámbito** significa que se ha comprobado el funcionamiento indicado en el juego y contrastado con las referencias citadas. **Parcial** indica que faltan datos para reproducir todo el lugar. **Sin comprobar** identifica una duda concreta. **No aplicable** indica que ese uso no se da en la casilla. Las cifras del juego no equivalen a un levantamiento de campo.

## Registro de las nueve casillas

Los ejes de la tabla son los de origen que tocan cada casilla, primero los que admitían coche y luego los demás. Pueden aparecer en dos filas. Los pasos se cuentan por su centro y las plazas por la posición del vehículo. Estas dos últimas columnas solo incluyen la capa de calles del lote A. Un cero puede corresponder a elementos que ya tenía el juego. La última columna abre una pareja de Alta.

| Orden | Casilla | Ejes con y sin motor | Pasos | Plazas ocupadas / total | Elementos locales | Comparar |
|---|---|---:|---:|---:|---:|---|
| A1 | `-6,-2` | 14 + 70 | 7 | 7 / 12 | 26 | [Sant Tomàs y la Constitució](comparacion.html#constitucio/Alta/par) |
| A2 | `-6,-1` | 9 + 1 | 2 | 0 / 0 | 109 | [Els Dolors y las conexiones del centro](comparacion.html#dolors-plaza/Alta/par) |
| A3 | `-5,-1` | 28 + 15 | 10 | 42 / 82 | 62 | [Plaça de l’Estació y Mossén Elíes](comparacion.html#vial/Alta/par) |
| A4 | `-4,-1` | 6 + 9 | 3 | 10 / 19 | 30 | [Polideportivo, Tirant y Tramuntana](comparacion.html#tirant/Alta/par) |
| A5 | `-3,-1` | 10 + 6 | 4 | 6 / 10 | 55 | [Gran Avinguda Jaume I](comparacion.html#jaume-eje/Alta/par) |
| A6 | `-2,-1` | 10 + 10 | 3 | 18 / 36 | 51 | [Torre Sant Vicent hasta la Corte](comparacion.html#corte/Alta/par) |
| A7 | `-1,-1` | 7 + 13 | 0 | 10 / 19 | 99 | [La Corte, alameda y paseo](comparacion.html#peatonal/Alta/par) |
| A8 | `-1,0` | 4 + 27 | 0 | 0 / 0 | 15 | [Ferrandis y Farcha](comparacion.html#rotonda/Alta/par) |
| A9 | `0,0` | 0 + 2 | 0 | 0 / 0 | 15 | [Torre, parque y playa](comparacion.html#torre/Alta/par) |

### A1 · Sant Tomàs y el entorno de la Constitució

**Observado** en O1, V01–06 y V43–45. Hay dos carriles, paso hacia la iglesia, una cuña junto a les Creus, balizas, reservas de motos, cenefas y discos en las aceras. La Constitució se alcanza por el entorno de les Creus. No hay un cruce directo nuevo con la plaza.

**Verificado en este ámbito**. Se modelan 6,60 m útiles de calzada, las bocas de Oliver, Trinquet y Els Dolors, la banda de estacionamiento de Metge Segarra y el eje corregido del servicio junto a la pared. Probados Sant Tomàs en ambos sentidos, Oliver hacia Sant Tomàs, la salida a la Font y el cruce a pie. La fila norte deja libre la llegada a Femavi.

**Parcial** en Bayer y Correus. Se mantienen los interiores peor documentados. Falta una vista mirando desde Correus hacia Bayer y otra desde la plaza hacia les Creus para comprobar los rebajes, el ancho entre postes y el final del pavimento. El horario de acceso de V03 queda sin comprobar.

### A2 · Els Dolors y las conexiones del centro

**Observado** en O1, V07–09, V42, V46–48 y V65–66. La plataforma tiene un centro gris, franjas rosadas, bolardos y arbolado. Los discos de prohibición cierran el brazo norte de Els Dolors desde la plaza y la entrada a Bad desde Sant Tomàs.

**Verificado en este ámbito**. Els Dolors se recorre hacia el sur con acceso local. Bad sale hacia Sant Tomàs. Se han separado las dos restricciones, los huecos entre postes y el paso de la Pau. El tramo a pie atraviesa la plaza sin entrar en los obstáculos. La navegación ordinaria evita usar como atajo las calles de acceso condicionado.

**Parcial** en Chornet, Estatut y Escriptor. La cadencia de postes entre las imágenes es aproximada. Falta una toma legible de la placa al entrar en Escriptor desde Sant Tomàs y dos vistas hacia la Pau desde Estatut y desde la esquina de Chornet. Las excepciones horarias siguen sin comprobar.

### A3 · Plaça de l’Estació, Peris y el Moll

**Observado** en O1, V10–13 y V49–52. Coches en diagonal hacia la antigua estación y en línea junto al Moll, travesías largas, separador pintado, isla vegetal de bordillo blanco y negro y curva de Elíes.

**Verificado en este ámbito**. La vía de doble sentido tiene 6,32 m útiles. Se modelan las filas de Peris, las reservas del Moll, el paso largo continuo y la isleta con colisión. Se han probado la entrada desde la Pau a pie, los dos brazos de Peris, los giros hacia la glorieta, Querol y la curva de Elíes con cuatro vehículos. El tramo guiado de coche termina en la plaza.

**Parcial** en la alineación de los portones y las rampas del lado del Moll. Fotografiar las entradas 22174 y 22175 desde la acera opuesta y la punta del separador mirando desde Peris. El diámetro del bordillo se ha ajustado en planta. Falta confirmar con la otra rama la rasante del entorno de la estación.

### A4 · Polideportivo, Tirant lo Blanc y Tramuntana

**Observado** en O2, V14–16, V36, V38 y V53. La banda de bicicletas va elevada frente al polideportivo. En Tramuntana el cruce ciclista con flechas y la cebra están separados. En Joaquín Ibáñez García se aparca en el lado de menor Z, sin divisiones pintadas. El [estudio de movilidad, p. 8](https://ayto.benicassim.es/wp-content/uploads/2025/10/5.-Inf-Movilidad.pdf#page=8) da 5 m para Tirant, con un sentido hacia el norte y estacionamiento.

**Verificado en este ámbito**. Se reparten los 5 m en 3 de circulación y 2 de aparcamiento. Se desplaza el eje útil de Joaquín Ibáñez, se ajusta la acera a las parcelas y se deja el ensanchamiento para volver por Oceania. Se han ensayado entrada, salida, giros de Tramuntana y Oceania hacia el centro, giro a Tirant y el paso a pie ante el pabellón. En los alcorques enrasados el tronco delimita la colisión.

**Parcial** en el reparto exacto de los 5 m, el radio libre del fondo de saco y los dos vados inferidos. Falta una vista desde ese fondo hacia Oceania y dos tomas de frente de 22445 y 22447 desde el lado contrario. Los huecos con rebaje en esta casilla son 22334 y 22445.

### A5 · Gran Avinguda Jaume I

**Observado** en O2, V17–20, V41 y V54–55. Desde el sur hay carril recto y giro a la izquierda hacia el centro. Desde el norte se gira a la derecha. Se ven las líneas dobles, los semáforos en brazo, el paso sur, el cruce ciclista y la detención del brazo norte sin otra cebra.

**Verificado en este ámbito**. Se modelan tres bandas de 3,30 m en el cruce, con transición a dos al norte. Los vehículos eligen carril antes de la línea. Las luces, los vehículos y los peatones comparten reloj. Se probaron las dos rectas de la avenida, los dos giros hacia el centro, las tres salidas legales de Torre y la espera del peatón. [Ver la aproximación contraria](comparacion.html#jaume-vuelta/Alta/par).

**Parcial** en el estrechamiento y los tres rebajes inferidos junto a Oceania y Torre. El ciclo de 46 s es una decisión de simulación. Para confirmarlo hace falta observar varias fases completas desde la esquina del supermercado. Falta una vista hacia el fondo de José Santa Cruz Teijeiro y fotos perpendiculares a los cierres 22321, 22324 y 22361.

### A6 · Torre Sant Vicent hasta la Corte

**Observado** en O2 y O3, V21–24, V37, V39, V56 y V64. La vía ciclista pasa al asfalto entre líneas blancas. Hay una acera arbolada y otra estrecha, con bocas de servicio sin pintura. La calzada no tiene fila de aparcamiento. Frai Bartolo tiene entrada de hormigón.

**Verificado en este ámbito**. Se mantienen 3,04 m útiles para el coche hacia el centro y se da continuidad al itinerario peatonal por el margen ancho. Los pasos se prolongan sobre la bicicleta. Se prueban el giro desde la Corte, el paso junto a la parada y el itinerario recto hacia Jaume I. Las plazas contabilizadas en A6 pertenecen al aparcamiento junto a la Corte.

**Parcial** en las bocas de Escoin y Frai Bartolo. Queda sin comprobar el punto exacto en que termina el acceso público. Se necesitan vistas mirando desde los extremos interiores hacia Torre y una vista frontal del acceso de servicio del supermercado. Se mantiene la delimitación de la base.

### A7 · La Corte, alameda y paseo

**Observado** en O3 y O4, V25–29, V40, V57–59 y V62–63. La Corte circula hacia el norte y recibe a Rafael Gil. Al aparcamiento público se entra por el sur y se sale por el norte. Las flechas y señales contradicen el sentido del mapa compilado. Los contenedores y la reserva de la parada interrumpen la fila. Al otro lado de la Corte, Torre Sant Vicent continúa como calle peatonal con dos hileras de árboles y faroles.

**Verificado en este ámbito**. Se invierte el circuito de las vías 1075174454–56, se ajustan las dos bocas y se comprueba entrada, giro, salida y paso recto. Hay 44 posiciones entre A6 y A7 en el aparcamiento público, incluidas las dos azules libres. El GPS de paso evita el aparcamiento y el Pouet. El coche sale de Rafael Gil hacia la Corte. La alameda, de 7,84 m en el modelo, enlaza a pie con el paseo.

**Parcial** en la autorización de reparto del Pouet, los vados y la vigencia de las reservas. Falta una toma desde el paseo mirando al Pouet hacia el interior que permita leer las excepciones, y otra de frente desde Bon Repòs hacia los portones y la conexión 1155259982. [Ver la alameda](comparacion.html#paseo/Alta/par).

### A8 · Ferrandis Salvador, puente de Farcha y rotonda del Torreón

**Observado** en O4, V30–32, V35 y V60. Los coches dan la vuelta antes del puente. Hay un disco bajo con señal y balizas, dos cuñas pintadas, contenedores y fin de las filas de aparcamiento. El paseo público sigue al otro lado.

**Verificado en este ámbito**. El centro de la isla está en X −69,17 y Z 151,67. Señal, balizas y colisión quedan dentro de un radio de 1,09 m. La vuelta de los cuatro modelos deja libre el disco. La ruta peatonal cruza el puente y vuelve por el lado del parque, separada del anillo. Se conservaron las plazas ya modeladas en Ferrandis.

**Parcial** para la distancia real al pretil y la cota del tablero. Falta una foto desde el borde sur del puente mirando al eje de la rotonda, con ambos extremos del bordillo y la última plaza visibles. La geometría del paso sobre el cauce queda para comprobación conjunta.

### A9 · Torre, parque y playa

**Observado** en O4 y V33–34, V61. La ortofoto permite situar el trazado de tablas y el arbolado. Las tres esferas son de junio de 2020. Solo V33 está situada en esta casilla y las otras dos se usan como referencia de material y ambiente. La referencia de la torre en obras tampoco acredita el estado actual.

**Verificado en este ámbito**. La conexión peatonal desde Farcha a la tarima y la llegada frente a la torre están libres. Se han añadido 18 pinos entre A8 y A9, dejando los ramales de acceso a la arena y la vista hacia el agua. [Vista hacia la playa](comparacion.html#playa/Alta/par). Calzada, carriles y estacionamiento **no aplicables** en A9.

**Parcial** en la alineación del parque. La posición exacta del monumento, su cierre, el encuentro de los peldaños y la vegetación del recinto quedan **sin comprobar** en la versión conjunta. Faltan vistas actuales desde la pasarela hacia poniente y desde la puerta del recinto hacia el mar. Se ha conservado la torre de la base.

## Puntos de unión con la otra rama

1. **Datos compartidos**. Se conservan `data/benicassim.json`, el parcelario y la generación de fachadas, jardines y cierres. [survey.js](../../../src/survey.js) incorpora [el plano local](../../../src/viario/plan.js) después de calcular los frentes de parcela. El paso previo que genera las familias queda fuera para que un coche aparcado no decida si se genera una valla. [Encuentros](encuentros.md) detalla quince puertas y una conexión de servicio con coordenadas, anchos y cotas. Seis rebajes ante huecos amplios son hipótesis. Las puertas siguen siendo sólidas.
2. **Superficie y colisión**. Se revisaron [streets](../../../src/streets.js), [streetContacts](../../../src/streetContacts.js), [terrersRoad](../../../src/terrersRoad.js) y los módulos de [avenida](../../../src/avenue.js). Se conservan sus tratamientos generales. [world.js](../../../src/world.js) recorta la malla sustituida y omite las marcas genéricas repetidas. La sección de [viario](../../../src/viario/sections.js) alimenta la superficie, los márgenes, las posiciones y la red. [region.js](../../../src/region.js) evita duplicar señales próximas. Los ajustes de [town](../../../src/town.js) y [aquatic](../../../src/aquatic.js) se ciñen al margen de Sant Tomàs y al espacio público del pabellón. [corte](../../../src/corte.js), [corteView](../../../src/corteView.js) y [torreonView](../../../src/torreonView.js) comparten el encuentro costero.
3. **Movimiento**. La integración con [sim](../../../src/sim.js), [navigation](../../../src/navigation.js), [traffic](../../../src/traffic.js) y [guidance](../../../src/guidance.js) usa los enlaces locales, las colas, los pasos y el radio de Farcha. Un destino dentro de una calle de acceso puede alcanzarse sin abrirla al tráfico de paso. El coche manejado a mano conserva la libertad de maniobra del juego. [coastTour](../../../src/coastTour.js), [tourUI](../../../src/tourUI.js) y [main](../../../src/main.js) conectan las dos salidas guiadas. No se han cambiado vehículos, iluminación, efectos ni laboratorio.
4. **Llegadas**. En [calles.json](../../../data/calles.json) cambia solo el punto de coche de Quatre Camins, Tirant lo Blanc y Encarnación Marzá, tres de 79 registros. En [locales.json](../../../data/locales.json) se retocan únicamente `point`, `walk`, `look`, `bends` o `entry` de 33 de 550 registros. Todos tienen la llegada a pie en A. Al combinar las ramas hay que conciliar estas claves con las puertas por identificador, sin sustituir el fichero entero ni regenerar el directorio.
5. **Empalmes exteriores**. Se conserva la corona completa de la glorieta de Estació, centrada en −824,52 / −180,34, con bordillo de radio 7,06 m, asfalto hasta 14,18 m y poste central al norte de Z −180. En Tramuntana se mantiene la tangente de navegación hasta el nodo de Z 1,6 para evitar un falso giro al borde. Las bandas laterales llegan hasta su sección de enlace aunque el eje se recorte justo en el límite. Fuera se mantienen las subdivisiones de las líneas originales.
6. **Llegadas que cruzan el límite**. El punto de coche de `el-mercado` pasa de −857,93 / 2,30 a −857,77 / 0,75 y el de `mala-pecora` de −1093,55 / −123,40 a −1093,73 / −123,42 para enlazar con el acceso a pie. `lerele-tasca` y `el-corb` mantienen sus puntos exteriores de coche, respectivamente −1087,30 / −41,82 y −842,75 / −186,57. Cambia la aproximación al local.

**Punto de parada**. Falta probar en una misma copia las aceras y las parcelas actualizadas, contrastar las cotas comunes y valorar si el recorrido se reconoce desde el suelo. La rama se entrega localmente para esa revisión. Los demás lotes quedan pendientes.
