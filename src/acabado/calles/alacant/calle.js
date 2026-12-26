import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// De Oceania a Terramar.
export default boca({
 id:'alacant',nombre:'Carrer d\'Alacant',via:'d\'Alacant',caras,
 vias:[24003245,297971725],zona:[-676,-512,-358,-328],suelo:{soloAceras:true,sinSolera:true,hondo:3,ejes:[
   {id:297971725,w:4.4,acera:0,p:[[-650.1,-347],[-671.5,-348.3]]}]}
})
