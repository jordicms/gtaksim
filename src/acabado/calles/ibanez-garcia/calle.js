import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Junto a Oceania.
export default boca({
 id:'ibanez-garcia',nombre:'Carrer de Joaquín Ibáñez García',via:'Ibáñez García',caras:{...caras,...torres},
 vias:[24003242],zona:[-634,-529,-152,-126],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
