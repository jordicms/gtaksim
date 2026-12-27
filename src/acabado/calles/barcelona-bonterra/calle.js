import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Jorge Comín a la rotonda de Jaume I, junto al camping.
export default boca({
 id:'barcelona-bonterra',vista,nombre:'Avinguda de Barcelona, del 41 al 47',via:'Avinguda de Barcelona',caras:{...caras,...torres},
 vias:[519123026,470381887,625615133],zona:[-700,-512,-1034,-790],suelo:{losa:'recuadros',soloAceras:true,hondo:3,ejes:[
   {id:519123026,w:6.6,acera:0,p:[[-690.6,-793],[-686.1,-799.3],[-636.3,-868.9]]},
   {id:470381887,w:6.6,acera:0,p:[[-636.3,-868.9],[-627.2,-881.5]]},
   {id:625615133,w:6.6,acera:0,p:[[-627.2,-881.5],[-584.6,-940.6],[-560.6,-973.8],[-532.3,-1013.1],[-529.8,-1016.6],[-524.4,-1024],[-518.2,-1032]]}]},
 direccion:/Barcelona, (41|47)(?!\d)/
})
