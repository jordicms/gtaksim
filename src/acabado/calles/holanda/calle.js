import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Detrás de Ràdio Castelló.
export default boca({
 id:'holanda',nombre:'Carrer d\'Holanda',via:'Holanda',caras:{...caras,...torres},
 vias:[24031272,71810130],zona:[-603,-477,-1498,-1378],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24031272,w:4.4,acera:0,p:[[-598.9,-1382.2],[-578.4,-1401.6]]},
   {id:71810130,w:4.4,acera:0,p:[[-578.4,-1401.6],[-522.7,-1454.7],[-481.4,-1493.9]]}]}
})
