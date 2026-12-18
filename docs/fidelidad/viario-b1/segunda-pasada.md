# Viario B1 · segunda pasada

Hecha sobre la rama local `fidelidad/viario-b2` (B1 `cab65b8` + main `b66aced`, merge `bdd82ba`),
antes de empezar B2. Todas las consultas son del 2026-12-18. La ortofoto PNOA del ámbito es del
**vuelo 2024-07** (resolución 0,25 m, `GetFeatureInfo` sobre `OI.MosaicElement`). Los recortes de
[evidencia/](evidencia/) son «PNOA 2024 CC-BY 4.0 scne.es» con los ejes y las huellas del proyecto encima.

Estados: verificado en tu ámbito / parcial / sin comprobar / no aplicable.

## 1. Granja de Marinus Rich y Montevideo

Prueba repetible: `node scripts/viario-b1/estrechas.mjs <variante>`. Cada variante simula 95 s
a las 9:20, 12:40, 15:43 y 18:40 alrededor de cada calle y anota coches, espera máxima sobre la
vía, espera máxima de los vecinos y desvío del coche respecto al eje.

| Variante | Granja (170245641) | Montevideo (89216631) |
|---|---|---|
| Estado entregado (sección general) | Sin esperas | Sin esperas sobre la vía. Vecinos hasta 43 s en el cruce con Uruguay |
| Sección estrecha (`G`, 2,8 m · `M`, 3,4 m) | Sin esperas a ninguna hora | Una espera de 59 s a las 9:20 en (−1256, −291), el cruce con Uruguay, ya en B2 |
| Sección estrecha y acceso local (`Gg`, `Mm`) | Sin esperas. Los coches se quedan en X = −1260, donde acaba B1 | 0 coches sobre la vía. Vecinos 2–4 s |

Causas aisladas:

- **La sección dibujada no produce el bloqueo.** En la Granja no hay ninguno. En Montevideo la
  espera está en el cruce con Uruguay, donde la base ya tiene esperas, y desaparece al quitar
  el tráfico de paso.
- **Lo que se ve no coincide con lo que se usa.** El tráfico general circula a 1,03 m del eje en
  las vías de doble sentido, sea cual sea la sección dibujada. El borde del coche queda a ≈1,9 m
  del eje y la calzada observada de la Granja mide 1,4 m a cada lado. No hay lógica de cruce
  alternativo en un solo carril.
- Las dos vías continúan en B2 (38 m y 9 m). Tratar solo la parte de B1 deja un fondo de saco
  en X = −1260.

Corrección de la primera entrega: medida sobre una tira de ortofoto enderezada a lo largo del
eje (herramienta de B2), la calzada de **Montevideo mide ≈4,5 m entre tapias** y no 3,4 m. La
sección general (4,4 m sin aceras) ya coincide dentro del error y dos coches del juego caben
(borde a 1,93 m de 2,2 m). La Granja sí mide ≈2,9 m de grava.

Decisión: sin cambio en este commit. El tratamiento del eje completo (sección observada y
acceso local, con el coche por el eje) se hace en B2, que reparte el tramo por posición.
Estado: **parcial**.

### Dónde se usa una anchura distinta de la dibujada

En B1 el tráfico conserva la anchura cartográfica (`mapped`). El carril de circulación sale de
esa anchura y no de la sección.

| Vía | Calzada dibujada | Anchura de tráfico | Carril respecto al eje | ¿Coincide? |
|---|---|---|---|---|
| Mediterrània 24883037 | 6,4 | 6,6 doble | ±1,55 | Sí (borde del coche a 2,4 de 3,2) |
| Muntaner 25924252 | 7,6 | 6,6 doble | ±1,55 | Sí |
| Ferran d'Aragó 25924249 | 7,0 | 6,6 doble | ±1,55 | Sí |
| Ferran d'Aragó oeste 32787059 | 6,2 | 6,6 doble | ±1,55 | Sí, con 0,2 m de margen |
| Comba 23970425, Tárrega 25924247, Vallejo 25924248, Cuarter 26047381, Colom 25924253, 25 d'Abril 25924254, Ferran 215621391 | 3,6–4,4 | 4,4 sentido único | 0 | Sí |
| Cuarter central 75746296 | 5,6 | 4,4 doble, solo destino | ±1,03 | Sí |
| Montevideo 89216631 | sin sección (≈4,5 observada) | 4,4 doble | ±1,03 | Sí |
| Granja 170245641 | sin sección (≈2,9 observada, grava) | 4,4 doble | ±1,03 | **No** |
| Font Tallada 24227139 | sin sección (≈5–5,5 observada) | 4,4 doble | ±1,03 | Sí en anchura. Eje desplazado, ver 2 |

