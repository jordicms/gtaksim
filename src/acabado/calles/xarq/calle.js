import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Xarq Al-Andalus, de Matilde Salvador a les Barraques.
export default tramo({
 id:'xarq',nombre:'Carrer de Xarq Al-Andalus',via:'de Xarq Al-Andalus',caras:{...caras,...torres},
 zona:[-681,-626,1321,1462],relleno:1.5,
 vias:[24035711]
})
