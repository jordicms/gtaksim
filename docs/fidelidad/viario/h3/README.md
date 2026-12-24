# Viario H3 · El Refugi

[Edificios y vallas](../../parcelas/h-refugi/README.md) · [Antes y después](../../parcelas/h-refugi/comparar.html#r-01)

H3 va de X −4860 a −4140 y de Z 1620 a 2700. Son quince calles sin acera ni bordillo.

| Zona | Qué hay ahora |
|---|---|
| Camí Vell y Mas de Ferrer | Asfalto de 4,6 a 4,9 m, con los remiendos nuevos que enseña la ortofoto. |
| Mas del Roig, Xiva y Cirerer de Pastor | De 4,4 a 4,8 m, con apartaderos. |
| Mas del Puro, Safanoriero y Cantereres | De 4 a 4,6 m. Hormigón claro en las cuestas y tierra al final de Cantereres. |
| Barranc de l'Aigua, Solsida Segarra y el camino del Pinar | De 3 a 3,4 m: asfalto, hormigón y tierra. |

**Ladera.** El relieve del juego es una malla de 50 m que no conoce el corte de cada calle, y la calzada caía de lado hasta un 40 %. Ahora cada calle tiene un lecho llano de lado a lado y el monte vuelve a su sitio en seis metros. Lo hace `src/viario/h3/ladera.js`, que también servirá para La Bartola.

**Eje.** `node scripts/viario-g/desplaza.mjs h3` lo mueve a donde la ortofoto enseña la calzada en siete calles.

## Estimado

- Anchos, con ±0,3 m, y las farolas, cada 40 m.
- La pendiente a lo largo: el relieve no baja de los 50 m. El Barranc llega al 27 %.

## Pendiente

- La carretera del Desert y Creuetes las lleva `src/desert.js` y no se han tocado.

## Comprobado

`node --test test/viario-h3.test.mjs`: ejes, casillas, pendientes, calzada llana, suelo pintado y carril libre junto a los aparcados.
