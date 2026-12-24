import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {extremo} from '../ferrandis-extremos/tramo.js'
import vista from './vista.js'

// Bassot: parada en isleta y dos bocacalles.
export default extremo({id:'ferrandis-z3530',vista,nombre:'Avinguda de Ferrandis Salvador, Z 3390 a 3677',x0:376,x1:681,z0:3390,z1:3677,numeros:'238|240',caras:{...caras,...mar,...torres}})
