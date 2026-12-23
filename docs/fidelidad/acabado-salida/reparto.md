# Acabado de Carrer Sant Tomàs · reglas comunes

Objetivo: que la calle entera (580 m, de Z 10 a Z −520) parezca un juego profesional vista desde la bici y a pie, sin perder el parecido con la real. Todo se ve solo con `?acabado`; sin él, el juego no cambia en nada. La tecla U alterna antes y después.

Para llevarlo a otra calle: [añadir una calle](anadir-una-calle.md).

## Quién toca qué

| Parte | Carpeta propia | También puede tocar |
|---|---|---|
| Fachadas | `src/acabado/fachada/` | `test/fachada.test.mjs` |
| Locales | `src/acabado/locales/` | lectura de `data/locales.json` y `src/shop*.js` |
| Suelo | `src/acabado/suelo/` | `src/acabado/piloto/materiales.js` y `arbol.js` |
| Gente | `src/acabado/gente/` | lectura de los módulos de peatones y de `src/bikeView.js` |
| Luz y unión | `src/acabado/piloto/{luz,salida,pantalla,zona}.js` | todo, al unir |

Para esconder o sustituir algo del juego se hace desde `montar`/`activar`, sin cambiar lo que se ve sin `?acabado`. Si hace falta un cambio en un archivo de otro, se pide por mensaje y se hace pequeño.

## Límites de coste por parte

- Ordenador: 1,5 ms por cuadro, 150.000 triángulos y 15 llamadas de dibujo como mucho.
- Móvil: 0,3 ms, 25.000 triángulos y 5 llamadas. Lo que no quepa, no va en móvil.
- Carga: 0,5 s y 10 MB. Sin tirones al moverse: se construye por adelantado o poco a poco.
- Materiales compartidos, piezas repetidas en una sola llamada y versión ligera a distancia.

## Estilo

- Realista y sobrio, luz de Mediterráneo. Nada de colores planos saturados ni bordes de juguete.
- Color medido siempre que lo haya; el desgaste acompaña, no manda.
- Variedad con semilla fija: la misma casa, siempre igual.
- Sin descargas, fotos incrustadas ni marcas nuevas. Lo observado y lo estimado se distinguen en la ficha.

## Herramientas

- `node scripts/acabado/foto.mjs` saca las ocho vistas de referencia de `scripts/acabado/vistas.json` (después de `npm run build`). Acepta nombres, un archivo propio de vistas, `01` para antes y después, y `movil`.
- `node scripts/acabado/medir.mjs <parte> [movil]` mide el coste de una parte.
- `BRISA_CAPTURAS` elige la carpeta de salida.
