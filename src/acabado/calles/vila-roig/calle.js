import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De la avenida a Juan Carlos I.
export default boca({
 id:'vila-roig',nombre:'Carrer de Vila-roig',via:'Vilaroig',caras:{...caras,...torres},
 vias:[24031176,329262092,1231576550,1553629396],zona:[-700,-423,-1256,-1152],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24031176,w:6.6,acera:0,p:[[-427.4,-1158.2],[-519.7,-1182.5],[-531.2,-1187.8],[-566.7,-1213.1],[-590.9,-1223],[-619.8,-1230.9],[-633.1,-1235.2],[-658.9,-1246.2]]},
   {id:329262092,w:4.4,acera:0,p:[[-593.1,-1200],[-540.9,-1187.7],[-531.2,-1187.8]]},
   {id:1231576550,w:4.4,acera:0,p:[[-707,-1269],[-670.1,-1249],[-658.9,-1246.2]]},
   {id:1553629396,w:4.4,acera:0,p:[[-658.9,-1246.2],[-665.5,-1256.9],[-706.9,-1285.5]]}]}
})
