// Puertas de los locales del lado de tierra que el dibujo trae pintadas y que por
// sí solas pasaban por ventana o por tablas: aquí se dice cuál es la entrada.
// Medidas del dibujo: 512 × 256 por local, [x, y] de la esquina del paño.
const puerta=(x,y)=>m=>{const q=m.planos.find(q=>q.x===x&&q.y===y&&q.h>100);if(!q)throw Error('No está la puerta en '+m.id);q.entrada=true}
export const modelo={
 'l-anden':puerta(254,45),
 'villa-angelita':puerta(186,37),
 'meson-estafeta':puerta(149,64),
 'rebost-dels-roures':puerta(31,68),
 lom:puerta(299,97)
}
