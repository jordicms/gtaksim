import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Pere el Ceremoniós, hasta Antonio Puerto.
export default tramo({
 id:'pere-oest',nombre:'Carrer de Pere el Ceremoniós',via:"Pere el Ceremoniós",caras:{...caras,...torres},
 zona:[-1182,-1102,340,375],relleno:1.5,
 vias:[24020081]
})
