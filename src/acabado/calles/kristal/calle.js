import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import {frente} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// Los costados de la bolera Kristal y su camino de entrada desde Frares. El frente ya
// viene dibujado en el juego y se queda como estaba.
export default tramo({
 id:'kristal',nombre:'Camino de la bolera Kristal',via:'Benicàssim',caras:quitando(caras,frente),
 zona:[-860,-790,835,922],relleno:0,
 vias:[26181776]
})
