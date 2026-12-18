# Viario B1 · Mediterrània y entorno

Entrega parcial del viario B: ocho casillas de 180 m, X = −9 o −8 con Z = −2, −1, 0 o 1.
Rama local `fidelidad/viario-b1`, creada desde `bb83308` (entrega de A). `fidelidad/viario-a`
sigue en `bb83308`. Sin push, publicación ni merge a main. El cierre conjunto de A queda fuera.

## Qué cambia

Quince tramos del ámbito pasan de la calle genérica (calzada cartográfica y una franja
de acera uniforme) a una sección propia: calzada, aceras con bordillo, bandas de
aparcamiento, bocas de cruce abiertas, vados y pasos de cebra con uso peatonal.

- 15 tramos con sección ([secciones.csv](secciones.csv)), 20 pasos de cebra, 16 vados o accesos ([accesos.csv](accesos.csv)).
- 121 plazas en línea, 56 con coche aparcado. Frente al colegio de la Comba la banda sur se dibuja sin coches fijos: el juego forma ahí la doble fila de la entrada.
- Carril bici de Muntaner repintado sobre la acera norte. Carril bici de Cuarter libre de coches.
- Carrer del Cuarter central queda como acceso local: el GPS llega a él pero no lo usa de atajo.

Las anchuras son estimaciones de ortofoto (±0,5 m). Ver [fuentes.md](fuentes.md).

## Resumen por casilla

Estados: verificado en tu ámbito / parcial / sin comprobar / no aplicable.

| Casilla | Vías con sección B1 | Pasos | Vados | Plazas (coches) | Sin sección en esta entrega | Estado |
|---|---|---|---|---|---|---|
| `-9,-2` | Comba (boca oeste), Mediterrània sur, Vallejo sur, Ferran d'Aragó oeste | 4 | 0 | 16 (9) | — | parcial |
| `-8,-2` | Comba, Cuarter norte y central, Germà Colom sur, Ferran d'Aragó | 7 | 2 | 23 (9) | Montevideo, Uruguay, vial de servicio 215621406 | parcial |
| `-9,-1` | Mediterrània, Teresa Tárrega oeste, Vallejo, Muntaner oeste | 3 | 3 | 22 (10) | — | parcial |
| `-8,-1` | Teresa Tárrega, Muntaner, Germà Colom, 25 d'Abril, Cuarter sur y central | 5 | 11 | 60 (28) | Viales de aparcamiento 1226681067, 1226681068, 1226681072 y 1226681073 | parcial |
| `-9,0` | Mediterrània (180 m) | 1 | 0 | 0 | Camino 24277288 | parcial |
| `-8,0` | — | 0 | 0 | 0 | Granja de Marinus Rich | sin comprobar |
| `-9,1` | Mediterrània norte, sin aceras | 0 | 0 | 0 | Molinàs, camino 24277288 | parcial |
| `-8,1` | — | 0 | 0 | 0 | Font Tallada, Font d'Arrufat, Font de la Teula, vial 23996610 | sin comprobar |

Por orden del encargo, en las casillas con sección:

| Aspecto | Estado | Nota |
|---|---|---|
| Trazado | verificado en tu ámbito | Ejes del proyecto, iguales a OSM dentro de 0,1 m. Nudo Comba/Mediterrània ajustado a mano en el proyecto, sin tocar |
| Sentidos y giros | verificado en tu ámbito | Coinciden con OSM. No hay restricciones de giro en el ámbito |
| Anchuras | parcial | Estimación de ortofoto. El tráfico sigue usando la anchura cartográfica |
| Aceras | parcial | Anchura estimada. Pavimento y altura de bordillo del lote A |
| Pasos y rebajes | parcial | Posición de OSM. Rebajes y mesas sin fuente |
| Aparcamiento | parcial | Lado y tramo inferidos. Plazas por módulo, no recuento |
| Mobiliario | sin comprobar | Sin inventario. Sigue el mobiliario genérico |

