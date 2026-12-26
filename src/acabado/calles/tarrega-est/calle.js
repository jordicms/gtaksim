import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Guitarrista Tárrega, hasta Leopoldo Querol.
export default tramo({
 id:'tarrega-est',nombre:'Carrer del Guitarrista Tárrega',via:"Guitarrista Tárrega",caras:{...caras,...torres},
 zona:[-930,-805,202,231],relleno:1.5,
 vias:[24807449],
 locales:{direccion:/Tárrega, 20(?!\d)/}
})
