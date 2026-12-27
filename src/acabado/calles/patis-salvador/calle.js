import {caras} from './caras.js'
import {volumen} from '../terra/volumen.js'

// Dos casas bajas detrás de Ferrandis Salvador.
// Solo fachadas: el suelo y las tapias son los de siempre.
const marco={x0:-272,x1:-232,z0:462,z1:556}
export default {id:'patis-salvador',nombre:'Casas de Ferrandis Salvador interior',marco,fachadas:{caras,alzados:volumen,marco}}
