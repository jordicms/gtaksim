# D1 en pausa · estado de la rama de trabajo al 20 de diciembre

**Fuera de la entrega de C.** El último cambio de viario incluido en la entrega es `0808b54` (`fidelidad/cierre-c`). Esta copia conserva `3550e25` y la corrección `d483367` en `fidelidad/viario-cde`. Las fichas y capturas que siguen son provisionales. Las ocho casillas se mantienen pendientes en el mapa común y en `avance.json`. D2 y E carecen de cambios en el juego.

## Comprobaciones pendientes antes de dar D1 por cerrado

1. Repetir la serie íntegra de 100 trayectos en la misma revisión tras la última corrección de colisiones en los apoyos. Repetir también los 19 puestos de tráfico, los 13 itinerarios peatonales, aceras y llegadas. Usar `node scripts/fidelidad/recorridos.mjs d1` y sus modos `--trafico`, `--paseo`, `--pie` y `--comercios`. Los datos guardados ahora proceden de más de una revisión.
2. Contrastar con parcelas la proyección 16858 en Carles Salvador y los contactos de Bodolz y Gual indicados debajo. Verificar los accesos industriales, los viajes rápidos y el paso por delante de las puertas con las dos aportaciones presentes. Comprobar que la corrección condicional de la proyección se retire cuando exista una nueva huella.
3. Volver a comprobar en ambas calidades el paso inferior, el puente del ferrocarril y sus rampas. Revisar conducción, marcha a pie, salida y entrada en vehículo, cámara y rutas superpuestas. Las tomas guardadas son anteriores al último ajuste de colisiones. Comprobar también las transiciones con Querol, el lateral de Castelló y la variante al retomar los sublotes vecinos.
4. Ejecutar `npm run check` en el conjunto de D1 cuando se reanude y contrastar con la próxima base común. La pasada completa de 843 pruebas corresponde sólo al cierre de C. Mantener separados la revisión visual y los ensayos físicos en móvil. No hay validación de D1 con la candidata de integración.
5. Renovar las comparaciones afectadas y revisar los huecos de referencia descritos en el apartado de límites. Cerrar el mapa y la ficha únicamente tras comprobar el resultado.

## Qué se ha ensayado

- En el primer avance pasaron 83 pruebas de D1, continuidad, calles, Gual, naves, Castelló, Comba y centro. La nueva prueba de contacto en los extremos falló a 3,04 m del apoyo de la N‑340. Tras limitar la separación de pisos a la boca inferior, pasaron las siete específicas y una selección de 33 de D1, tráfico, recorridos, viajes, paseo guiado y parcelas. Las selecciones se solapan.
- La primera serie dio 96 llegadas y 4 contactos con el murete de Mas de Xiva. Se corrigieron los quiebros. En la repetición que estaba en curso al pausar, terminaron 72 de 72 pasadas sin contacto. La tabla conserva el último intento por ruta y vehículo, con 100 llegadas entre ambas series, 26.494,21 m y cero roces en esos últimos intentos. El mayor desvío de la guía fue 4,12 m. La repetición había comenzado antes de `d483367`.
- En la primera comprobación peatonal y de tráfico quedaron libres los 26 pasos y las 23 llegadas comerciales. Tras corregir la rampa se volvieron a observar siete puestos en el entorno de los puentes. Se vieron vehículos en 81 vías, peatones en 22 de 26 pasos y una espera máxima de 3,60 s. Los otros cuatro pasos quedan fuera de esa muestra reducida.
- Los 18 itinerarios repetidos con los cuatro vehículos fueron MasDeXiva, VueltaDelPoligono, HaciaLaFeria, HaciaElDesert, PuenteDelTren, Mediterrania, LasNaves, BajadaAPeral, BajoLaVariante, DelRecinto, ACastello, ATarragona, SalidaSur, Incorporacion, GiroAlEnlace, Polideportivo, EntradaSur, HaciaElOvalo.

---

