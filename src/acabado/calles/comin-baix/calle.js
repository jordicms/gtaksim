import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Jaume I al paseo.
export default boca({
 id:'comin-baix',vista,nombre:'Carrer del Doctor Jorge Comín, de Jaume I al paseo',via:'Jorge Com',caras:{...caras,...torres},
 vias:[469742615,23995945],zona:[-474,-128,-775,-742],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:469742615,w:6.6,acera:0,p:[[-430,-764.2],[-459.1,-765.9],[-462.1,-766],[-474,-766.7]]}]}
})
