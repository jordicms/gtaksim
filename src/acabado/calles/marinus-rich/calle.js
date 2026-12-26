import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Acceso de hormigón entre fincas.
// Un camino entre campos no lleva tapas ni sumideros.
export default {...boca({
 id:'marinus-rich',nombre:'Carrer de la Granja de Marinus Rich',via:'Marinus Rich',caras:{...caras,...torres},
 vias:[170245641],zona:[-1373,-1219,138,166],suelo:{soloAceras:true,sinSolera:true,hondo:3}
}),mobiliario:{senales:true}}
