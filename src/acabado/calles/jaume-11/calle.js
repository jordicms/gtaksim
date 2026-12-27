import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 11 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-11',vista,nombre:'Gran Avinguda Jaume I, Z 1670 a 1950',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},
 zona:[-571,-442,1670,1950],relleno:1.5,suelo:{losa:'largos'},
 vias:[467797009,690922368,690922369,690922370,690922371,702847781],
 locales:{direccion:/Jaume I, (227)(?!\d)/}
})
