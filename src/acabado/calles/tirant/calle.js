import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De la Torre Sant Vicent a José Asín.
export default boca({
 id:'tirant',nombre:'Carrer de Tirant lo Blanc',via:'Tirant',caras:{...caras,...torres},
 vias:[24002847],zona:[-714,-680,-268,-84],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
