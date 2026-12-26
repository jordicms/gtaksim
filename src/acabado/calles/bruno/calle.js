import {caras} from './caras.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// El restaurante de la carretera del Desert, junto a El Refugi.
export default boca({
 id:'bruno',nombre:'Bruno, a la Carretera del Desert',via:'',caras,vista,
 vias:[443045712],zona:[-4395,-4325,1585,1645],campo:true,
 // Su único local.
 direccion:/^CV-147, km 7$/
})
