# Viario H2 · Montornés y Les Palmes, lado oeste

[Edificios y cierres](../../parcelas/h-montornes/README.md) · Antes y después

H2 va de X −3600 a −2880 y de Z 2880 a 3600: 33 vías.

| Zona | Qué hay ahora |
|---|---|
| Xúquer, Turia, Guadiana, Riu Sil y Segura | Asfalto y dos aceras. Riu Sil y parte de Xúquer salían de tierra. |
| Andròmeda, Ferradura, Pi Gros, Lactia y Garbí | Calles de la ladera, de 5,4 m o más entre tapias, llanas de lado a lado. |
| Timonet, Mola, Cassim, Sírio, Teuladins, Quinta | Igual, con su ancho entre fincas. Timonet acaba sin acera a la derecha. |
| Costa de les Perdius | Empieza donde acaba la acera del club, con su misma sección. |
| Mimosas y Melodia | En X −2880 toman poco a poco los 4,4 m del mapa. |
| Coches | Donde los enseña la ortofoto; los que tapaban una puerta, corridos unos metros. |
| Marcas | Eje, bordes, bandas y 40 en la Parreta; alto en Riu Ebre, ceda en Ample y dos plazas amarillas en Terrerola. Las demás calles, solo los pasos de peatones. |

**Ladera.** Andròmeda se inclinaba un 30 % de lado a lado. `src/viario/h2/rasante.js` corta la calle con la cota del terreno en su eje y vuelve a la ladera a 12,5 m. Lo usan la calzada, las aceras, los muros y el suelo.

**Avenidas.** Ample, Terrerola, Riu Ebre, Riu Tajo y la Parreta llevan ancho y aceras medidos desde la [franja central](../h5/README.md).

**Eje.** `node scripts/viario-h2/linderos.mjs` lo centra entre las fincas y mide el bordillo.

## Estimado

- Anchos, con ±0,3 m, y farolas cada 30 m.
- El corte de la ladera. El relieve del juego no trae los muros de contención.
- Los accesos particulares, de 3 a 5 m.
- Cinco calles acaban en una tapia. El coche da la vuelta 1,8 m antes.

## Comprobado

`node --test test/viario-h2.test.mjs`: anchos, eje, paso de coches y a pie, pendientes, calzada llana de lado a lado y empalme en X −2880.
