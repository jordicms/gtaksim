import {caras} from './caras.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De Boniche al sur.
export default boca({
 id:'martos',nombre:'Carrer de Martos',via:'Martos',caras:quitando(caras,dibujadas),
 vias:[24884038],zona:[-732,-700,481,623],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
