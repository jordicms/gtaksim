import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// Entre València y la avenida, con el Puig y el Micalet.
export default boca({
 id:'albufera',vista,nombre:'Carrer de l\'Albufera',via:'Albufera',caras:{...caras,...torres},
 vias:[24883581,24883584,24883597],zona:[-293,-189,-1352,-1128],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24883581,w:4.4,acera:0,p:[[-257.2,-1132],[-252.2,-1166],[-266.3,-1167.1],[-270,-1194.1]]},
   {id:24883584,w:4.4,acera:0,p:[[-196.3,-1279.8],[-225.1,-1260],[-284.2,-1198.9]]},
   {id:24883597,w:4.4,acera:0,p:[[-192.6,-1318.7],[-289.1,-1348.4]]}]}
})
