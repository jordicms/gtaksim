import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De la Corte a Jaume I.
export default boca({
 id:'torre-baix',vista,nombre:'Carrer de la Torre Sant Vicent, de la Corte a Jaume I',via:'Torre Sant Vicent',caras:{...caras,...torres},
 vias:[224867485],zona:[-455,-179,-92,-46],suelo:{soloAceras:true,hondo:3},
 // La nave de piedra de la esquina de la Corte.
 sin:['-204.2,-49.9/-193.5,-49.1/1'],
 direccion:/Torre Sant Vicent(, (8|20)(?!\d)|$)/
})
