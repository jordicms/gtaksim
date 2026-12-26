import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Boniche al sur.
export default boca({
 id:'riu-anna',nombre:'Carrer del Riu Anna',via:'Riu Anna',caras:{...caras,...torres},
 vias:[406759120],zona:[-694,-670,477,619],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
