import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {extremo} from '../ferrandis-extremos/tramo.js'
import vista from './vista.js'

// Primer tramo de La Ratlla, hasta la parada del 292.
export default extremo({id:'ferrandis-z3820',vista,nombre:'Avinguda de Ferrandis Salvador, Z 3677 a 3980',x0:557,x1:870,z0:3677,z1:3980,numeros:'268',caras:{...caras,...mar,...torres}})
