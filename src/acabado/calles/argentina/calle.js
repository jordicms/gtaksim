import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// Tramo del edificio blanco de cornisas ocres (finca 5671).
export default boca({
 id:'argentina',nombre:'Carrer Argentina',caras:{...caras,...torres},vista,
 vias:[586081026],zona:[-300,-212,580,600]
})
