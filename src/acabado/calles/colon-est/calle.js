import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Cristóbal Colón, hasta Leopoldo Querol.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras.
 apliques:[[-919.4,152.42,1.614],[-888.6,163.76,-1.543]],
 id:'colon-est',vista,nombre:'Carrer de Cristóbal Colón',via:"Cristóbal Colón",caras:quitando({...caras,...torres},dibujadas),
 zona:[-924,-809,143,177],relleno:1.5,
 vias:[23957571],
 locales:{direccion:/Colón, [56](?!\d)/}
})
