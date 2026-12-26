import {caras} from './caras.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// El colegio de ladrillo de Alquerías del Niño Perdido (finca 3629).
export default boca({
 id:'escola-sud',nombre:'Carrer Alquerías del Niño Perdido',caras:quitando(caras,dibujadas),
 vias:[24748297,467797854],zona:[-318,-284,3158,3328]
})
