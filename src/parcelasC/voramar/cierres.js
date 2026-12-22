import {cortes} from './cortes.js'
import {limitesPaseo} from './cercasPaseo.js'
import {limitesLindes} from './lindes.js'

// C, Voramar · dieciocho casillas: X de -4 a 0, Z de -11 a -8.
// Mismas filas que limitesB4 y cortesB4.
export const limitesCVoramar=[...limitesPaseo,...limitesLindes]
export const cortesCVoramar=cortes
