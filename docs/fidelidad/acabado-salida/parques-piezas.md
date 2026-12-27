# Árboles, juegos, farolas y bancos de los parques

El «antes» es `668d4f13`. El «después» lleva además `integracion/tercera` (`2dccd7f7`). Las vistas están en `scripts/acabado/vistas-parques-piezas.json`. El suelo está en [parques.md](parques.md).

## Qué se ha hecho

- **195 árboles y matas** en ocho parques y la zona de juegos de Heliòpolis, leídos en la ortofoto PNOA de 2024. Allí ya no se planta al azar. Datos en `src/parques.js`.
- **30 juegos** en 16 zonas que solo eran una mancha de suelo: toboganes, columpios y balancines. Datos en `src/juegos.js`. No se atraviesan.
- **30 farolas y 4 bancos**, donde se ven.
- **Velocidad:** los juegos, las farolas y los bancos se dibujan con los grupos de piezas de su casilla, y los árboles con las mallas de su especie. No se ha medido el coste.

## Estimado

La altura y la especie de los árboles, y el modelo y el color de los juegos. Las palmeras salen como árboles corrientes. Los dos bancos junto a los juegos de Heliòpolis (−1012, 2624) son los menos seguros.

## Pendiente

- El suelo de goma de las zonas de juegos y las pérgolas.
- Los árboles del parque −313, −1377 no se han repasado. El de la Torre (−7, 72) es de otra zona. Los de −330, 2821, 464, 3652 y −3130, 3219 ya estaban medidos.

| Antes | Después |
|---|---|
| ![Barcelona y Dalt](parques-piezas-barcelona-antes.jpg) | ![Barcelona y Dalt](parques-piezas-barcelona-despues.jpg) |
| ![Asín Osés, desde el sur](parques-piezas-borriana-antes.jpg) | ![Asín Osés, desde el sur](parques-piezas-borriana-despues.jpg) |
| ![Heliòpolis, al oeste](parques-piezas-heliopolis-27-antes.jpg) | ![Heliòpolis, al oeste](parques-piezas-heliopolis-27-despues.jpg) |
| ![Heliòpolis, al centro](parques-piezas-heliopolis-37-antes.jpg) | ![Heliòpolis, al centro](parques-piezas-heliopolis-37-despues.jpg) |
| ![Jaume I, zona de juegos](parques-piezas-jaume-jocs-antes.jpg) | ![Jaume I, zona de juegos](parques-piezas-jaume-jocs-despues.jpg) |
| ![Heliòpolis, rotondas de matas](parques-piezas-heliopolis-11-antes.jpg) | ![Heliòpolis, rotondas de matas](parques-piezas-heliopolis-11-despues.jpg) |
| ![Riu Anna](parques-piezas-riu-anna-antes.jpg) | ![Riu Anna](parques-piezas-riu-anna-despues.jpg) |
| ![Heliòpolis, zona de juegos](parques-piezas-heliopolis-48-antes.jpg) | ![Heliòpolis, zona de juegos](parques-piezas-heliopolis-48-despues.jpg) |
