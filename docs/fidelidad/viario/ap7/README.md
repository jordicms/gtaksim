# Viario AP-7 · La autopista en todo el término

[Antes y después](comparar.html) · [Código del lote](../../../../src/viario/ap7) · [Piezas de carretera](../n340/README.md#guía-de-las-piezas)

Las dos calzadas, de Z −2930 a 4940: 8,7 km y 24 vías del mapa, más los dos puentes que la cruzan sin lote. En el término no hay ningún enlace; la única unión con el resto son los pasos.

## Trazado y sección

| Qué | Cómo queda |
|---|---|
| Calzadas | Dos carriles de 3,5 m por sentido, arcén de 0,8 m junto a la mediana y de 2,1 m por fuera. |
| Rasante | Una sola altura para las dos calzadas, sin escalones. Va de 50 m al norte a 92 m en lo alto y a 19 m en el límite sur. |
| Mediana | Tierra con adelfas y bionda a los dos lados. |
| Bordes | Berma, biondas donde hay terraplén, hitos cada 50 m y vallado de la finca, que se corta en los caminos. |
| Marcas y señales | Eje discontinuo, bordes continuos y cuatro carteles. |

## Terraplenes, desmontes y pasos

| Qué | Cómo queda |
|---|---|
| Terreno | La autopista va en terraplén o en trinchera, con taludes de tierra y matas. Antes iba a ras del suelo. |
| El monte de Termalisme y el del norte | El relieve general los aplanaba. Se recuperan junto a la autopista, lejos de calles y casas. |
| Doce pasos por debajo | Dos puentes de vigas (N-340 y Camí de Juvellús) y diez marcos de hormigón con sus aletas. Se cruzan a pie, en bici y en coche. |
| Tres por encima | La Carrerassa de la Parreta, que ya estaba, el camino del Desert y la Ratlla. |

## Relieve de la Parreta

Al norte de Z 2650, de X −2700 a −2180. La rejilla de alturas dejaba las casas entre 9,7 m por encima y 11,7 m por debajo de su sitio.

- **Hecho:** se suma lo que falta según el IGN, cada 40 m, y se funde en los bordes con lo de alrededor. El error mediano baja de 4,8 a 0,8 m.
- **Hecho:** las casas de `parcelasH/este` se apoyan de nuevo, volumen a volumen, en su punto de la ladera.
- **Pendiente:** no se toca al este de X −2180, donde está el paso de la autopista, ni al norte de Z 2240, que es de Montornés centro. En esos bordes quedan hasta 8 m de diferencia.

## Medido y estimado

- **Medido** en la ortofoto del PNOA: ejes, anchos, líneas, bocas de los pasos, puentes y bionda.
- **Medido** en el modelo del terreno del IGN (celda de 5 m): la rasante y la altura de los caminos en cada boca.
- **Estimado:** ancho y altura de los pasos, porque solo se ven las bocas; muros de las aletas, texto y sitio de los carteles, plantas de la mediana y vallado.
- **Estimado:** el terreno junto a la autopista donde el relieve general del juego no coincide con el real. La rasante se ha llevado a ese relieve.

## Pendiente

- El tráfico de la autopista entra y sale por los extremos del mapa, sin peaje ni área.
- Los postes del vallado se ven, pero no frenan.

## Comprobado

`node --test test/viario-ap7.test.mjs`: sección, rasante, pasos recorridos a pie, en bici y en coche, defensas y vallado.
