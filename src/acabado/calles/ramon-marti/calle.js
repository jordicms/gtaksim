import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Tirant lo Blanc a Oceania.
export default boca({
 id:'ramon-marti',nombre:'Carrer de Francisco Ramón Martí',via:'Francisco Ramón',caras:{...caras,...torres},
 vias:[24003241],zona:[-698,-522,-222,-192],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
