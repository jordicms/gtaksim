# El Refugi

[Comparador](comparar.html) · [Calles](../../viario/h3/README.md)

Trece casillas de 180 m: X de −26 a −24 y Z de 9 a 14. La columna X −27 no tiene edificios.

## Hecho

- **Fachadas.** 93 fincas y 329 volúmenes con la forma, el color, la cubierta y los huecos de su foto: las villas de Mas del Roig y Mas de Xiva, las cabañas de madera, las dos casas modernas de Mas de Ferrer, el conjunto rosa del Barranc y el grupo de arriba, junto a la carretera del Desert.
- **Cierres.** 162 puertas en 88 fincas: muro de piedra rojiza con reja, malla, celosía o tablas, según la foto.
- **Casas en ladera.** Antes 68 volúmenes quedaban en el aire y 73 medio enterrados. Cada uno tiene ahora su cota y sus muros bajan hasta el suelo. Si la cuesta es mucha, los cuerpos de una casa bajan escalonados.
- **Se conserva** lo que ya estaba hecho a mano: el local de Bruno, la carretera del Desert y Creuetes.

## Estimado

- La fachada o el cierre de las fincas 56, 196, 210, 1845, 1850, 1860, 1865, 1904, 1909, 1914, 1985, 2055, 2059, 2064, 2076, 2077, 2079, 2095, 2266 y 2271, porque la foto no los enseña.
- Las caras que no salen en la foto, el sitio exacto de cada puerta y cuánto se escalona cada casa.
- El sitio de los muros cuando el Catastro no coincide con la ortofoto, con ±0,5 m.

## Pendiente

- El monte real tiene más pinos que el del juego.
- Las piscinas y los jardines no se han repasado.
- Las fincas 1912 y 2266 se abren al monte, sin cierre, como en la foto. En la 2059 y la 2060 el linde del Catastro pisa la calle y no cabe muro.
- Se han retirado 36 vallas entre jardines, 518 m, que no se apoyaban en el talud de las calles.

## Cómo se repite

- `node scripts/parcelas-c/plano.mjs scripts/parcelas-h/refugi.mjs` rehace el plano; `node scripts/parcelas-g/lindes.mjs refugi:H`, los cierres; `node scripts/parcelas-h/cotas.mjs refugi`, el apoyo en la ladera; y `node scripts/parcelas-h/inventarios.mjs refugi`, los tejados y las vallas deducidas.
- `node scripts/parcelas-g/camaras.mjs <salida> docs/fidelidad/parcelas/h-refugi/camaras.json` repite las imágenes. Antes es `bfff037e`.
- Fuentes: Catastro, ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.
