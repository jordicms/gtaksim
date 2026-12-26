import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Santa Àgueda, hacia el norte.
export default tramo({
 id:'agueda-nord',nombre:'Carrer de Santa Àgueda, tramo norte',via:"Santa Àgueda",caras:{...caras,...torres},
 zona:[-1065,-1026,-730,-520],relleno:1.5,
 vias:[46581987,67497958,586081329,1553629399]
})
