import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De Voramar al Termalisme.
export default boca({
 id:'pontazgo',nombre:'Carrer del Pontazgo',via:'Pontazgo',caras:quitando({...caras,...torres},dibujadas),
 vias:[24883771,215836455],zona:[-2,194,-1885,-1760],suelo:{soloAceras:true,hondo:3}
})
