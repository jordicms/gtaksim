import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// El Trinquet, de Sant Tomàs a Bayer.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-950.8,-329.44,1.529],[-926.91,-331.0,1.528]],
 id:'trinquet',nombre:'Carrer el Trinquet',via:"el Trinquet",caras:quitando({...caras,...torres},dibujadas),
 zona:[-965,-913,-342,-312],relleno:1.5,
 vias:[23957721],
 locales:{direccion:/Trinquet, 3(?!\d)/}
})
