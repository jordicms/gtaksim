import {caras} from './caras.js'
import {volumen} from '../terra/volumen.js'

// Chalets a la vista desde el paseo peatonal, entre el Farja y los Romerets.
// Solo fachadas: el suelo y las tapias son los de siempre.
const marco={x0:-718,x1:-482,z0:-9,z1:372}
export default {id:'patis-farja',nombre:'Casas del Farja y los Romerets',marco,fachadas:{caras,alzados:volumen,marco}}
