import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Jaume I a la Corte.
export default boca({
 id:'las-vegas',nombre:'Carrer de Las Vegas',via:'Las Vegas',caras:{...caras,...torres},
 vias:[24034795],zona:[-454,-152,-260,-220],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
