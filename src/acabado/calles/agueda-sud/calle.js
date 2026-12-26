import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Santa Àgueda, desde Sant Tomàs.
export default tramo({
 id:'agueda-sud',nombre:'Carrer de Santa Àgueda, tramo sur',via:"Santa Àgueda",caras:{...caras,...torres},
 zona:[-1054,-951,-520,-385],relleno:1.5,
 vias:[23912576,23986201,46581987],
 locales:{direccion:/(Santa|Sta\.) Àgueda, [1289](?!\d)/}
})
