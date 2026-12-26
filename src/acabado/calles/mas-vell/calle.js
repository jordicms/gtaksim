import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {bloques} from './bloques.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// Las torres de 18 plantas, entre Mas de Sirera y Bisbe Serra.
export default boca({
 id:'mas-vell',vista,nombre:'Carrer del Mas Vell',via:'Mas Vell',caras:{...caras,...bloques,...torres},
 vias:[24030683],zona:[-392,-232,-1102,-820],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24030683,w:4.4,acera:0,p:[[-337.1,-1100.6],[-338.4,-1094.8],[-367.8,-964],[-380.7,-906.7]]}]}
})
