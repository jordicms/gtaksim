import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../maritim/tramo.js'
import vista from './vista.js'

// Del jardín público a Villa Isabel.
export default tramo({id:'maritim-coloma-1195',vista,nombre:'Passeig Marítim de Pilar Coloma, segundo tramo',via:'Pilar Coloma',z0:-1195,z1:-955,cada:13.8,caras:{...caras,...torres}})
