import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De la avenida de Barcelona a Jaume I.
export default boca({
 id:'comin-mig',nombre:'Carrer del Doctor Jorge Comín, de Barcelona a Jaume I',via:'Jorge Com',caras:quitando({...caras,...torres},dibujadas),
 vias:[23958841],zona:[-692,-474,-790,-755],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:23958841,w:6.6,acera:0,p:[[-474,-766.7],[-488.5,-767.5],[-491.4,-767.7],[-543.6,-770.6],[-558.2,-771.4],[-667.3,-777.5],[-677.4,-778.1],[-682.1,-778.3]]}]}
})
