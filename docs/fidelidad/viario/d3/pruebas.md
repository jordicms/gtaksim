# D3 · Pruebas

[Ficha por casilla](README.md) · [Comparador](comparar.html) · [Fuentes y método](fuentes.md)

La base de comparación es el commit `3b5e95b`, anterior a los accesos de B4 y a D3. Las cifras salen del motor del juego con mandos automáticos. No se ha probado en un teléfono físico.

## Resultado

| Prueba | Resultado |
|---|---|
| Conducción, 16 rutas con los cuatro coches | 64 de 64 llegan, 22.813 m, sin choques ni roces con peatones |
| Tráfico, 20 puestos de 95 s | 31 vías con tráfico, espera máxima de 53,00 s |
| Pasos de peatones | 8 de 8 libres. Los peatones usaron 8 de 8 durante la muestra |
| Paseos con los mandos | 10 de 10 llegan, 1.303 m |
| Guía GPS | 15 de las 16 rutas miden lo mismo que antes |
| Aceras | 1.722 m transitables, con 31 puntos ocupados por mobiliario o coches |
| Límites con D1 y B4 | 13 aceras continuas de un lote a otro |
| Locales | 4 de 4 con llegada libre |
| Cruces y bordes | 39, todos libres y sin saltos de más de 2,5 cm |
| Comprobación completa, `npm run check` | 1.087 de 1.087 pruebas |

Detalle en [conducción](aplicado/conduccion.csv), [guía GPS](aplicado/gps.csv), [tráfico](aplicado/trafico.csv), [cruces](aplicado/empalmes.csv) y [llegadas](aplicado/llegadas.csv).

El mayor desvío respecto a la guía es de 3,94 m, en `FerrocarrilsurABoniche` con el coche `pinar`: el piloto automático abre el giro a la derecha hacia Boniche, sin tocar nada. La mayor espera es en Avinguda de Ferrandis Salvador, cerca de (−195, 420), y ya existía antes de D3. Dentro de lo que dibuja D3 es de 16,8 s, en Boniche con Romerets.

La ruta que cambia es la del Ferrocarril norte a sur, de 461 a 612 m. Antes atajaba por Martos, que ahora es solo de acceso local, y ahora sigue por Nou d'Octubre.

## Coste

Medianas de las 38 vistas, con la misma cámara y el mismo navegador antes y después.

| Perfil | Llamadas | Triángulos | Geometría | Fotograma |
|---|---:|---:|---:|---:|
| Alta | 526,0 → 536,0 | 1.891.829 → 2.028.722 | 240,9 → 242,1 MiB | 16,7 → 16,7 ms |
| Eco | 168,5 → 175,0 | 813.626 → 846.204 | 162,2 → 163,4 MiB | 16,7 → 16,7 ms |

Medido en un Apple M4 a 1280 × 720 en Alta y 844 × 390 en Eco, con otras sesiones usando la máquina. El fotograma está limitado por la pantalla, así que solo indica si se mantienen los 60 por segundo. Datos en [mediciones](mediciones.csv).

## Fallos encontrados al probar

- **Media cebra tapada en el puente de Farja.** Dos aceras de D1 entraban en la calzada, 11 cm por encima. Se les ha abierto la boca que faltaba.
- **Coche rozado al girar de Cremaller a Boniche.** Se ha quitado la plaza de enfrente.
- **Acera sin paso en Cremaller junto a B4.** La fila de coches empieza ahora 12 m más al sur.
- **Farolas que cortaban aceras estrechas.** Lo detectó la prueba común de los lotes en Boniche, Cremaller, Nou d'Octubre, Ferrocarril y Jaume I. Van ahora pegadas al bordillo.
- **Coches más anchos que su banda.** Pasaba en Cremaller, en Nou d'Octubre y en la batería. Se ha ensanchado la banda hacia la calzada, sin mover el bordillo.
- **Cola en el Ferrocarril.** Un coche de la vía de servicio y otro de la avenida se cerraban el paso 79 s. Ahora esperan 11 m antes del encuentro y pasa primero la avenida.
- **Giro abierto hacia Boniche.** Desde Jaume I sur, el coche entraba en ese y golpeaba una señal. La guía sale ahora del carril propio y la señal se ha retirado de la esquina.
- **Roce con la baranda del barranco.** Los dos sentidos del puente pasan ahora 40 cm más hacia levante.
- **Cordón con dientes en Boniche.** El bordillo salía entre un aparcamiento y otro. Ahora va recto.

## Repetir

```bash
node scripts/fidelidad/recorridos.mjs d3
node scripts/fidelidad/recorridos.mjs d3 --trafico
node scripts/fidelidad/recorridos.mjs d3 --pie
node scripts/fidelidad/recorridos.mjs d3 --paseo
node scripts/fidelidad/recorridos.mjs d3 --comercios
node scripts/viario-d3/tablas.mjs
node --test test/viario-d3.test.mjs
```

Con `--solo=CampAlMar` se conduce una sola ruta. [paseos.mjs](../../../../scripts/viario-d3/paseos.mjs) vuelve a trazar los itinerarios a pie y [vallas.mjs](../../../../scripts/viario-d3/vallas.mjs) mide la distancia a las vallas del juego.
