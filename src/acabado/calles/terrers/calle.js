import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Els Terrers, de Jaume I a Ferrandis.
export default tramo({
 id:'terrers',nombre:'Carrer dels Terrers',via:'els Terrers',caras:{...caras,...torres},
 zona:[-409,-147,1150,1180],relleno:1.5,
 vias:[24035045]
})
