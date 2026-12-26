import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Bisbe Serra a la farmacia.
export default boca({
 id:'barcelona-mig',vista,nombre:'Avinguda de Barcelona, del 52 al 87',via:'Avinguda de Barcelona',caras:{...caras,...torres},
 vias:[866472330],zona:[-470,-262,-1405,-1117],suelo:{soloAceras:true,hondo:3},
 direccion:/Barcelona, (52|66|71|87)(?!\d)/
})
