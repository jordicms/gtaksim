import {caras} from './caras.js'
import {mar} from './caras-mar.js'
import {torres} from './caras-torres.js'
import {extremo} from '../ferrandis-extremos/tramo.js'
import vista from './vista.js'

// De la Corte al 60: villas con jardín y el parador de la playa.
export default extremo({id:'ferrandis-z560',vista,nombre:'Avinguda de Ferrandis Salvador, Z 396.6 a 720',x0:-262,x1:-86,z0:396.6,z1:720,numeros:'40|49',atras:46,caras:{...caras,...mar,...torres}})
