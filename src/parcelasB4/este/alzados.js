// B4.3 y B4.4 · casillas -3,0 y -2,0.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
import {tramuntanaEste} from './tramuntanaEste.js'
import {interiorTramuntana} from './interiorTramuntana.js'
import {jaumeOeste} from './jaumeOeste.js'
import {paseoEste} from './paseoEste.js'
import {gregalEste} from './gregalEste.js'
import {hileraRemolins} from './hileraRemolins.js'
import {corteEste} from './corteEste.js'

export const alzadosEste=[
 ...tramuntanaEste,...interiorTramuntana,...jaumeOeste,
 ...paseoEste,...gregalEste,...hileraRemolins,...corteEste
]