## Ficha provisional de D1 · Del Desert a la entrada sur por el barranco de Farja

[Comparar en el juego](comparar.html) · [Fotos de calle y encuadres](calle.md) · [Recorridos](recorridos.md) · [Cómo leer las mediciones](../metodo.md) · [Mapa de las 167 casillas](../../alcance.png)

La referencia anterior corresponde a `f983257` con el código de `206e997`, al terminar C9. Hay 91 ejes con sección propia en D1, unos 5639 m dentro de la selección, 26 pasos, 131 plazas estimadas con 73 coches y 179 elementos colocados. [Secciones](secciones.csv) y [posiciones](mobiliario.csv).

## Casillas en estudio

| Casilla | Alcance | Eje (m) | Pasos | Plazas | Coches | Accesos | Sin sección (m) | Red a pie (m) | Vistas del juego |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| `-9,2` | sección | 563 | 0 | 0 | 0 | 0 | 0 | 126 | via-oeste, desert-cruce, mediterrania, industrial, camino-cantera, xiva-puente |
| `-8,2` | sección | 486 | 0 | 17 | 5 | 5 | 0 | 200 | desert-este, desert-poligono, xiva-giro, xiva-camino, font-tallada, naves, peral-curva, peral-norte, galileo |
| `-7,2` | sección | 917 | 8 | 38 | 22 | 4 | 0 | 199 | isaac-peral, cierva, cierva-sur, nacional, incorporacion, apertura, carril-salida, bodolz, antonio-puerto, carles-norte, bodega, bodega-este |
| `-6,2` | sección | 959 | 17 | 62 | 37 | 4 | 0 | 459 | glorieta, avenida-centro, corts, camp-farja, jutge-bajada, jutge-subida, carles-mercado, carles-curva, castello-gual, cruce-carles, puente-rio, cauce |
| `-9,3` | sección | 235 | 1 | 0 | 0 | 0 | 0 | 239 | talud, montemolino, desert-poniente, ferrocarril, bajada, sobre-vias |
| `-8,3` | sección | 203 | 0 | 0 | 0 | 0 | 0 | 208 | xiva, festival, descampado |
| `-7,3` | sección | 1353 | 0 | 0 | 0 | 0 | 0 | 117 | campo-este, cierva-enlace, camino-fib, salida-sur, bifurcacion, ramal-barcelona, rampa, desde-castello, cierva-isla, salida-cierva, enlace-castello, bajo-variante, paso-inferior, lateral, llegada, tablero, ascenso |
| `-6,3` | sección | 923 | 0 | 14 | 9 | 0 | 0 | 30 | acceso, recinto, parque, castello-central, pabellon, aparcamiento |

[Inventario por celda](casillas.csv). Los metros se redondean por casilla. La columna de red a pie incluye los caminos de partida. «Parcial» se mantiene cuando quedan vías rodadas sin sección, incluidos los servicios privados. «Sin calzada» describe la red rodada de la selección.

## Lectura del lugar y decisiones

**–9,2 y –9,3 · carretera del Desert.** V1–12. La CV-147 se eleva sobre las vías con pretil, defensa y baranda de malla verde. El tablero entre apoyos mide 46,81 m en la reconstrucción. Su rasante de −2,70 % baja hacia el polígono. Bajo él las vías siguen a unos 38 m de cota. En Montemolino se sigue la explanada junto a la caseta. La esquina antigua de la huella 9, cerca de (−1613,90, 610,30), invadía unos 1,8 m de la trayectoria recta. La curva y la cebra se han ajustado al espacio visible libre. En la bajada desde el puente no se admite el giro derecho al barranco. La señal de STOP afecta a la salida del paso, no a quien baja por la CV.

