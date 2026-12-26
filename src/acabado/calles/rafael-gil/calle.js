import {caras} from './caras.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De Mossén Escoin a la Corte.
export default boca({
 id:'rafael-gil',nombre:'Carrer de Rafael Gil',via:'Rafael Gil',caras:quitando(caras,dibujadas),
 vias:[24034632],zona:[-288,-166,-130,-104],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
