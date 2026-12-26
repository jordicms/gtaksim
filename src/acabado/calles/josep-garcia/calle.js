import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Jaume I a la Corte.
export default boca({
 id:'josep-garcia',nombre:'Carrer de Josep García',via:'Josep García',caras:{...caras,...torres},
 vias:[24018475],zona:[-444,-207,324,380],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
