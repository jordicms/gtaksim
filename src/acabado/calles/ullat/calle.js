import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De la Font Pollosa a les Agulles.
export default boca({
 id:'ullat',nombre:'Carrer de l\'Ullat Salat',via:'Ullat Salat',caras:{...caras,...torres},
 vias:[24000995],zona:[-395,-242,-564,-538],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
