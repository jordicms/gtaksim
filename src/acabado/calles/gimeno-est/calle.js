import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Gimeno Tomás, de las vías a Jaume I.
export default tramo({
 id:'gimeno-est',nombre:'Avinguda de Gimeno Tomás, tramo este',via:'de Gimeno Tomás',caras:{...caras,...torres},
 zona:[-706,-468,1594,1700],relleno:1.5,
 vias:[340598774,23972381,702038487]
})
