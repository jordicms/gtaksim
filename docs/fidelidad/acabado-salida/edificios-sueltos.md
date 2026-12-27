# Edificios grandes sueltos

El «antes» es la versión `dd743d5a`. Las vistas están en `scripts/acabado/vistas-sueltos.json`.

Qué es cada edificio del tercer encargo, según la foto de fachada del Catastro y la ortofoto PNOA. El número es el de `data/benicassim.json`.

## Llevan acabado

| Edificio | Finca | Qué es | Cómo está |
|---|---|---|---|
| 3465, 3466, 3467, 3470 y 3473 | 215 | Convento del Desert de les Palmes, con su espadaña y sus anejos | Medido |
| 3477 | 216 | Restaurante del Desert, con terraza y mirador | Hecho a mano, con su local |
| 3457 | 211 | Conjunto con fachada de capilla, entre pinos | Medido |
| 3652, 3656, 3658 y 3659 | 708 | Casa señorial de ventanas ojivales y sus almacenes de ladrillo | Medido |
| 1174 | 1322 | Casa blanca de una planta con teja, junto al cementerio | Medido |
| 21994 | 6150 | Nave larga gris junto a la gasolinera | Hecha a mano, con su local |
| 21887 | 6121 | Almacén con portón verde, en el carrer de la Vinya | Medido |
| 3725 | 868 | Casa de campo | Estimada: no tiene foto |
| 13876 | 45 | Nave verde de cubierta metálica | Medido |
| 3955 | 1744 | Casetas verdes de instalaciones, al final del Gurugú | Medido |
| 2 | 4 | Nave agrícola blanca con torreta, junto a un depósito | Medido |
| 5735 | 31 | Depósito de agua verde con torre | Medido |
| 6839 | 2695 | Casa con cruz y pórtico, en l'Avinguda del Barranquet | Medido. Por la cruz parece una casa religiosa: es una suposición |

## No son un edificio pendiente

| Número | Finca | Por qué |
|---|---|---|
| 13368 | 42 | Es el contorno de la parcela, de 2.856 m². Ya es suelo. Dentro hay un chalé, el 13372 |
| 356 | 12 | Es el recinto del cementerio. Ya es suelo y tiene su ficha, `cementeri` |
| 0 | 19 | Es el patio de la nave 372. Ya es suelo, y la nave está medida |
| 10 | 11 | Son ruinas en el monte. Ya es suelo |

## Quedan para `calles-vivas`

| Edificio | Finca | Qué es |
|---|---|---|
| 7072 | 2744 | Apartamentos blancos |
| 5621, 6645 y 4095 | 2291, 2657 y 1812 | Chalés |

## Qué se ha hecho en los sueltos

- Muros con grueso, huecos con fondo, aleros y tejas de verdad en las trece fichas. Lo que solo se ve de lejos se queda sencillo.
- **En la ladera los muros llegan al suelo.** El acabado los cortaba a 75 cm y las casas en cuesta quedaban en el aire: pasaba en los anejos del convento, la capilla y los almacenes de la 708.
- **En el campo no se inventa nada en el suelo.** Los caminos siguen de tierra, sin losas, aceras ni tapas. Lo pide `campo:true` en la ficha.
- **El restaurante del Desert conserva su planta alta de siempre**, dibujada con sus ventanas y barandillas.
- **La nave de la N-340 (21994) conserva su dibujo a mano.** En su calle cambian el suelo y las casas de alrededor.
- **El almacén de la Vinya (21887)** entra en la ficha `vinya`, que ya abarca la calle entera.
- **Locales:** solo los dos que ya estaban en los datos, el restaurante del Desert y la nave de la N-340.

**Estimado:** la fachada de la 868, que no tiene foto, y el desgaste de los muros en todas.

