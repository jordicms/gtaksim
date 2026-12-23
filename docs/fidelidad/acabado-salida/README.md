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

# Fachadas en volumen en Sant Tomàs

34 fachadas de las dos aceras, de Z −118 a −262. `src/acabado/fachada/` levanta en volumen el mismo registro medido que antes se pintaba como láminas. Solo se ve con `?acabado`. Hasta 34 m se dibuja la versión completa, hasta 135 m una ligera y más lejos la de siempre.

![Izquierda](tramo-izquierda.jpg) ![Derecha](tramo-derecha.jpg) ![Casas](tramo-casas.jpg) ![Balcones](tramo-balcones.jpg) ![Manduca](tramo-manduca.jpg) ![Noche](tramo-noche.jpg) ![Puerta](tramo-puerta.jpg) ![Balcon](tramo-balcon.jpg)

- **Hecho:** huecos abiertos, carpintería por tipo de ventana, persianas de lamas, balcones rectos y curvos, barandillas de hierro y de cristal, miradores, sillares, impostas, cornisas y tejas. Siete materiales compartidos por todas las casas. Luz en sombra según lo que cada punto tiene delante y reflejo de la calle, que aprovecha el que ya se calcula para los escaparates.
- **Medido:** ancho, alturas, sitio y tamaño de los huecos, balcones, miradores, zócalos, bajantes y colores.
- **Estimado:** molduras, despiece de la piedra, dibujo del hierro, cuarterones, cortinas, qué ventanas se encienden, cables, aire acondicionado, porteros y suciedad.
- **Coste:** por cuadro (media de 3), ordenador 16,2 ms sin ellas y 17,1 con ellas; perfil móvil 9,2 y 9,1. Triángulos en ordenador, 2.095.000 y 2.162.000; llamadas de dibujo, 547 y 557. En móvil solo se usa la versión ligera.
- **Corregido de paso:** con sol rasante, la sombra nueva rayaba los muros claros. La curva de color lleva algo más de contraste y color que en la primera prueba.
- **Pendiente:** los bajos comerciales siguen como estaban. Quedan fuera la casa 21310, que necesita un porche que el constructor aún no hace, y las que no tienen registro, como la 20661. Falta probarlo en un teléfono.
- **Al unir con `claude/acabado-rendimiento`:** allí las fachadas iguales comparten datos. `tramo.js` aplasta triángulos de la fachada antigua, así que antes tiene que copiar esa geometría.
