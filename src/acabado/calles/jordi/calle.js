import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Jordi de Sant Jordi, de Matilde Salvador a les Barraques.
export default tramo({
 id:'jordi',nombre:'Carrer de Jordi de Sant Jordi',via:'de Jordi de Sant Jordi',caras:{...caras,...torres},
 zona:[-625,-556,1321,1478],relleno:1.5,
 vias:[24035712]
})
