# Passeig Marítim · Pilar Coloma

Con el acabado de Sant Tomàs, de la Biblioteca del Mar (Z −718) a la CP 1709 (Z −1669), con las villas históricas.

| Antes | Después |
|---|---|
| ![Villa Amparo](maritim-coloma-villa-amparo-antes.jpg) | ![Villa Amparo](maritim-coloma-villa-amparo-despues.jpg) |
| ![Villa de columnas negras](maritim-coloma-columnas-negras-antes.jpg) | ![Villa de columnas negras](maritim-coloma-columnas-negras-despues.jpg) |
| ![Villa Paquita](maritim-coloma-villa-paquita-antes.jpg) | ![Villa Paquita](maritim-coloma-villa-paquita-despues.jpg) |
| ![Villa Isabel](maritim-coloma-villa-isabel-antes.jpg) | ![Villa Isabel](maritim-coloma-villa-isabel-despues.jpg) |
| ![Pavimento](maritim-coloma-pavimento-antes.jpg) | ![Pavimento](maritim-coloma-pavimento-despues.jpg) |
| ![Frente de villas](maritim-coloma-villas-antes.jpg) | ![Frente de villas](maritim-coloma-villas-despues.jpg) |
| ![Puestos](maritim-coloma-puestos-antes.jpg) | ![Puestos](maritim-coloma-puestos-despues.jpg) |
| ![Noche](maritim-coloma-noche-antes.jpg) | ![Noche](maritim-coloma-noche-despues.jpg) |

Las vistas largas están en `scripts/acabado/vistas-paseo.mjs` (`coloma-*`).

### Entradas de las villas

El «antes» es la versión anterior con el acabado puesto.

| Antes | Después |
|---|---|
| ![Méndez Vigo](maritim-coloma-mendez-antes.jpg) | ![Méndez Vigo](maritim-coloma-mendez-despues.jpg) |
| ![Escalera de Méndez Vigo](maritim-coloma-mendez-escalera-antes.jpg) | ![Escalera de Méndez Vigo](maritim-coloma-mendez-escalera-despues.jpg) |
| ![CP 1666](maritim-coloma-turquesa-antes.jpg) | ![CP 1666](maritim-coloma-turquesa-despues.jpg) |
| ![CP 1666, al atardecer](maritim-coloma-turquesa-ocaso-antes.jpg) | ![CP 1666, al atardecer](maritim-coloma-turquesa-ocaso-despues.jpg) |
| ![CP 1651](maritim-coloma-mirador-antes.jpg) | ![CP 1651](maritim-coloma-mirador-despues.jpg) |
| ![Faldones de Villa Amparo](maritim-coloma-amparo-antes.jpg) | ![Faldones de Villa Amparo](maritim-coloma-amparo-despues.jpg) |
| ![Méndez Vigo, de noche](maritim-coloma-mendez-noche-antes.jpg) | ![Méndez Vigo, de noche](maritim-coloma-mendez-noche-despues.jpg) |

## Hecho

- **Villas:** galerías abiertas con su fondo, puertas de madera, huecos en arco con recerco, balaustres, barandillas de rombos, columnas y rejas, comparados con las fotos de fachada del Catastro. La CP 1668 lleva ya sus columnas negras y recercos ocres; la CP 1709, su barandilla de rombos blanca.
- **Entradas de cuatro villas:** la CP 1664 (Méndez Vigo) y la CP 1666 tienen el porche levantado, con su escalera central, barandilla de barras y toldos recogidos. La CP 1651 lleva sus gradas de piedra, las persianas verdes y los toldos crudos; sus pilares pasan de salmón a crema. Villa Amparo, los faldones verdes en las dos galerías y la barandilla de barras turquesa.
- **Nombres:** Villa Amparo, Villa Paquita, Villa Isabel y Méndez Vigo, donde los llevan en la fachada. Frontones blancos en Villa Amparo y la CP 1666.
- **Jardines delanteros:** césped de la tapia a la casa, camino de laja desde cada puerta y banda de laja ante el porche. Solo donde la ortofoto del PNOA enseña césped.
- **Pavimento, murete, farolas, bancos y fuentes:** como en Bernat Artola, con fajas transversales también entre pasos.
- **Conservado:** Villa Elisa, la Biblioteca del Mar, la prensa y los helados de la plaza Pizarro, las tapias, las rejas y las palmeras medidas.

## Estimado

- Alto de los porches (de 0,5 a 0,7 m), número de peldaños y macetas: contados y medidos a ojo en las fotos del Catastro. Los jardines están cerrados, así que nadie pisa esos porches.
- Ancho y dibujo de los caminos de laja, y la banda ante el porche en las villas sin foto de cerca.
- Tipo de letra de los nombres y medida de las placas.
- Caras sin registro: laterales, traseras y medianeras.

## Pendiente

- Papeleras: solo se ve una en las fotos, junto a una farola.

## Coste

Alternando con y sin acabado, siempre con otros agentes trabajando en el mismo ordenador. En ordenador, de 0,1 ms menos a 0,6 ms más por cuadro. Se dibujan 213 llamadas en vez de 310 en ordenador y 109 en vez de 128 en móvil.

En perfil móvil, con la nitidez fija a 780 × 1688 (antes cambiaba sola a mitad de medida):

| | Tarjeta | Procesador |
|---|---:|---:|
| Esta rama | −0,06 ± 0,05 ms | +0,4 a +0,6 ms |
| Con el arreglo de llamadas de `movil` | +0,33 a +0,36 ms | de −0,06 a −0,25 ms |

- **Entradas de las villas:** frente a la CP 1664, en ordenador, todas las piezas propias de la calle suman 0,16 ± 0,23 ms de tarjeta. En móvil no se han medido aparte.
- **Causa del procesador:** lotes vacíos que se preparaban igual, luces apagadas que se mandaban a cada material, y gente y coches colocados dos veces. Los tres los quita la rama de `movil`.
- **Tarjeta:** queda un poco por encima del tope de 0,3 ms. Medidos uno a uno, ni el suelo, ni la obra, ni los locales, ni la gente llegan solos a 0,15 ms. Una curva de tono más barata y un material sencillo para el suelo y la obra no ahorraban nada (−0,01 ± 0,04 ms) y se han retirado.
