// Ámbito de las fincas de fuera del casco con caras sin medir a la vista: hileras de
// Heliòpolis y casas de campo.
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-h-resto/resto.mjs
// Fincas del Catastro (índices de data/plots.json).
const serie=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
export const grupos={
 turina:serie(3306,3338),delibes:[...serie(3547,3560),...serie(3567,3570)],millars:serie(3523,3528),
 serradal:[3592],salines:[3933,3947],cajal:[3854],ribera:[3357],
 ample:[1932],palasiet:[1729],campo:[18,372,373,392,792,952,953,1454]
}
const fincas=Object.values(grupos).flat()
// Contornos que en el juego son suelo (openCourt en civic.js): no tapan a nadie.
const vacios=[0,3,7,8,9,10,365,366,3411,3456,3479,3543,3544,3566,3569,3575,3614,3619,3670,3672,3686,3689,3778,3908,5408,5751,7556,7557,9384,13368,13381,13382,14267,14268,14706,14963,16138,16147,16160,16935,18578,19364,19365,19369]
export default {nombre:'fincas sueltas de fuera del casco',carpeta:'parcelasH/resto',sufijo:'HResto',vacios,caja:[-3500,1100,-2500,4700],vistas:fincas,fincas}
