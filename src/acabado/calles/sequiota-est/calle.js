import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// La Sequiota, de l’Estatut a Leopoldo Querol.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-837.9,85.63,1.635,2]],
 id:'sequiota-est',vista,nombre:'Carrer de la Sequiota',via:"la Sequiota",caras,
 zona:[-916,-815,44,123],relleno:1.5,
 vias:[23957522,23957692],
 // La rigola se metía en la glorieta de Miquel Peris.
 suelo:{limpiar:{rigolas:[[[-818.6,110.1],[-814,114.4]]]}},
 locales:{direccion:/Sequiota, (8|15|19|21)(?!\d)/}
})
