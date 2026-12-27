import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Violant de Casalduch a Carles Sarthou.
export default boca({
 id:'pollosa',nombre:'Carrer de la Font Pollosa',via:'Font Pollosa',caras:{...caras,...torres},
 vias:[24000884],zona:[-416,-370,-664,-415],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
