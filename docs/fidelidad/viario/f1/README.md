# Viario F1 · Heliòpolis norte

[Edificios y vallas](../../parcelas/f-norte/README.md) · [Antes y después](../../parcelas/f-norte/comparar.html#n1-ribalta)

F1 va de Z 1980 a 2700 y de X −1196 a 60. Al norte empalma con E4 y al sur, con F2, con la misma sección a cada lado de la raya. La Avinguda de Ferrandis Salvador y la N-340 son de otros lotes.

| Zona | Estado | Qué hay ahora |
|---|---|---|
| El Palmeral, el Sigalero, Fondo y Ribalta | sección | Ancho entre fincas, aceras de 0,4 a 2,5 m y coches al lado que enseña la ortofoto. |
| La Sénia, les Columbretes, Florida, Mas dels Andreus y l'Alcora | sección | Doble sentido o sentido único según OpenStreetMap, con línea donde se ve. |
| Moncofa, la Llosa, Xilxes, Almassora, el Sequiol, Almenara, l'Albors, Borriol, Artana, Culla, Vinaròs y les Useres | sección | Calles estrechas de chalés, sin invadir jardines. |
| Gran Avinguda Jaume I | sección | Dos calzadas con mediana, vía de servicio e isletas. La glorieta de 6,8 m de isla y 12,2 m de borde queda en X −1038,6, Z 2657,2. |
| Pou dels Andreus, Agustina d'Aragó, Bailén, Méchain, Quevedo, la Serra d'Espadà y Ferrocarril | sección | Aceras, aparcamiento y farolas. |

**Bordillo.** Sale de la distancia medida entre las fincas de cada lado menos la acera. `node scripts/viario-f1/linderos.mjs` rehace esa medida en `src/viario/f1/linderos.js`.

## Estimado

- Anchos de acera, con ±0,3 m, y sitio de las farolas que tapan los árboles.
- Qué lado tiene coches cuando la ortofoto queda a la sombra.

## Comprobado

`node --test test/viario-f1.test.mjs`: anchos, sentidos, carril libre junto a los aparcados, loseta fuera de la calzada, cebras, pendientes y empalmes.
