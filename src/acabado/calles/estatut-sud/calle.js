import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// L'Estatut, de Cristóbal Colón a Albéniz.
export default tramo({
 id:'estatut-sud',nombre:'Carrer de l’Estatut, tramo sur',via:"Estatut",caras:{...caras,...torres},
 zona:[-951,-911,157,280],relleno:1.5,
 vias:[23946322],
 locales:{direccion:/Estatut, 45(?!\d)/}
})
