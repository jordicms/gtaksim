# Termalisme

[Comparador](comparar.html) · [Calles](../../viario/g2/README.md)

Seis casillas de 180 m: X de −7 a −5, Z −11 y −10. Son casas sueltas entre huertos y pinar.

## Hecho

- **Fachadas.** Las trece fincas de la zona y la casa de ladrillo de la 616, junto al límite. Destacan el masset, partido en tres casas (la blanca de arcos azules y las dos amarillas), la casa de las esquinas de piedra y la villa blanca de Vila-roig.
- **Cierres.** Once fincas con su muro, reja, seto o malla y su puerta.

## Estimado

- La fachada y el cierre de la 13: no hay foto. Se ven en la ortofoto el tejado a dos aguas y el seto.
- Los cierres de las cinco casas que dan a sendas (1, 22, 502, 13 y 14) y el de la 640, leídos en la ortofoto con ±0,5 m (`mano.js`).
- Las caras que no salen en la foto y el sitio exacto de cada puerta.

## Pendiente

- El remate de almenas del muro de la 14 y las escaleras exteriores de la 14, la 1513 y la 1619.
- La piscina que el mapa pone en la 502 no se ve en la ortofoto.
- El pinar real es más espeso, y faltan los naranjos y olivos de los huertos.

## Cómo se repite

- `node scripts/parcelas-c/plano.mjs scripts/parcelas-g/termalisme.mjs` rehace el plano y `node scripts/parcelas-g/lindes.mjs termalisme`, los cierres.
- `node scripts/parcelas-g/camaras.mjs <salida> docs/fidelidad/parcelas/g-termalisme/camaras.json` repite las imágenes. Antes es `0ff9a3b3`.
- Fuentes: Catastro, ortofoto PNOA y OpenStreetMap. Las fotos solo se han mirado: no hay ninguna en el repositorio.
