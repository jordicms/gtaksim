import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Viales interiores de Ferrandis, Z 440 a 545.
export default boca({
 id:'segona-ferrandis-440',nombre:'Interior de Ferrandis Salvador, Z 440 a 545',via:'Passeig',caras:{...caras,...torres},
 vias:[1157505536,1157505535],zona:[-324,-230,438,545],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:1157505536,w:2.75,acera:0,p:[[-321.8,441.9],[-318.6,473.2],[-312.8,511.2],[-308.7,513.9],[-305.8,542.7]]},
   {id:1157505535,w:2.75,acera:0,p:[[-318.6,473.2],[-312.9,471.6],[-288.8,453.3],[-229.8,443.8]]}]}
})
