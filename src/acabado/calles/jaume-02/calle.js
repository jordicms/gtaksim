import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 2 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-02',nombre:'Gran Avinguda Jaume I, Z -850 a -570',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-491,-449,-850,-570],relleno:1.5,suelo:{losa:'panos'},
 vias:[343272066,467794300,467794304,467794307,545878490,545878491,545878492,545878493,597036557,597036558]
})
