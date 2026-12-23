# Bajos comerciales de Carrer Sant Tomàs

Se ven con `Brisa.html?acabado`; la tecla U vuelve a lo de antes. Sin `?acabado` el juego no cambia. Son 96 frentes de los comercios de la calle, contando los que dan la vuelta a la esquina.

## Hecho

- **Volumen:** marcos, puertas con tirador, vidrio retranqueado, zócalo, umbral, guías de persiana, toldos de tela con faldón y rótulos con grosor y letras en relieve.
- **Interiores:** una sala de verdad detrás del cristal, con muebles según el oficio (óptica, horno, sombreros, farmacia, banco, bar, frutería, peluquería…). Ya no hay escaparates de iconos planos.
- **Noche:** interior y rótulo encendidos según el horario. Al cerrar, la mayoría baja la persiana; bancos, farmacias, hoteles, clínicas y oficinas dejan alguna luz.
- **Distancia:** a menos de 24 m se ve la versión completa de los diez locales más próximos; más lejos y en móvil, una ligera.
- Entradas, visitas, terrazas y todo lo que queda por encima del bajo siguen donde estaban.

## Observado y estimado

- **Del juego, que ya venía de la ciudad real:** nombres, colores, huecos, toldos, medidas y sitio de cada puerta. No se ha añadido ningún logotipo ni foto.
- **Estimado:** todo el interior, los horarios (por oficio, no los de cada local), qué locales tienen persiana, el tipo de tirador y el material exacto de los marcos.

## Coste

| | Límite | Ordenador | Móvil |
|---|---|---|---|
| Triángulos propios | 150.000 / 25.000 | 22.000 a 47.000 | 11.000 a 19.000 |
| Llamadas propias | 15 / 5 | 8 | 4 |
| Tiempo por cuadro | 1,5 / 0,3 ms | unos 0,5 ms | unos 0,3 ms |
| Memoria | 10 MB | 9,8 MB | 7,3 MB |

El tiempo se ha medido alternando con y sin locales, con el ordenador ocupado por otras tareas: es orientativo, y en móvil queda justo en el límite. El perfil móvil es simulado; no se ha probado en un teléfono. La versión ligera de los 96 cuesta unos 0,3 s y se levanta poco a poco al entrar; la completa, de local en local al acercarse.

## Pendiente

- Probar en un teléfono de verdad.
- En Symple, el acabado de fachadas esconde los tableros y asientos de su terraza (`src/acabado/fachada/alzado.js`, condición `tienda`). No es de esta parte.
- En el cruce más denso (hacia Z −300), dos o tres locales a más de 20 m se quedan en versión ligera.

## Antes y después

Izquierda, antes; derecha, con el acabado.

| | |
|---|---|
| ![Centro Óptico](locales-optica.jpg) Centro Óptico | ![El Sol](locales-sombreros.jpg) El Sol |
| ![Mone & Co](locales-horno.jpg) Mone & Co | ![Isabel](locales-fruteria.jpg) Frutería Isabel |
| ![Montesol](locales-montesol.jpg) Montesol | ![La Manduca](locales-restaurante-noche.jpg) La Manduca, 21:30 |
| ![Farmacia](locales-farmacia-noche.jpg) Farmacia, 21:30 | ![OpticAudio](locales-cerrado-noche.jpg) OpticAudio cerrada, 23:20 |
