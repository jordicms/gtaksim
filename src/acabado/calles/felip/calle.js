import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Felip II, de Jaume I a Ferrandis.
export default tramo({
 id:'felip',nombre:'Carrer de Felip II',via:'de Felip II',caras:{...caras,...torres},
 zona:[-414,-170,1344,1393],relleno:1.5,
 vias:[586081033]
})
