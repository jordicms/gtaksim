import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Desde el camino hasta el transformador.
export default boca({
 id:'molinas',nombre:'Carrer del Molinàs',via:'Molinàs',caras:{...caras,...torres},
 vias:[24276931,24276930,24276929],zona:[-1768,-1558,160,212],suelo:{soloAceras:true,sinSolera:true,hondo:3,ejes:[
   {id:24276930,w:4.4,acera:0,p:[[-1580.6,187.2],[-1596.3,186.5]]},
   {id:24276929,w:4.4,acera:0,p:[[-1563.4,188.1],[-1580.6,187.2]]}]}
})
