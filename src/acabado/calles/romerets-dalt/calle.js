import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Miquel Peris a la rotonda, en diagonal.
export default boca({
 id:'romerets-dalt',vista,nombre:'Carrer dels Romerets, de Miquel Peris a la rotonda',via:'Romerets',caras:{...caras,...torres},
 vias:[586081297,586081298,586081300,1017329980,223025597,52099245,586081286,586081294,586081293],zona:[-792,-602,117,356],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:586081297,w:4.4,acera:0,p:[[-793.4,119.9],[-784,124.9]]},
   {id:586081298,w:4.4,acera:0,p:[[-784,124.9],[-757.9,145.1]]},
   {id:586081300,w:4.4,acera:0,p:[[-799.6,117.3],[-793.4,119.9]]},
   {id:1017329980,w:4.4,acera:0,p:[[-753,153.5],[-751.3,165.3]]},
   {id:52099245,w:6.6,acera:0,p:[[-703.5,213],[-698.9,216.6]]},
   {id:586081286,w:6.6,acera:0,p:[[-698.9,216.6],[-689.8,225.5]]}]}
})
