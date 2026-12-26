import {caras} from './caras.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// La nave gris junto a la gasolinera (finca 6150).
export default boca({
 id:'montecasim',nombre:'Servei de la N-340',via:'',caras,vista,
 vias:[297971759,297971732],zona:[-1092,-1064,-533,-479],
 // El de este lado de la carretera: Montecasim I.
 direccion:/^N-340, km 988 · lado del pueblo$/
})
