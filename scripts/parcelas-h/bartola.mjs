// Ámbito de La Bartola y el monasterio del Desert (X −26 a −24, Z 3 a 6) para
// scripts/parcelas-c/plano.mjs. Fincas del Catastro por casilla (data/plots.json).
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-h/bartola.mjs
export const reparto={'-26,3':[215],'-25,3':[216],'-26,4':[181],'-25,5':[188],'-26,6':[185,211]}
export const celdas=new Map(Object.entries(reparto).flatMap(([c,l])=>l.map(cp=>[cp,c])))
const fincas=[...celdas.keys()]
export default {nombre:'La Bartola',carpeta:'parcelasH/bartola',sufijo:'HBartola',caja:[-4860,-4240,480,1340],vistas:fincas,fincas,vacios:[]}
