# Peso y fluidez en el móvil, 23 de diciembre de 2026

Rama `claude/acabado-rendimiento`, desde `main` (`87e17bcf`). Se compara con lo publicado (`0a53bcba`) y con `main`.

**Todo es simulado.** Son Node 23 y un Chrome sin ventana en un Mac, con pantalla de 390 × 844, táctil y en Eco. No se ha probado en un teléfono. El reinicio que vio el usuario sigue sin causa demostrada; lo que baja aquí es la memoria y el trabajo, que son las sospechas más razonables.

## Antes y después

Los bytes, los recuentos y la memoria no dependen de la carga del equipo. Los tiempos sí: éramos varios en el mismo ordenador, así que son la mediana de tres vueltas alternando las tres versiones.

| Medida | Publicado | `main` | Rama | Rama frente a `main` |
|---|---:|---:|---:|---:|
| Página web comprimida | 5,57 MiB | 6,45 MiB | 5,78 MiB | −0,67 MiB |
| `Brisa.html` | 19,05 MiB | 21,17 MiB | 20,28 MiB | −0,89 MiB |
| Mayor sector comprimido | 93 981 bytes | 93 090 bytes | 93 090 bytes | igual |
| Memoria del trabajador al arrancar (Node) | 9,4 MiB | 48,5 MiB | 2,8 MiB | −94 % |
| Memoria JS de la escena fija (Node) | 248,6 MiB | 332,0 MiB | 319,6 MiB | −4 % |
| Lienzos vivos, seis paradas | 176–183 MiB | 176–183 MiB | 74–89 MiB | la mitad |
| Memoria gráfica estimada, seis paradas | 191–226 MiB | 198–254 MiB | 199–254 MiB | igual |
| Llamadas de dibujo, seis paradas | 119–202 | 128–207 | 128–207 | igual |
| Cálculo por paso de tráfico y peatones (Node, misma tanda) | no medido en esa tanda | 12,8–16,1 ms | 1,6–4,5 ms | unas cinco veces menos |
| Tiempo hasta poder jugar | 17,4 s | 20,0 s | 13,1 s | −35 % |
| Trabajo del hilo principal en 1.200 m en bici | 160 s | 167 s | 90 s | −46 % |
| Tareas de más de 50 ms en ese recorrido | 12 | 21 | 3 | |
| Peor fotograma de ese recorrido (tres vueltas) | 191 / 516 / 5324 ms | 144 / 151 / 756 ms | 87 / 201 / 384 ms | con mucho ruido |

La memoria JS que da Chrome **no mejora de forma apreciable**: 435–491 MiB en `main` y 445–481 en la rama, frente a 358–427 en lo publicado. El aumento desde lo publicado está repartido entre obstáculos, calles, cierres y geometría, sin un culpable único.

### Por parada (`main` → rama)

| Parada | Sectores | Materiales | Geometría | Lienzos | Memoria gráfica | Dibujo |
|---|---:|---:|---:|---:|---:|---:|
| Sant Tomàs | 20 | 1016 | 178,4 MiB | 182,9 → 88,6 MiB | 199 MiB | 207 |
| Torreón | 18 | 983 | 195,7 MiB | 177,2 → 80,9 MiB | 200 MiB | 128 |
| Gran Avinguda 217 | 22 | 1022 | 181,4 MiB | 182,2 → 84,9 MiB | 208 MiB | 160 |
| Voramar | 18 | 980 | 154,3 MiB | 176,0 → 78,7 MiB | 204 MiB | 157 |
| D, Los Seis de Vila-real | 18 | 1005 | 191,2 MiB | 177,2 → 73,9 MiB | 254 MiB | 151 |
| E, Los Patios de Xivert | 22 | 1040 | 172,4 MiB | 178,9 → 73,6 MiB | 236 MiB | 131 |

Donde hay una sola cifra, es la misma en las dos.

## Qué costaba y qué se ha hecho

1. **Los tirones venían del tráfico, no del dibujo.** Cada paso de cada peatón repasaba uno a uno los 2.231 coches aparcados de la ciudad. Ahora se buscan por casillas de 16 m (`parkedGrid` en `src/contact.js`). El mismo repaso alargaba el arranque.
2. **El trabajador llevaba una copia de todas las fachadas** sin usarla: recibe la receta ya hecha. Las dos funciones que sí usa están ahora en `src/parcelasA/rasantes.js`.
3. **Cada textura pintada estaba dos veces**, en la gráfica y en su lienzo. `texture()` (`src/art.js`) suelta los lienzos desde 512 × 512 tras subirlos. Si el teléfono pierde el contexto gráfico, se pintan otra vez.
4. **Fachadas repetidas en las tablas.** Los alzados iguales se comparten (`src/parcelasA/compartir.js`): de 267.304 listas a 93.343. Es de solo lectura.

## Que no cambia nada

- Mismas huellas que `main`: 17.014 carriles, 2.231 aparcados, 20.000 consultas de choque y 453 mallas de sectores (755 MiB).
- Mismo resultado de la simulación tras 600 pasos en las seis paradas.
- Las 44.012 fachadas de las tablas, idénticas una a una.
- Las 38 láminas que sueltan su lienzo se repintan con los mismos trazos.
- En Alta, las diferencias entre `main` y la rama son del mismo tipo que entre dos capturas de `main`: viento, nubes, reloj, sombras y gente. Ejemplo en Voramar: [antes](voramar-antes.jpg) y [después](voramar-despues.jpg).
- Pérdida de contexto forzada en Chrome: vuelve sin errores y con las texturas en su sitio.

## Opciones que no se han hecho

| Opción | Qué daría | Qué cuesta |
|---|---|---|
| Soltar también las copias de la geometría | Hasta unos 130 MiB de la parte fija | Cambio grande. Hay que poder rehacer la geometría si se pierde el contexto, y revisar todo lo que la lee. |
| Comprimir las láminas de fachadas y comercios (KTX2) | Unos 60 MiB de gráfica, estimado | Generarlas al compilar en vez de pintarlas al arrancar. Más descarga y hay que revisar los rótulos de cerca. |
| Bajar a la mitad la lámina de comercios (3024 px) solo en Eco | Unos 35 MiB de gráfica | Rápido, pero los escaparates se ven más borrosos de cerca. Decisión del usuario. |
| Cargar las calles por sectores | Hasta 69 MiB de geometría fija | Cambio grande en el viario, que ahora se construye entero. |

## Queda pendiente

Los 20 minutos seguidos sin fallos, en un teléfono de verdad. El modo está en [PRUEBAS](../PRUEBAS.md): Pausa → Ajustes → Activar diagnóstico.
