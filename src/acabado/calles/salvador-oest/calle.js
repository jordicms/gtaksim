import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {masia} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// Carles Salvador, de la avenida de Castelló a Leopoldo Querol.
export default tramo({
 id:'salvador-oest',nombre:'Carrer de Carles Salvador, tramo oeste',via:'Carles Salvador',caras:quitando({...caras,...torres},masia),vista,
 zona:[-1172,-898,405,476],relleno:1.5,
 vias:[24020083,24020090,40850412]
})
