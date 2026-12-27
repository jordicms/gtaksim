import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 10 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-10',nombre:'Gran Avinguda Jaume I, Z 1390 a 1670',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-471,-400,1390,1670],relleno:1.5,suelo:{losa:'panos'},
 vias:[467797010,467797011,467797013,690922368,690922369,702847780],
 locales:{direccion:/Jaume I, (217|258)(?!\d)/}
})
