import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Farja a Josep García.
export default boca({
 id:'gladiol',nombre:'Carrer del Gladiol',via:'Gladiol',caras:{...caras,...torres},
 vias:[24884003,24884067],zona:[-496,-434,230,427],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
