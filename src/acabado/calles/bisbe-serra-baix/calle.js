import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Los comercios de los números 3 a 16, hasta el paseo.
export default boca({
 id:'bisbe-serra-baix',nombre:'Carrer del Bisbe Serra, de Mas Vell al paseo',via:'Bisbe Serra',caras:quitando({...caras,...torres},dibujadas),
 vias:[24030673,600436503,694118969,24030674],zona:[-300,-88,-1112,-1044],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24030673,w:4.4,acera:0,sinRigola:true,p:[[-356.7,-1104.3],[-349.4,-1103],[-337.1,-1100.6],[-280.6,-1089.8]]},
   {id:24030674,w:2.75,acera:0,p:[[-37.5,-1049.6],[-105.1,-1060.5]]}]},
 direccion:/Bisbe Serra, (3|4|5|10|16)(?!\d)/
})
