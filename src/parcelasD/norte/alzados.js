// D norte · catorce casillas: X de -9 a 0, Z 2 y 3.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
// Las parcelas se describen por calles; el generador las reparte en sus caras.
import './castello.js'
import './farja.js'
import './poligon.js'
import './platja.js'
import './boniche.js'
import './gladiol.js'
import './riuAnna.js'
import './romerets.js'
import './ferrocarril.js'
import {medidas,marquesinas} from './taller.js'

export const alzadosDNorte=[...medidas(),...marquesinas]
