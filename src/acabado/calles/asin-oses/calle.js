import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Del Clot a Oceania.
export default boca({
 id:'asin-oses',nombre:'Carrer de José Asín Osés',via:'Asín Osés',caras:{...caras,...torres},
 vias:[23972443],zona:[-818,-515,-282,-242],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
