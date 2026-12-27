import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Con sus dos calzadas.
export default boca({
 id:'fuster',nombre:'Carrer de Joan Fuster',via:'Joan Fuster',caras:{...caras,...torres},
 vias:[839714413,772875477,866472331,751103976,751103977,839714414],zona:[-744,-460,-1172,-1082],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
