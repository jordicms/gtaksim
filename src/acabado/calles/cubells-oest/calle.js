import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Mestre Cubells, hasta les Oliveres.
export default tramo({
 id:'cubells-oest',nombre:'Carrer del Mestre Cubells',via:"Mestre Cubells",caras:{...caras,...torres},
 zona:[-1186,-1070,128,163],relleno:1.5,
 vias:[23970101],
 locales:{direccion:/Cubells, (28|32|35|37)(?!\d)/,vueltas:['llauradors-side','llauradors-gallery']}
})