## 2. Font Tallada, casilla `-8,1`

Comprobado antes de cambiar nada. **No se cambia nada.** Evidencia: [pnoa-ft.jpg](evidencia/pnoa-ft.jpg) y [pnoa-ft2.jpg](evidencia/pnoa-ft2.jpg).

| Dato | Valor | Tipo |
|---|---|---|
| Eje del proyecto (24227139) | de (−1398, 317) a (−1300, 304) aprox., igual que OSM | observado |
| Huellas al norte del eje | a 2,2–3,3 m. Mínimo 2,2 m en (−1373,5, 314,8). Entre X = −1360 y −1320, 3,0–3,3 m | observado en los datos del proyecto |
| Lado sur | sin huellas en 16 m | observado |
| Calzada en ortofoto | ≈5–5,5 m entre la fachada norte (acera ≤1 m) y una fila de aparcamiento en batería de ≈5,5 m al sur | estimado, ±0,5 m |
| Eje real de la calzada | ≈1,5 m al sur del eje almacenado entre X = −1398 y −1368 | estimado |

Con una sección de 5 m centrada en el eje almacenado el borde norte queda a 2,5 m y pisa
la huella de (−1373,5, 314,8). El paso seguro actual (4,4 m, borde a 2,2 m) roza esa
misma huella sin entrar. **Dependencia de parcelas:** para dibujar la sección real hay que
desplazar el eje ≈1,5 m al sur en el tramo oeste o revisar esa huella. Ninguna de las dos
cosas es del viario de B1. La casilla queda **revisada sin sección propia**.

## 3. Cuarter central (75746296)

Evidencia: [pnoa-cuarter.jpg](evidencia/pnoa-cuarter.jpg).

- Carril de ≈3,3 m al este del eje y banda roja de 2,3 m al oeste entre Z = −195 y −150. Plataforma clara al noroeste. Edificio este a 3,8 m. Sin acera este.
- Añadida la banda roja a nivel de calzada (Z = −196 a −141, 2,3 m). Su uso (carril bici o
  franja peatonal) queda **sin confirmar**: no hay imagen a pie de calle. No recibe coches.
- No se ha movido ninguna casa ni cierre. Estado: **parcial**.

## 4. Mediterrània

Evidencia: [pnoa-med.jpg](evidencia/pnoa-med.jpg) y [pnoa-med-tira.jpg](evidencia/pnoa-med-tira.jpg).

- Banda de aparcamiento en línea al oeste, 2,5 m, con línea discontinua, en Z = −120 a −45 y 12 a 85. Calzada 6,2–6,4 m.
- Añadida la banda en esos dos tramos. Se interrumpe ante el edificio de viajeros, cuya huella ocupa esa línea (Z = 6,7 a −41,8). La acera oeste conserva 1,8 m detrás de la banda.
- Dentro de la banda se retiran los árboles y farolas genéricos del plano del pueblo (una excepción en `src/town.js`).
- La hilera regular de arbolado pequeño del lado este (Z = −208 a −105) y las farolas en bordillo no se han inventariado. Estado: **parcial**.

Vistas: [segunda/](segunda/) (Alta y Eco, mismas 22 cámaras de [camaras.csv](camaras.csv)), comparables con [despues/](despues/).

## 5. Aceras ocupadas

Prueba repetible: `node scripts/viario-b1/ocupados.mjs`. Muestrea cada 0,5 m el primer metro
de acera tras el bordillo y agrupa los puntos no transitables por obstáculo.

| Calle y lado | Puntos | Obstáculo | Paso libre mínimo |
|---|---|---|---|
| Mediterrània, este | 52 | árboles y farolas del plano del pueblo | ≈0,9 m |
| Mediterrània, oeste | 21 | árboles y farolas del plano del pueblo | ≈0,9–1,1 m |
| Comba, norte | 18 | árboles y farolas del plano del pueblo | ≥2,6 m |
| Comba, sur (incluye el colegio) | 13 | árboles y farolas del plano del pueblo | ≥2,6 m |

- Eran 120 puntos en la primera entrega y son **104**. Los 16 que desaparecen estaban en la banda oeste de Mediterrània.
- **Ningún punto lo ocupa un coche de B1 ni un edificio.** Todos son mobiliario del plano del pueblo sobre el primer metro de acera, que es donde está en la realidad (alcorques y farolas en bordillo).
- **Hay camino continuo en todas las aceras**, también junto al colegio. No se ha encontrado ninguna interrupción pública real que corregir.
- La doble fila simulada del colegio no se ha tocado (prueba `colas`).
- Rebajes, esquinas y mobiliario: los rebajes siguen los pasos de OSM, las esquinas son las del lote A y no hay inventario de mobiliario. **Sin comprobar** con fuente a pie de calle.

