import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Gran Avinguda Jaume I, tramo 1 de 15 contando desde el norte. Con jardines a los lados.
export default tramo({
 id:'jaume-01',nombre:'Gran Avinguda Jaume I, Z -1130 a -850',via:'Gran Avinguda Jaume I',caras:{...caras,...torres},vista,
 zona:[-492,-444,-1117,-850],relleno:1.5,suelo:{losa:'panos'},
 vias:[343272066,751103984,751103986,751103990,866472329],
 locales:{direccion:/Jaume I, (10)(?!\d)/}
})
