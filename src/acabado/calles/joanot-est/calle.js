import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Joanot Martorell, hasta Jaume I.
export default tramo({
 id:'joanot-est',nombre:'Carrer de Joanot Martorell, tramo este',via:'Joanot Martorell',caras:{...caras,...torres},vista,
 zona:[-590,-424,570,631],relleno:1.5,
 vias:[24035422,406759119,428252174]
})
