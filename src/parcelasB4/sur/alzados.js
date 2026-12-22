import {jaumeParejas} from './jaumeParejas.js'
import {gladiolOeste} from './gladiolOeste.js'
import {jaumeEste} from './jaumeEste.js'
import {hilerasFarja} from './hilerasFarja.js'

// B4.7 y B4.8 · casillas -3,1 y -2,1.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
export const alzadosSur=[...jaumeParejas,...gladiolOeste,...jaumeEste,...hilerasFarja]
