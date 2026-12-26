import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Boniche, de Jaume I hacia el mar.
export default tramo({
 id:'boniche-est',nombre:'Carrer de Boniche, tramo este',via:'de Boniche',caras:{...caras,...torres},vista,
 zona:[-458,-195,414,471],relleno:1.5,mirar:{fondo:22},
 vias:[24018350,24035206,844249013]
})
