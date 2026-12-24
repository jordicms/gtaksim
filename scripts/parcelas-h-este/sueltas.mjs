// Ámbito de las casas sueltas fuera de urbanización: la sierra (X −23…−8, Z −4…3) y el
// campo a los lados de la autopista (Z 20…27), para scripts/parcelas-c/plano.mjs y lindes.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-h-este/sueltas.mjs
// Fincas del Catastro por casilla (índices de data/plots.json). No están el colegio (5442),
// la masía del Molinàs (8 y 10) ni las naves del polígono, que ya tienen lo suyo, ni las
// que en la ortofoto son ruina o campo: 11, 48, 134 y 299 (ver vallas.js).
export const reparto={
 '-14,20':[123,155],
 '-13,22':[124,28],
 '-14,23':[126],
 '-13,24':[129,872,887],
 '-14,24':[130,135,136,137],
 '-18,3':[289],
 '-20,-2':[292],
 '-21,-3':[42],
 '-16,2':[41],
 '-11,-3':[331],
 '-11,-4':[347],
 '-10,-1':[558],
 '-10,-2':[582,586],
 '-12,25':[886],
 '-12,24':[888],
 '-12,22':[894],
 '-12,23':[898],
 '-11,24':[903,905],
 '-11,22':[910],
 '-11,20':[926],
 '-11,21':[930],
 '-10,21':[934],
 '-9,21':[938],
 '-10,20':[941],
 '-9,20':[954],
 '-8,20':[974],
 '-8,27':[1003,1007,1009],
 '-14,21':[26,27]
}
export const celdas=new Map(Object.entries(reparto).flatMap(([c,l])=>l.map(cp=>[cp,c])))
const fincas=[...celdas.keys()]
export default {nombre:'casas sueltas',carpeta:'parcelasH/sueltas',sufijo:'HSueltas',vacios:[7,9,10,3411,3543,3544,3778,4196,5408,5706,5751,13368,16935,16936,16937,16938,19364,19365,19369],caja:[-4200,-1200,-900,5150],vistas:fincas,fincas}
