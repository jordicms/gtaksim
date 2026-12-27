import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Músic Albéniz, hasta Leopoldo Querol.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-926.0,271.38,1.605],[-912.8,271.92,1.608]],
 id:'albeniz-est',vista,nombre:'Carrer del Músic Albéniz',via:"Músic Albéniz",caras:{...caras,...torres},
 zona:[-937,-816,263,308],relleno:1.5,
 vias:[215621392],
 suelo:{explanadas:[{p:[[-942.4,285.6],[-932.4,285],[-933.5,296.8],[-933.9,300.4],[-934.8,309],[-944.9,309],[-943.6,297]]}]},
 locales:{direccion:/Albéniz,? (14|16|21)(?!\d)/,vueltas:['rebeca-side','grupo-side']}
})
