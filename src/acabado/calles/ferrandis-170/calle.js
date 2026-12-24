import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {medir} from '../ferrandis/fachadas.js'
import {avenida} from '../ferrandis/montar.js'
import vista from './vista.js'

// Al sur del 152: del 158 al 174, con sus locales de playa.
export default {
 id:'ferrandis-170',nombre:'Avinguda de Ferrandis Salvador, del 158 al 174',
 marco:{x0:-170,x1:30,z0:2300,z1:2580},vista,
 fachadas:{caras:{...caras,...mar,...torres},medir,marco:{x0:-185,x1:45,z0:2296,z1:2605},mirar:{nombre:'Ferrandis Salvador',z0:2300,z1:2580}},
 locales:{direccion:/Ferrandis Salvador, (15[4-9]|16\d|17[0-5])(?!\d)/},
 vida:{calzadas:{x0:-170,x1:30,z0:2300,z1:2580}},
 montar:avenida({z0:2300,z1:2580,arena:true})
}
