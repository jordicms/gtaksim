import {caras} from './caras.js'
import {volumen} from '../terra/volumen.js'

// Dos naves junto a la N-340.
// Solo fachadas: el suelo y las tapias son los de siempre.
const marco={x0:-1031,x1:-915,z0:-1039,z1:-942}
export default {id:'patis-nord',nombre:'Naves al norte del casco',marco,fachadas:{caras,alzados:volumen,marco}}
