import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Matilde Salvador, de Ferrocarril a Jordi de Sant Jordi.
export default tramo({
 id:'matilde-oest',nombre:'Carrer de Matilde Salvador, tramo oeste',via:'de Matilde Salvador',caras:{...caras,...torres},
 zona:[-719,-568,1276,1321],relleno:1.5,
 vias:[24035710]
})
