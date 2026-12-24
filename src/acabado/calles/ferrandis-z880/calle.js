import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {extremo} from '../ferrandis-extremos/tramo.js'
import vista from './vista.js'

// Hasta el camí, donde empieza lo que ya estaba hecho.
export default extremo({id:'ferrandis-z880',vista,nombre:'Avinguda de Ferrandis Salvador, Z 720 a 1045',x0:-210,x1:-72,z0:720,z1:1045,numeros:'60|62',caras:{...caras,...mar,...torres}})
