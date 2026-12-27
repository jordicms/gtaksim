import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 9 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-09',nombre:'Gran Avinguda Jaume I, Z 1110 a 1390',via:'Gran Avinguda Jaume I',caras,vista,
 zona:[-428,-394,1110,1390],relleno:1.5,suelo:{losa:'panos'},
 vias:[467797011,467797014,1017310420,1017310421]
})
