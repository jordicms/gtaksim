# Viario D8 · Seixa a la Pastora, recinto de conciertos y Aquarama

[Antes y después](comparar.html) · [Fuentes](fuentes.md)

D8 cubre Z 1080 a 1260 desde la vía del tren hasta [D6](../d6/README.md). Los anchos son lecturas en planta con ±0,5 m, no un levantamiento.

| Casilla | Estado | Qué hay ahora |
|---|---|---|
| `−9,6` | sección | Camí de Seixa a la Pastora, de asfalto claro y sin aceras, hasta el otro lado de la vía. |
| `−8,6` | sección | Explanadas grises del recinto de conciertos, sus pasillos y el final del Tossalet. |
| `−7,6` | sección | N-340 con arcenes, acceso a Aquarama con sus dos rayas de borde y pista de tierra a poniente. |
| `−6,6` | sección | Aparcamiento de Aquarama con el pavimento, las plazas y los coches que ya tenía. Explanada al sur del parque. |
| `−5,6` | sin calzada | Parque y campo. |

**Rasantes.** El camino al sur de Aquarama bajaba 1,5 m en 15 m. Ahora los baja en 95 m, con menos del 3 %. Las plataformas del parque no cambian de cota.

**Aparcamiento.** El asfalto general asomaba a través del pavimento de Aquarama. Ya no se dibuja debajo.

**Tráfico.** El camino estrecho del Tossalet a Seixa se bloqueaba junto a (−1420, 1100) hasta 157 s. Ahora se cruzan dos coches en las rectas y los codos se pasan por turno, también el encuentro con Seixa: 8 s de espera máxima en diez tandas.

## Estimado

- **Firme de Seixa, del recinto y de las pistas.** No hay vista de calle. El color y los bordes salen de la ortofoto.

## Pendiente

- **Paso sobre la vía.** En la realidad Seixa cruza por un puente. El juego la cruza a nivel, como antes. [E5](../e5/README.md) describe lo que hace falta.
- **Acera de franjas al sur de Aquarama.** En el juego, el parque ocupa unos 20 m más hacia el sur que en la ortofoto y no deja sitio.

## Comprobado

[Pruebas](../../../../test/viario-d8.test.mjs) de empalmes con D2 y D7, pendientes y carriles. Ocho rutas con cuatro vehículos sin contacto y tráfico. Datos en [recorridos.json](../../../../scripts/viario-d8/recorridos.json).
