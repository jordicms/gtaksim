import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Con el callejón de Korinto.
export default boca({
 id:'estelles',nombre:'Carrer de Vicent Andrés Estellés',via:'Estell',caras:{...caras,...torres},
 vias:[24031178,24883526,24883527],zona:[-571,-360,-1385,-1209],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24031178,w:4.4,acera:0,p:[[-566.7,-1213.1],[-551.3,-1261.5],[-540.4,-1282.1],[-526.2,-1301.4],[-517.5,-1317.5],[-511.3,-1336.6],[-506.6,-1352.6],[-498.4,-1380.9]]},
   {id:24883526,w:4.4,acera:0,p:[[-501.6,-1289.5],[-494.9,-1287.5],[-362.6,-1247.2]]},
   {id:24883527,w:4.4,acera:0,p:[[-514.5,-1271.5],[-501.8,-1267.2],[-494.9,-1287.5]]}]}
})
