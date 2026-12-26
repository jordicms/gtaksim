import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Eivissa, de Jaume I a Ferrandis.
export default tramo({
 id:'eivissa-est',nombre:"Carrer d'Eivissa, tramo este",via:"d'Eivissa",caras:{...caras,...torres},
 zona:[-416,-177,1412,1459],relleno:1.5,
 vias:[24035714]
})