En `-8,0` y `-8,1` solo hay vistas iniciales y contraste de fuentes. Sus calles quedan
como estaban. Motivos:

- Font Tallada (24227139): con la anchura leída en la ortofoto (5 m) el carril del juego invade un edificio del proyecto. Afecta a parcelas, se deja para la integración conjunta.
- Granja de Marinus Rich (≈2,8 m, grava) y Montevideo (≈3,4 m): se probó su sección estrecha y se retiró. Quedan con la sección general.
- Font d'Arrufat, Font de la Teula, Molinàs y los viales de servicio: sin lectura fiable en la ortofoto.

## Accesos y parcelas

[accesos.csv](accesos.csv) lista los 16 encuentros con parcela: casilla, vía, parcela,
lado, X,Z de la puerta, X,Z en el bordillo, anchura, si lleva rebaje, cota del terreno y
resalto del bordillo. No se ha tocado ningún archivo de parcelas ni ningún comercio.
No se ha detectado ningún acceso que exija cambiar un comercio. Los comercios no se han
revisado uno a uno.

## Empalmes que salen del perímetro

Cada vía se corta en el borde. Fuera sigue la sección general sin cambios.

| Vía | Corte X,Z | Cota m | Sección B1 (calzada · aceras izq/der) | Fuera |
|---|---|---|---|---|
| Carrer de la Comba (23970425) | −1260,0, −236,3 | 27,99 | 4,4 · 5,8 / 4,1 | calzada 4,4, sección urbana del proyecto |
| Carrer de Teresa Tárrega García (25924247) | −1260,0, −31,9 | 23,59 | 4,4 · 0 / 6,3 | calzada 4,4 |
| Carrer Ramón Muntaner (25924252) | −1260,0, −104,6 | 23,35 | 7,6 · 4,8 / 5,0 | calzada 6,6: salto de 0,5 m por lado |
| Carrer del 25 d'Abril (25924254) | −1260,0, −180,1 | 24,78 | 3,9 · 3,0 / 4,6 | calzada 4,4: salto de 0,25 m por lado |
| Avinguda de la Mediterrània (1553629398) | −1565,9, 360,0 | 35,52 | 6,7 · sin aceras | calzada 6,6 |

Montevideo, Uruguay y la Granja de Marinus Rich también cruzan el borde este, sin cambios.
El borde este (x = −1260) es el punto de unión con el resto del viario B.

## Comprobaciones

| Comprobación | Resultado |
|---|---|
| `test/viario-a.test.mjs` | 9 de 9 con B1 conectado |
| `test/viario-b1.test.mjs` | 9 de 9: perímetro, cortes, aceras fuera de calzada y edificios, sentidos y carriles, GPS, pasos, plazas, vados, cotas de acera |
| `npm run check` | 672 de 672 con el código final. Una primera pasada dio 671: fallaba `test/colas.test.mjs` porque coches aparcados de B1 ocupaban la doble fila del colegio de la Comba. Corregido dejando esa banda sin coches |
| En coche, con física (`node scripts/viario-b1/recorridos.mjs`) | 14 trayectos legales × 4 vehículos = 56. Todos llegan, sin contacto ni daño |
| A pie (`--pie`) | 3310 m de acera transitable, los 20 pasos libres. 120 puntos de acera ocupados por coches o mobiliario existente |
| Tráfico (`--trafico`) | 8 puntos, 95 s cada uno. Ningún coche en sentido contrario ni en el acceso local. Ningún solape con coches aparcados de B1. 19 de 20 pasos cruzados por peatones |
| Vistas en Alta y Eco | 22 cámaras × 2 calidades, antes y después. Sin errores de consola |

Trayectos en coche: Mediterrània en ambos sentidos y desde el norte, estación → Comba,
estación → Ferran d'Aragó, Tárrega → Mediterrània, Tárrega → Vallejo → Comba, Muntaner
en ambos sentidos, Muntaner → Colom → Comba, Tárrega → Cuarter sur, Ferran → Cuarter
norte → Comba, Ferran d'Aragó hacia el este y Comba → Cuarter central como destino.

