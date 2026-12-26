import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Cervantes hacia Quatre Vents.
export default boca({
 id:'albacete',nombre:'Carrer d\'Albacete',via:'Albacete',caras:{...caras,...torres},
 vias:[24035426,586081277],zona:[-510,-478,753,902],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
