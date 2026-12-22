# D2 · Cómo repetir el estudio

[Ficha de D2](README.md) · [Estudio previo](estudio.md) · [Encuentros con el parque y la playa](accesos.md)

La base jugable es `02aa7ef` en la rama `fidelidad/viario-d1-167`. La revisión `2603a3c` cambió documentación y alcance hasta D1. No hay un plan de D2 activo en el motor. Las mediciones sirven para preparar y repetir la comparación tras integrar D1.

## Fuentes y vigencia

- Selección de Jordi en `fidelidad-167/sectores.json`, SHA-256 `8ba8a79df2ee9128b2a2ce6d6b1e75e93fef676e7db70020fd5df193b5669bf7`. Las ocho claves son P1 de D. [Plano municipal de Benicàssim](https://turismo.benicassim.es/wp-content/uploads/2021/04/PLANO_BENICASSIM_2021.pdf) para nombres y conexiones. La red de la [base local](../../../../data/benicassim.json) procede de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Una pista o una entrada interior registrada en la red puede estar cerrada.
- Obra derivada de [PNOA Máxima Actualidad · IGN/CNIG](https://pnoa.ign.es/pnoa-imagen/visualizadores-y-servicios-web), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [scne.es](https://www.scne.es). Se reutilizan las [consultas del 20 de diciembre](../ortofotos.md) con origen (−1620, 720), (−1080, 720) y (−540, 720). Para el control del parque se usan también (−1620, 1080) y (−1080, 1080). Las fichas centrales del vuelo indican julio de 2024 y 25 cm. La retícula de 20 cm es el remuestreo local. La fecha del centro puede no representar todas las teselas de un mosaico.
- [Parcelas del proyecto](../../../../data/plots.json) y cartografía INSPIRE de la [Dirección General del Catastro](https://www.catastro.hacienda.gob.es/esp/inspire.asp), municipio 12028. Se ha comparado cada corte con los anillos en planta. No determinan por sí solos la titularidad, el paso legal, la altura libre o si hay una puerta abierta.
- [MDT05 del IGN](https://servicios.idee.es/wcs-inspire/mdt?service=WCS&version=2.0.1&request=GetCoverage&coverageId=Elevacion4258_5&subset=Lat(40.026,40.078)&subset=Long(0.038,0.091)&format=image/tiff) como control de la tendencia. Píxel del entorno de 5 m y respuesta en metros enteros. [Método común](../metodo.md). [72 vistas externas de calle](calle.md) con fecha, posición y orientación. [56 cámaras del juego](vistas.html) a las 15:43, dos calidades, antes de tocar D2.
- El Ayuntamiento [anunció medidas en Frares el 19/11/2025](https://ayto.benicassim.es/noticia/benicassim-refuerza-el-firme-de-los-principales-viales-de-la-zona-sur-dentro-del-plan-municipal-de-mejora-del-pavimento/). El anuncio no sitúa con precisión el badén. Conservar como incógnita hasta disponer de una imagen posterior. El [proyecto de la CV-149 del 09/06/2026](https://ayto.benicassim.es/noticia/benicassim-adjudica-el-proyecto-de-la-ultima-fase-de-la-cv-149-hasta-el-casco-urbano/) prevé ampliar Ferrocarril a 25 m. Aplicar esa cifra ahora alteraría la calle observada y los linderos. Para el recinto, el [análisis de accesos del 09/08/2022](https://ayto.benicassim.es/noticia/la-corporacion-municipal-de-benicassim-se-reune-para-analizar-los-accesos-al-recinto-de-festivales/) recoge planes de estacionamiento y caminos, sin garantizar la apertura actual de cada pista.
- El [cierre de pasos subterráneos en Ferrandis Salvador](https://ayto.benicassim.es/noticia/benicassim-procede-al-cierre-de-los-antiguos-pasos-subterraneos-de-la-avenida-ferrandis-salvador/) se anunció el 09/02/2024. Las fotos y la ortofoto muestran aquí una cebra en superficie. La bajada a la arena está más allá de la avenida. La [ficha de la playa](https://turismo.benicassim.es/playas/playa-elsterrers/) y el [plano de servicios de Els Terrers](https://turismo.benicassim.es/wp-content/uploads/2021/05/terrers3-4.pdf) sirven para identificar el paseo y los accesos del entorno. Una instalación de temporada o un punto accesible de la playa no acreditan una rampa en Frares.

## Lectura de los archivos

### Ejes y casillas

Se divide cada segmento de la polilínea original por todas las líneas X o Z múltiplos de 180 m. La clave se calcula sobre el punto medio de cada parte con `Math.floor` en ambos ejes. Se reúnen partes consecutivas en la misma casilla y se conservan las reentradas. [Ejes](ejes.csv) recoge los 123 fragmentos de 95 vías. La distancia `s` se mide en planta desde el primer vértice de toda la vía en el orden de la red. Una vía de sentido único conserva ese orden. Un 0 en `unico_en_red` significa que no consta la restricción en la base. Los campos de firme y acera vacíos indican ausencia de etiqueta. Ninguna etiqueta acredita el estado de calle.

[Casillas](casillas.csv) separa 49 ejes rodados (3.342,47 m) y 46 auxiliares (2.663,94 m), que incluyen bici, pasos y servicios sin circulación ordinaria. Un eje puede aparecer en varias casillas. Los totales se calculan antes de redondear. Las ocho sumas redondeadas al metro coinciden con la selección de Jordi. La vía 24004567 muestra por qué se recorta por tramos. Entra y sale en X = −1080 entre Z 861,28 y 869,56, queda fuera durante 30,47 m y reaparece en Z = 900. Se estudian 8,29 y 11,51 m. El hueco en −7,4 no se cuenta ni se corta en el juego.

### Secciones

Las 69 perpendiculares de [secciones.csv](secciones.csv) incluyen 66 estimaciones y tres incógnitas. Cada una contrasta una franja rectificada de 10 m de desarrollo con los bordes de la ortofoto, el parcelario y, donde se ha podido, la foto. En una estación `s`, se interpola el punto y se usa la tangente unitaria `(dx,dz)`. El desplazamiento transversal `d` lleva al punto `(x − d·dz, z + d·dx)`. Valores negativos hacia la izquierda del eje almacenado y positivos hacia la derecha. Si se conduce al revés hay que invertir ambos lados.

- La anchura se refiere a la **banda nombrada**. Rodadura cubre los dos sentidos en vías de doble sentido. Tronco excluye arcenes y enlaces. Carril se refiere a una sola franja. Libre descuenta, en esta estimación, los coches visibles. Boca y maniobra son controles de acceso. Los márgenes por borde son criterios de lectura aproximados. La sombra, la perspectiva y el desacuerdo entre fuentes pueden superar esos márgenes. En especial, no deducir una sección simétrica cuando solo se ve una línea.
- En las cuatro parejas de campos de lindes se guarda la primera distancia a un anillo de parcela o a la proyección exterior de una huella y su índice en los archivos de esta revisión, desde cero. Cero metros significa que el eje cae dentro de un polígono. A 13 m se trunca la búsqueda y el índice queda vacío. La proyección de una cubierta puede ser transitable por debajo. Los índices locales pueden cambiar con la próxima integración.
- Las tres lecturas sin anchura son la cubierta de Repsol, la bifurcación de Ferrocarril y la madera frente a la playa. En las dos últimas hay puntos de control contiguos. El plano de las fincas y la red actual acotan el trabajo sin inventar el borde que no se distingue.

### Relieve

[Cotas](cotas.csv) contrapone el terreno del juego con el MDT05 en los extremos. La pendiente media es la diferencia entre cotas de juego dividida por la longitud en planta. La lectura longitudinal local se toma a intervalos de hasta 40 cm. La transversal compara ambos lados en cada estación sobre una distancia total igual al menor de 3,30 m y la anchura de la red. Se conserva el máximo en valor absoluto con su signo y posición. La cifra longitudinal se registra al final de cada intervalo. En un corte abrupto puede salir un porcentaje enorme. Es un diagnóstico de la malla, no una rampa real ni una medición de suspensión.

Se volvió a medir sobre 60.258 centros a intervalos de hasta 10 cm. Se contrastaron el centro y ambos lados que caían en D2 con la copia de `5d29e3a`. Los desplazamientos de cada lado son 32 cm para los auxiliares y la mitad de la anchura de sonda para coches. En 180.427 consultas la diferencia máxima de terreno entre las revisiones es cero. Los saltos superiores a 25 mm por intervalo se aislaron por bisección y se midieron 1 mm antes y después en sentido creciente de `s`.

| Eje | X, Z | Antes y después en ambas revisiones | Salto |
|---|---|---|---:|
| Lateral 23945576 | −1086,00 · 1043,13 | 30,574 → 30,681 m | +10,7 cm |
| Entrada 26209634 | −1073,04 · 1049,00 | 30,421 → 30,209 m | −21,2 cm |
| Salida 26209636 | −1058,48 · 1049,00 | 30,077 → 30,172 m | +9,5 cm |

Se solapan los ámbitos que nivelan la sala y el parque en [geo.js](../../../../src/geo.js). Al salir de la primera condición por X = −1086 o Z = 1049 se comienza a evaluar la segunda. La intervención futura debe acordar el plano de los viales en esas dos líneas y dejar quietos los bancales y la pista de baile. El cambio de D1 en ese archivo queda limitado a Z menor que 720.

### Encuentros

[Empalmes](empalmes.csv) contiene 27 cruces internos y 51 con el exterior, en el orden del eje. El giro está en radianes del motor. En cada cruce se sondean el centro y 5 cm a cada lado a lo largo de la tangente. [Contactos](contactos.csv) contiene los intervalos ocupados en el barrido de 10 cm con `s.safe`. La prueba usa un disco de radio 1,02 m en la vía rodada y de 32 cm en las demás. No prueba el barrido de un coche en curva ni da permiso para circular. Los 33.527 puntos rodados están libres. De los 26.731 auxiliares, 2.487 quedan ocupados en diez tramos. Se anota el obstáculo en el punto medio.

- En −2,5, cinco ejes de servicio coinciden con la huella 17535 y otras proyecciones. Verificar plantas y puertas. Cerca de Sant Pasqual hay un contacto corto con 17520 en (−346,49, 974,98). En −4,5 la 17347 se cruza con 1158236649 en (−648,47, 935,50).
- En −1,5, 1157976752 atraviesa un cierre de Ferrandis en (−140,27, 944,93). En −6,5 los otros dos contactos corresponden a un soporte y un vaso del parque. No retirar obstáculos para habilitar itinerarios privados.
- Los dos empalmes con ocupación son la proyección interior 1157976751 y el borde de piscina 1160542808. Ninguno es el camino de salida de Frares a la arena.

### Itinerarios

[GPS](gps.csv) conserva la distancia en planta desde y hasta cada punto proyectado con `s.net.snap(p,true)`. Para cada segmento de la ruta se suman fracciones iguales de hasta 12 cm según la casilla de su punto medio. [Llegadas](llegadas.csv) separa la posición de ficha, la del vehículo, la parada del GPS comercial y la vista de llegada a pie. El tramo final se ha seguido en el simulador con `shopPin` y `walkToShop`, avanzando cada 50 ms a un máximo de 2 m/s. Las cotas son de terreno, antes de sumar acera o pasarela. [Controles](controles.json) conserva las cuatro selecciones, los puntos previos a proyectar, las trazas, las medidas de la puerta, el camino peatonal y los niveles de esta revisión. Las distancias se han calculado antes de redondear coordenadas.

En el bloque `rasante.escalones`, cada fila sigue el orden eje, distancia, X, Z, pareja de cotas anterior, pareja posterior y diferencia en metros. Las parejas siguen el orden candidata y base. Los recorridos bajo `libres` son el barrido estático del centro a pie con `s.walkable` y radio 32 cm. La secuencia de `accesoMar` añade el movimiento del personaje en ambas direcciones. El ensayo no mide tiempos de servicio de los autobuses, carga real de tráfico ni rendimiento de un móvil físico.
