# Rótulos de playa

[Antes y después](comparar.html)

**Hecho**

- El rótulo de **Columbretes** se lee derecho también desde dentro de la terraza. La viga tapaba la mitad del reverso, así que por dentro lleva su propio rótulo.
- El arreglo está en la pieza común (`label`, en `src/art.js`): todos los rótulos de la ciudad se leen bien por las dos caras.
- Revisados los demás de la playa: Pizzería 2000, Tasca El Pollo, Estoril, Orange, Il Tartufo, Sara Tiendas y Paellas. Sus tableros tapan el reverso o ya tenían dos caras.

**Pendiente:** nada.

## Comprobado

`node --test test/singulares.test.mjs`: los rótulos se leen derechos por las dos caras.
