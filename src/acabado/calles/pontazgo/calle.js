import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Voramar al Termalisme.
export default boca({
 id:'pontazgo',nombre:'Carrer del Pontazgo',via:'Pontazgo',caras:{...caras,...torres},
 vias:[24883771,215836455],zona:[-2,194,-1885,-1760],suelo:{soloAceras:true,hondo:3}
})
