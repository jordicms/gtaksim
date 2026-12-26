import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Jaume I a la Corte.
export default boca({
 id:'gregal',nombre:'Carrer de Gregal',via:'Gregal',caras:{...caras,...torres},
 vias:[24019527],zona:[-456,-196,72,112],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
