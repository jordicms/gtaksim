// Corrección de dominio público en el tramo frente a la bodega.
// La huella antigua se prolongaba unos 14 m por el eje de Carles
// Salvador y tapaba el andén del barranco. V37–38 y PNOA, vuelo 2024.
// Solo se recorta la proyección sobre el suelo. Mismo índice, alturas,
// material y medianera. Si hay una actualización catastral o del
// levantamiento privado se conserva completa y deja de usarse el ajuste.
const legado='-1113.8,457.8/-1114.1,444.4/-1100.5,443.2/-1099.4,454.3/-1099.3,460.9'
export function liberaCalzada(volumenes){
 const b=volumenes[16858]
 if(!b||b.p.join('/')!==legado||b.levels!==2||b.h!==6.5)return volumenes
 const copia=volumenes.slice()
 const p=[[-1113.98,448.12],b.p[1],b.p[2],[-1100.37,444.58],[-1104.19,444.91],
   [-1104.02,446.06],[-1108.62,449.61]]
 copia[16858]={...b,p}
 return copia
}
