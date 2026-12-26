import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Farja, de Ferrocarril a Jaume I.
export default tramo({
 id:'farja-oest',nombre:'Carrer de Farja, tramo oeste',via:'de Farja',caras:{...caras,...torres},vista,
 zona:[-690,-447,212,249],relleno:1.5,
 vias:[24018422]
})
