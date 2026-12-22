# Cómo trabajar en Brisa

Primero se completan las 167 casillas de Benicàssim con fidelidad a la ciudad real y después se cierra la primera versión jugable. Se prueba lo justo en cada paso y todo antes de publicar.

## Pruebas

| Momento | Qué se pasa |
|---|---|
| Mientras se trabaja | El archivo de pruebas de lo que se toca: `node --test test/<zona>.test.mjs` |
| Al entregar una rama | `npm run rapida`, una vez, sobre el código final |
| Al unir ramas | `npm run rapida` sobre la unión |
| Antes de publicar | `npm run check`. La publicación en GitHub la repite con los recorridos completos |

- `npm run rapida` compila, pasa las pruebas básicas y las de los archivos tocados desde `main`, y arranca el juego en un navegador: bici, a pie y coche. `npm run rapida -- --lista` dice qué pasaría.
- No repitas `npm run check` en cada entrega. Si cambias algo que usa medio juego (`src/sim.js`, `src/survey.js`), di en la entrega qué pruebas quedan por pasar.
- Si una prueba falla, busca la causa. No se relaja para que pase.
- Una función nueva lleva pocas pruebas y rápidas. Evita recorrer la ciudad entera si basta un tramo.

## Documentación de fidelidad

- De 6 a 8 parejas de antes y después por casilla, las que mejor enseñan el cambio.
- Las parejas se guardan solo en Alta, en JPG de 1376 px de ancho y 200 KB como mucho. Eco se mira, pero no se archiva: el repositorio ya pesa cerca de 1 GB.
- Una ficha corta por casilla: qué se ha hecho, qué es estimado y qué queda pendiente.
- El coste de dibujo se mide solo si hay sospecha de que algo va lento.

## Ramas

- Cada agente trabaja en su copia y su rama. No se fusiona en `main` ni se publica sin permiso.
- Al terminar: commit final, qué se ha pasado, archivos compartidos tocados y pendientes.
- Quien une rehace lo generado antes de probar: `npm run comercios` (incluye calles y familias) y `node scripts/rellanos.mjs`. Si falla `medianeras`, corrige en `data/medianeras.json` la fila que diga.
- Un cierre nuevo no puede cortar la llegada a un local: pasa también `test/shops.test.mjs` y `test/nord.test.mjs` si tu zona tiene comercios o visitas.
