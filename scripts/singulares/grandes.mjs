// Ámbito de los edificios grandes y singulares que seguían con el dibujo general, para
// scripts/parcelas-c/plano.mjs y scripts/parcelas-h-este/sueltas-lindes.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/singulares/grandes.mjs
// Fincas del Catastro por casilla (índices de data/plots.json). La fábrica (740) va
// en src/singulares/fabrica.js y el cementerio (12), en src/singulares/cementerio.js.
export const reparto={
 '-7,-6':[7],
 '-6,-6':[1322],
 '-8,7':[868],
 '-5,-14':[4],
 '-11,4':[45]
}
export const celdas=new Map(Object.entries(reparto).flatMap(([c,l])=>l.map(cp=>[cp,c])))
const fincas=[...celdas.keys()]
export default {nombre:'edificios grandes',carpeta:'singulares',sufijo:'Grandes',vacios:[356],caja:[-2000,-600,-2700,1700],vistas:fincas,fincas}
