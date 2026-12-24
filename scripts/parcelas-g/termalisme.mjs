// Ámbito de Termalisme (X −7 a −5, Z −11 y −10) para scripts/parcelas-c/plano.mjs y lindes.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-g/termalisme.mjs
// Fincas del Catastro por casilla (índices de data/plots.json). De la 616 solo entra un cobertizo.
export const reparto={
 '-7,-11':[1,22,502],
 '-7,-10':[616],
 '-6,-11':[13,14],
 '-5,-11':[640],
 '-5,-10':[1450,1513,1514,1618,1619,1620,1657]
}
export const celdas=new Map(Object.entries(reparto).flatMap(([c,l])=>l.map(cp=>[cp,c])))
const fincas=[...celdas.keys()]
export default {nombre:'Termalisme',carpeta:'parcelasG/termalisme',sufijo:'GTermalisme',caja:[-1340,-640,-2060,-1540],vistas:fincas,fincas}
