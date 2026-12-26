import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Detrás de Mossén Escoin.
export default boca({
 id:'teijeiro',nombre:'Carrer de José Santa Cruz Teijeiro',via:'Teijeiro',caras:{...caras,...torres},
 vias:[24034630],zona:[-378,-350,-150,-66],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
