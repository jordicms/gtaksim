import {alzadosPaseo} from './paseo.js'
import {alzadosNorte} from './norte.js'
import {alzadosSur} from './sur.js'
import {alzadosPedrera} from './pedrera.js'
import {alzadosAdosados} from './adosados.js'
import {alzadosCentro} from './centro.js'
import {alzadosPoniente} from './poniente.js'
import {alzadosLinde} from './linde.js'

// C, Voramar · dieciocho casillas: X de -4 a 0, Z de -11 a -8.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
export const alzadosCVoramar=[...alzadosPaseo,...alzadosNorte,...alzadosSur,...alzadosPedrera,
 ...alzadosAdosados,...alzadosCentro,...alzadosPoniente,...alzadosLinde]
