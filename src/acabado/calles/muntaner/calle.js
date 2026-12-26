import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Ausiàs March a la manzana del colegio.
export default boca({
 id:'muntaner',nombre:'Carrer Ramón Muntaner',via:'Ramón Muntaner',caras:{...caras,...torres},
 vias:[25924252],zona:[-1366,-1190,-146,-80],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
