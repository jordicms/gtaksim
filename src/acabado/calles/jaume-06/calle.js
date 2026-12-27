import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 6 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-06',nombre:'Gran Avinguda Jaume I, Z 270 a 550',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-459,-414,270,550],relleno:1.5,suelo:{losa:'panos'},
 vias:[467794269,467794271,845714684],
 locales:{direccion:/Jaume I, (139)(?!\d)/}
})
