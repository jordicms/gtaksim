import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {medir} from '../ferrandis/fachadas.js'
import {avenida} from '../ferrandis/montar.js'
import {propio,luces} from './playa.js'
import vista from './vista.js'

// Ferrandis Salvador del 134 al 141: el tramo con más locales y el paseo que
// tiene delante, hasta la primera curva del Palmeral.
const tabla={villalmar:'#efe0cb',belumar:'#efe0cb',pinguins:'#c89f7a'}
export default {
 id:'ferrandis-eurosol',nombre:'Avinguda de Ferrandis Salvador, Eurosol',
 marco:{x0:-262,x1:-140,z0:1822,z1:2076},vista,
 fachadas:{caras:{...caras,...mar,...torres},medir,marco:{x0:-285,x1:-120,z0:1800,z1:2098},mirar:{nombre:'Ferrandis Salvador',z0:1826,z1:2076}},
 locales:{direccion:/Ferrandis Salvador, 1(3\d|4[01])\b/},
 terrazas:{gente:'eurosolGuests',plan:({eurosol:e})=>({shades:[],dining:[
   ...e.tables.map(({q,name})=>({q,origin:q,y:.15,palette:[tabla[name]]})),
   ...e.courts.filter(c=>c.number!==124).flatMap(c=>c.seats.map((q,j)=>({q,origin:c.origin,y:c.floor+.012,palette:[c.number===138?'#aea995':j>1?'#aea995':'#efe0cb']})))]})},
 vida:{palomas:[[-206.5,1950,5],[-187,2003,4],[-171,2060,5]],calzadas:{x0:-240,x1:-150,z0:1800,z1:2100},vencejos:-205},
 luces,
 montar:avenida({z0:1822,z1:2076,arena:true,propio})
}
