import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Romerets a Alcalà del Júcar.
export default boca({
 id:'octubre',nombre:'Carrer del Nou d\'octubre',via:'Nou d\'octubre',caras:{...caras,...torres},
 vias:[24035208,364305072],zona:[-656,-594,350,615],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
