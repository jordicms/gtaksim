import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 12 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-12',nombre:'Gran Avinguda Jaume I, Z 1950 a 2230',via:'Gran Avinguda Jaume I',caras,vista,
 zona:[-667,-544,1950,2230],relleno:1.5,suelo:{losa:'largos'},
 vias:[467797005,467797006,467797009,1017310418]
})
