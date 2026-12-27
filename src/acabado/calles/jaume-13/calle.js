import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 13 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-13',nombre:'Gran Avinguda Jaume I, Z 2230 a 2510',via:'Gran Avinguda Jaume I',caras,vista,
 zona:[-759,-640,2230,2510],relleno:1.5,suelo:{losa:'largos'},
 vias:[467797004,1017310418,1584703516],
 locales:{direccion:/Jaume I, (267)(?!\d)/,esquinas:['camping-gran-avenida']}
})
