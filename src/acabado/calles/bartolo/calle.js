import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Rafael Gil a la Torre Sant Vicent.
export default boca({
 id:'bartolo',nombre:'Carrer de Frai Bartolo',via:'Frai Bartolo',caras:{...caras,...torres},
 vias:[24034635],zona:[-296,-270,-140,-62],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
