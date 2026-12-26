import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// El Castell Sufera, dels Frares a els Terrers.
export default tramo({
 id:'sufera',nombre:'Carrer del Castell Sufera',via:'del Castell Sufera',caras:{...caras,...torres},
 zona:[-382,-347,1048,1150],relleno:1.5,
 vias:[24018719]
})
