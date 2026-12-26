import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Entre las torres y Conde Bau.
export default boca({
 id:'mas-sirera',nombre:'Carrer del Mas de Sirera',via:'Mas de Sirera',caras:{...caras,...torres},
 vias:[329262084,329262086,24030626],zona:[-482,-160,-935,-894],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:329262084,w:4.4,acera:0,p:[[-380.7,-906.7],[-412,-914.2],[-473.8,-929.1],[-477.9,-930]]},
   {id:329262086,w:4.4,acera:0,p:[[-220.6,-915.8],[-237.5,-914.6],[-249.2,-912],[-276.6,-906.1],[-286.3,-904],[-314.2,-900],[-317.6,-899.9],[-343,-899.2],[-358,-902.1],[-380.7,-906.7]]},
   {id:24030626,w:2.75,acera:0,p:[[-163.4,-911.6],[-217.5,-916.8],[-220.6,-915.8]]}]}
})
