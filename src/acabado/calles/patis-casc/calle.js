import {caras} from './caras.js'
import {volumen} from '../terra/volumen.js'

// Patios, almacenes y traseras de las manzanas del casco.
// Solo fachadas: el suelo y las tapias son los de siempre.
const marco={x0:-1141,x1:-817,z0:-598,z1:395}
export default {id:'patis-casc',nombre:'Patios y traseras del casco',marco,fachadas:{caras,alzados:volumen,marco}}
