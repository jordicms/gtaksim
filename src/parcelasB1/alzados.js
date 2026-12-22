import {arrufat,arrufatOest,teula,teulaEst,tallada} from './fonts.js'
import {naves} from './naves.js'
import {muntaner} from './muntaner.js'
import {escola,cuartel} from './escola.js'
import {masies} from './masies.js'
// B1 · estación, Santa Àgueda y Molinàs, ocho casillas: X -9 y -8, Z de -2 a 1.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
export const alzadosB1=[...muntaner,...escola,...cuartel,...masies,...arrufat,...arrufatOest,...teula,...teulaEst,...tallada,...naves]
