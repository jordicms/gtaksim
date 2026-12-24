import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {medir} from '../ferrandis/fachadas.js'
import {avenida} from '../ferrandis/montar.js'
import vista from './vista.js'

// Resto norte: villas y bloques hasta la farmacia del 94.
export default {
 id:'ferrandis-94',nombre:'Avinguda de Ferrandis Salvador, del camí al 94',
 marco:{x0:-215,x1:-85,z0:1045,z1:1320},vista,
 fachadas:{caras:{...caras,...mar,...torres},medir,marco:{x0:-230,x1:-70,z0:1041,z1:1345},mirar:{nombre:'Ferrandis Salvador',z0:1045,z1:1320}},
 locales:{direccion:/Ferrandis Salvador, (8[6-9]|9[0-6])(?!\d)/},
 vida:{calzadas:{x0:-215,x1:-85,z0:1045,z1:1320}},
 montar:avenida({z0:1045,z1:1320,arena:true})
}
