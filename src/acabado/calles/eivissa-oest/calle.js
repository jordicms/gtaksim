import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Eivissa, de José Tárrega Tárrega a Jaume I.
export default tramo({
 id:'eivissa-oest',nombre:"Carrer d'Eivissa, tramo oeste",via:"d'Eivissa",caras:{...caras,...torres},
 zona:[-514,-414,1399,1436],relleno:1.5,
 vias:[24018934]
})
