import {caras} from './caras.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De la rotonda de Santa Àgueda a Jorge Comín.
export default boca({
 id:'barcelona-dalt',nombre:'Avinguda de Barcelona, del 2 al 21',via:'Avinguda de Barcelona',caras:quitando(caras,dibujadas),
 // El supermercado tiene su propia ficha.
 sin:['-764.6,-774.7/-766.4,-742.0/1'],
 vias:[23958301,316359127,520371490,470381888,519123025],zona:[-866,-688,-795,-553],suelo:{losa:'recuadros',soloAceras:true,hondo:3,ejes:[
   {id:23958301,w:4.4,acera:0,p:[[-850.2,-568.8],[-859.8,-557]]},
   {id:316359127,w:4.4,acera:0,p:[[-849.6,-554.3],[-850.2,-568.8]]},
   {id:520371490,w:6.6,acera:0,p:[[-850.2,-568.8],[-848.5,-572.2],[-842,-582.5],[-832.3,-595.9]]},
   {id:470381888,w:6.6,acera:0,p:[[-832.3,-595.9],[-820.5,-612.3],[-816.4,-618],[-800.6,-640],[-783.1,-664.3],[-764,-690.9],[-756.3,-701.5],[-745.5,-716.6],[-742.7,-720.3],[-711.2,-764.3],[-701.3,-778.1],[-696.9,-784.2]]},
   {id:519123025,w:6.6,acera:0,p:[[-696.9,-784.2],[-690.6,-793]]}]},
 direccion:/Barcelona, (2|4)(?!\d)/
})
