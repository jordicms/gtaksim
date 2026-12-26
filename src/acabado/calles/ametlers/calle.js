import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Els Ametlers, de Ferrocarril a Jaume I.
export default tramo({
 id:'ametlers',nombre:'Carrer dels Ametlers',via:"dels Ametlers",caras:{...caras,...torres},
 zona:[-719,-430,749,830],relleno:1.5,
 vias:[24035425,586081280]
})