**–8,2 y –8,3 · Mas de Xiva y extremo de Isaac Peral.** Se mantiene el camino estrecho (3,24 m estimados), con los dos quiebros a la altura de (−1430,24, 595,38), murete bajo, pasamanos y senda lateral separados. V9 y PNOA permiten encajar el paso. La panorámica V10 salta al Tossalet y no prueba el borde de Xiva. La [modificación municipal, p. 28](https://ayto.benicassim.es/wp-content/uploads/2024/10/1.-Modificacion-puntual-DG-11-2021-77-completa-con-anexos-normativa-y-planos.pdf#page=28) estudia alternativas de acceso. La reserva de 18 m de otra alternativa no se ha trasladado a esta calle. El [dispositivo del FIB](https://ayto.benicassim.es/noticia/benicassim-coordina-el-dispositivo-especial-de-seguridad-para-el-fib-2026/) respalda la entrada por la carretera del Desert durante el festival. No se suponen barreras temporales permanentes.

**–7,2 · naves y N-340.** V13–24. La hilera de furgonetas de Isaac Peral se conserva. Al otro lado se interrumpe el cordón en vados y puntos de recogida. Galileo gira antes de la testera 16863. Se ha respetado el acceso junto a (−1280,95, 386,64). En la Cierva, las flechas y la cuña separan el sentido del polígono de los carriles de la variante. Se conservan las llegadas a las nueve fachadas de las naves.

**–7,3 · enlace.** V20–31. La N-340 incluye la salida sobre un tablero de 29,78 × 15,06 m, a unos 30,12 m de cota. Por debajo, dos carriles hacia la glorieta y uno hacia las naves, a unos 24,34 m. Las isletas bajas se distinguen de los cebreados pintados. La barrera de la Cierva sigue la cuneta común a los ramales. Desplazarla con un único eje habría invadido hasta 19 cm del espacio de giro. Las bocas del paso inferior y los pretiles superiores se comprueban por separado. GPS, circulación y cámara utilizan el mismo vano. La etiqueta del paso inferior distingue este enlace de la Comba.

**–6,3 · glorieta y polideportivo.** V32–36, V51–53. Se ha dibujado el óvalo ajardinado, sus letras de seto y el mástil central a partir del frente y de la planta, con radios, alturas y formas vegetales estimados. Se conservan el lateral de acceso, la reserva de estacionamiento, la batería oblicua y el tramo a pie. El retorno 40850411 entra hasta 5,50 m en D2 cerca de (−894,50, 598,80). Se resuelve en una sola pieza desde D1 para que no se superpongan las filas ni se duplique la curva.

**–6,2 · de Bodolz a Estadi.** V37–53. Se mantiene la parada de les Corts, la doble fila de palmeras y el mobiliario existente de Jutge Manuel Gual. Se diferencian las dos calzadas, las bandas bici del paseo, el paso del puente, los naranjos y la balaustrada junto a Carles Salvador. La [descripción de la conexión ciclista a Carmelitano](https://todobenicassim.com/benicassim-estrena-un-nuevo-carril-bici-que-enlaza-el-casco-urbano-con-la-carretera-del-desert/) apoya la continuidad. Las marcas se han ubicado con las vistas y el PNOA. Estacionamiento en línea en Camp de Farja y Estadi, en batería y oblicuo en Antonio Puerto. Las plazas contabilizadas excluyen las ya servidas por las escenas anteriores.

## Encuentros y límites

**Coordinación de la bodega.** Entre (−1113,60, 451,80) y (−1099,70, 453,50) la proyección 16858 cerraba unos 14 m de todo el ancho de Carles Salvador, incluido el paseo. En V37–38 y PNOA la cubierta se retira al norte de la calle. Para que la calle sea transitable hay una corrección local y reversible de su contorno en [bodega.js](../../../../src/viario/d1/bodega.js). Se aplica a imagen, colisión y paso peatonal sólo cuando coinciden exactamente los cinco vértices originales, dos plantas y 6,5 m de altura. No se edita la fuente privada. Una huella nueva del otro agente prevalece automáticamente. Conviene verificar juntos el chaflán (−1108,62, 449,61), la medianera y el acabado. El inventario de lindes conserva la intersección con el original para facilitar esa revisión.

Los otros cinco encuentros con huellas en el inventario son de trasdós, no de eje. En Bodolz hay tres máximos de 0,46 m, cerca de Z 368, 381 y 392. En Gual permanecen 0,62 m en (−1050,83, 424,82) y 1,22 m en (−1042,96, 399,76). Los anchos se miden al borde exterior proyectado, no como espacio peatonal garantizado hasta la fachada. Se respeta el frente privado. De los 13 accesos, dos corresponden a puertas identificadas en Castelló. En los once rebajes deducidos del frente se da el ancho y la cota sin asignar a ojo una finca o una puerta.

En los puentes la tabla de cotas usa la rasante del tablero. El MDT05 describe una sola superficie por celda. La diferencia mediana de 6,53 m en la CV incluye la trinchera del tren. Pendientes, gálibos, altura de barandas y anchos se han estimado entre apoyos a partir de PNOA, MDT05 y las fotos. Falta un levantamiento de los dos alzados, el acceso a Xiva visto desde el lado del recinto y una vista frontal de los once rebajes. Se mantiene la salida por el extremo oeste de la CV hasta el primer nudo existente, sin cambiar su dirección ni la calle exterior.

[Puertas y cotas](accesos.csv) · [Contactos con parcelas y huellas](lindes.csv) · [Pendientes y control con el MDT05](cotas.csv) · [Pasadas del PNOA](../ortofotos.md).

## Comprobación jugable

100 recorridos con cuatro modelos, 26494.21 m en total. 665.97 m caminados con el personaje. 82 vías con tráfico. 26 de 26 pasos cruzados por peatones. La espera máxima registrada entre 19 observaciones es de 16.1 s. [Itinerarios, velocidades y puntos de observación](../../../../scripts/viario-d1/recorridos.json).

La primera serie de conducción encontró el mismo murete con los cuatro coches en Mas de Xiva. Se corrigió el eje y se repitieron las cuatro pasadas. Se volvieron a ensayar los giros y los tramos con barrera nueva. En Mediterrània la mayor espera en el primer puesto bajó de 90,95 a 0,95 s al dejar libre el giro. Al alejarse el jugador, el peatón que ya ha iniciado un paso termina de cruzarlo. Se evita que quede parado en el límite de actividad de 145 m. La comprobación de accesibilidad incluye el puente ferroviario entrando por la rampa y la salida a pie en altura. El contador de empalmes de acera sólo reconoce extremos con idéntico código de vía en dos sectores, no los cambios de identificador en un cruce.

## Coste en las mismas cámaras

| Perfil | Fase | Vistas | Llamadas | Triángulos | Geometría (MiB) | Mediana (ms) | P95 (ms) | Libres a pie |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Alta | antes | 71 | 429 | 1095455 | 160.17 | 16.7 | 16.8 | 71 |
| Alta | después | 71 | 426 | 1237996 | 163.78 | 16.7 | 16.8 | 71 |
| Eco | antes | 71 | 326 | 729883 | 137.76 | 16.7 | 16.7 | 71 |
| Eco | después | 71 | 325 | 824620 | 141.5 | 16.7 | 16.7 | 71 |

Medianas entre vistas, incluida la de sus percentiles 95. Muestras breves con cámara fija a 1280 × 720 en Alta y 844 × 390 en Eco táctil. La carga del equipo varió entre tomas. [Mediciones](mediciones.csv) · [Matrices, hora, proyección y fotogramas](lecturas.json) · [Cámaras](camaras.json).

Se han comparado 71 cámaras por perfil. La mediana de triángulos aumenta aproximadamente un 13 % en ambos y la de geometría en 3,61 MiB en Alta y 3,74 MiB en Eco. Se ha mantenido la cadencia mediana de estas vistas. En las tomas de los puentes la cámara se fijó a la cota de la obra terminada también para el estado anterior. De ahí que antes pueda verse una copa en lugar de la calzada elevada.
