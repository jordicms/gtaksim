import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Paso a pie entre la Carta Pobla y Violant de Casalduch.
export default boca({
 id:'hongria',nombre:'Carrer de Violant d\'Hongria',via:'Violant d\'Hongria',caras:{...caras,...torres},
 vias:[24883418],zona:[-582,-528,-526,-428],suelo:{soloAceras:true,sinSolera:true,hondo:3,ejes:[
   {id:24883418,w:2.75,acera:0,p:[[-574.9,-519.2],[-545.4,-519.3],[-545.2,-516.1],[-538.7,-431.9]]}]}
})
