import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Entre Las Vegas y Violant de Casalduch.
export default boca({
 id:'africa',nombre:'Carrer d\'Àfrica',via:'d\'Àfrica',caras:{...caras,...torres},
 vias:[24034798],zona:[-360,-332,-418,-238],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
