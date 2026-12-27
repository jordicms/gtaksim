import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Con su rellano, hasta la avenida de Montemolino.
export default boca({
 id:'alfons-xiii',nombre:'Carrer d\'Alfons XIII',via:'Alfons XIII',caras:{...caras,...torres},
 vias:[24276874,24882903],zona:[-1800,-1652,276,532],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
