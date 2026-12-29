# La Parreta y les Palmes, lado este

Comparador · [Calles](../../viario/h1/README.md)

Casillas de 180 m: X −15 a −10, Z 13 a 19. Se entrega por grupos.

## Grupo 1 · Avenidas de entrada

Casillas −15,16 a −15,18, −14,17 a −14,19 y −13,17 a −13,19.

**Hecho**

- **Fachadas** de 31 fincas: el hotel Oasis en almagre, la casa de los Misioneros de África, El Refugi, la casa roja y la blanca moderna de la Parreta, las de la calle que baja al pinar y las casas de campo entre naranjos.
- **Cierres** de 21 fincas, con su muro, reja, celosía, malla o seto y sus puertas.
- **La piscina** de la finca 2357 venía en el mapa como un edificio. Ya no se levanta.
- **Se conserva** el frente de El Refugi, con su muro, su terraza y su aparcamiento, que ya estaban hechos.

**Estimado**

- Las caras que no se ven en la foto y el sitio exacto de cada puerta.

**Pendiente**

- El letrero del hotel Oasis y el logotipo de los Misioneros.
- Las fincas 25, 36, 89, 99, 100, 103, 114 y 2475 quedan sin cierre: son campos abiertos o dan a un camino privado.

## Grupo 2 · Les Palmes y la Pobla

Casillas −15,15, −14,15, −14,16, −13,15 y −13,16.

**Hecho**

- **Fachadas** de 81 fincas: las villas blancas de la loma, las tres rojas iguales, los cubos de la calle particular dels Olivos, la casa verde, el convento de tejados rojos y el quiosco de los jardines.
- **Cierres** de 78 fincas, con sus puertas.
- **Tejados** a dos y cuatro aguas donde los enseña la ortofoto. Antes casi todas las casas acababan en terraza.

**Estimado**

- Los cierres que no salían en la foto del Catastro, salvo los de `src/parcelasH/vistaCalle.js`, vistos después desde la calle.
- Las caras traseras y el sitio exacto de cada puerta.

**Pendiente**

- La esquina de la finca 2664 queda abierta: la calle particular del mapa la pisa.
- Las fincas 263 y 269 son campo con un camino y no llevan cierre.

## Grupo 3 · Barranquet, Romeral y Cerves

Casillas −15,13, −15,14, −14,13, −14,14, −13,13 y −13,14.

**Hecho**

- **Fachadas** de 69 fincas: las villas de la ladera, el conjunto blanco de la plaza con su paso cubierto y las casas del monte.
- **Cierres** de 59 fincas. Muchos son de piedra y bajan con la calle.
- El paso cubierto de la finca 2748 ya no llega al suelo: se cruza por debajo.

**Estimado**

- Los cierres que no se veían en la foto del Catastro, salvo los de `src/parcelasH/vistaCalle.js`.
- La casa del monte (254) se ve solo de lejos: de cerca, lo medido es la cubierta.

**Pendiente**

- La casa de la finca 2733 cae en la casilla −16,13. Aquí solo está su caseta de la piscina.
- El fondo de la calle de les Cerves (2910) queda sin muro: la calle del mapa lo pisa.
- Las fincas 2717, 2718, 2744, 2748, 2749 y 2750 dan a la plaza y no llevan cierre. La 256, la 2900 y la 254 tampoco.

## Grupo 4 · Casas del campo

Casillas X −12 a −10, a los dos lados de la autopista.

**Hecho**

- **Fachadas** de 25 fincas: el palacete neogótico entre sus dos almacenes, la finca del portalón de ladrillo, el chalé de piedra clara, los naranjales y las casetas de labor.
- **Cierres** de 6 fincas, las que dan a un camino del mapa.
- El depósito de agua (31) mide 2,8 m. El Catastro le daba tres plantas.

**Estimado**

- La altura del depósito, por las fotos de la calle.
- El cierre de las fincas 35 y 949, y las caras que no dan al camino.

**Pendiente**

- Los muros de las fincas 31, 32, 33, 34, 860, 861, 862, 1034 y 1035. Se entra por pistas que no están en el mapa, así que no se sabe dónde abrir la puerta.
- Las ventanas apuntadas del palacete salen de medio punto.

## Cómo se repite

- `node scripts/parcelas-c/plano.mjs scripts/parcelas-h-este/este.mjs` rehace el plano y `node scripts/parcelas-h-este/lindes.mjs este`, los cierres.
- `node scripts/parcelas-g/camaras.mjs <salida> docs/fidelidad/parcelas/h-este/camaras.json` repite las imágenes. Antes es `bfff037e`.
- Fuentes: Catastro, ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.
