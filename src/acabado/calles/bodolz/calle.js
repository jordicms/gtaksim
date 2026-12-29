import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Strasse Bodolz, de Desert a Manuel Gual.
export default tramo({
 id:'bodolz',vista,nombre:'Strasse Bodolz',via:"Strasse Bodolz",caras:{...caras,...torres},
 zona:[-1134,-1082,217,454],relleno:1.5,
 vias:[24020082,34379223,577528247],
 locales:{direccion:/Bodolz, (6|12)(?!\d)/}
})
