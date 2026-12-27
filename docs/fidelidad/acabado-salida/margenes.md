# Márgenes de las carreteras y campo entre barrios

El «antes» es `25543620`. Las vistas están en `scripts/acabado/vistas-margenes.json`.

## Qué se ha hecho

- **360 casillas de campo** junto a la N-340, la AP-7, la vía del tren y la carretera del Desert, y entre el casco, Montornés y Heliòpolis. La ortofoto PNOA de 2024 se ha leído en cuadros de 12 m: matorral, matorral espeso, pinos, pinar o tierra.
- **246 huertos** con sus filas: giro, distancia entre filas y distancia entre árboles, leídos en la ortofoto.
- **Setos de ciprés** entre los campos.
- **Camino del convento y carretera del Desert** (−4577, 619): matorral alto y cerrado a los dos lados, como en la vista pública de noviembre de 2024. Los árboles de allí ya estaban medidos.
- **Taludes de las carreteras:** llevan plantas donde no son casi verticales.
- **Suelo:** sombra bajo los pinos y tono según el tipo de campo, pintados en el dibujo de suelo que ya había.
- Todo sale con las mallas de árbol que ya existían. Las plantas dejan libres la calzada, la vía, los caminos y las fachadas.

Datos en `src/campo/datos.js`. Se rehacen con `scripts/campo/casillas.mjs` y `scripts/campo/tipos.py`; las imágenes no se guardan.

## Coste

Triángulos y dibujos en tres puntos de la N-340, antes → después. No se ha medido la velocidad.

| Punto | Alta, triángulos | Alta, dibujos | Eco, triángulos | Eco, dibujos |
|---|---|---|---|---|
| Hospital (−1096, −636) | 1.710.610 → 1.767.830 | 1.006 → 1.027 | 1.128.637 → 1.151.036 | 778 → 801 |
| Sur (−1303, 2644) | 659.564 → 622.476 | 341 → 297 | 361.967 → 377.169 | 213 → 214 |
| Final (−1700, 4457) | 338.697 → 364.201 | 213 → 214 | 238.489 → 257.555 | 106 → 114 |

En el camino del convento, mirando al este: en Alta, de 1.224.204 a 1.481.822 triángulos y de 844 a 848 dibujos; en Eco, sin diferencia apreciable.

## Estimado

La altura y la especie de cada planta, y el sitio exacto de las matas sueltas dentro de su cuadro.

## Pendiente

- Las cañas y el cartel de entrada junto al hospital.
- La vía del tren entre Z −850 y −390 sube la ladera; en la realidad va en túnel.
- Cerca de la AP-7 (−1500, −1005) el relieve de base tiene un escalón de unos 35 m, que se ve como una pared marrón. Ya estaba antes.

| Antes | Después |
|---|---|
| ![N-340 norte, naranjos y pinar](margenes-n340-norte-antes.jpg) | ![N-340 norte, naranjos y pinar](margenes-n340-norte-despues.jpg) |
| ![N-340 junto al hospital](margenes-n340-hospital-antes.jpg) | ![N-340 junto al hospital](margenes-n340-hospital-despues.jpg) |
| ![N-340 sur, matorral y naranjos](margenes-n340-sur-antes.jpg) | ![N-340 sur, matorral y naranjos](margenes-n340-sur-despues.jpg) |
| ![Naranjos en filas junto a la N-340](margenes-naranjos-antes.jpg) | ![Naranjos en filas junto a la N-340](margenes-naranjos-despues.jpg) |
| ![Setos de ciprés entre los campos](margenes-cipreses-antes.jpg) | ![Setos de ciprés entre los campos](margenes-cipreses-despues.jpg) |
| ![AP-7, talud con pinos](margenes-ap7-talud-antes.jpg) | ![AP-7, talud con pinos](margenes-ap7-talud-despues.jpg) |
| ![AP-7 norte](margenes-ap7-norte-antes.jpg) | ![AP-7 norte](margenes-ap7-norte-despues.jpg) |
| ![Desert, camino del convento](margenes-convent-antes.jpg) | ![Desert, camino del convento](margenes-convent-despues.jpg) |
