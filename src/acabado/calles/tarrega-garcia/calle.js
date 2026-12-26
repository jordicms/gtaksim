import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Ausiàs March a Gerardo Vallejo.
export default boca({
 id:'tarrega-garcia',nombre:'Carrer de Teresa Tárrega García',via:'Teresa Tárrega',caras:{...caras,...torres},
 vias:[25924247],zona:[-1548,-1200,-112,-10],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