## 6. Atascos: Germà Colom y el resto

Prueba repetible: `node scripts/viario-b1/esperas.mjs` y `node scripts/viario-b1/esperas.mjs --sin-b1`.
Ocho puntos de vista, cuatro horas, 95 s cada uno, mismo recorrido y condiciones. La segunda
orden vacía las tablas de B1 antes de construir el mundo.

| Punto | Con B1 | Sin B1 |
|---|---|---|
| Colom con Comba (−1311, −233) | 88 s a las 9:20, 55 s el resto | 62 s y 58 s |
| Cuarter norte (−1345, −304) | 78–84 s | 75–89 s |
| Ferran d'Aragó este (−1272, −318) | 61 s a las 9:20 | 68 s a las 9:20 |
| Ferran d'Aragó (−1325, −327 con B1 · −1275, −319 sin B1) | 71 s a las 9:20 | 68 s a las 9:20 |
| Montevideo, vista | 2–5 s | 84 s desde las 12:40 en (−1342, −322) |
| Granja, vista | 8 s | 78 s en (−1291, 247) |
| Tárrega, Mediterrània | 3–5 s | 1–13 s |

- El atasco de Germà Colom con la Comba **existe igual sin B1**. También los de Cuarter norte y Ferran d'Aragó.
- B1 **no añade ningún punto de atasco nuevo**. Sin B1 aparecen dos más.
- Los atascos están justo después de un paso de cebra cercano a un cruce. Es la lógica general de tráfico, compartida y fuera del lote. No se ha corregido. Estado: **identificado, sin resolver**.

## 7. Fuentes a pie de calle

| Fuente | Resultado (2026-12-18) |
|---|---|
| Panoramax | 0 fotos en B1 |
| Wikimedia Commons, búsqueda geográfica | nada útil en el ámbito |
| KartaView | una foto de 2017 en el borde sur |
| Mapillary | exige sesión, no consultado |
| Fuentes municipales | no consultadas en esta pasada |

**No hay ninguna observación a pie de calle fechada en B1.** Los puntos dudosos (uso de la banda
roja de Cuarter, rebajes, mobiliario, altura de bordillos) quedan identificados y sin contrastar.

## 8. Casillas

| Casilla | Estado tras la segunda pasada |
|---|---|
| `-9,-2`, `-8,-2`, `-9,-1`, `-8,-1` | parcial, con sección propia |
| `-9,0` | parcial, con sección propia. Banda oeste de Mediterrània añadida |
| `-9,1` | parcial, con sección propia sin aceras |
| `-8,0` | **revisada sin sección propia.** La Granja se trata como eje completo en B2 |
| `-8,1` | **revisada sin sección propia.** Font Tallada depende de parcelas. Font d'Arrufat, Font de la Teula y el vial 23996610 siguen **sin comprobar** |

## 9. Pruebas

Tras los cambios de esta pasada, el 2026-12-18:

- `npm run check`: 673 pruebas, 673 correctas.
- `node scripts/viario-b1/recorridos.mjs`: 56 trayectos en coche con física, sin fallos.
- `node scripts/viario-b1/recorridos.mjs --trafico`: 19 vías con tráfico, 19 de 20 pasos cruzados por peatones. Única espera larga, 55 s en Germà Colom (−1311, −233), la del apartado 6.
- `node scripts/viario-b1/recorridos.mjs --pie`: 3317,5 m de acera transitable, 104 puntos ocupados, 20 pasos libres.
- `node scripts/viario-b1/accesos.mjs`: 16 accesos, 15 secciones, 20 pasos, 145 plazas.

Son recorridos simulados y vistas de sonda. No hay recorrido jugado con mandos en esta pasada.

## 10. Archivos

Propios de B1: `src/viario/b1/secciones.js`, `src/viario/b1/plan.js`, `src/viario/b1/marcas.js`,
`scripts/viario-b1/{esperas,estrechas,ocupados}.mjs`, `docs/fidelidad/viario-b1/`.

Compartidos:

- `src/viario/curbs.js`: `outer()` admite que un lote fije el trasdós de la acera (`r.back`). Sin efecto en A.
- `src/town.js`: una línea. Sin árboles ni farolas del tipo `estacio` dentro de la banda oeste de Mediterrània.
