import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// Entre la rotonda del Pont de Ferro y Moscatell.
export default boca({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-879.43,-546.89,-0.092,2]],
 id:'alameda',nombre:'Carrer de l\'Alameda',via:'l\'Alameda',caras,
 vias:[23977352],zona:[-895,-862,-612,-544],suelo:{soloAceras:true,sinSolera:true,hondo:3},
 direccion:/(Alameda|Albereda), [59](?!\d)/
})
