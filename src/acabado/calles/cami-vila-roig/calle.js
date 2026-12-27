import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Camino que sube desde Vila-roig.
export default boca({
 id:'cami-vila-roig',nombre:'Camí de Vila-roig',via:'Camí de Vila-roig',caras:{...caras,...torres},
 vias:[443035435,1108967650],zona:[-835,-654,-1679,-1241],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
