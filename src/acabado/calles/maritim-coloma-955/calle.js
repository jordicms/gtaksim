import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../maritim/tramo.js'
import vista from './vista.js'

// De la Biblioteca del Mar a la torre de Coloma. Los dos puestos de la playa se
// atienden por ventanilla: siguen con su modelo de src/nordShops.js.
export default tramo({id:'maritim-coloma-955',vista,nombre:'Passeig Marítim de Pilar Coloma, primer tramo',via:'Pilar Coloma',z0:-955,z1:-718,cada:13.8,caras:{...caras,...torres}})
