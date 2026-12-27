import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'

// Terraza medida por highBalconies.js, sin registro de fachada.
const aparte=['-874.7,3.7/-874.2,-2.6/7']

// Secretari Chornet, de Sant Tomàs a la plaza.
export default tramo({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-903.5,-22.76,1.646],[-847.47,-7.96,-1.478]],
 id:'chornet',vista,nombre:'Carrer del Secretari Chornet',via:"Secretari Chornet",caras:quitando({...caras,...torres},aparte),
 zona:[-988,-816,-38,8],relleno:1.5,
 vias:[23995531,246433478,246433479],
 locales:{direccion:/(Secretari|Secretario) Chornet,? (1|2|3|5|10|13|15|17|18|24|25)(?!\d)/}
})
