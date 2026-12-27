import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 8 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-08',nombre:'Gran Avinguda Jaume I, Z 830 a 1110',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-433,-390,830,1110],relleno:1.5,suelo:{losa:'panos'},
 vias:[23910343,32791124,37524408,511552764,511552765,545878488,545878489,1017310421,1017310422],
 locales:{direccion:/Jaume I, (175)(?!\d)/}
})
