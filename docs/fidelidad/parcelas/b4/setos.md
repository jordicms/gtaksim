# A y B3 · Coste de las copas del seto recortado

[Serie de prueba](setos.json) · [Mediciones individuales](setos.csv) · [Método de B4](README.md)

Las dos caras verdes, el canto, los extremos y los cinco pares de hojas por tramo son los mismos. En la coronación se solapaban cinco elipsoides de 80 triángulos por tramo de hasta 1,697 m. Se mantienen los dos exteriores y el central cubre el espacio intermedio. Conservan su geometría compartida, coloración, distancia de aparición y lote de dibujo. El cambio no toca ni el terreno ni la colisión.

El recuento en los 170 linderos con recorte y sin la marca de seto liso da **8 490 → 5 094 copas pequeñas**, de 679 200 a 407 520 triángulos si se enviaran todas a la vez. Las superficies anexas siguen sumando 223 162 triángulos. Es un inventario de geometría, distinto del coste visible. No se asigna ninguna textura o forma nueva.

## Control aislado

Partida en `15c9e66`, con la misma arquitectura que en `f47793f`. Se repitieron 22 orientaciones en Alta y Eco antes y después. Se excluyen del resumen de calle las dos de Lazos 81 que se meten dentro del seto. Siguen en la tabla y en la secuencia para conservar la carga de sectores entre tomas. Los prefijos 43 y 44 son identificadores internos de esta prueba. No se suman a las casillas B4.3 y B4.4.

| 20 cámaras comparables | Ahorro mediano por toma | Intervalo de ahorro | Cambio de llamadas |
|---|---:|---:|---:|
| Alta | 21 280 triángulos | 4 480 a 55 680 | 0 en todas |
| Eco | 4 240 triángulos | 2 080 a 9 920 | 0 en todas |

| Punto de control | Alta anterior | Alta nueva | Eco anterior | Eco nueva |
|---|---|---|---|---|
| Doble hoja, vista oblicua | [Antes](setos/43-g-doble-hoja-antes.jpg) | [Después](setos/43-g-doble-hoja-despues.jpg) | [Antes](setos/43-g-doble-hoja-eco-antes.jpg) | [Después](setos/43-g-doble-hoja-eco-despues.jpg) |
| Muro del 79, cara superior | [Antes](setos/44-m-portillo-79-antes.jpg) | [Después](setos/44-m-portillo-79-despues.jpg) | [Antes](setos/44-m-portillo-79-eco-antes.jpg) | [Después](setos/44-m-portillo-79-eco-despues.jpg) |
| Franjas, fuga del seto | [Antes](setos/44-g-franjas-seto-antes.jpg) | [Después](setos/44-g-franjas-seto-despues.jpg) | [Antes](setos/44-g-franjas-seto-eco-antes.jpg) | [Después](setos/44-g-franjas-seto-eco-despues.jpg) |
| La Corte, a la altura de los ojos | [Antes](setos/43-m-corte-aparcamiento-antes.jpg) | [Después](setos/43-m-corte-aparcamiento-despues.jpg) | [Antes](setos/43-m-corte-aparcamiento-eco-antes.jpg) | [Después](setos/43-m-corte-aparcamiento-eco-despues.jpg) |

Desde la acera cambian pequeñas ondulaciones en lo alto del seto. La cara que ve el peatón, las aberturas de la verja y las hojas que rompen el borde siguen presentes. También se ensayó dejar dos copas por tramo. Ganaba más triángulos pero a la altura del cierre se distinguían bultos alargados. Se conservan tres.

Para repetir la prueba se utiliza `scripts/parcelas-b4/camaras.mjs --todas` desde cada compilación con `BRISA_PUNTOS` apuntando a la ruta absoluta de `setos.json` y una carpeta de salida distinta en `BRISA_SALIDA`. La prueba `test/setos-parcelas.test.mjs` mide las caras, las coronaciones y el solape en tramos de varias longitudes y en pendiente.
