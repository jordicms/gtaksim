import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Alacant a la plaza de la Estación.
export default boca({
 id:'clot-sud',vista,nombre:'Carrer del Clot, de Alacant a la Estació',via:'Clot',caras:{...caras,...torres},
 vias:[71810138],zona:[-850,-798,-350,-194],suelo:{losa:'rosada',soloAceras:true,hondo:3}
})
