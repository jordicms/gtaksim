# Benicàssim a pie de calle · B2, junto al casco

[Comparador](comparar.html#72-comba-bar) · [Fuentes](fuentes.md) · [Accesos para viario](viario.md) · [Umbrales](umbrales.csv)

B2 son seis casillas entre Mediterrània y el casco, todas con fachada. Este índice detalla las dos pegadas a A. Las otras cuatro, `-6,0`, `-7,0`, `-6,1` y `-7,1`, tienen su [ficha](casco.md) y su [comparador](casco.html).

| Casilla | Primera comparación sugerida | Vistas | Ficha |
|---|---|---:|---|
| −7,−2 | [La Comba 4](comparar.html#72-comba-bar) y [25 d'Abril](comparar.html#72-abril-norte) | 22 | [Frentes](72.md) |
| −7,−1 | [Oliveres 26](comparar.html#71-olivers-26) y [Dolors 92 y 94](comparar.html#71-dolors-94) | 28 | [Frentes](71.md) |

Tres fincas salen de estas casillas y se han cerrado completas: CP 5436 (25 d'Abril) y CP 5263 (hileras de Muntaner), hacia B1, y CP 5409 (Oliveres 29), hacia `-7,0`.

## Cómo mirar las parejas

El comparador se abre sin servidor. Se arrastra la línea o se pulsa **Antes** y **Después**. Las flechas del teclado cambian de vista y el selector mantiene el encuadre entre Alta y Eco. Los enlaces abren la referencia exterior. No se incluye ninguna foto ajena.

**Antes** es `3b5e95b`. **Después** es esta entrega, sin las de otras ramas. En cada pareja se ha comprobado que coinciden posición, giro, campo visual, hora, tamaño del lienzo y sectores cargados. Cinco vistas muestran fincas que ya estaban resueltas y sirven para ver que sus locales no cambian: `71-olivers-nou`, `71-olivers-17`, `71-olivers-lacolada`, `71-salz-dinamic` y `71-salz-clinica`.

Para repetirlas, desde una copia ya compilada:

```bash
BRISA_PUNTOS="$PWD/docs/fidelidad/parcelas/b2/camaras.json" BRISA_SALIDA=/ruta/a/carpeta node scripts/parcelas-b4/camaras.mjs --todas
```

Conviene lanzar siempre las 50 seguidas. Los sectores cargados dependen de la vista anterior, así que una tanda suelta no sirve para comparar coste.

## Balance

Cambio de la mediana de cada casilla. Las dos quedan por debajo del 3 % en triángulos.

| Casilla | Vistas | Triángulos, Alta | Llamadas, Alta | Triángulos, Eco | Llamadas, Eco |
|---|---:|---:|---:|---:|---:|
| −7,−2 | 22 | +1,72 % | +0,57 % | +1,37 % | +1,20 % |
| −7,−1 | 28 | −0,16 % | +0,80 % | −0,51 % | −0,40 % |

Se obtiene con `scripts/parcelas-b2/coste.mjs`, que compara dos carpetas de capturas.

## Pruebas

`test/parcelas-b2.test.mjs` comprueba contornos, huecos, cierres y accesos de las seis casillas. `scripts/parcelas-b2/umbrales.mjs` recorre a pie cada puerta y cada comercio, con los coches en su sitio.

## Llegadas a las calles

Cuatro calles tenían la placa en una casa que ahora queda tras un cierre. Cada placa se ha ligado a su valla con `frontage` y el generador vuelve a encontrar sitio en las 79 calles. Al ejecutar `npm run calles` cambian cuatro filas de `data/calles.json`, que no se ha tocado en esta rama:

| Calle | A pie, antes → después | Mirada | En coche, antes → después |
|---|---|---|---|
| Germà Colom | −1308,91 / −228,40 → −1311,20 / −219,02 | 2,3461 → 0,8066 | −1311,43 / −242,01 → −1316,62 / −209,92 |
| Montevideo | −1258,30 / −278,17 → −1259,34 / −275,34 | −0,1956 → 0,3397 | −1263,87 / −269,51 → −1265,66 / −263,76 |
| Teresa Tárrega García | −1384,77 / −65,09 → −1384,72 / −65,07 | −0,2417 → −0,6724 | sin cambio |
| 25 d'Abril | −1274,15 / −132,30 → −1255,61 / −213,16 | −0,6417 → 0,1718 | −1274,30 / −117,74 → −1255,83 / −198,30 |

Montevideo no tiene aceras. Su llegada usa el arcén junto al seto de Uruguay 11.

## Pendiente

- Las cinco persianas de Quatre Camins 24 ya están libres y se alcanzan a pie. Detalle en [viario.md](viario.md).
- El 25 d'Abril ya no tiene los rebajes heredados: los portillos son de peatones.
- El acceso de vehículos del 25 d'Abril se ha situado en La Comba por la ortofoto. Falta confirmarlo con una foto de calle: [acabado de la zona B](../acabado-zona-b/README.md).
- Traseras de La Comba y caras a los jardines, sin vista desde la calle.
- Un bar cerrado en La Comba 4, y un bar y una tienda en CP 5830, que aparecen en las fotos y no en `locales.json`.

## Archivos

| Archivo | Contenido |
|---|---|
| `src/parcelasB2/alzados.js` y `cierres.js` | Lo que se engancha en `parcelasA`. |
| `comba.js`, `villas.js`, `municipal.js`, `salzNorte.js`, `abril.js`, `tapiasComba.js` | Casilla −7,−2. |
| `terracota.js`, `oliveresSur.js`, `dolors.js`, `hilera.js`, `tapiasHilera.js` | Casilla −7,−1. |
| `piezas.js` | Hileras de casas iguales: guarda el contorno completo y reparte los huecos según la orientación de cada cara. |
| `scripts/parcelas-b2/` | Puntos de cámara, umbrales y coste. |

Fuera de estas carpetas, en `src/` solo cambian `alzados.js`, `cierres.js` y `parcelas.js` de `src/parcelasA/`: los enganches y dos cortes de valla (segmentos 12937 y 12943) que dejaban un muñón junto al centro municipal. En `test/`, B3 y B4 dejan de contar como suyas las filas de B2, y `familias.test.mjs` admite tres caras sin módulo previo: 20122/2, 20124/3 y 20124/4.
