import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Farja, de Jaume I hacia el mar.
export default tramo({
 id:'farja-est',nombre:'Carrer de Farja, tramo este',via:'de Farja',caras:{...caras,...torres},vista,
 zona:[-447,-224,209,246],relleno:1.5,
 vias:[24018422,24018449,1154856032]
})
