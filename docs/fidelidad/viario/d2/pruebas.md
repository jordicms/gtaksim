# D2 · Pruebas

[Ficha por casilla](README.md) · [Comparador](comparar.html) · [Estudio previo](estudio.md)

La base de comparación es el commit `406d4a3`, anterior a D2. Las cifras salen del motor del juego con mandos automáticos. No se ha probado en un teléfono físico.

## Resultado

| Prueba | Resultado |
|---|---|
| Conducción, 18 rutas con los cuatro coches | 72 de 72 llegan, 70.875,73 m, sin choques. 2 roces leves con peatones |
| Tráfico, 20 puestos de 95 s | 45 vías con tráfico, espera máxima de 28,35 s |
| Pasos de peatones | 13 de 13 libres. Los peatones usaron 13 de 13 durante la muestra |
| Paseos con los mandos | 16 de 16 llegan, 2.979 m |
| Aceras | 1.686,5 m transitables, con 107 puntos ocupados por mobiliario o coches |
| Locales | 4 de 4 con llegada libre |
| Cruces y llegadas del estudio | 78 cruces sin salto mayor de 2,5 cm, 18 guías de GPS y 10 llegadas libres |
| Comprobación completa, `npm run check` | 1.057 de 1.057 |
| `npm run litoral` y `npm run guiado` | Los 8 y 16 recorridos terminan, sin daños ni contactos en `litoral` |
| Lotes A a C | El trazado y las secciones de los 15 lotes son idénticos antes y después |

Detalle en [conducción](aplicado/conduccion.csv), [tráfico](aplicado/trafico.csv), [cruces](aplicado/empalmes.csv), [guías](aplicado/gps.csv) y [llegadas](aplicado/llegadas.csv).

La separación máxima respecto a la guía es de 3,14 m, en el giro de Aquarama a Frares. Dos rutas la superan por curvas que ya estaban en la red. `NacionalAAquarama` empieza con una horquilla de casi 180° y llega a entre 6,65 y 9,63 m. `FerrocarrilAFraresmar` llega a 4,26 m en una curva de D1, cerca de Z = 487. Se han repetido con el Cala en la base. La primera pasa de 7,18 a 6,65 m y la segunda se queda en 2,88 m.

La espera de 28,35 s es de un coche en Jaume I ante la cebra de Z = 988,8. En los otros 19 puestos no pasa de 7,65 s.

La conducción y el tráfico se midieron antes de dos retoques finales: dos balizas de la isleta más atrás y un coche aparcado menos en Albacete sur. Los cruces, las llegadas, las aceras, los paseos y las capturas son de la versión final.

## Coste

Medianas de las 56 vistas, con la misma cámara antes y después.

| Perfil | Llamadas | Triángulos | Geometría | Fotograma |
|---|---:|---:|---:|---:|
| Alta | 446 → 450,5 | 1.354.120 → 1.410.570 | 163,5 → 165,1 MiB | 16,7 → 16,7 ms |
| Eco | 164,5 → 176,5 | 675.480 → 693.382 | 140,6 → 142,3 MiB | 16,7 → 16,7 ms |

Medido en un Apple M4 a 1280 × 720 en Alta y 844 × 390 en Eco. El fotograma está limitado por la pantalla, así que solo indica que se mantienen los 60 por segundo. Datos en [mediciones](mediciones.csv).

## Fallos encontrados al probar

- **Coches parados en Frares.** La distancia de espera del STOP de Ferrandis valía para todos los cruces de la calle y los coches no volvían a arrancar. Se vieron esperas de hasta 93 s. Ahora solo cuenta en su cruce, y una prueba lo comprueba en las cuatro calles con STOP.
- **Encuentros de frente en Albacete.** El tramo de un solo coche se alarga hasta la primera salida, al norte de la casilla.
- **Sombras sin coche en Ferrandis.** La avenida dibujaba una sombra por cada coche aparcado con su misma Z, aunque estuviera en otra calle. Corregido en [residential.js](../../../../src/residential.js).
- **Coche aparcado contra un jardín en Albacete sur.** Dejaba 66 cm de paso. Se ha quitado esa parte del cordón.
- **Aceras que cruzaban la calzada.** Donde una acera acababa, su borde interior llegaba hasta el eje. Corregido en [surfaces.js](../../../../src/viario/surfaces.js).
- **Giro de Aquarama a Frares.** La guía llegaba al eje y volvía. Ahora dobla donde se cortan los dos carriles.

## Atascos fuera de D2

En la base ya se forman colas de más de 80 s en Vila-real, cerca de (−262, 870), y en Ametlers, cerca de (−719, 808). Con D2 siguen igual y no se han tocado.

## Repetir

```bash
node scripts/fidelidad/recorridos.mjs d2
node scripts/fidelidad/recorridos.mjs d2 --trafico
node scripts/fidelidad/recorridos.mjs d2 --pie
node scripts/fidelidad/recorridos.mjs d2 --paseo
node scripts/fidelidad/recorridos.mjs d2 --comercios
node scripts/viario-d2/cierre.mjs
node --test test/viario-d2.test.mjs
```
