# Montemolino

[Comparador](comparar.html) · [Calles](../../viario/g1/README.md)

Ocho casillas de 180 m: X −11 y −10, Z de 0 a 3.

## Hecho

- **Fachadas.** 73 fincas con la forma, el color y los huecos de su foto: los chalés de la avenida y de Alfons XIII, las cinco casas iguales de la vuelta del oeste, las del Molinàs y los depósitos verdes de agua.
- **Cierres.** 69 fincas con su muro, reja, seto o malla y su puerta, medidos entre el Catastro y el bordillo.
- **Terrenos que no son casas.** El mapa traía como edificios de cinco plantas la era de la masía del Molinàs y el jardín de los depósitos. Ya no se levantan y se puede pasar por ellos.
- **Se conserva** lo que ya tenía diseño: siete volúmenes de la entrada (15830 a 15832 y 16596 a 16599), el puente y la cebra.

## Estimado

- La fachada o el cierre de las fincas 8, 540, 4715, 4716, 4731 y 4746, porque la foto no enseña la calle.
- Las caras que no salen en la foto y el sitio exacto de cada puerta.
- El sitio de los muros cuando el Catastro no coincide con la ortofoto, con ±0,5 m.

## Pendiente

- El monte real tiene más pinos que el del juego.
- Las piscinas y los jardines no se han repasado.
- Las fincas 527, 538, 4702 y 4863 no llevan cierre.

## Cómo se repite

- `node scripts/parcelas-c/plano.mjs scripts/parcelas-g/montemolino.mjs` rehace el plano y `node scripts/parcelas-g/lindes.mjs montemolino`, los cierres.
- `node scripts/parcelas-g/camaras.mjs <salida>` repite las imágenes de [camaras.json](camaras.json). Antes es `0ff9a3b3`.
- Fuentes: Catastro, ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.
