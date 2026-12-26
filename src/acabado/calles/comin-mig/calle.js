import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De la avenida de Barcelona a Jaume I.
export default boca({
 id:'comin-mig',vista,nombre:'Carrer del Doctor Jorge Comín, de Barcelona a Jaume I',via:'Jorge Com',caras:{...caras,...torres},
 vias:[23958841],zona:[-692,-474,-790,-755],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:23958841,w:6.6,acera:0,p:[[-474,-766.7],[-488.5,-767.5],[-491.4,-767.7],[-543.6,-770.6],[-558.2,-771.4],[-667.3,-777.5],[-677.4,-778.1],[-682.1,-778.3]]}]}
})
