import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-942.9,285.45,-1.677,2],[-985.38,275.92,1.46,2]],
 id:'albeniz',nombre:'Carrer Albéniz',caras,vista,
 vias:[24020079],zona:[-986,-938,268,290],
 direccion:/^Albéniz, [35](?!\d)/,vueltas:['albeniz-angle']
})
