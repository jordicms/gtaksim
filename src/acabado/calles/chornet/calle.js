import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Secretari Chornet, de Sant Tomàs a la plaza.
export default tramo({
 id:'chornet',nombre:'Carrer del Secretari Chornet',via:"Secretari Chornet",caras:{...caras,...torres},
 zona:[-988,-816,-38,8],relleno:1.5,
 vias:[23995531,246433478,246433479],
 locales:{direccion:/(Secretari|Secretario) Chornet,? (1|2|3|5|10|13|15|17|18|24|25)(?!\d)/}
})
