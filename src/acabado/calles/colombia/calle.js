import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// De Juan Carlos I a la avenida.
export default boca({
 id:'colombia',nombre:'Carrer de Colòmbia',via:'Col',caras,
 vias:[24031081,24031046],zona:[-853,-632,-904,-865],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24031081,w:4.4,acera:0,p:[[-849,-899.7],[-642.1,-885.1]]},
   {id:24031046,w:4.4,acera:0,p:[[-642.1,-885.1],[-638.7,-875.8],[-636.3,-868.9]]}]}
})
