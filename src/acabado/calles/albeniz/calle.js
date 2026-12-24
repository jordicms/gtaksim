import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

export default boca({
 id:'albeniz',nombre:'Carrer Albéniz',caras,vista,
 vias:[24020079],zona:[-986,-938,268,290],
 direccion:/^Albéniz, [35](?!\d)/,vueltas:['albeniz-angle']
})
