import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// García Sangüesa, hasta les Oliveres.
export default tramo({
 id:'sanguesa-oest',nombre:'Carrer de García Sangüesa',via:"García Sangüesa",caras:{...caras,...torres},
 zona:[-1171,-1068,44,92],relleno:1.5,
 vias:[23957565,170564754],
 locales:{direccion:/Sangüesa, (18|22)(?!\d)/,vueltas:['mica-window']}
})
