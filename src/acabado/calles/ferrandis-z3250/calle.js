import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {extremo} from '../ferrandis-extremos/tramo.js'
import vista from './vista.js'

// Mohino y las urbanizaciones con jardín a la avenida.
export default extremo({id:'ferrandis-z3250',vista,nombre:'Avinguda de Ferrandis Salvador, Z 3110 a 3390',x0:198,x1:500,z0:3110,z1:3390,numeros:'220',caras:{...caras,...mar,...torres}})
