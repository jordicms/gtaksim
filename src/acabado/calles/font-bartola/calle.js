import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De Carles Sarthou a Jorge Comín.
export default boca({
 id:'font-bartola',nombre:'Carrer de la Font de la Bartola',via:'Font de la Bartola',caras:quitando({...caras,...torres},dibujadas),
 vias:[37524043,23958844],zona:[-678,-654,-782,-600],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
