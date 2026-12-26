import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Romerets al Gladiol.
export default boca({
 id:'magnolia',nombre:'Carrer de la Magnòlia',via:'la Magnòlia',caras:{...caras,...torres},
 vias:[24884002,1553629400],zona:[-648,-482,278,306],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
