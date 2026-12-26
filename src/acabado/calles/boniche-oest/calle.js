import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Boniche, de Ferrocarril a Jaume I.
export default tramo({
 id:'boniche-oest',nombre:'Carrer de Boniche, tramo oeste',via:'de Boniche',caras:quitando({...caras,...torres},dibujadas),
 zona:[-762,-458,444,504],relleno:1.5,mirar:{fondo:27},
 vias:[24035206]
})