### Fallos y comprobaciones pendientes

- **Esperas largas del tráfico.** En Germà Colom con la Comba un coche queda parado 55 s. En otras horas y puntos de observación aparece también en Ferran d'Aragó con Cuarter y en Cuarter central (hasta 93 s). Ocurre igual sin B1 (58 a 89 s en los mismos cruces), así que es un bloqueo previo del tráfico general. B1 cambia qué coches aparecen y con ello en qué cruce se ve. No se ha corregido: es lógica compartida.
- Un paso de los 20 no lo cruzó ningún peatón durante la observación.
- La comprobación en el juego se hizo con una sonda que coloca la cámara. No se ha jugado a mano con mando ni con teclado.
- `npm run mandos` y el resto de guiones con navegador sin interfaz no cargan el juego en esta máquina. No son de este encargo y quedan sin validar.
- Mobiliario, esquinas redondeadas y rebajes: sin revisar.

## Comparativas

- [camaras.csv](camaras.csv): 22 cámaras con casilla, vía, X, Z, rumbo, altura 1,2 m y hora 15:43.
- `antes/` y `despues/`: `alta-<cámara>.webp` (1728×972) y `eco-<cámara>.webp` (717×331).
- `comparativas/<cámara>.jpg`: antes y después, Alta arriba y Eco abajo.

Las vistas iniciales se guardaron en `d9aae3e`, antes de editar. Para repetirlas:
`node scripts/viario-b1/sonda.mjs` compila una copia con `window.brisaSonda`
(`pose`, `estado`, `dispara`). Después hay que ejecutar `npm run build`.
`python3 scripts/viario-b1/pares.py` monta las comparativas.

## Módulos y archivos compartidos

Propios de B1: `src/viario/b1/secciones.js` (perímetro, perfiles, aparcamiento, pasos,
bocas), `src/viario/b1/plan.js`, `src/viario/b1/marcas.js`, `test/viario-b1.test.mjs`,
`scripts/viario-b1/`. B1 es un plan aparte, `viario.b1`, con la misma forma que el de A.
Los recuentos y tablas de A no cambian.

Archivos compartidos tocados, con el cambio mínimo:

| Archivo | Cambio |
|---|---|
| `src/viario/sections.js` | `sections(map, lot)` acepta un lote. Por defecto, el de A. Con `mapped`, la red de tráfico conserva anchura y reglas generales |
| `src/viario/curbs.js` | `curbs(plan, map, setbacks, lot)` usa las tablas del lote y su función de bocas |
| `src/viario/parking.js` | `reservations(..., inside)` acepta el perímetro del lote |
| `src/viario/plan.js` | Añade `plan.b1` |
| `src/survey.js` | Cota de acera y ceda en pasos de B1 |
| `src/sim.js` | Itinerarios peatonales, calzada y pasos de B1 como alternativa a los de A |
| `src/world.js` | Dibuja superficies y marcas de B1 |

Sin tocar: mandos, aplicación móvil, interfaz, rutas guiadas de A, archivos de parcelas,
`town.js`, catálogos globales.

## Puntos pendientes de integración

1. Unir el borde este (x = −1260) con el resto de B: Comba, Tárrega, Muntaner, 25 d'Abril, Montevideo, Uruguay y la Granja.
2. Decidir con parcelas la sección de Font Tallada y la acera de Cuarter central.
3. `town.js` sigue aparcando coches y plantando árboles y farolas en la Comba y Mediterrània. B1 los conserva y reserva su sitio. Si el cierre conjunto los mueve, cambian las plazas libres.
4. Las farolas genéricas de `world.js` siguen en las vías de 6 m o más.
5. Las esquinas de B1 son bocas rectas. Falta el redondeo que A tiene en `junctions.js`.
6. En la curva de Ferran d'Aragó quedan hasta cuatro cuñas de acera exterior sin cota propia (límite de `footHeight` de A).
7. El bloqueo del tráfico general en los cruces citados.
