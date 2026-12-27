import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 4 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-04',nombre:'Gran Avinguda Jaume I, Z -290 a -10',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-470,-435,-290,-10],relleno:1.5,suelo:{losa:'panos'},
 vias:[467794281,467794284,467794289,468909405],
 locales:{direccion:/Jaume I, (87)(?!\d)/}
})
