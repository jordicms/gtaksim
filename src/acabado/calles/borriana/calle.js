import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Oceania al Clot.
export default boca({
 id:'borriana',nombre:'Carrer de Borriana',via:'Borriana',caras:{...caras,...torres},
 // Entre las tapias, donde la ortofoto no enseña postes: faroles de pared estimados.
 apliques:[[-719.6,-311.44,1.496],[-681,-289.29,-1.518]],
 vias:[24003246,297971726,317109207],zona:[-820,-512,-316,-282],suelo:{soloAceras:true,sinSolera:true,hondo:3,ejes:[
   {id:297971726,w:4.4,acera:0,p:[[-646.5,-301.1],[-663.6,-302.1]]}]}
})
