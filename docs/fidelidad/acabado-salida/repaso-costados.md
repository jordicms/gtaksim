# Repaso de lo que se ve desde las calles terminadas

Una parcela en tierra de Sant Antoni y fachadas que seguían con el aspecto anterior en calles ya acabadas. El «antes» es la versión anterior con el acabado puesto (`0ff9a3b3`).

| Antes | Después |
|---|---|
| ![Paso de Sant Antoni](antoni-pas-antes.jpg) | ![Paso de Sant Antoni](antoni-pas-despues.jpg) |
| ![Bayer, junto a la iglesia](cos-bayer-1-antes.jpg) | ![Bayer, junto a la iglesia](cos-bayer-1-despues.jpg) |
| ![Bayer sur](cos-bayer-2-antes.jpg) | ![Bayer sur](cos-bayer-2-despues.jpg) |
| ![Bayer, por el teatro](cos-bayer-3-antes.jpg) | ![Bayer, por el teatro](cos-bayer-3-despues.jpg) |
| ![Bayer, acera de enfrente](cos-bayer-4-antes.jpg) | ![Bayer, acera de enfrente](cos-bayer-4-despues.jpg) |
| ![Els Dolors](cos-dolors-antes.jpg) | ![Els Dolors](cos-dolors-despues.jpg) |

Las vistas están en `scripts/acabado/vistas-calles-3.mjs` (`antoni-pas`, `cos-*`).

## Hecho

- **Sant Antoni, acera par:** la parcela en tierra es un paso pavimentado entre dos bloques, según la ortofoto del PNOA. Ahora es gris y llega hasta el fondo de los bloques.
- **Fachadas que faltaban:** el guion que decide qué se ve tenía dos fallos.
  - Creía que un mirador llega al suelo y daba por tapada la fachada de debajo.
  - En las calles estrechas miraba desde dentro de las casas.
- **Listas rehechas** en las calles ya terminadas. Entran las fachadas que faltaban y salen unas 390 caras que no se ven desde la calle.
- **Para comprobarlo:** `node scripts/acabado/costados.mjs` ordena las paredes sin acabado por lo que ocupan a la vista.

## Estimado

- El tono y el material del pavimento del paso.
- Las caras sin registro medido.

## Pendiente

- **Memoria reservada:** en el móvil falta algo de sitio para el revoco en Sant Antoni y en Ferrandis del 184 al 188. Las casas más lejanas quedan ahí en la versión sencilla.
- Quedan torres y traseras lejanas, sobre todo en Ferrandis. Ninguna está en primera línea.
