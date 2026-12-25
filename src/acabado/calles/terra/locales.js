// Puertas de los locales del lado de tierra que el dibujo trae pintadas y que por
// sí solas pasaban por ventana o por tablas: aquí se dice cuál es la entrada.
// Medidas del dibujo: 512 × 256 por local, [x, y] de la esquina del paño.
const puerta=(x,y)=>m=>{const q=m.planos.find(q=>q.x===x&&q.y===y&&q.h>100);if(!q)throw Error('No está la puerta en '+m.id);q.entrada=true}
export const modelo={
 'l-anden':puerta(254,45),
 'villa-angelita':puerta(186,37),
 'meson-estafeta':puerta(149,64),
 'rebost-dels-roures':puerta(31,68),
 lom:puerta(299,97),
 // Letras blancas sobre un cristal que era oscuro: con el interior detrás no se
 // leían. Llevan la banda del mismo color que su carpintería.
 'maros-estilistas'(m){
   m.planos.push({t:'rect',c:'#1c272c',a:1,x:9,y:53,w:494,h:47,clip:null,i:5,relieve:true})
   const [nombre,pie]=m.huecos[0].vinilos
   Object.assign(nombre,{s:'ESTILISTAS',y:70,z:26,max:200,fuente:'normal 26px Arial'})
   Object.assign(pie,{s:'CENTRO ESTÉTICO',y:90,z:12,max:140,fuente:'normal 12px Arial'})
 }
}
