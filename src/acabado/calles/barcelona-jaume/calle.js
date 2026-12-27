import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// Las dos rotondas partidas con Jaume I y Joan Fuster.
export default boca({
 id:'barcelona-jaume',vista,nombre:'Avinguda de Barcelona, cruce con Jaume I',via:'Avinguda de Barcelona',caras:{...caras,...torres},
 vias:[751103987,751103988,751103982,772875473,751103978,71810120],zona:[-522,-450,-1125,-1028],suelo:{losa:'recuadros',soloAceras:true,hondo:3,ejes:[
   {id:751103987,w:4.4,acera:0,p:[[-518.2,-1032],[-510.4,-1032.8],[-497,-1032.4]]},
   {id:751103988,w:4.4,acera:0,p:[[-505.9,-1051],[-512,-1040.9],[-518.2,-1032]]},
   {id:751103982,w:4.4,acera:0,p:[[-474.8,-1095.4],[-480.4,-1087.8]]},
   {id:772875473,w:4.4,acera:0,p:[[-464.6,-1109.6],[-474.8,-1095.4]]},
   {id:751103978,w:4.4,acera:0,p:[[-458.4,-1116.6],[-464.6,-1109.6]]},
   {id:71810120,w:6.6,acera:0,p:[[-458.4,-1116.6],[-454.9,-1120.9]]}]}
})
