import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De Bisbe Serra a la farmacia.
export default boca({
 id:'barcelona-mig',nombre:'Avinguda de Barcelona, del 52 al 87',via:'Avinguda de Barcelona',caras:quitando({...caras,...torres},dibujadas),
 vias:[866472330],zona:[-470,-262,-1405,-1117],suelo:{losa:'recuadros',soloAceras:true,hondo:3},
 direccion:/Barcelona, (52|66|71|87)(?!\d)/
})
