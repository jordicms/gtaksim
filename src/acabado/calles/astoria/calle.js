import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Astoria, d'Eivissa a Ferrandis.
export default tramo({
 id:'astoria',nombre:'Carrer Astoria',via:'Astoria',caras:{...caras,...torres},
 zona:[-292,-184,1455,1530],relleno:1.5,
 vias:[24018935,586081265]
})
