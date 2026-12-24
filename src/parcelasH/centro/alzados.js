import './pinar.js'
import './pobla.js'
import './jabalon.js'
import './tajo.js'
import './melodia.js'
import {filas} from './taller.js'
import {teja} from '../../parcelasG/taller.js'
import {apoyos} from './apoyos.js'
// Cada cuerpo se apoya en su punto de la ladera, no en el de toda la finca.
const asienta=row=>row[4].whole&&apoyos.has(row[0])?[...row.slice(0,4),{...row[4],align:apoyos.get(row[0])}]:row
export const alzadosHCentro=filas().map(teja).map(asienta)
