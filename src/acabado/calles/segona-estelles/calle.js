import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// Viales interiores entre Andrés Estellés y la avenida.
export default boca({
 id:'segona-estelles',nombre:'Interior de Vicent Andrés Estellés',via:'Passeig',caras,
 vias:[329262101,422233984,24883614],zona:[-680,-508,-1345,-1252],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:329262101,w:2.75,acera:0,p:[[-540.4,-1282.1],[-543.5,-1283],[-678.5,-1324.6]]},
   {id:422233984,w:2.75,acera:0,p:[[-640.2,-1288],[-551.3,-1261.5]]},
   {id:24883614,w:2.75,acera:0,p:[[-607.3,-1358.3],[-515.4,-1337.5],[-511.3,-1336.6]]}]}
})
