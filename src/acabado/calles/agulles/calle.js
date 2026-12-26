import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Violant de Casalduch a Carles Sarthou.
export default boca({
 id:'agulles',nombre:'Carrer de les Agulles',via:'les Agulles',caras:{...caras,...torres},
 vias:[24000882],zona:[-270,-234,-656,-399],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
