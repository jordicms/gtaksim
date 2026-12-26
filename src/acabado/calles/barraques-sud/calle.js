import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// El ramal de les Barraques que baja hacia Heliòpolis.
export default tramo({
 id:'barraques-sud',nombre:'Carrer de les Barraques, tramo sur',via:'de les Barraques',caras:{...caras,...torres},
 zona:[-400,-262,1610,1700],relleno:1.5,
 vias:[24884088,1546318946]
})
