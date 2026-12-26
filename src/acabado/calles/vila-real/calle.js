import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Vila-real, de Jaume I a Ferrandis.
export default tramo({
 id:'vila-real',nombre:'Carrer de Vila-real',via:"de Vila-real",caras:{...caras,...torres},
 zona:[-416,-138,852,890],relleno:1.5,
 vias:[24018653]
})
