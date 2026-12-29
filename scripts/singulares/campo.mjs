// Ámbito de las casas sueltas de más de 60 m² que seguían con el dibujo general, para
// scripts/parcelas-c/plano.mjs y scripts/parcelas-h-este/sueltas-lindes.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/singulares/campo.mjs
//   node scripts/parcelas-h/cotas.mjs ../singulares/campo
// Fincas del Catastro por casilla (índices de data/plots.json). Las que en la ortofoto son
// ruina, balsa o corral están en src/singulares/suelos.js, y las que el mapa pone fuera de
// sitio, en src/singulares/campo/vistas.js.
export const reparto={
 '-9,-11':[19,20],
 '-12,5':[762],
 '-11,-8':[367],
 '-11,-9':[376],
 '-11,-11':[398,399],
 '-12,-11':[394],
 '-9,-13':[415],
 '-9,-9':[378],
 '-8,-11':[21,513],
 '-7,-8':[17],
 '-1,-12':[1752,1751,1749,1747],
 '1,-11':[1762,1765,1764],
 '2,-11':[1760],
 '1,-12':[1724,1723,1725],
 '-3,-12':[1696],
 '-4,-14':[633],
 '-5,-8':[1456,1455],
 '-5,-9':[1451],
 '-6,-7':[1460],
 '-9,8':[757],
 '-9,11':[749],
 '-11,11':[717,718,39,719],
 '-12,10':[251],
 '-14,-13':[305],
 '-19,17':[1930],
 '-25,18':[24],
 '-25,-1':[38],
 '-27,0':[37],
 '1,25':[2762,2799],
 '-6,25':[2107,2325,2322],
 '-6,9':[4548],
 '-1,19':[3522],
 '-7,-7':[650],
 '-5,-12':[637],
 '-4,-11':[1692],
 '-8,10':[819],
 '-9,10':[751],
 '-9,19':[957],
 '-3,25':[2422],
 '-7,-9':[618],
 '-13,-19':[433],
 '-11,-18':[509],
 '-10,10':[724]
}
export const celdas=new Map(Object.entries(reparto).flatMap(([c,l])=>l.map(cp=>[cp,c])))
const fincas=[...celdas.keys()]
import {campoAbierto} from '../../src/singulares/suelos.js'
import data from '../../data/benicassim.json' with {type:'json'}
export const vacios=data.buildings.flatMap((b,i)=>campoAbierto.includes(b.p[0]+'/'+b.p.length)?[i]:[])
export default {nombre:'casas de más de 60 m²',carpeta:'singulares/campo',sufijo:'Campo',vacios,caja:[-5600,700,-3500,4900],vistas:fincas,fincas}
