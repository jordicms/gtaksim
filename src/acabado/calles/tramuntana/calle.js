import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// Pasaje entre la Torre Sant Vicent y Sequiota.
export default boca({
 id:'tramuntana',nombre:'Carrer de Tramuntana',via:'Tramuntana',caras,
 vias:[24003378,24883921,24883924],zona:[-556,-500,-88,120],suelo:{soloAceras:true,sinSolera:true,hondo:3,ejes:[
   {id:24883921,w:4.4,acera:0,p:[[-510.3,86.9],[-510.7,70.6],[-511.2,52.1]]},
   {id:24883924,w:4.4,acera:0,p:[[-510.7,70.6],[-541.4,71.6]]}]}
})
