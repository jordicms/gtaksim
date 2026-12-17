# Secciones y sentido de los recorridos

[Volver al lote A](README.md) · [Inventario de los 209 ejes](tramos.csv) · [Fuentes y fotos V](fuentes.md) · [Límites de parcela](encuentros.md)

Se cruzó cada segmento de la polilínea con el perímetro. **27 ejes empiezan fuera de A**. Se revisó su continuidad aunque el primer punto no estuviera en la casilla. En la tabla se anota una sola vez cada vía, en la primera casilla que toca según el orden del encargo. Los números de la columna A indican todas las casillas que atraviesa. En el CSV, los extremos corresponden al perfil recortado cuando se ha cambiado y al eje de origen completo cuando se ha conservado.

## Cómo leer el inventario

- **69 ejes de origen admitían motor**. 66 incluyen al menos un tramo de navegación con centro en A. Otros dos, el extremo de les Creus y la transición norte de Sant Tomàs, se conservan en su red original y se cuentan por intersección, aunque su primer arco tenga el punto medio fuera. El Pouet se retira de la navegación ordinaria.
- **140 ejes excluidos del motor en la base** se mantienen como tales. Hay 72 caminos a pie, 27 escaleras, 18 accesos de servicio filtrados, 12 vías peatonales, 7 sendas y 4 vías ciclistas. La columna de vistas del CSV queda vacía si solo consta el contraste en planta. No se atribuye una comprobación fotográfica a cada escalera o fondo privado.
- **→** indica el sentido desde el primer extremo hacia el segundo en el CSV. **↔** significa que la red admite ambos sentidos, lo que puede exigir alternar el paso. **Acceso** se reserva para entrar o salir de un destino. El tráfico generado no lo usa como atajo. El modo libre permite maniobrar con el coche y no hace cumplir por la fuerza todas las señales.
- **Ancho** es el ancho útil de la banda de circulación, sin contar plazas, acera ni franja ciclista. En Gran Avinguda se añade el tramo de transición de 9,90 a 6,60 m. «Base» indica que se conserva la sección existente, que puede tener un tratamiento propio en el juego. La columna de ancho de origen del CSV procede del mapa y no siempre equivale al asfalto visible. La anchura publicada de Tirant lo Blanc (5 m) incluye el estacionamiento.
- Los márgenes izquierdo y derecho del CSV se miden desde el eje en su sentido almacenado. Incluyen las bandas laterales. El cero indica que no se genera una acera ordinaria en ese lado. La acera del Moll se ensancha entre sus esquinas y la de Joaquín Ibáñez cambia junto al pabellón. Se da la sección de referencia, con la variación en [curbs.js](../../../src/viario/curbs.js). Las cifras son estimaciones visuales salvo donde se indica fuente de medida.
- **P / E** cuenta pasos lógicos y posiciones de estacionamiento de la capa nueva. No incluye las plazas preexistentes ni multiplica una cebra al pasar sobre varias bandas. Las 178 posiciones incluyen las reservas azules y los emplazamientos sin líneas individuales. No es un censo municipal. De las 34 referencias puntuales de cruce se dibujan 29 pasos unitarios. Se agrupan los extremos de Estació y Peris y se conserva la marca ciclista de Tramuntana sin añadir otra cebra.
- Las vistas se citan para lo que muestran, a veces solo la embocadura del tramo. Se completan con la red, las parcelas y las ortofotos O1 a O4 de [fuentes.md](fuentes.md). El tramo sin evidencia suficiente conserva la solución mejor respaldada. Las indicaciones de acceso describen la versión jugable y no constituyen una guía de circulación real.

## Continuidades peatonales

La vía 23946341 enlaza les Creus a pie, distinta del tramo motorizado 170564756 al este de Bayer. La calle peatonal 23921073, entre la Corte y el paseo, pasa de la cinta genérica a una plataforma de 7,84 m en el modelo, con franjas, sombra y un canal central. En el encuentro con el paseo se respeta la cota existente. La vía 34437785 guía las tablas hacia la playa. Las sendas de los peatones simulados se calculan con los obstáculos del juego, además de la red de origen. Se han verificado por muestreo las sendas activas del lote, los pasos, el acceso a la torre y los itinerarios de viaje rápido. No se ha recorrido manualmente cada una de las 140 vías sin motor.

