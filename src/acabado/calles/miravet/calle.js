import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Jaume I a Ferrandis.
export default boca({
 id:'miravet',nombre:'Carrer del Castell de Miravet',via:'Castell de Miravet',caras:{...caras,...torres},
 vias:[586081027],zona:[-427,-153,640,679],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
