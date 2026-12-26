import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Les Barraques, de Ferrocarril a Jaume I.
export default tramo({
 id:'barraques-oest',nombre:'Carrer de les Barraques, tramo oeste',via:'de les Barraques',caras:{...caras,...torres},
 zona:[-719,-422,1451,1553],relleno:1.5,
 vias:[37524038]
})
