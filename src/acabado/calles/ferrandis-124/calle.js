import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {medir} from '../ferrandis/fachadas.js'
import {avenida} from '../ferrandis/montar.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Ferrandis Salvador al norte de Eurosol: la galería hundida del 124, los
// bloques de vacaciones y las villas del lado del mar.
export default {
 id:'ferrandis-124',vista,nombre:'Avinguda de Ferrandis Salvador, el 124',
 marco:{x0:-262,x1:-140,z0:1600,z1:1822},
 fachadas:{caras:quitando({...caras,...mar,...torres},dibujadas),medir,marco:{x0:-285,x1:-120,z0:1578,z1:1822},mirar:{nombre:'Ferrandis Salvador',z0:1604,z1:1822}},
 locales:{direccion:/Ferrandis Salvador, 124\b/},
 terrazas:{gente:'eurosolGuests',plan:({eurosol:e})=>({shades:[],dining:e.courts.filter(c=>c.number===124).flatMap(c=>c.seats.map(q=>({q,origin:c.origin,y:c.floor+.012,palette:['#efe0cb']})))})},
 vida:{palomas:[[-206,1640,4],[-209,1748,4]],calzadas:{x0:-240,x1:-160,z0:1590,z1:1822},vencejos:-215},
 montar:avenida({z0:1600,z1:1822,arena:true})
}
