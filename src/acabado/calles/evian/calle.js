import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Évian-les-Bains, de la plaza de les Corts a Miquel Peris.
export default tramo({
 id:'evian',nombre:'Carrer d’Évian-les-Bains',via:"d'Evian-les-Bains",caras:{...caras,...torres},
 zona:[-980,-816,309,357],relleno:1.5,
 vias:[374568960],
 locales:{direccion:/Évian-les-Bains, (2|4|19)(?!\d)/,vueltas:['uji-tienda']}
})