| Antes | Después |
|---|---|
| ![Convento del Desert](sueltos-convent-lluny-antes.jpg) | ![Convento del Desert](sueltos-convent-lluny-despues.jpg) |
| ![Anejo del convento, en la ladera](sueltos-convent-anejos-2-antes.jpg) | ![Anejo del convento, en la ladera](sueltos-convent-anejos-2-despues.jpg) |
| ![La capilla y su edificio largo](sueltos-capella-2-antes.jpg) | ![La capilla y su edificio largo](sueltos-capella-2-despues.jpg) |
| ![Almacenes de la 708](sueltos-sigalero-2-antes.jpg) | ![Almacenes de la 708](sueltos-sigalero-2-despues.jpg) |
| ![Restaurante del Desert, de noche](sueltos-restaurant-nit-antes.jpg) | ![Restaurante del Desert, de noche](sueltos-restaurant-nit-despues.jpg) |
| ![Almacén del carrer de la Vinya](sueltos-vinya-antes.jpg) | ![Almacén del carrer de la Vinya](sueltos-vinya-despues.jpg) |
| ![Avinguda del Barranquet, por la tarde](sueltos-barranquet-tarda-antes.jpg) | ![Avinguda del Barranquet, por la tarde](sueltos-barranquet-tarda-despues.jpg) |

## El Refugi, La Bartola y Termalisme

| Edificio | Finca | Qué es | Ficha |
|---|---|---|---|
| 3449 a 3455 | — | Restaurante Bruno, en la carretera del Desert | `bruno` |
| 3423 a 3428 | 181 | Casa de ejercicios, de color teja, con pilares de piedra en la entrada | `casa-exercicis` |
| 3431 a 3436 | 185 | La Bartola: cubos crema, arcos de rodeno y balaustres blancos | `la-bartola` |

- El monasterio (215), el restaurante del Desert (216) y la capilla (211) ya están en la primera tabla.
- **Termalisme** solo tiene casas. **La 188** parece una masía particular y las demás fincas de El Refugi son villas: quedan para `calles-vivas`.

En La Bartola se conservan el zócalo de rodeno y el arco del porche. **Estimado:** el desgaste de los muros, las traseras que no se ven en la foto del Catastro y la ventana ancha del cuerpo bajo, que eran dos y no cabían en su pared.

| Antes | Después |
|---|---|
| ![La Bartola, arcos](sueltos-bartola-arcs-antes.jpg) | ![La Bartola, arcos](sueltos-bartola-arcs-despues.jpg) |
| ![La Bartola, por detrás](sueltos-bartola-antes.jpg) | ![La Bartola, por detrás](sueltos-bartola-despues.jpg) |
| ![La Bartola, de noche](sueltos-bartola-nit-antes.jpg) | ![La Bartola, de noche](sueltos-bartola-nit-despues.jpg) |
| ![Restaurante Bruno](sueltos-bruno-2-antes.jpg) | ![Restaurante Bruno](sueltos-bruno-2-despues.jpg) |
| ![Bruno, por detrás](sueltos-bruno-darrere-2-antes.jpg) | ![Bruno, por detrás](sueltos-bruno-darrere-2-despues.jpg) |
| ![Casa de ejercicios](sueltos-exercicis-antes.jpg) | ![Casa de ejercicios](sueltos-exercicis-despues.jpg) |

## Cuarto encargo: lo grande sin repasar

| Edificio | Finca | Qué es | Cómo queda |
|---|---|---|---|
| 19364, 19365 y 19369 | — | Pistas y patio del colegio | Suelo. Su ficha es `escola` |
| 13368 | 42 | Contorno de una parcela | Suelo. Dentro está el chalé 13372 |
| 9 | — | Contorno de una parcela | Suelo. La casa es el 13879, en `montemolino-dalt` |
| 16850 | 4923 | Cuerpo trasero del Kristal | Ya estaba hecho a mano, como el resto del local |
| 3513 | 261 | Nave larga del hotel Oasis | Con acabado, en la ficha `oasis` |
| 3381 | 99 | Cobertizo en el campo | Con acabado, en la ficha `cobert-parreta` |

**Estimado:** en el cobertizo, la puerta y los dos ventanucos. La foto del Catastro solo enseña una punta; el juego le ponía nueve ventanas iguales.

| Antes | Después |
|---|---|
| ![Hotel Oasis, la nave larga](sueltos-oasis-nau-antes.jpg) | ![Hotel Oasis, la nave larga](sueltos-oasis-nau-despues.jpg) |
| ![Hotel Oasis, desde el jardín](sueltos-oasis-pati-antes.jpg) | ![Hotel Oasis, desde el jardín](sueltos-oasis-pati-despues.jpg) |
| ![Cobertizo de la finca 99](sueltos-cobert-antes.jpg) | ![Cobertizo de la finca 99](sueltos-cobert-despues.jpg) |
