import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Guitarrista Tárrega, hasta Leopoldo Querol.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras.
 apliques:[[-913.3,221.28,-1.536],[-842,208.47,1.545]],
 id:'tarrega-est',vista,nombre:'Carrer del Guitarrista Tárrega',via:"Guitarrista Tárrega",caras:quitando({...caras,...torres},dibujadas),
 zona:[-930,-805,202,231],relleno:1.5,
 vias:[24807449],
 locales:{direccion:/Tárrega, (20(?!\d)|2B)/}
})
