import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Quatre Vents.
export default tramo({
 id:'quatre-vents',nombre:'Carrer dels Quatre Vents',via:"dels Quatre Vents",caras:{...caras,...torres},
 zona:[-734,-596,857,986],relleno:1.5,
 vias:[24844159]
})
