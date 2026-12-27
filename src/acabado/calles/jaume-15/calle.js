import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 15 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-15',nombre:'Gran Avinguda Jaume I, Z 2790 a 3070',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-904,-813,2790,2990],relleno:1.5,suelo:{losa:'largos'},
 vias:[24844671,37524039,410057069,545878487,1013125635,1013125636,1013125637,1017018944,1017310417]
})
