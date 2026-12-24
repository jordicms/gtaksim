# La Bartola

[Comparador](comparar.html) · [Caminos](../../viario/h4/README.md)

Ocho casillas de 180 m, X −26 y −25 y Z de 3 a 6. Los edificios están en seis fincas grandes: el monasterio del Desert, las casetas del camino del restaurante, la casa de ejercicios, la masía, La Bartola y el centro con su capilla.

## Hecho

- **Fachadas.** 43 volúmenes. El monasterio es un cuadro crema de un solo alero, con dos filas de ventanas pequeñas. La casa de ejercicios es de color teja; la masía, amarilla; La Bartola, de cubos crema con balaustres blancos; y el centro, rosado, con la capilla blanca.
- **Lo que asoma por encima.** La iglesia del monasterio con su cimborrio y su espadaña de ladrillo, la espadaña de la capilla, los arcos de rodeno de La Bartola, los pilares con farol, la torre de luz, los cipreses y las palmeras.
- **Cierres.** Las tapias de piedra del huerto del monasterio, los muretes de la casa de ejercicios y del centro, y la barandilla negra de la masía.
- **Suelo.** El monte del juego caía diez metros de punta a punta del monasterio. Ahora los edificios grandes se asientan en llano, como en las fotos, y ninguna casa queda en el aire ni enterrada.
- **Se conserva** lo que ya estaba hecho a mano: el restaurante del Desert, el aparcamiento del mirador y la carretera.

## Estimado

- La finca 216, las tres ermitas del barranco (3420, 3421 y 3422) y las caras que no salen en la foto.
- Las alturas de la iglesia, el cimborrio y las espadañas, medidas sobre la foto con ±0,5 m.
- El murete del centro y la cota de las cinco explanadas, a partir de la ortofoto y del relieve de 50 m.

## Pendiente

- El Catastro coloca algunas casas hasta 11 m fuera de donde las enseña la ortofoto (3420, 3421, 3424, 3425, 3469 y 3470). No se han movido, y por eso el sendero de las ermitas atraviesa una de ellas.
- La Bartola tiene al norte una ampliación que el Catastro no recoge.
- Quedan fuera, en la casilla de más abajo, los edificios 3429, 3430 y 3456.
- Los jardines y los huertos no se han repasado.

## Cómo se repite

- `node scripts/parcelas-c/plano.mjs scripts/parcelas-h/bartola.mjs` rehace el plano; `node scripts/parcelas-h/cotas.mjs bartola`, el apoyo en la ladera. Los cierres están escritos a mano en `src/parcelasH/bartola/lindes.js`.
- `node scripts/parcelas-g/camaras.mjs <salida> docs/fidelidad/parcelas/h-bartola/camaras.json` repite las imágenes. Antes es `bfff037e`.
- Fuentes: Catastro, ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.
