import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// La Vinya, en el casco alto.
export default tramo({
 id:'vinya',nombre:'Carrer de la Vinya',via:"la Vinya",caras:{...caras,...torres},
 zona:[-1046,-922,-570,-456],relleno:1.5,
 vias:[23977315]
})
