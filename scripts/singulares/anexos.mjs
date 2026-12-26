// Ámbito de las quince fincas del casco sin fachada completa y de los cuerpos traseros de
// más de 60 m² en fincas que ya tenían medida la calle, para scripts/parcelas-c/plano.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/singulares/anexos.mjs
import {terrazas} from '../../src/singulares/suelos.js'
import {buildings,motivo} from './pendientes.mjs'
import data from '../../data/benicassim.json' with {type:'json'}
const vacios=data.buildings.flatMap((b,i)=>terrazas.includes(b.p[0]+'/'+b.p.length)?[i]:[])
// Los que ya dibuja a mano otra parte del juego (hoteles, hileras, plazas) no se tocan.
const propios=['','volado','medido']
const hechos=data.buildings.flatMap((o,i)=>propios.includes(motivo(buildings[i],o))?[]:[i])
const fincas=[185,216,702,1276,1318,3555,3629,4236,4604,5072,5198,5201,5317,5318,5324,5325,5326,5413,
 5541,5552,5562,5585,5586,5587,5588,5601,5602,5604,5629,5630,5631,5640,5733,5743,5748,5749,
 5759,5760,5763,5767,5785,5787,5789,5790,5800,5801,5808,5814,5827,5834,5841,5846,5916,5931,
 5935,5938,5949,5950,5957,5958,5961,5983,5984,5985,5986,6030,6036,6044,6048,6070,6088,6112]
export default {nombre:'cuerpos traseros y casas del casco',carpeta:'singulares/anexos',sufijo:'Anexos',caja:[-5600,700,-3500,4900],vacios,hechos,fincas}
