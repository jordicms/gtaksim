import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {medir} from '../ferrandis/fachadas.js'
import {avenida} from '../ferrandis/montar.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Hasta el final de la avenida medida: Trinimar y las torres del 186 y el 188.
export default {
 id:'ferrandis-186',vista,nombre:'Avinguda de Ferrandis Salvador, del 176 al 190',
 marco:{x0:-90,x1:170,z0:2580,z1:2845},
 fachadas:{caras:quitando({...caras,...mar,...torres},dibujadas),medir,marco:{x0:-105,x1:185,z0:2576,z1:2870},mirar:{nombre:'Ferrandis Salvador',z0:2580,z1:2845}},
 locales:{direccion:/Ferrandis Salvador, (17[6-9]|18\d|19[0-4])(?!\d)/},
 vida:{calzadas:{x0:-90,x1:170,z0:2580,z1:2845}},
 montar:avenida({z0:2580,z1:2845,arena:true})
}
