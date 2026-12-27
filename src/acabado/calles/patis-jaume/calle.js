import {caras} from './caras.js'
import {volumen} from '../terra/volumen.js'

// Cuerpos bajos y traseras de torres entre Jaume I y la Corte.
// Solo fachadas: el suelo y las tapias son los de siempre.
const marco={x0:-591,x1:-82,z0:-725,z1:-111}
export default {id:'patis-jaume',nombre:'Traseras de Jaume I y la Corte',marco,fachadas:{caras,alzados:volumen,marco}}
