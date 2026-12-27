import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../maritim/tramo.js'
import vista from './vista.js'

// De los veleros a Villa Elisa y el hotel.
export default tramo({id:'maritim-coloma-1670',vista,nombre:'Passeig Marítim de Pilar Coloma, cuarto tramo',via:'Pilar Coloma',z0:-1670,z1:-1430,cada:13.8,caras:{...caras,...torres}})
