import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Colòmbia al camino de Vila-roig.
export default boca({
 id:'juan-carlos-nord',nombre:'Avinguda de Juan Carlos I',via:'Juan Carlos',caras:{...caras,...torres},
 vias:[1017019713,71810126,1231576551],zona:[-799,-660,-1346,-1104],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
