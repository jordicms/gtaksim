import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// Desde el camino hasta el transformador.
export default boca({
 id:'molinas',nombre:'Carrer del Molinàs',via:'Molinàs',caras,
 vias:[24276931,24276930,24276929],zona:[-1768,-1558,160,212],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24276931,w:5.2,acera:0,p:[[-1596.3,186.5],[-1601,186.3],[-1714.14,170.93],[-1740.17,170.85],[-1752.34,171.16],[-1758.33,171.58],[-1759.81,172.67],[-1762.96,177.98],[-1755.96,196.8],[-1751.7,206]]},
   {id:24276930,w:4.4,acera:0,p:[[-1580.6,187.2],[-1596.3,186.5]]},
   {id:24276929,w:4.4,acera:0,p:[[-1563.4,188.1],[-1580.6,187.2]]}]}
})
