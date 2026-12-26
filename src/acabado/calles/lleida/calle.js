import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// De José Asín a Violant de Casalduch.
export default boca({
 id:'lleida',nombre:'Carrer de Lleida',via:'Lleida',caras,
 vias:[563917399,23972444,563917400],zona:[-668,-632,-445,-256],suelo:{soloAceras:true,sinSolera:true,hondo:3,ejes:[
   {id:23972444,w:4.4,acera:0,p:[[-643.4,-260.5],[-644,-269],[-644.8,-279.1],[-646.1,-295.7]]},
   {id:563917400,w:7,acera:0,p:[[-646.1,-295.7],[-646.5,-301.1]]}]}
})
