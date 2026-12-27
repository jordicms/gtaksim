import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'
import vista from './vista.js'

// Cristóbal Colón, hasta Leopoldo Querol.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-866.9,154.93,1.621],[-919.2,162.32,-1.539],[-884.5,163.94,-1.517]],
 id:'colon-est',vista,nombre:'Carrer de Cristóbal Colón',via:"Cristóbal Colón",caras:quitando({...caras,...torres},dibujadas),
 zona:[-924,-809,143,177],relleno:1.5,
 vias:[23957571],
 locales:{direccion:/Colón, [56](?!\d)/}
})
