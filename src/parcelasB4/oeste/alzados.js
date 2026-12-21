import {querolMar} from './querolMar.js'
import {querolTierra} from './querolTierra.js'
import {querolFruteria} from './querolFruteria.js'
import {tarregaLadrillo} from './tarregaLadrillo.js'
import {tarregaTerrazas} from './tarregaTerrazas.js'
import {tarregaVioleta} from './tarregaVioleta.js'
import {albenizRena} from './albenizRena.js'
import {albenizMiradores} from './albenizMiradores.js'
import {peris66} from './peris66.js'
import {evianSur} from './evianSur.js'
import {evianNorte} from './evianNorte.js'
import {boniche} from './boniche.js'

// B4.5 y B4.6 · casillas -5,1 y -4,1.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
export const alzadosOeste=[
 ...querolMar,...querolTierra,...querolFruteria,
 ...tarregaLadrillo,...tarregaTerrazas,...tarregaVioleta,
 ...albenizRena,...albenizMiradores,...peris66,
 ...evianSur,...evianNorte,...boniche
]
