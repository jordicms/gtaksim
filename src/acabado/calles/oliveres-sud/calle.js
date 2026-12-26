import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Les Oliveres, hasta Desert.
export default tramo({
 id:'oliveres-sud',nombre:'Carrer de les Oliveres, tramo sur',via:"de les Oliveres",caras:{...caras,...torres},
 zona:[-1209,-1136,-30,208],relleno:1.5,
 vias:[23986147,586081335]
})
