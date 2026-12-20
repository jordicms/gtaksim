# Benicàssim a pie de calle · A y B3

[Abrir el comparador](comparar.html#a7-tamarindosporche) · [Cierre de A](a.md) · [Archivo anterior](../README.md)

La referencia común es `main` en `5d29e3a323cd78f4d80b11a47eefd1f868196501`. El trabajo está aislado en `fidelidad/arquitectura-a-b3`. Para jugar, ejecutar `npm run build` en la raíz y abrir [Brisa.html](../../../../Brisa.html?ruta=centro-mar).

El comparador se abre sin servidor. Se puede arrastrar la línea o pulsar **Antes** y **Después**. El selector mantiene el encuadre al alternar Alta y Eco. Las vistas marcadas como control permiten comprobar un acceso o una continuidad que ya existía en la base. Los enlaces de cada vista abren la referencia exterior en otra pestaña. Las fotografías de calle y de Catastro se han usado para contrastar, sin incorporarlas al juego.

## Cómo se han obtenido las parejas

- Se ejecutaron dos compilaciones locales con la misma versión de Chromium sin conexión. Una copia temporal de comprobación usa el salto del juego, el reloj fijo y la cámara de producción, con el indicador de pantalla oculto. Se espera a que el sector termine de cargar y pasen nueve fotogramas sin trabajo en cola. El juego entregado conserva su código de cámara y carga original.
- Cada par sigue el mismo itinerario en la misma calidad. Se comparan antes de guardar la hora, el modo, la posición y el ángulo del jugador, la posición tridimensional y el cuaternión de cámara, la inclinación, el campo visual y las dimensiones internas. [Datos de cámara y recuentos](vistas.js).
- Las capturas son de 1376 × 774 píxeles. En esa ventana y con densidad 1 el lienzo es de 1376 × 774 en Alta y 1169 × 657 en Eco. El pie de cada foto muestra el lienzo real. La compresión WebP se usa solo para la documentación.
- Las coordenadas X, Z están en metros del juego. BU identifica una parte edificada y CP la parcela en las listas de esta versión del mapa. Una vista puede estar tomada al otro lado de un límite de casilla. Se agrupa por el frente observado.
- **Comprobado** indica un rasgo legible en una referencia o medido en el juego. **Aproximado** indica una estimación de volumen, material, color o distancia. **Pendiente** indica que falta una vista suficiente o la coordinación con viario. Una huella por sí sola no acredita una fachada.

Los metadatos de las fichas de Catastro no indican cuándo se tomó la foto. Algunas imágenes llevan la fecha impresa. En Street View se indica el mes que mostraba el visor. Al reabrir el enlace puede aparecer una toma más reciente. Los datos del proyecto proceden de [Catastro INSPIRE](https://www.catastro.hacienda.gob.es/webinspire/index.html) y las ortofotos de [PNOA MA](https://pnoa.ign.es/pnoa-imagen/visualizadores-y-servicios-web) del IGN, CC BY 4.0 scne.es.

## B3 · Estación y ensanche

- [B3.1 · −5,−2 · Plaça de l’Estació, Pérez Bayer y El Clot](b31.md) · [Fuentes](fuentes-31.md) · [Comparar](comparar.html#31-piscina)
- [B3.2 · −4,−2 · Borriana, Asín Osés y Martí](b32.md) · [Fuentes](fuentes-32.md) · [Comparar](comparar.html#32-esc)
- [B3.3 · −3,−2 · Oceania, Gran Avinguda Jaume I, Amèrica y las torres](b33.md) · [Fuentes](fuentes-33.md) · [Comparar](comparar.html#33-vidrio)
