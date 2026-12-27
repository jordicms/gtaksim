import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// Del Pont de Ferro a Alacant, con la ermita de Santa Rita.
export default boca({
 id:'clot-nord',vista,nombre:'Carrer del Clot, del Pont de Ferro a Alacant',via:'Clot',caras:{...caras,...torres},
 vias:[71810138,689505088,690922446],zona:[-850,-815,-534,-350],suelo:{losa:'rosada',soloAceras:true,hondo:3}
})
