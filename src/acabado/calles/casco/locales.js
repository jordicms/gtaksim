// Puertas de los locales del casco que el dibujo trae pintadas y que por sí solas
// pasaban por tablas o por pared: aquí se dice cuál es la entrada.
// Medidas del dibujo: 512 × 256 por local, [x, y] de la esquina del paño.
const puerta=(x,y)=>m=>{const q=m.planos.find(q=>Math.round(q.x)===x&&Math.round(q.y)===y&&q.h>100);if(!q)throw Error('No está la puerta en '+m.id);q.entrada=true}
// Un dibujo hecho de muchas piezas iguales y menudas no cabe entero de cerca: se
// levanta una de cada dos, al tresbolillo, y se sigue leyendo igual.
const aclara=(c,h)=>m=>{const filas=new Map();m.planos=m.planos.filter(q=>{if(q.c!==c||Math.round(q.h)!==h)return true;const y=Math.round(q.y);if(!filas.has(y))filas.set(y,filas.size);const n=filas.get(y);filas.set(y,n+1);return n%2===0})}
export const modelo={
 fisiomats:aclara('#5e5e5d',3),
 aqua:aclara('#252326',6),
 'la-gaira':puerta(358,67),
 'hotel-canada':puerta(15,4),
 'st-pauli':puerta(55,94),
 acapulco:puerta(49,62),
 ariber:puerta(14,32),
 'nou-cafe':puerta(21,49),
 tarrega:puerta(18,86),
 carmelitano:puerta(190,29),
 'el-barko':puerta(0,25)
}
