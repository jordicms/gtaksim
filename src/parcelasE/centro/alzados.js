// E centro · trece casillas: X de -8 a -1 en Z 8, y X de -5 a -1 en Z 9.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
import {filas} from './obra.js'
import './ferrandis.js'
import './jaume.js'
import {casetaElectrica} from './urbanizaciones.js'
import './punta.js'
import './gimeno.js'

export const alzadosECentro=[...filas(),...casetaElectrica]
