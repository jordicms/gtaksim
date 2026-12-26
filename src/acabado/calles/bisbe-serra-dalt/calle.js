import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De la avenida a Mas Vell.
export default boca({
 id:'bisbe-serra-dalt',vista,nombre:'Carrer del Bisbe Serra, de Barcelona a Mas Vell',via:'Bisbe Serra',caras:{...caras,...torres},
 vias:[597036556,24030673],zona:[-458,-300,-1126,-1084],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:597036556,w:4.4,acera:0,p:[[-454.9,-1120.9],[-441.8,-1118.7],[-356.7,-1104.3]]},
   {id:24030673,w:4.4,acera:0,sinRigola:true,p:[[-356.7,-1104.3],[-349.4,-1103],[-337.1,-1100.6],[-280.6,-1089.8]]}]}
})