## Tramos de la red de partida

### A1 · -6,-2 · Sant Tomàs y la Constitució

| Vía OSM | Nombre en el mapa | A | Red | Ancho (m) | P / E | Vistas | Criterio y límites de la comprobación |
|---|---|---|---|---:|---|---|---|
| [23911143](https://www.openstreetmap.org/way/23911143) | Carrer Sant Tomàs | 1 · 2 | ↔ | 6,60 | 2 / 0 | V01 V02 V06 V08 V46 V65 | Dos carriles, eje discontinuo, reserva amarilla y aparcamiento heredado. Aceras con discos y cenefas. |
| [23946323](https://www.openstreetmap.org/way/23946323) | Carrer Bayer | 1 · 2 · 3 | → acceso | base | 0 / 0 | V43 V44 V48 | Acceso local en A. Se conserva el firme del centro y la vía continua hacia el norte. |
| [23957476](https://www.openstreetmap.org/way/23957476) | Carrer de Correus | 1 | → | base | 0 / 0 | V44 | Boca de Correus en Bayer. Se conserva la sección y la dirección de la red. Falta todo el tramo oriental. |
| [23957721](https://www.openstreetmap.org/way/23957721) | Carrer el Trinquet | 1 | → acceso | base | 0 / 0 | V04 | Se conserva el interior de Trinquet. Se trata la entrada a cota de acera, las motos y las balizas desde Sant Tomàs. |
| [23958106](https://www.openstreetmap.org/way/23958106) | Carrer del Metge Segarra | 1 | → | 3,32 | 2 / 11 | V01 V05 V45 | Hacia el interior. Margen de la fuente con aparcamiento, otra acera más estrecha, dos pasos y accesos laterales. |
| [23976870](https://www.openstreetmap.org/way/23976870) | Carrer dels Dolors | 1 · 2 | → acceso | 3,12 | 0 / 0 | V03 V07 V09 V42 V66 | Els Dolors hacia el sur. Plataforma compartida, franjas y reserva de aperturas. Sin tráfico de paso. |
| [23977033](https://www.openstreetmap.org/way/23977033) | Carrer de Mossén Oliver | 1 | → | 3,18 | 1 / 0 | V01 V02 V03 | Aproximación por Mossén Oliver en sentido a la iglesia. Cebra junto al encuentro con Sant Tomàs. |
| [23977069](https://www.openstreetmap.org/way/23977069) | Carrer de Mossén Oliver | 1 | → acceso | base | 0 / 0 | V03 | Brazo interior de Oliver. Acceso local. Falta contravista desde el borde occidental. |
| [24450541](https://www.openstreetmap.org/way/24450541) | Sin rótulo | 1 | ↔ acceso | 3,09 | 0 / 0 | V05 V45 | Acceso a estacionamiento en la Font. Eje útil desplazado para librar la fachada, un solo carril compartido. |
| [97410879](https://www.openstreetmap.org/way/97410879) | Carrer Sant Tomàs | 1 | ↔ | 6,60 | 3 / 1 | V01 V02 V04 V44 | Sant Tomàs al norte. Eje discontinuo, cortes de aparcamiento y amarillos de motos. No se cuentan dos veces coches preexistentes. |
| [170564756](https://www.openstreetmap.org/way/170564756) | Carrer de les Creus | 1 | → borde | base | 0 / 0 | V43 | Extremo al este de Bayer. Se conserva el pequeño tramo motorizado. No prolongar hasta la iglesia sobre 23946341. |
| [468723579](https://www.openstreetmap.org/way/468723579) | Carrer Sant Tomàs | 1 | ↔ borde | base | 0 / 0 | V04 | Primeros 0,8 m hasta el límite norte. Se mantiene el empalme original y el desdoblamiento exterior. |
| [766315721](https://www.openstreetmap.org/way/766315721) | Sin rótulo | 1 | → acceso | 3,64 | 1 / 0 | V45 | Paso a la batería y reserva de motos. Cebra y balizas. |
| [766512566](https://www.openstreetmap.org/way/766512566) | Sin rótulo | 1 | → acceso | base | 0 / 0 | V45 | Conector occidental del estacionamiento. Se conserva como acceso local. |

### A2 · -6,-1 · Els Dolors y las conexiones del centro

| Vía OSM | Nombre en el mapa | A | Red | Ancho (m) | P / E | Vistas | Criterio y límites de la comprobación |
|---|---|---|---|---:|---|---|---|
| [23957512](https://www.openstreetmap.org/way/23957512) | Carrer del Escriptor Josep Barberà i Ceprià | 2 · 3 | → acceso | 3,18 | 0 / 0 | V46 | Plataforma a cota común con banda lateral de bolardos. Acceso restringido en la boca oeste. |
| [23957548](https://www.openstreetmap.org/way/23957548) | Carrer de la Pau | 2 · 3 | → acceso | base | 0 / 0 | V08 V10 V48 | La Pau. Calle de acceso y recorrido peatonal, sin tráfico general de paso. No se ha leído la excepción horaria. |
| [23970224](https://www.openstreetmap.org/way/23970224) | Carrer Quatre Camins | 2 | → | base | 0 / 0 | V66 | Quatre Camins. Se conserva la rama exterior. Se respeta el cierre al giro hacia el norte por Els Dolors. |
| [23970225](https://www.openstreetmap.org/way/23970225) | Carrer de Bad Salzdetfurth | 2 | → | 3,18 | 0 / 0 | V09 V42 V65 | Bad Salzdetfurth hacia Sant Tomàs. Adoquín y bolardos interrumpidos. La prohibición en la plaza corresponde al otro ramal. |
| [23995531](https://www.openstreetmap.org/way/23995531) | Carrer del Secretari Chornet | 2 · 3 | → acceso | base | 0 / 0 | V47 V52 | Secretari Chornet. Se conservan terrazas, conexión con el aparcamiento y sentido de la red. V47 solo cubre la esquina. |
| [105892229](https://www.openstreetmap.org/way/105892229) | Carrer de l'Estatut | 2 · 3 | → acceso | base | 0 / 0 | V48 | L’Estatut. Se conserva la entrada hacia Bayer y su tratamiento previo, sin atajo de paso en A. |

### A3 · -5,-1 · Plaça de l’Estació y Mossén Elíes

| Vía OSM | Nombre en el mapa | A | Red | Ancho (m) | P / E | Vistas | Criterio y límites de la comprobación |
|---|---|---|---|---:|---|---|---|
| [23920891](https://www.openstreetmap.org/way/23920891) | Plaça de l'Estació | 3 | → | 3,58 | 0 / 0 | V10 V49 | Brazo oeste, acceso por la glorieta. La cebra se contabiliza en 586081313. |
| [23957917](https://www.openstreetmap.org/way/23957917) | Carrer de Mossén Elíes | 3 | ↔ | 6,58 | 1 / 0 | V11 V13 | Dos carriles hacia el antiguo recinto de la estación, curva a trazos y cebra ancha. La fila existente no se repite. |
| [24011190](https://www.openstreetmap.org/way/24011190) | Carrer de Leopoldo Querol | 3 | → | 3,52 | 2 / 3 | V51 V52 | Rama hacia el sur. Corte de la fila frente a la salida y dos pasos, sin invadir el giro de la plaza. |
| [24806992](https://www.openstreetmap.org/way/24806992) | Carrer de Miquel Peris i Segarra | 3 | → | 3,42 | 2 / 20 | V12 V52 | Miquel Peris oeste. Fila paralela y pasos largos que incluyen las otras bandas. |
| [24808068](https://www.openstreetmap.org/way/24808068) | Carrer de Miquel Peris i Segarra | 3 | → | base | 0 / 0 | V12 V51 | Ramal hacia la plaza. Conserva el corredor, pendiente de foto longitudinal. |
| [62295048](https://www.openstreetmap.org/way/62295048) | Sin rótulo | 3 | ↔ acceso | base | 0 / 0 | V10 V50 | Paso interior de la plaza en la entrada a la glorieta. Se conserva como acceso local. |
| [62295049](https://www.openstreetmap.org/way/62295049) | Plaça de l'Estació | 3 | → | 3,96 | 1 / 0 | V49 V50 | Enlace de la glorieta y la calle oeste. Un sentido y cebra junto a la isla. |
| [62295055](https://www.openstreetmap.org/way/62295055) | Plaça de l'Estació | 3 | → | 3,98 | 1 / 0 | V49 V50 | Aproximación oriental a la glorieta, ceda y paso propio. |
| [62295067](https://www.openstreetmap.org/way/62295067) | Plaça de l'Estació | 3 | → | base | 0 / 0 | V49 V50 | Rama de salida de la isla. Conserva su eje de red. |
| [69908686](https://www.openstreetmap.org/way/69908686) | Plaça de l'Estació | 3 | → | 3,41 | 0 / 0 | V11 V49 | Cara este del Moll. El paso largo llega desde 105892228. El límite de acera sigue el cambio de anchura. |
| [105892227](https://www.openstreetmap.org/way/105892227) | Plaça de l'Estació | 3 | → | base | 0 / 0 | V51 V52 | Conector del sur de Estació, corte de plazas para girar en Querol. |
| [105892228](https://www.openstreetmap.org/way/105892228) | Plaça de l'Estació | 3 | ↔ | 6,32 | 1 / 25 | V11 V49 | Dos sentidos. Batería a un lado, paralelo al otro, una única cebra prolongada y mástiles. |
| [223025593](https://www.openstreetmap.org/way/223025593) | Carrer de Miquel Peris i Segarra | 3 | → | 3,42 | 0 / 3 | V12 V52 | Miquel Peris este. Tráfico de vuelta. Cebras unificadas con 24806992. |
| [246433478](https://www.openstreetmap.org/way/246433478) | Carrer del Secretari Chornet | 3 | → | base | 0 / 0 | V47 V52 | Secretari Chornet a Peris. Se mantiene la conexión de un sentido. |
| [246433479](https://www.openstreetmap.org/way/246433479) | Carrer del Secretari Chornet | 3 | → | base | 0 / 0 | V12 V52 | Enlace corto en el centro del aparcamiento. Circulación original. |
| [246433480](https://www.openstreetmap.org/way/246433480) | Sin rótulo | 3 | → acceso | base | 0 / 0 | V12 V52 | Extremo del pasillo de aparcamiento. Se restringe el tráfico de paso. |
| [246433481](https://www.openstreetmap.org/way/246433481) | Sin rótulo | 3 | → acceso | 3,18 | 0 / 15 | V12 V52 | Pasillo de aparcamiento. El refugio y la cebra se coordinan con ambas calzadas. |
| [297971729](https://www.openstreetmap.org/way/297971729) | Carrer de la Torre Sant Vicent | 3 · 4 · 5 | → | 3,04 | 5 / 0 | V13 V14 V15 V16 V17 V20 V53 | Tramo alto hacia Elíes, con vía ciclista sobre baldosa y separador. Rebajes, bancos, aparcabicis y sombra. |
| [441532831](https://www.openstreetmap.org/way/441532831) | Plaça de l'Estació | 3 | → | base | 0 / 0 | V49 V50 | Brazo de acceso norte desde Estació. Conserva la dirección del anillo. |
| [586081313](https://www.openstreetmap.org/way/586081313) | Plaça de l'Estació | 3 | → | 3,58 | 1 / 16 | V10 V51 | Fila oblicua, baranda y una cebra en la conexión a la Pau. |
| [664892722](https://www.openstreetmap.org/way/664892722) | Sin rótulo | 3 | → | base | 0 / 0 | V49 V50 | Arco sur de la glorieta de Estació. Isla plantada y borde bicolor compartidos. |
| [664892723](https://www.openstreetmap.org/way/664892723) | Sin rótulo | 3 | → | base | 0 / 0 | V49 V50 | Arco oeste, continuidad en el borde norte. |
| [664892733](https://www.openstreetmap.org/way/664892733) | Sin rótulo | 3 | → | base | 0 / 0 | V49 V50 | Arco este, continuidad en el borde norte. |

### A4 · -4,-1 · Polideportivo, Tirant y Tramuntana

| Vía OSM | Nombre en el mapa | A | Red | Ancho (m) | P / E | Vistas | Criterio y límites de la comprobación |
|---|---|---|---|---:|---|---|---|
| [24002847](https://www.openstreetmap.org/way/24002847) | Carrer de Tirant lo Blanc | 4 | → | 3,00 | 0 / 11 | V14 V38 | Salida hacia el norte, 3 m de paso y 2 m de reserva de estacionamiento. Sin inventar otra cebra. Ver estudio municipal. |
| [24003242](https://www.openstreetmap.org/way/24003242) | Carrer de Joaquín Ibáñez García | 4 · 5 | ↔ acceso | 3,06 | 0 / 8 | V36 | Ida y vuelta en carril compartido. Corrección del eje libre entre la fila sin pintura y la acera. Disco de maniobra de radio 6,14 m. |
| [24003243](https://www.openstreetmap.org/way/24003243) | Carrer d'Oceania | 4 · 5 | → | 3,20 | 0 / 0 | V16 V36 | Hacia Torre. STOP, conexión al fondo de saco y aceras hasta los dos rebajes. |
| [24003378](https://www.openstreetmap.org/way/24003378) | Carrer Tramuntana | 4 | ↔ | 4,62 | 0 / 0 | V16 V53 | Doble sentido de acceso. STOP y salida solo hacia el centro. Cruce ciclista separado del paso peatonal. |
| [1484721810](https://www.openstreetmap.org/way/1484721810) | Sin rótulo | 4 | ↔ acceso | base | 0 / 0 | V14 V15 | Acceso de servicio a las pistas. Se protege la continuidad de la acera y las bicicletas en la boca. |

### A5 · -3,-1 · Gran Avinguda Jaume I

| Vía OSM | Nombre en el mapa | A | Red | Ancho (m) | P / E | Vistas | Criterio y límites de la comprobación |
|---|---|---|---|---:|---|---|---|
| [24034630](https://www.openstreetmap.org/way/24034630) | Carrer de José Santa Cruz Teijeiro | 5 · 6 | ↔ acceso | 3,33 | 0 / 0 | V41 V56 | Salida estrecha a Torre. Sin franjas ni aceras en la parte contrastada. Verificar los últimos metros al fondo. |
| [170565003](https://www.openstreetmap.org/way/170565003) | Sin rótulo | 5 | → acceso | base | 0 / 0 | V56 | Boca de servicio al lado del supermercado. Acceso local sin entrar en la parcela. |
| [224867485](https://www.openstreetmap.org/way/224867485) | Carrer de la Torre Sant Vicent | 5 · 6 · 7 | → | 3,04 | 4 / 0 | V19 V20 V21 V22 V23 V24 | Tramo bajo hacia el interior. Un carril y banda ciclista de dos sentidos al nivel de calzada sin aparcamiento. |
| [467794281](https://www.openstreetmap.org/way/467794281) | Gran Avinguda Jaume I | 5 | ↔ | 9,90 | 1 / 0 | V17 V19 V20 V55 | Aproximación desde el sur. Carril de giro y recto, doble continua y paso con semáforo. |
| [467794284](https://www.openstreetmap.org/way/467794284) | Gran Avinguda Jaume I | 5 | ↔ | 9,90 | 0 / 0 | V18 V19 V20 | Aproximación desde el norte. Giro a la derecha y recto. Detención sin dibujar otra cebra. |
| [467794289](https://www.openstreetmap.org/way/467794289) | Gran Avinguda Jaume I | 5 | ↔ | 6,60 | 0 / 10 | V18 V54 | Transición de tres a dos carriles mediante cuña, reserva y filas de aparcamiento. |
| [468909405](https://www.openstreetmap.org/way/468909405) | Gran Avinguda Jaume I | 5 | ↔ | 9,90 | 0 / 0 | V17 V55 | Continuación del brazo sur. Tres carriles y continuidad del eje hasta el límite. |

### A6 · -2,-1 · Torre Sant Vicent hasta la Corte

| Vía OSM | Nombre en el mapa | A | Red | Ancho (m) | P / E | Vistas | Criterio y límites de la comprobación |
|---|---|---|---|---:|---|---|---|
| [24019596](https://www.openstreetmap.org/way/24019596) | Carrer el Pouet | 6 · 7 | servicio sin GPS | 3,06 | 0 / 0 | V29 V57 | Servicio de reparto sin eje ni acera diferenciada. Sin conexión de coche ordinario con el paseo. |
| [24034631](https://www.openstreetmap.org/way/24034631) | Carrer de Mossén Escoin | 6 | ↔ acceso | 3,32 | 0 / 0 | V21 V37 | Mossén Escoin. Entrada estrecha sin marcas. Continuidad del eje de la red en el interior no visible. |
| [24034632](https://www.openstreetmap.org/way/24034632) | Carrer de Rafael Gil | 6 · 7 | → acceso | 3,24 | 0 / 0 | V40 | Rafael Gil hacia la Corte. Se corrige el doble sentido de partida por la prohibición de entrar desde la Corte. |
| [24034635](https://www.openstreetmap.org/way/24034635) | Carrer de Frai Bartolo | 6 | ↔ acceso | 3,23 | 0 / 0 | V39 | Frai Bartolo. Hormigón hasta el encuentro, sin acera lateral. La finca no se modifica. |
| [24883318](https://www.openstreetmap.org/way/24883318) | Carrer de Mossén Escoin | 6 | ↔ acceso | 3,22 | 0 / 0 | V37 | Ramal de Escoin. Se conserva el eje de acceso sin marcas. V37 solo cubre la boca principal. |
| [24883319](https://www.openstreetmap.org/way/24883319) | Carrer de Mossén Escoin | 6 | ↔ acceso | 3,22 | 0 / 0 | V37 | Segundo ramal de Escoin. Se conserva el eje sin marcas. Falta imagen de fondo. |
| [169409381](https://www.openstreetmap.org/way/169409381) | Carrer de la Corte | 6 · 7 | → | 3,19 | 1 / 11 | V24 V25 V40 V57 V58 V62 V63 V64 | La Corte hacia el norte. Parada, transición ciclista, contenedores, filas interrumpidas y nodos de acceso al aparcamiento realineados. |
| [1075174454](https://www.openstreetmap.org/way/1075174454) | Sin rótulo | 6 · 7 | → acceso | 5,08 | 0 / 44 | V58 V62 V63 | Pasillo público. Se invierte el circuito y se desdoblan filas en batería a ambos lados de la mediana peatonal. |

### A7 · -1,-1 · La Corte, alameda y paseo

| Vía OSM | Nombre en el mapa | A | Red | Ancho (m) | P / E | Vistas | Criterio y límites de la comprobación |
|---|---|---|---|---:|---|---|---|
| [1075174455](https://www.openstreetmap.org/way/1075174455) | Sin rótulo | 7 | → acceso | 5,08 | 0 / 0 | V63 | Boca norte. Salida a la Corte con señal de prohibición desde fuera. |
| [1075174456](https://www.openstreetmap.org/way/1075174456) | Sin rótulo | 7 | → acceso | 5,08 | 0 / 0 | V62 | Boca sur. Entrada desde la Corte junto a las dos plazas reservadas. |

### A8 · -1,0 · Ferrandis y Farcha

| Vía OSM | Nombre en el mapa | A | Red | Ancho (m) | P / E | Vistas | Criterio y límites de la comprobación |
|---|---|---|---|---:|---|---|---|
| [24842276](https://www.openstreetmap.org/way/24842276) | Avinguda de Ferrandis Salvador | 8 | ↔ | base | 0 / 0 | V30 V31 | Acceso sur a la rotonda por Ferrandis. Se conserva la sección costera. Reserva y canalización antes de la bifurcación. |
| [169409378](https://www.openstreetmap.org/way/169409378) | Sin rótulo | 8 | → | base | 0 / 0 | V30 V31 V35 | Anillo de Farcha. Un sentido. El guía abre el radio para el vehículo largo, sin conectar con el paseo. |
| [378023310](https://www.openstreetmap.org/way/378023310) | Avinguda de Ferrandis Salvador | 8 | → | base | 0 / 0 | V31 V35 | Salida del giro en Ferrandis. Cuña rayada y reservas. |
| [441637358](https://www.openstreetmap.org/way/441637358) | Avinguda de Ferrandis Salvador | 8 | → | base | 0 / 0 | V30 V35 | Entrada al giro de Farcha. Se cede a quien ya circula en el anillo. |

### A9 · 0,0 · Torre, parque y playa

Solo hay dos ejes sin paso de coche en esta casilla. Las vistas V33, V34 y V61 se usan para la pasarela y el parque. V34 y V61 proceden de esferas de la casilla contigua.
