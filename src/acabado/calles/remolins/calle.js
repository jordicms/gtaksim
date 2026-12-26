import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Jaume I a la Corte.
export default boca({
 id:'remolins',nombre:'Carrer de Remolins',via:'Remolins',caras:{...caras,...torres},
 vias:[24019529],zona:[-458,-188,16,52],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
