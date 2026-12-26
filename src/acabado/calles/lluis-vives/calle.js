import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Lluís Vives, dels Frares a els Terrers.
export default tramo({
 id:'lluis-vives',nombre:'Carrer de Lluís Vives',via:'de Lluís Vives',caras:{...caras,...torres},
 zona:[-326,-291,1048,1150],relleno:1.5,
 vias:[24018718]
})
