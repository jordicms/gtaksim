import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Músic Albéniz, hasta Leopoldo Querol.
export default tramo({
 id:'albeniz-est',nombre:'Carrer del Músic Albéniz',via:"Músic Albéniz",caras:{...caras,...torres},
 zona:[-937,-816,263,308],relleno:1.5,
 vias:[215621392],
 locales:{direccion:/Albéniz,? (14|16|21)(?!\d)/,vueltas:['rebeca-side','grupo-side']}
})
