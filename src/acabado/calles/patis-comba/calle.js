import {caras} from './caras.js'
import {volumen} from '../terra/volumen.js'

// Las cinco casas sueltas entre la Comba, Uruguay y los Dolors.
// Solo fachadas: el suelo y las tapias son los de siempre.
const marco={x0:-1191,x1:-1111,z0:-260,z1:348}
export default {id:'patis-comba',nombre:'Casas de la Comba y Uruguay',marco,fachadas:{caras,alzados:volumen,marco}}
