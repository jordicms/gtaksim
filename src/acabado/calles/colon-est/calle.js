import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Cristóbal Colón, hasta Leopoldo Querol.
export default tramo({
 id:'colon-est',vista,nombre:'Carrer de Cristóbal Colón',via:"Cristóbal Colón",caras:{...caras,...torres},
 zona:[-924,-809,143,177],relleno:1.5,
 vias:[23957571],
 locales:{direccion:/Colón, [56](?!\d)/}
})
