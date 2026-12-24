import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {extremo} from '../ferrandis-extremos/tramo.js'
import vista from './vista.js'

// Hasta la rotonda, donde acaba la avenida.
export default extremo({id:'ferrandis-z4130',vista,nombre:'Avinguda de Ferrandis Salvador, Z 3980 a 4279',x0:746,x1:957,z0:3980,z1:4279,numeros:'308',caras:{...caras,...mar,...torres}})
