import {caras} from './caras.js'
import {volumen} from '../terra/volumen.js'

// Cinco casas en fila a un paso del paseo peatonal.
// Solo fachadas: el suelo y las tapias son los de siempre.
const marco={x0:-742,x1:-713,z0:428,z1:470}
export default {id:'patis-ferrocarril',nombre:'Casas en fila junto al ferrocarril',marco,fachadas:{caras,alzados:volumen,marco}}
