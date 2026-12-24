import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {extremo} from '../ferrandis-extremos/tramo.js'
import vista from './vista.js'

// Del solar de Trinimar a los restaurantes de la playa.
export default extremo({id:'ferrandis-z2980',vista,nombre:'Avinguda de Ferrandis Salvador, Z 2845 a 3110',x0:34,x1:322,z0:2845,z1:3110,numeros:'194|200',caras:{...caras,...mar,...torres}})
