import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Del Pontazgo al camping de la Pedrera.
export default boca({
 id:'barcelona-pedrera',nombre:'Avinguda de Barcelona, de Voramar a la Pedrera',via:'Avinguda de Barcelona',caras:{...caras,...torres},
 vias:[519121771,1499723753],zona:[-14,157,-1830,-1749],suelo:{soloAceras:true,hondo:3}
})
