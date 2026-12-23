# D · centro · Notas para viario

[Índice](README.md)

**Actualizado:** las aceras y los portones de esta nota se han revisado con la ortofoto. Lo que ha cambiado y lo que queda está en [viario-portones](../../viario-portones/README.md#d-e4-y-e5).

No se ha cambiado ninguna calzada, bordillo, paso ni aparcamiento.

- **Portones.** Ninguno de los 49 tiene un coche aparcado delante. Se repite con `node scripts/parcelas-d/umbrales.mjs centro`.
- **Muros retirados de la linde.** Donde la acera del juego pasa de la línea de Catastro, el muro va detrás de la acera. Donde el eje de la calle pasa muy cerca, se aparta hasta dejar un coche y un metro a cada lado. Los mayores retranqueos son estos:

| Finca | Calle | X / Z | Retranqueo |
|---|---|---:|---:|
| CP 5453 | Castell de Miravet | −285 / 657 | 2,85 a 2,95 m |
| CP 5184 | Romerets | −526 / 711 | 1,58 m |
| CP 5183 y 5180 | Romerets | −549 / 630 | 1,49 m |
| CP 5005 | Fredes y Romerets | −563 / 664 | 1,35 a 1,45 m |
| CP 5176 | Joanot Martorell | −449 / 617 | 1,10 m |
| CP 5173 | Joanot Martorell | −503 / 596 | 0,93 m |
| CP 5183 | Joanot Martorell | −533 / 600 | 0,93 m |
| CP 5174 | Joanot Martorell | −480 / 593 | 0,92 m |
| CP 5177 | Romerets | −525 / 677 | 0,73 m |

Si esas aceras se estrechan, los muros pueden volver a su linde repitiendo `node scripts/parcelas-d/lindes.mjs centro`.

- **Castell de Miravet (−285 / 657).** Entre las lindes de Catastro de la CP 5453 y la CP 5273 hay solo unos 2 m, así que el camino entra en la 5453 y su muro va casi 3 m más adentro. Conviene confirmar el trazado con una visita.
- **Ferrocarril (−760 / 640).** La calzada cruza la esquina oeste de la CP 5017. Su muro acaba en X −755,1 para no cortarla.
- **Tramos que ya eran estrechos en la base y no cambian:** Argentina (−299 / 594), Joanot Martorell (−596 / 605 y −475 / 590) y Ferrocarril (−757 / 586). Desde el eje no llega a haber 1,96 m libres.
