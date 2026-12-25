import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Jaume I a la plaza de la Estación, por la piscina y el pabellón.
export default boca({
 id:'torre-dalt',vista,nombre:'Carrer de la Torre Sant Vicent, de Jaume I a la Estació',via:'Torre Sant Vicent',caras:{...caras,...torres},
 vias:[297971729],zona:[-766,-455,-122,-58],
 suelo:{soloAceras:true,hondo:3,tierra:[[-688,-597,1]]},
 direccion:/Torre Sant Vicent, 4[13](?!\d)/
})
