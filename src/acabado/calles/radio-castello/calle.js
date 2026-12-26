import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Holanda a la avenida.
export default boca({
 id:'radio-castello',nombre:'Carrer de Ràdio Castelló',via:'dio Castell',caras:{...caras,...torres},
 vias:[24031212],zona:[-510,-280,-1390,-1340],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24031212,w:4.4,acera:0,p:[[-349.9,-1359.5],[-389.1,-1363.1],[-483.2,-1371.7],[-492,-1375.8]]}]}
})
