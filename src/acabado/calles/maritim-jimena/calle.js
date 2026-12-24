import {boca} from '../bocas/boca.js'
import {caras} from './caras.js'
import vista from './vista.js'

// Bocacalle de Jimena y la Biblioteca del Mar: el bucle asfaltado que llega al
// paseo. Jimena atiende en su terraza y se conserva su modelo.
export default boca({
 id:'maritim-jimena',vista,nombre:'Bocacalle de la Biblioteca del Mar',via:'Benicàssim',caras,
 vias:[37853194,329262103],zona:[-128,-57,-768,-698],suelo:{soloAceras:true,ejes:[{id:329262103,w:4.4,acera:0,p:[[-61.3,-716.2],[-66.4,-709.7],[-75.7,-708.3],[-92.6,-710.1]]},{id:37853194,w:4.4,acera:0,p:[[-94.1,-747.9],[-82.4,-742.4],[-70.4,-730.8],[-61.3,-716.2],[-57.3,-708.6]]}]}
})
