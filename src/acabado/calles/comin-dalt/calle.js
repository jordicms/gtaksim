import {caras} from './caras.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Del supermercado a la avenida de Barcelona.
export default boca({
 id:'comin-dalt',nombre:'Carrer del Doctor Jorge Comín, de Juan Carlos I a Barcelona',via:'Jorge Com',caras:quitando(caras,dibujadas),
 // El supermercado tiene su propia ficha.
 sin:['-781.4,-775.6/-764.6,-774.7/1','-764.6,-774.7/-766.4,-742.0/1'],
 vias:[71810116,71810115,71810133,515062903],zona:[-745,-692,-800,-768],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:71810116,w:4.4,acera:0,p:[[-701.3,-778.1],[-721.9,-780.1],[-846,-786.8],[-858.2,-787.5]]},
   {id:71810115,w:4.4,acera:0,p:[[-701.3,-778.1],[-682.1,-778.3]]},
   {id:71810133,w:4.4,acera:0,p:[[-682.1,-778.3],[-696.9,-784.2]]},
   {id:515062903,w:4.4,acera:0,p:[[-682.1,-778.3],[-690.6,-793]]}]}
})
