# Viario D1 · Del Desert a la entrada sur por el barranco de Farja

Comparar en el juego · [Fotos de calle y encuadres](calle.md) · [Recorridos](recorridos.md) · [Cómo leer las mediciones](../metodo.md) · Mapa de las 167 casillas

D1 cubre el tramo entre el Desert, el barranco de Farja, la entrada desde la N‑340 y el recinto ferial. Para probarlo en la copia local, abre las doce salidas de juego. El plano de salidas permite localizar los dos niveles y los puntos de partida, numerados igual que en la guía. Si la copia acaba de crearse, ejecuta primero `npm run build` en la raíz y conserva el archivo Brisa.html junto a la carpeta docs.

[Qué probar en cada casilla](pruebas.md#pruebas-que-respaldan-cada-casilla) · [Resultados](pruebas.md) · [Límites de parcela](revision-accesos.md) · [Notas para integración](integracion.md) · [Siguiente propuesta](../d2/README.md)

La referencia anterior corresponde a la compilación local de `5d29e3a`. Hay 91 ejes con sección propia en D1, unos 5.639 m dentro de las ocho casillas, 23 pasos, 135 plazas estimadas con 74 coches y 243 elementos colocados. [Secciones](secciones.csv) y [posiciones](mobiliario.csv).

## Casillas

| Casilla | Alcance | Eje (m) | Pasos | Plazas | Coches | Accesos | Sin sección (m) | Red a pie (m) | Vistas del juego |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| `-9,2` | sección | 563 | 0 | 0 | 0 | 0 | 0 | 126 | via-oeste, desert-cruce, mediterrania, industrial, camino-cantera, xiva-puente, paso-cantera, retorno-cantera, comba-stop, comba-arranque, comba-carretera, comba-poniente, comba-sur, comba-oeste, comba-flechas |
| `-8,2` | sección | 486 | 0 | 14 | 7 | 4 | 0 | 200 | desert-este, desert-poligono, xiva-giro, xiva-camino, font-tallada, naves, peral-curva, peral-norte, galileo, nave-tres, nave-cinco, acceso-galileo, sport-salut, morales, cruce-cantera |
| `-7,2` | sección | 917 | 6 | 40 | 20 | 1 | 0 | 199 | isaac-peral, cierva, cierva-sur, nacional, incorporacion, apertura, carril-salida, bodolz, antonio-puerto, carles-norte, bodega, bodega-este, cruce-ciclista, giro-gual, balizas, rebaje, restriccion, cordon-bodolz, bici-norte, porton-peral, banco-puerto, curva-puerto |
| `-6,2` | sección | 959 | 16 | 63 | 37 | 2 | 0 | 459 | glorieta, avenida-centro, corts, camp-farja, jutge-bajada, jutge-subida, carles-mercado, carles-curva, castello-gual, cruce-carles, puente-rio, cauce, cancela-norte, cancela-sur, ambulatorio, reserva, farja-desde-sur, alto-carles, instituto, reserva-bus |
| `-9,3` | sección | 235 | 1 | 0 | 0 | 0 | 0 | 239 | talud, montemolino, curva-molino, subida-molino, rellano-molino, pretil-molino, desert-poniente, ferrocarril, bajada, sobre-vias |
| `-8,3` | sección | 203 | 0 | 0 | 0 | 0 | 0 | 208 | xiva, festival, descampado, cierre-xiva, caseta-xiva |
| `-7,3` | sección | 1353 | 0 | 0 | 0 | 0 | 0 | 117 | campo-este, cierva-enlace, camino-fib, salida-sur, bifurcacion, ramal-barcelona, rampa, desde-castello, cierva-isla, salida-cierva, enlace-castello, bajo-variante, paso-inferior, lateral, llegada, tablero, ascenso |
| `-6,3` | sección | 923 | 0 | 18 | 10 | 0 | 0 | 30 | acceso, recinto, parque, castello-central, pabellon, aparcamiento, portones, isleta-recinto |

[Inventario por celda](casillas.csv). Los metros se redondean por casilla. La columna de red a pie incluye los caminos de partida. «Parcial» se mantiene cuando quedan vías rodadas sin sección, incluidos los servicios privados. «Sin calzada» describe la red rodada de la selección.

## Lectura del lugar y decisiones

En las tablas, las posiciones y dimensiones decimales sirven para repetir la colocación en el juego. La resolución de las fuentes, la ocultación por copas y la perspectiva impiden medir con precisión centimétrica. Las 139 referencias [V1–V139](calle.md) proceden de 97 panorámicas. Hay 126 vistas de noviembre de 2024 y siete de 2025. En las seis vistas más antiguas (V25–26, V35–36, V50 y V76) las isletas, setos, barandas y marcas pueden haber cambiado. La V76, de 2008, solo sirve de contraste histórico. Se han contrastado con los dos [mosaicos PNOA](../ortofotos.md) que empiezan en (−1620, 360) y (−1080, 360), el parcelario y el [MDT05](../metodo.md). Los pasos se cuentan por viales atravesados. Las plazas son estimaciones, sin sumar las escenas que ya tenían vehículos.

### −9,2 · bajada del Desert y Mediterrània

**Observado.** En V3–8 y V11–12 terminan las defensas, se abren las entradas de zahorra y se ve el paso sobre el barranco. La señal prohíbe el giro a la derecha al bajar por el Desert. El STOP de V8 corresponde al camino que desemboca desde el puente. La vía paralela al tren tiene márgenes sin acera.

**Aplicado y comprobado.** Perfil de la CV que pasa de 9,17 m con arcenes a 6,51 m. Entrada industrial, radios, vallas de seguridad, baranda y transición hacia la Comba. En `via-oeste` y, desde la casilla contigua, `talud` se comprueba que la franja de rodadura no caiga en la trinchera. La cota real junto al extremo norte necesita una sección topográfica. No se prolonga la explanación por el lote vecino.

**La Comba.** En V126–133 se distingue un segundo STOP al salir a la CV‑147. En la ortofoto, la raya va aproximadamente de (−1494.43, 496.93) a (−1487.68, 489.29), unos 10,2 m que corresponden solo al sentido de salida. Se conserva el eje de la red. El ensanche se abre en los últimos 31 m y se conecta con el arcén en firme. La guía y el tráfico preparan el giro hacia el puente antes de la línea central. La entrada hacia el ferrocarril queda libre. Ver desde la carretera.

En V11 se leyó inicialmente 30 desde lejos. Se ha dado prioridad a las vistas más próximas V134 y V137–139, en las que se lee **20 km/h en ambos sentidos**. La señal de curva hacia el tren comparte farola. El otro límite está entre el arcén y el cerramiento. Se han comprobado las cuatro flechas de los paneles desde la calzada hacia poniente y desde el norte. Las alturas de las copas del margen y del talud, el tamaño de las placas y la distancia entre los soportes son estimaciones.

**Cantera.** El eje antiguo atravesaba la nave 3580 a lo largo de 16,37 m. La ortofoto deja la pista al sur. Se ha desplazado la traza, con 1,36 m de firme en los aproximadamente 1,54 m más estrechos entre la nave y el lindero. V120–121 muestran la embocadura de Mediterrània. V122–123 no permiten medir el paso interior. Comparar la aproximación, el paso y el regreso.

### −9,3 · ferrocarril y Montemolino

**Observado.** V1–2 y PNOA sitúan el esviaje, defensas en ambos márgenes, baranda con malla verde y farolas en un lado. V109–117 confirman dos carriles, paso de peatones oblicuo, loseta de espera, escalera con descansos y pasamanos verdes, banco, contenedor, farola y señal de 40 en la rampa. La foto desde Montemolino muestra vegetación al otro lado del cierre oeste. La huella 9 de la ciudad sigue pendiente de revisión por arquitectura.

**Aplicado y comprobado.** El tablero mide 46,81 × 10,16 m entre referencias de cálculo y desciende un 2,70 % hacia el polígono en el modelo. Las vías quedan por debajo. El fondo de la trinchera y los estribos se calculan aparte. En Montemolino quedan 5,76 m de firme, con centro de circulación a 1,49 m del eje salvo en la llegada norte a la Y, a 1,31 m. El recorrido de los peatones ambientales termina donde se pierde la acera junto a la bifurcación. La tangente de salida no sirve para calcular la prioridad en la cebra. Se comprueba la distancia por el carril, se deja libre el desembarco y se frena en los dos sentidos. El coche que llega desde el sur pide paso en la bifurcación antes de franquear la cebra. Si el paso está ocupado por un peatón ambiental, el coche permanece fuera del cruce y deja que los demás lo usen.

**Ajuste entre niveles.** Dos tramos principales, dos rellanos y un último tramo corto enlazan el vado y el andén del puente. El MDT05 no distingue peldaños. Para salvar los 2,74 m entre las superficies de juego se estiman 17 contrahuellas de 16,1 cm y 1,58 m de ancho total. La pendiente, las alturas absolutas, el número de peldaños, la longitud de los apoyos y el gálibo son aproximaciones. El paso a pie por la escalera no constituye un itinerario accesible sin escalones. Comparar `sobre-vias`, `ferrocarril`, `montemolino`, `curva-molino`, `subida-molino`, `rellano-molino` y `pretil-molino`.

### −8,2 · naves de Peral, Galileo y Font Tallada

**Observado.** V6, V13–17, V54, V57–63, V67, V71 y V100–103 distinguen la batería de furgonetas, el cordón, los contenedores, los portones y la baranda del cauce. En Galileo el margen junto a la pared sur es una pestaña de hormigón. En Font Tallada, V71 identifica una rampa entre pilares. El nombre del visor difiere del eje del juego.

**Aplicado y comprobado.** Los dos fondos de acera siguen las alineaciones de las naves. El eje de Galileo gira antes del testero 16863. Se conservan el encuadre del portón y la llegada (−1280.95, 386.64) del callejero. La ruta a pie se mantiene por el norte en Galileo y por el lado libre frente a la banda estrecha de Peral. Comparar `peral-curva`, `nave-tres`, `nave-cinco` y `acceso-galileo`. La vista `morales` corresponde al frente industrial de Font Tallada. El taller del recinto se comprueba en −6,3.

**Salida del Desert.** Se ha recorrido en los dos sentidos la rama que bordea por el este la construcción 3579. La anchura se estima en 2,20 m en el cruce con la pista. Se mantienen el ancho y la dirección de la pista de la casilla vecina en Z = 360.

### −8,3 · Mas de Xiva

**Observado.** V9 y V72 confirman asfalto estrecho sin marcas, un murete bajo, el margen de tierra y la senda. El visor usa el topónimo Tossalet. V10 salta al paso próximo y por sí sola no acredita el firme de Xiva.

**Aplicado y comprobado.** Son 3,24 m de anchura estimada con dos quiebros junto a (−1430.24, 595.38). Se prueban la curva, el paso en coche y el recorrido a pie de 142 m. Comparar `xiva`, `festival` y la aproximación norte `xiva-giro` en −8,2. La [modificación municipal, p. 28](https://ayto.benicassim.es/wp-content/uploads/2024/10/1.-Modificacion-puntual-DG-11-2021-77-completa-con-anexos-normativa-y-planos.pdf#page=28) y el [acta de octubre de 2024, p. 21](https://ayto.benicassim.es/wp-content/uploads/2025/02/CONVOCAT-Y-ACTA-PLENO-04-10-2024-Ordinaria-CAST.pdf#page=21) contemplan alternativas y una posible sección de 18 m con reserva para peatones y bicicletas. No se ha dibujado esa ampliación sin evidencia de obra. El [dispositivo del FIB](https://ayto.benicassim.es/noticia/benicassim-coordina-el-dispositivo-especial-de-seguridad-para-el-fib-2026/) es temporal. Quedan por medir el extremo del camino desde el recinto y los cambios de uso durante eventos.

**Pistas.** V118–119 muestran la cancela al oeste del camino. Se respeta el cierre y se conserva la tierra al otro lado. En V124–125 se distingue el acceso al sur de la caseta 3690. Se ha ajustado la curva hasta recuperar el camino original. Comparar la cancela y la caseta. Las tres huellas se mantienen completas. Las vistas `descampado` y `campo-este` conservan la tierra del tramo central y oriental del camino. No hay referencia suficiente para situar en ellas un firme urbano permanente. Ver [anchuras y cotas](revision-accesos.md#pistas-de-la-cantera-y-de-xiva).

### −7,2 · Cierva, Carles Salvador y Bodolz

**Observado.** V18–21, V37–42, V58, V64 y V77–87. La vía ciclista está al este del ramal norte de Bodolz y al oeste del ramal sur. La [descripción municipal de la conexión ciclista](https://ayto.benicassim.es/noticia/26-kilometros-de-carril-bici-la-apuesta-de-benicassim-por-la-sostenibilidad-la-vida-sana-y-disfrutar-de-fantasticas-vistas/) y la [prolongación a Carmelitano](https://todobenicassim.com/benicassim-estrena-un-nuevo-carril-bici-que-enlaza-el-casco-urbano-con-la-carretera-del-desert/) ayudan a interpretar las marcas. Las ampliaciones distinguen cuadrados ciclistas, paso peatonal y STOP.

**Aplicado y comprobado.** Ajuste de la carretera junto a las naves y de la incorporación. Doble sentido ciclista, cordón, salida obligatoria en cada brazo, balizas, arbolado, banco, pretil y continuidad del andén del barranco. En Antonio Puerto hay una sola cebra, ya en Carles Salvador. La curva de la bodega deja un mínimo de 1,24 m de acera geométrica al sur. Ver `bodega`, `bici-norte`, `giro-gual`, `balizas` y `curva-puerto`. La huella 16858 debe revisarse con arquitectura.

### −7,3 · paso inferior y variante

**Observado.** V20–32 y V73–76 distinguen las tres bandas del paso inferior, el ceda del carril central y la flecha que continúa. Las limitaciones 80, 60 y 40 y la curva anunciada corresponden al ramal de salida. Se distinguen las isletas altas de las cuñas pintadas.

**Aplicado y comprobado.** Tablero de 29,78 × 15,06 m, incluyendo salida. Cota de juego próxima a 30,12 m, con el nivel inferior a unos 24,34 m. Dos carriles hacia la glorieta y uno hacia las naves. Las barreras y los muros coinciden con la geometría de colisión, con continuidad al dejar las bocas. Se comprueba el cruce simultáneo en los dos sentidos entre las cuñas. Comparar `paso-inferior`, `tablero`, `ascenso` y el inicio del ramal `carril-salida` en −7,2. No se dispone de alzado de obra.

### −6,2 · Les Corts, Gual, Estadi, puente de Castelló e instituto

**Observado.** V43–51, V55–56, V65–70, V88–93 y V104–108. Se corrige la lectura inicial de V47. Al norte del cruce de Castelló se reconoce la cebra, al sur hay cuadrados de bici sobre la banda roja. En Les Corts se conservan las paradas de autobús. En Querol, el instituto tiene reserva de autobuses y arbolado sobre loseta. El [directorio municipal](https://ayto.benicassim.es/mapa-4/) y el visor identifican Estadi frente al ambulatorio.

**Aplicado y comprobado.** Acera de loseta a ambos lados del puente, baranda, bandas de aproximación, STOP antes de Castelló y prohibición de giro. Las dos manos de Gual mantienen los bancos, palmeras y portales. La fila ante el centro de salud deja unos 3,96 m libres entre bandas y se retrae junto al banco y la reserva azul. En la [boca de Estadi](cruce.md) se comprueban el giro completo entre las dos curvas de bordillo y la loseta de la esquina de Marabrasa. Se comprueban los recorridos al ambulatorio y a las cancelas de Castelló. Ver `corts`, `ambulatorio`, `farja-desde-sur`, `alto-carles`, `instituto` y `reserva-bus`. Faltan medidas de las cancelas reales y del espacio de transferencia de la reserva.

**Ajuste al unir D3.** El corte en X = −900 dejaba el final de las aceras de Camp de Farja y de Carles Salvador dentro de la calzada del puente, 11 cm por encima. Se ha abierto la boca que faltaba en cada una y la pista ciclista baja a la calzada. El trazado y los anchos no cambian. Está en la [ficha de D3](../d3/README.md#uniones-con-los-lotes-vecinos).

### −6,3 · glorieta, recinto y pabellón

**Observado.** V25, V32–36, V51–53 y V94–99. El óvalo tiene talud, letras recortadas en seto y pieza vertical. Se distingue el cordón informal, el STOP del aparcamiento, las dos isletas pintadas y las balizas verdes.

**Aplicado y comprobado.** Los radios del óvalo y su vegetación son estimados. Se mantiene la vía lateral, el acceso a la pista y el giro de Querol. Los dos portones del taller y la entrada del aparcamiento quedan enrasados. El último punto de coche del taller está al sur de D1 y se conserva. Ver `portones`, `isleta-recinto`, `pabellon` y `glorieta`, esta última tomada un metro antes del límite norte. El material y la ocupación de la batería de tierra al este se revisarán con la celda vecina.

## Encuentros y límites

### Bordes compartidos

- **Norte, Z = 360.** Los laterales de Font Tallada, la incorporación desde las naves y los dos frentes de la salida de Bodolz llegan a los tramos del centro. Se mantienen los coches y el mobiliario que ya aportaban esas escenas. El navegador se ha probado a los dos lados de cada corte en todos los sentidos admitidos.
- **Oeste, X = −1620.** Se mantiene el empalme con el acceso existente de la CV hasta el primer nudo. La explanación del paso de Montemolino se desvanece en el límite. El camino de la vía conserva la pendiente transversal del terreno de partida al llegar a la esquina norte. El dato de cota de ese margen es provisional.
- **Este, X = −900.** Querol (40850411) entra hasta 5,50 m en la celda contigua y regresa, cerca de (−894.50, 598.80). Se resuelve la curva completa una sola vez. No duplicar su pintura, sus filas ni su acera en el siguiente lote. Queda por precisar el material y la ocupación de la explanada al este. El extremo del BUS frente al instituto se verificará con la prolongación.
- **Sur, Z = 720.** Los lazos y las dos rasantes de la N‑340 se reincorporan al suelo existente. Se comprueba el cruce del límite de la vía del recinto. Los puntos de viaje de los negocios que aparcan fuera del rectángulo permanecen en su sitio. Al continuar hacia Aquarama conviene revisar dónde termina la separación de sentidos, las entradas al lateral y los enlaces de los caminos de festivales.

### Alturas e incertidumbre

En la CV‑147 el tablero se ha modelado entre las cotas 46,48 y 45,22 m, con un acuerdo de cinco metros en cada extremo. El ferrocarril cruza en esviaje, a unos 38,04 m en el centro. En la N‑340 el tablero va de 30,06 a 30,18 m. La diferencia de niveles cerca del centro es de 5,78 m, de la que hay que descontar el canto del tablero para estimar la altura libre. Las cotas del juego sirven para probar el contacto de las ruedas, la transición del peatón, el GPS y la cámara. No equivalen a un levantamiento de la obra.

El MDT05 da una sola cota por posición y resuelve mal las estructuras estrechas, los muros y los taludes. En la CV‑147 la mediana de la diferencia entre el tablero y el MDT es +6,53 m, en la vía paralela al tren +4,01 m y en la N‑340 +0,12 m. En los dos carriles inferiores 373006095 y 373006099 las medianas son +0,39 y −0,03 m. Se han respetado los encuentros con el terreno y las parcelas ya dibujadas. Falta medir la coronación de los muros y los fondos del cauce y del desmonte, sobre todo desde el norte de la vía paralela.

### Parcelas

La cubierta de la bodega 16858 tenía una proyección sobre unos 14 m de Carles Salvador. La corrección heredada de D1 sigue condicionada a la firma completa de esa huella. Una actualización del contorno, la altura o el número de plantas la desactiva. No se han editado los datos de las fincas. Las puertas de Castelló y la esquina 9 de Montemolino se conservan. Se detallan [los encuentros con arquitectura, las cinco rampas y el acceso al recinto](revision-accesos.md). Las dos filas de la bodega en el inventario de lindes muestran el contorno original para que la discrepancia se pueda revisar.

[Puertas y cotas](accesos.csv) · [Contactos con parcelas y huellas](lindes.csv) · [Pendientes y control con el MDT05](cotas.csv) · [Pasadas del PNOA](../ortofotos.md).

## Comprobación jugable

100 recorridos con cuatro modelos, 26.448,19 m en total. 665,97 m caminados con el personaje. 83 vías con tráfico. 23 de 23 pasos cruzados por peatones. La espera máxima registrada entre 19 observaciones es de 8,4 s. [Itinerarios, velocidades y puntos de observación](../../../../scripts/viario-d1/recorridos.json).

Los 13 paseos y los 23 destinos comerciales se verificaron con la misma revisión. En la serie de terminal se completaron los 100 trayectos sin roces. En el navegador se repitieron los 100 en Alta y los 100 en Eco con el cálculo físico de los vehículos y resolución de contactos Rapier, sin impactos. Se ensayaron los cinco cambios de coche a peatón y de vuelta en las dos calidades. Se comprobaron los 20 enlaces de acera y los 40 sentidos posibles de los 24 cortes de GPS. Las 45 pruebas de D1 están incluidas en las 937 de `npm run check`.

[Informe completo, pruebas y límites](pruebas.md) · [Fotos en marcha](pruebas.md#capturas-en-marcha) · [Aparición en cada salida](arranques.csv) · [Rutas por modelo](rodadura.csv).

## Coste en las mismas cámaras

| Perfil | Fase | Vistas | Llamadas | Triángulos | Geometría (MiB) | Mediana (ms) | P95 (ms) | Libres a pie |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Alta | antes | 112 | 436,5 | 1.112.470 | 160,63 | 16,7 | 16,75 | 112 |
| Alta | después | 112 | 440 | 1.313.710 | 164,94 | 16,7 | 16,75 | 112 |
| Eco | antes | 112 | 147,5 | 504.812,5 | 131,59 | 16,7 | 16,7 | 112 |
| Eco | después | 112 | 147,5 | 624.255,5 | 135,88 | 16,7 | 16,7 | 112 |

Medianas entre vistas, incluida la de sus percentiles 95. Muestras breves con cámara fija a 1280 × 720 en Alta y 844 × 390 en Eco táctil. La carga del equipo varió entre tomas. [Mediciones](mediciones.csv) · [Versiones y encuadres](lecturas.json) · [Matrices y fotogramas](comparabilidad.json) · [Cámaras](camaras.json).

Respecto a la base, la mediana de triángulos por vista sube un **18,1 % en Alta y un 23,7 % en Eco**. La memoria estimada de geometría aumenta 4,31 y 4,29 MiB, respectivamente. Carles Salvador acumula el mayor incremento de triángulos en los dos perfiles. Castelló con Gual presenta el mayor número total en D1. Estas dos ubicaciones y el paso inferior son puntos de control para la próxima prueba en móvil.

Las dos calidades se probaron en el mismo ordenador. El perfil Eco usa emulación táctil. Falta el contraste en un teléfono físico. Ver el [estudio de intervalos y la repetición de Galileo](pruebas.md#comparación-gráfica-y-cadencia). La revisión del código es `02aa7ef`. [Huellas](revision.json).
