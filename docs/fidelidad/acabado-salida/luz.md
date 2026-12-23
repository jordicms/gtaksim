# Atardecer y noche

Solo con `?acabado`, en `src/acabado/piloto/horas.js`. A mediodía no cambia nada.

- **Farolas:** todas las de la calle alumbran a la vez el suelo, las fachadas, los coches y la gente. Antes solo lo hacían las cuatro más cercanas. La luz sale de un mapa en planta (75 cm por punto, 2 MB) que sigue al jugador y conoce la altura del suelo. Sirve para cualquier calle registrada y pesa lo mismo con una que con veinte.
- **Escaparates:** cada local abierto echa luz a su acera; al cerrar, casi se apaga. Sigue el horario de cada uno.
- **Atardecer:** sol anaranjado y más fuerte, borde del cielo dorado y azul limpio arriba.
- **Hora azul:** el cielo conserva luz hasta las diez, más o menos.
- **Noche:** lo que no toca ninguna farola queda azul oscuro, pero se distingue.

**Coste de las farolas** (`medir.mjs farolas`, 1440×900): 0,2 ms de 12 en ordenador; en móvil simulado, menos de lo que varía la medida.

**Estimado:** altura (4 m), alcance (16 m) y tono de las farolas, y la fuerza de los escaparates.

**Pendiente:** las farolas no proyectan sombras. Falta verlo en un teléfono de verdad.
