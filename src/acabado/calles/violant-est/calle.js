import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Violant de Casalduch, hacia el mar.
export default tramo({
 id:'violant-est',nombre:'Carrer de Violant de Casalduch, tramo este',via:'Violant de Casalduch',caras:{...caras,...torres},vista,
 zona:[-380,-138,-442,-377],relleno:1.5,
 vias:[23911759,24883391]
})
