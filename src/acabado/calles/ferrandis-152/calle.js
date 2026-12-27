import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {medir} from '../ferrandis/fachadas.js'
import {avenida} from '../ferrandis/montar.js'
import vista from './vista.js'

// Ferrandis Salvador al sur de Eurosol: el Palmeral, las torres y la galería
// del 152, con el paseo de tablas al otro lado.
export default {
 id:'ferrandis-152',nombre:'Avinguda de Ferrandis Salvador, el 152',
 marco:{x0:-225,x1:-60,z0:2076,z1:2300},vista,
 fachadas:{caras:{...caras,...mar,...torres},medir,marco:{x0:-240,x1:-50,z0:2098,z1:2325},mirar:{nombre:'Ferrandis Salvador',z0:2076,z1:2296}},
 locales:{direccion:/Ferrandis Salvador, 152\b/},
 terrazas:{gente:'ribaltaGuests',plan:({ribalta:r})=>({shades:[],dining:r.dining.filter(({q})=>q[0]>-225&&q[1]>2076&&q[1]<2300)})},
 vida:{palomas:[[-140,2262,5],[-150,2140,4]],calzadas:{x0:-200,x1:-80,z0:2076,z1:2300},vencejos:-150},
 montar:avenida({z0:2076,z1:2300,arena:true})
}
