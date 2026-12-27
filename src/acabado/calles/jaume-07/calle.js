import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 7 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-07',nombre:'Gran Avinguda Jaume I, Z 550 a 830',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-442,-403,550,830],relleno:1.5,suelo:{losa:'panos'},
 vias:[32791124,845714684,1017312892,1017312893]
})
