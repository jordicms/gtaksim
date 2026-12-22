# Viario D2 · Del recinto a Els Terrers por el carrer dels Frares

[Comparar en el juego](comparar.html) · [Pruebas](pruebas.md) · [Fotos de calle](calle.md) · [Fuentes y método](lecturas.md) · [Estudio previo](estudio.md) · [Aquarama y la bajada a la playa](accesos.md)

D2 enlaza el lateral del recinto, donde acababa [D1](../d1/README.md), con la playa. Baja de la T de Tauro a Ferrandis por Frares y sigue por el lateral hasta la puerta de Aquarama. Las ocho casillas del [estudio](estudio.md) están aplicadas. El [inventario](../avance.json) pasa de 98 a **106 de 167**.

Son 32 ejes con sección propia, 13 pasos de peatones, 131 plazas estimadas con 67 coches y 121 elementos colocados. Los datos de lo aplicado son las [secciones](aplicado/secciones.csv), el [mobiliario](aplicado/mobiliario.csv), las [rasantes](aplicado/rasantes.csv), los [cruces](aplicado/empalmes.csv) y las [llegadas](aplicado/llegadas.csv). Las tablas que no están en la carpeta `aplicado` son las del estudio.

## Casillas

| Casilla | Estado | Eje con sección (m) | Sin sección (m) | Pasos | Plazas | Coches | Vistas |
|---|---|---:|---:|---:|---:|---:|---|
| `-6,4` | sección | 336 | 0 | 1 | 4 | 2 | [empalme](comparar.html#empalme), [curva](comparar.html#curva), [tauro](comparar.html#tauro), [stop-frares](comparar.html#stop-frares), [cebra-tauro](comparar.html#cebra-tauro), [margen](comparar.html#margen) |
| `-7,5` | parcial | 270 | 342 | 0 | 0 | 0 | [repsol](comparar.html#repsol), [surtidores](comparar.html#surtidores), [pista](comparar.html#pista), [nacional](comparar.html#nacional), [cipreses](comparar.html#cipreses), [puerta](comparar.html#puerta), [separacion](comparar.html#separacion) |
| `-6,5` | parcial | 261 | 152 | 0 | 0 | 0 | [explanada](comparar.html#explanada), [buddha](comparar.html#buddha), [aparcamiento](comparar.html#aparcamiento) |
| `-5,5` | parcial | 260 | 18 | 0 | 0 | 0 | [bolera](comparar.html#bolera), [kristal](comparar.html#kristal), [barko](comparar.html#barko), [bandas](comparar.html#bandas), [paso-bici](comparar.html#paso-bici), [ciclo](comparar.html#ciclo) |
| `-4,5` | sección | 411 | 0 | 4 | 28 | 15 | [ferrocarril](comparar.html#ferrocarril), [stop-bici](comparar.html#stop-bici), [isleta](comparar.html#isleta), [campo](comparar.html#campo), [chales](comparar.html#chales), [quatre-vents](comparar.html#quatre-vents), [rejilla](comparar.html#rejilla), [pistas](comparar.html#pistas) |
| `-3,5` | sección | 725 | 84 | 7 | 54 | 25 | [mas-frares](comparar.html#mas-frares), [albacete](comparar.html#albacete), [nariz](comparar.html#nariz), [sur](comparar.html#sur), [ida](comparar.html#ida), [mediana](comparar.html#mediana), [jaume-norte](comparar.html#jaume-norte), [jaume-sur](comparar.html#jaume-sur), [glorieta](comparar.html#glorieta), [sant-pasqual](comparar.html#sant-pasqual), [callejon](comparar.html#callejon), [giro](comparar.html#giro), [sufera](comparar.html#sufera) |
| `-2,5` | sección | 257 | 0 | 1 | 37 | 20 | [vados](comparar.html#vados), [vives](comparar.html#vives), [forn](comparar.html#forn), [garajes](comparar.html#garajes) |
| `-1,5` | sección | 47 | 180 | 0 | 8 | 5 | [frares-mar](comparar.html#frares-mar), [parada](comparar.html#parada), [marquesina](comparar.html#marquesina), [cruce](comparar.html#cruce), [terrers](comparar.html#terrers), [espejo](comparar.html#espejo), [estrecho](comparar.html#estrecho), [escalera](comparar.html#escalera), [madera](comparar.html#madera) |
| **Total** | | **2.567** | **776** | **13** | **131** | **67** | |

«Parcial» quiere decir que quedan vías rodadas sin sección, incluidas las privadas. En −1,5 los metros sin sección de D2 son los de Ferrandis, que ya tenía la suya. En −3,5 son los arcos de la glorieta, que se dibujan como anillo.

## Rasantes, antes que pintura

El estudio encontró pendientes del 21 % en Ferrocarril y en la pista ciclista. No venían del relieve. El juego calcula la altura según la distancia a la costa, y la línea de costa salta mar adentro al seguir el espigón de Els Terrers. Ese salto levantaba una loma transversal, con hasta 2,6 m de más junto a la isleta de Ferrocarril.

- **Loma del espigón.** [sinEspigon](../../../../src/viario/d2/rasante.js) descuenta ese salto solo en su franja. No se ha usado la cota bruta del MDT ni se ha tocado el bancal de la bolera.
- **Puerta de Aquarama.** El terreno de la sala y el del parque se cortaban en Z = 1049, con un escalón de 21,2 cm. Ahora la cota continúa de uno a otro.
- **Resultado.** La pendiente máxima en los ejes de D2 pasa del 21,7 al 8,8 %. El mayor salto en 10 cm pasa de 21,4 a 0,9 cm. Diez anexos de los chalés de Frares cambian de paredes vistas al desaparecer la loma, y por eso se ha regenerado `data/familias.json`. Ver [antes](aplicado/rasantes-antes.csv) y [después](aplicado/rasantes.csv).

## Ficha de cada casilla

Los anchos son estimaciones en planta sobre la ortofoto y las fotos de calle. No son un levantamiento.

### −6,4 · Empalme con D1 y T de Tauro

El lateral sigue con los 6,94 m, las aceras a ras y el cordón de D1. El cordón y la acera interior se cierran en curva. En la boca de Frares hay raya de detención, STOP pintado y en poste, y la cebra detrás. Se conservan la loseta roja, las caravanas y el taller. El árbol genérico de la esquina de Tauro desaparece, porque no figura en V4 ni en V5.

Vistas: [empalme](comparar.html#empalme), [curva](comparar.html#curva), [stop-frares](comparar.html#stop-frares).

### −7,5 · N-340, Repsol y puerta del parque

La Nacional llega con cuatro carriles hasta la gasolinera y el de levante se cierra en Z 945. Después tiene dos carriles de 3,6 m y arcenes de unos 2 m. Se amplió con [E5](../e5/README.md), que guarda sus vistas. El lateral queda en 5,3 m sin raya central. No se tocan la marquesina, los surtidores, los cipreses ni la tapia. La pista del oeste (46581980) y los viales de Repsol conservan su dibujo.

Vistas: [repsol](comparar.html#repsol), [nacional](comparar.html#nacional), [puerta](comparar.html#puerta).

### −6,5 · Buddha, aparcamiento y vial de la explanada

El tramo de loseta con bordillo acaba antes de la tapia, como en V7. El vial de la explanada baja de 5,9 a 4,2 m. El interior de Aquarama se deja como estaba.

Vistas: [buddha](comparar.html#buddha), [explanada](comparar.html#explanada), [aparcamiento](comparar.html#aparcamiento).

### −5,5 · Frares junto a la bolera

Calzada de 7,3 m, acera de hormigón del lado de los locales y tierra enfrente. La acera se interrumpe en la explanada de Kristal y El Barko, que conserva su pavimento y sus 15 plazas de [ocio.js](../../../../src/ocio.js). Los dos pares de bandas blancas cerca de X = −750 son de aviso y no cebras. Se añade la señal que prohíbe girar a la derecha. La entrada de servicio sin salida (26181776) queda sin tráfico de paso, porque los coches se atascaban al dar la vuelta y ocupaban Frares.

Vistas: [bolera](comparar.html#bolera), [kristal](comparar.html#kristal), [bandas](comparar.html#bandas).

### −4,5 · Cruce de Ferrocarril y chalés

La pista ciclista mide 3 m, es verde en el cruce y teja en el tramo recto, y tiene su propio STOP a cada lado de Frares. El coche circula por un carril aparte, con otro radio. En la bifurcación están la isleta en cuña, con balizas, y la marca de 30. Tras el cruce hay 6,1 m de calzada, cordones, alcorques y loseta de dos tonos. En Quatre Vents, la rejilla y el ceda quedan antes de la cebra.

Vistas: [ciclo](comparar.html#ciclo), [stop-bici](comparar.html#stop-bici), [isleta](comparar.html#isleta), [chales](comparar.html#chales), [rejilla](comparar.html#rejilla).

En `isleta` la cámara mantiene la altura de la imagen anterior y por eso mira desde unos 4,3 m sobre el suelo nuevo. Hay una [segunda toma a la altura de los ojos](isleta-a-pie.webp).

### −3,5 · Mediana, glorieta de Jaume I y Sufera

Frares se separa en dos ramales de 3,6 y 3,7 m con mediana plantada y un paso con refugio. La glorieta tiene isleta con seto, gorjal y un anillo de 7,5 m. En Jaume I hay doble línea continua. Albacete y Sant Pasqual admiten un coche a la vez. Desde Frares no se gira a Sufera, y al salir de Sufera se gira a la derecha.

Vistas: [mediana](comparar.html#mediana), [glorieta](comparar.html#glorieta), [jaume-sur](comparar.html#jaume-sur), [sufera](comparar.html#sufera).

### −2,5 · Frares de sentido único

Un carril de 3,4 m entre dos cordones que se cortan en las bocas, los vados y la cebra del horno. Donde el muro de los chalés queda a 4 m del eje, entre X = −350 y −313, no se aparca en ese lado. Los cordones se cortan antes de la parada del horno para que el coche quepa al llegar.

Vistas: [vados](comparar.html#vados), [forn](comparar.html#forn), [vives](comparar.html#vives).

### −1,5 · STOP de Ferrandis y salida al mar

D2 llega hasta la avenida con el STOP y dos aceras. Ferrandis, su bici roja, la parada, la cebra y la madera ya estaban hechas en [survey.js](../../../../src/survey.js), [terrersRoad.js](../../../../src/terrersRoad.js) y [boardwalks.js](../../../../src/boardwalks.js), y no se redibujan. El pasillo entre las dos fincas mide 1,55 m y empieza detrás de la acera de la avenida.

Vistas: [frares-mar](comparar.html#frares-mar), [cruce](comparar.html#cruce), [estrecho](comparar.html#estrecho).

## Tráfico

Dos atascos no se deshacían solos y ya no se forman. Medidos con las mismas seis semillas, tres minutos cada una:

| Sitio | Causa | Espera máxima antes | Ahora |
|---|---|---:|---:|
| Pista de poniente, (−1120, 928) | Dos coches de frente en un codo estrecho junto a la salida de Repsol, y quien sale de Repsol metía el morro en la N-340. | 176 s | 9,8 s |
| Glorieta de Jaume I, (−414, 988) | El mapa une la entrada y la salida en un punto y los coches se cruzaban de morro. Ahora cada uno va por su lado de la isleta. | 130 s | 3,9 s |

## Qué se ha dejado fuera

- **Avinguda de Ferrandis Salvador** (23995838 y su bici 95948733) y la **madera** (1585525383). Ya las dibuja otro módulo.
- **Interiores de Aquarama** (26209634, 26209635 y 26209636), **Repsol** (469217220, 469217221 y sus viales) y la **pista del oeste** (46581980).
- **Caminos interiores de las manzanas** de −2,5. Falta acreditar que sean de paso público.
- **Aparcar en Albacete sur más allá de Z = 1051,6.** Los jardines quedan a 4,1 m del eje y no cabrían el coche y la acera.
- **Árboles genéricos.** El generador ponía árboles y farolas repetidos junto a las vías sin sección. En las vías de D2 se sustituyen por los que muestran las fotos. Los árboles colocados a mano siguen en su sitio.

## Pendiente de confirmar en la calle

- La ampliación anunciada y el posible badén de Ferrocarril. No se han dibujado.
- El desnivel, los peldaños y el pasamanos de la bajada a la playa. No se afirma que sea accesible.
- El sentido de Albacete sur, la prioridad del callejón de Sant Pasqual y el régimen de las cancelas de Aquarama.
- Los anchos de las aceras frente a Vives, de 1,2 a 1,4 m en la foto.
