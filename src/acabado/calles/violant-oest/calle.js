import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Violant de Casalduch, de Ferrocarril hacia Jaume I.
export default tramo({
 id:'violant-oest',nombre:'Carrer de Violant de Casalduch, tramo oeste',via:'Violant de Casalduch',caras:{...caras,...torres},vista,
 zona:[-840,-600,-466,-422],relleno:1.5,
 vias:[24000816]
})
