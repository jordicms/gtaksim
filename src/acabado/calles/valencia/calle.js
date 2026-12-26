import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De la avenida de Barcelona a Conde Bau.
export default boca({
 id:'valencia',nombre:'Carrer de València',via:'Carrer de Val',caras:{...caras,...torres},
 vias:[329262088,329262090,1122043821,24030819],zona:[-406,-137,-1206,-1178],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:329262088,w:4.4,acera:0,p:[[-331,-1183.2],[-402.5,-1192.4]]},
   {id:329262090,w:4.4,acera:0,p:[[-284.2,-1198.9],[-294.9,-1197.4],[-331,-1183.2]]},
   {id:1122043821,w:4.4,acera:0,p:[[-246.8,-1193.4],[-262.9,-1195.1],[-270,-1194.1],[-284.2,-1198.9]]}]}
})
