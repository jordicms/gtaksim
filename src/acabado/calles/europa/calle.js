import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Jaume I a la Corte.
export default boca({
 id:'europa',nombre:'Carrer d\'Europa',via:'d\'Europa',caras:{...caras,...torres},
 vias:[23995891,24883392],zona:[-458,-146,-328,-270],suelo:{soloAceras:true,sinSolera:true,hondo:3,ejes:[
   {id:24883392,w:4.4,acera:0,p:[[-211.5,-279.7],[-210.6,-302.4]]}]}
})
