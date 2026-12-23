# Prueba de acabado en la salida

Carrer Sant Tomàs, casillas `-6,-1` y `-6,-2`. Se ve con `Brisa.html?acabado`. El botón «Acabado» o la tecla U pasan de lo nuevo a lo de antes en el mismo sitio. Sin `?acabado` el juego no cambia.

## Hecho

- **Luz y sombras:** segunda capa de sombras hasta 150 m (antes 36 m), borde más suave y curva de color de película con más calidez al sol. Afecta a toda la vista.
- **Materiales:** variación de tono, chorreo, humedad y desconchones en paredes; parches, grietas y manchas en la calzada; losas desiguales y juntas en las aceras. Todo se genera al arrancar, sin fotos ni descargas.
- **Árboles:** 42 árboles con tronco de corteza, ramas y copa de hojas. Los lejanos usan una versión ligera.
- **Pantalla:** en marcha quedan mapa, calle y velocidad. Al parar, o al tocar la mitad de arriba, vuelve lo demás.

## Coste

Medido con la bici recorriendo 60 m de la calle, con el ordenador muy cargado por otras tareas: sirve para comparar, no como dato absoluto.

| | Antes | Nuevo |
|---|---|---|
| Ordenador, por cuadro (media de 3) | 46,8 ms | 42,2 ms |
| Ordenador, triángulos | 2.087.000 | 2.084.000 |
| Perfil móvil, por cuadro (media de 3) | 22,9 ms | 22,2 ms |
| Perfil móvil, triángulos | 777.000 | 818.000 |

Se compensa con bombillas lejanas más sencillas (de 80 a 20 caras).

## Estimado

- La suciedad y el desgaste son inventados: no salen de fotos de cada fachada.
- Los árboles conservan sitio, altura y anchura de los de antes. La especie no se ha comprobado.

## Pendiente

- Probarlo en un teléfono de verdad. El perfil móvil ligero no dibuja sombras, ni antes ni ahora.
- Rejuntar con la rama de rendimiento, que puede tocar los mismos archivos.
- Pasos 5 y 6: interiores tras los escaparates, detalle de suelo, coches y brazos.

# Fachada de muestra

Casa beis junto a Decor y Reformas (registro 1ca). `src/acabado/fachada/` levanta en volumen el mismo registro medido que antes se pintaba como láminas. Solo se ve con `?acabado` y a menos de unos 90 m; más lejos queda la fachada de siempre.

![Puerta](fachada-puerta.jpg) ![Balcón](fachada-balcon.jpg) ![Frente](fachada-frente.jpg) ![Cerca](fachada-cerca.jpg) ![Calle](fachada-calle.jpg) ![Noche](fachada-noche.jpg)

- **Hecho:** huecos abiertos con 19 cm de fondo, carpintería, balcones de barrotes, sillares, cornisa y tejas; materiales propios para revoco, piedra, madera, cristal y piezas de metal, plástico, barro y tela; luz en sombra según lo que cada punto tiene delante; reflejo de la calle real; un balcón encendido de noche.
- **Medido:** ancho, alturas, sitio y tamaño de los huecos, balcones, zócalo, bajante y colores.
- **Estimado:** molduras, despiece de la piedra, dibujo del hierro, cuarterones de la puerta, cables, aire acondicionado, contador, portero, macetas, antena y suciedad.
- **Coste:** 17.300 triángulos. Por cuadro (media de 3): ordenador 18,9 ms sin ella y 17,5 con ella; perfil móvil 7,7 y 7,3. La diferencia es ruido. Al anochecer el reflejo se rehace varias veces, con cuadros sueltos de unos 40 ms (uno de 89) frente a 28 (uno de 47) sin ella.
- **Pendiente antes de extenderlo:** versión intermedia más ligera, compartir materiales entre casas, un reflejo por tramo de calle repartido en varios cuadros, y probarlo en un teléfono. A esa hora la calle está en sombra: no se ha visto con sol directo.
