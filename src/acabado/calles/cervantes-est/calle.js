import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Cervantes, de Jaume I a Ferrandis.
export default tramo({
 id:'cervantes-est',nombre:'Carrer de Cervantes, tramo este',via:"de Cervantes",caras:{...caras,...torres},
 zona:[-460,-146,719,769],relleno:1.5,
 vias:[224867483,586081028]
})
