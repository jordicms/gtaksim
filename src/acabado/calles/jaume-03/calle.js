import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 3 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-03',nombre:'Gran Avinguda Jaume I, Z -570 a -290',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-482,-438,-570,-290],relleno:1.5,suelo:{losa:'panos'},
 vias:[467794289,467794293,467794296,597036558]
})
