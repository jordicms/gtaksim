import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {medir} from '../ferrandis/fachadas.js'
import {avenida} from '../ferrandis/montar.js'
import vista from './vista.js'

// Entre la farmacia del 94 y la galería del 124: villas con tapia y bloques bajos.
export default {
 id:'ferrandis-110',nombre:'Avinguda de Ferrandis Salvador, del 94 al 124',
 marco:{x0:-245,x1:-110,z0:1320,z1:1600},vista,
 fachadas:{caras:{...caras,...mar,...torres},medir,marco:{x0:-260,x1:-95,z0:1316,z1:1625},mirar:{nombre:'Ferrandis Salvador',z0:1320,z1:1600}},
 locales:{direccion:/Ferrandis Salvador, (9[7-9]|1[01]\d)(?!\d)/},
 vida:{calzadas:{x0:-245,x1:-110,z0:1320,z1:1600}},
 montar:avenida({z0:1320,z1:1600,arena:true})
}
