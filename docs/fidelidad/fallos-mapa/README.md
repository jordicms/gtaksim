# Fallos del mapa

Fallos apuntados en rondas anteriores. Medidas sobre la ortofoto del PNOA (vuelo 2024-07, ±0,5 m) y las fotos de fachada del Catastro. No se guarda ninguna foto de terceros.

## Hecho

Sin pareja:

- **Rutas de B4.** FerrandisCorte, PlazaEste y MagnoliaGladiol chocaban porque la guía trazaba mal el giro (`src/viario/maniobras.js`). RamalFarja solo fallaba en el guion, que no centraba el coche en el carril como hace el juego. Hay dos rutas nuevas: GladiolMagnolia y FerrandisLejos.
- **Quatre Vents, Z 890…929 y 946…962.** El asfalto ya no se estrecha de golpe al cambiar de zona.
- **Aquarama, X −985…−743.** El asfalto llega hasta el final del camino, con el ancho de la explanada real.
- **`voramar/norte.js`.** Quitada la clave `trim` repetida. El color no cambia.

Ya estaban resueltos: la CP 4991 por los dos lados, el lado de Jaume I de la Òpera (CP 4811), los dos portones de la CP 4812, los frentes 4400/0 a 4400/6 y los coches delante de los portones de las CP 4833, 4681 y 4682. Los de las CP 4675 y 4634 se quedan porque en la ortofoto también hay coche.

## Estimado

- CP 4810: altura y color del muro, sitio y hoja del portón, y altura de setos y palmeras. El Catastro no tiene foto. El muro va por dentro de la línea catastral.
- CP 4812: dibujo del portón, copiado de las lamas blancas de la misma finca.
- Lidl: medidas de rótulos, cartel, rejillas y puertas grises, sacadas por perspectiva. El texto del aviso de la puerta es genérico.
- Camino de X −1404: ancho del paso. En la ortofoto hay una construcción pequeña con techo que no se ha dibujado.

## Pendiente

- **Aquarama.** El seto del juego está unos 20 m más al sur que el real, y falta la acera de franjas con palmeras.
- **X −168, Z 1299…1304.** Siguen los dos cierres paralelos a 0,9 m. En la ortofoto solo se distingue uno.
- **X −600, Z 1980.** Quedan restos de calzada junto a una casa, en el borde de las 167 casillas.
- **CP 5098, X −275.** El camino que pasa por dentro del basamento no se ve desde fuera. Sobra el trazado.
- **Albacete, Z 811…896.** Falta la acera estrecha de poniente al norte de la boca.
