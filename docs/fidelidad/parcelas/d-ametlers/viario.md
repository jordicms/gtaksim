# D · Ametlers y Cervantes · Notas para viario

[Índice](README.md)

**Actualizado:** las aceras y los portones de esta nota se han revisado con la ortofoto. Lo que ha cambiado y lo que queda está en [viario-portones](../../viario-portones/README.md#d-e4-y-e5).

No se ha cambiado ninguna calzada, bordillo, paso ni aparcamiento.

## Coches aparcados ante un portón

Medidas en metros del juego. «Libre» es la mayor franja recta que queda delante. Son 2 de 59 portones, y a los dos se llega a pie. La posición del portón es aproximada, así que se puede mover el coche o el portón. Se repite con `node scripts/parcelas-d-ametlers/umbrales.mjs`.

| Casilla | Finca y calle | X / Z del portón | Luz | Libre | Coches en |
|---|---|---:|---:|---:|---|
| −3,4 | CP 5000 · Gran Avinguda Jaume I | −423,89 / 869,21 | 4,41 | 1,43 | −420,04 / 872,46 y −420,23 / 866,12 |
| −2,4 | CP 5161 · Carrer de Vila-real | −222,80 / 862,72 | 4,41 | 1,38 | −224,60 / 870,48 |

## Aceras que entran en una finca

La acera dibujada pasa la línea del Catastro en estos frentes. El cierre se ha retirado hasta quedar detrás. Si la acera se ajusta, basta con repetir `node scripts/parcelas-d/lindes.mjs ametlers`.

| Finca | Frente | Entra |
|---|---|---:|
| CP 5000 | Albacete, X −484 / Z 879 a 911 | 2,40 m |
| CP 5182 | Cervantes 16, X −527 / Z 727 a 752 | 2,30 m |
| CP 5157 | Cervantes 21, X −345 a −285 / Z 747 | 2,20 m |
| CP 5041 | Quatre Vents 24, X −643 a −629 / Z 868 | 1,97 m |
| CP 5172 | Cervantes 25, X −409 a −345 / Z 752 | 1,77 m |
| CP 5042 | Quatre Vents 9, X −671 a −625 / Z 876 | 1,46 m |
| CP 4995 | Albacete, X −488 / Z 814 a 879 | 1,00 m |

## Carriles junto a los cierres

Se han recorrido los carriles de X −900 a −100 y Z 700 a 930 cada 0,42 m, con un radio de 1,02 m. Son 9.024 puntos y ninguno queda bloqueado.

El más justo es el ramal norte-sur de Ametlers, entre X −719 / Z 766 y X −719 / Z 811. De tapia a tapia hay unos 3,9 m, pero el eje va más cerca de la del este: 1,2 m a un lado y 2,7 m al otro. Llevar el eje unos 0,7 m al oeste lo dejaría centrado.
