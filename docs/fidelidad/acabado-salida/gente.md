# Gente de Carrer Sant Tomàs

Ciclista, peatones y terrazas nuevos. Se ven solo con `?acabado`; la tecla U alterna antes y después. Código en `src/acabado/gente/`.

| | Antes | Después |
|---|---|---|
| Ciclista en marcha | ![antes](gente-ciclista-antes.jpg) | ![despues](gente-ciclista-despues.jpg) |
| Parado, con un pie en el suelo | ![antes](gente-parada-antes.jpg) | ![despues](gente-parada-despues.jpg) |
| Primera persona | ![antes](gente-manos-antes.jpg) | ![despues](gente-manos-despues.jpg) |
| Peatón por la mañana | ![antes](gente-paseo-antes.jpg) | ![despues](gente-paseo-despues.jpg) |
| Peatón con bolsa | ![antes](gente-bolsa-antes.jpg) | ![despues](gente-bolsa-despues.jpg) |
| Terraza a mediodía | ![antes](gente-terraza-antes.jpg) | ![despues](gente-terraza-despues.jpg) |
| Terraza con sombrilla | ![antes](gente-sombrilla-antes.jpg) | ![despues](gente-sombrilla-despues.jpg) |
| Terraza de noche | ![antes](gente-noche-antes.jpg) | ![despues](gente-noche-despues.jpg) |

## Hecho

- **Ciclista:** cuerpo entero con ropa y mochila. Las manos agarran los puños y siguen el manillar, las piernas pedalean, el cuerpo se inclina en las curvas y al parar apoya un pie. En primera persona conserva los guantes sin dedos que ya tenía, ahora con ribete y refuerzo, y se ven dedos, muñecas, antebrazos con piel natural y el borde de la manga. Va montado en las cuatro cámaras. A pie, el jugador es la misma persona. Se ve así en toda la ciudad.
- **Peatones:** adultos, mayores y niños de varias complexiones, con peinados, ropa de verano, gorras, sombreros, gafas, bolsos y mochilas. Pisan sin patinar: el pie apoyado se queda en su sitio. Unos miran el móvil, otros llevan la mano en el bolsillo o miran alrededor.
- **Terrazas:** 35 mesas de la calle y 16 de locales, con sillas trenzadas, de madera plegable o de chapa, servicio en la mesa y sombrillas. Están donde estaban y no cortan el paso. La gente come, bebe, habla o descansa en cuatro posturas.
- **Suelo:** sombra de contacto bajo cada persona y cada mesa.

Fuera de Sant Tomàs y su entorno los peatones siguen siendo los de antes.

## Coste

Medido con `medir.mjs gente` y con el ordenador ocupado por otras tareas: sirve para comparar, no como dato absoluto.

| | Límite (ordenador / móvil) | Ordenador | Móvil |
|---|---|---|---|
| Cálculo por cuadro, mediana | 1,5 / 0,3 ms | 0,4 ms | 0,3 ms |
| Triángulos de personas y muebles, peor de cuatro posiciones | 150.000 / 25.000 | 92.000, más 21.000 en la sombra de las personas | 16.400 |
| Triángulos de toda la imagen, antes y ahora | | 2.191.000 y 2.033.000 | 817.000 y 779.000 |
| Llamadas de dibujo de toda la imagen, antes y ahora | | 561 y 498 | 179 y 154 |
| Cuadro completo, antes y ahora | | 29,7 y 25,7 ms | no concluyente |

En móvil, `medir.mjs` dio 8,1 y 10,5 ms, pero 14 pares alternos en el mismo sitio dieron 0,2 ms menos con la gente nueva. Las dos medidas, y las del ordenador, son anteriores a los guantes (3.400 triángulos) y al último recorte de móvil; las de cálculo y triángulos de móvil son posteriores. La sombra de los muebles no se ha contado aparte.

Preparar los modelos lleva unos 0,5 s al arrancar. En móvil no hay versión de cerca (tampoco de los brazos), las mesas se ven hasta 48 m y su servicio hasta 13 m.

La página pesa 1 MB más por los modelos de las personas.

## Observado y estimado

- **Observado:** sitio, orientación y número de mesas de la calle, que ya estaban en el juego y no se han movido.
- **Estimado:** todas las personas son inventadas. También lo son los comensales de los locales, el servicio de las mesas y el modelo exacto de sillas y sombrillas.

## Cómo se hace

Las personas se modelan con los guiones de `scripts/acabado/personas/` (necesitan Blender) y se guardan en `src/acabado/gente/modelos.js`. No hay modelos, fotos ni animaciones descargados.

## Pendiente

- No hay grupos que caminen juntos: la simulación mueve a cada persona por su cuenta.
- Probarlo en un teléfono de verdad.
