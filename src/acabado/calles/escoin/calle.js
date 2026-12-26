import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Con sus tres ramales.
export default boca({
 id:'escoin',nombre:'Carrer de Mossén Escoin',via:'Escoin',caras:{...caras,...torres},
 vias:[24034631,24883318,24883319,24883320,24883332],zona:[-336,-286,-288,-64],suelo:{soloAceras:true,sinSolera:true,hondo:3,ejes:[
   {id:24883320,w:4.4,acera:0,p:[[-292.7,-203.4],[-295.7,-210.2],[-311.7,-204.6]]},
   {id:24883332,w:4.4,acera:0,p:[[-314.6,-282.7],[-317.2,-240.5]]}]}
})
