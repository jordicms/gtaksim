import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// La manzana del colegio de Santa Àgueda: Comba, Gerardo Vallejo y Ramón Muntaner.
export default boca({
 id:'escola',nombre:'Carrer de la Comba, colegio',via:'Carrer',caras:{...caras,...torres},vista,
 vias:[23970425,25924248,25924252],zona:[-1514,-1366,-268,-132]
})
