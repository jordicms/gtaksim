import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Santa Rita, en el casco alto.
export default tramo({
 id:'santa-rita',nombre:'Carrer de Santa Rita',via:"Santa Rita",caras:{...caras,...torres},
 zona:[-1048,-922,-620,-487],relleno:1.5,
 vias:[23977316,67497964]
})
