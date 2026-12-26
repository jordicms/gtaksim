import {caras} from './caras.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De la avenida al paseo.
export default boca({
 id:'baladres',nombre:'Carrer els Baladres',via:'els Baladres',caras:quitando(caras,dibujadas),
 vias:[24030904,498387451],zona:[-250,-128,-1418,-1388],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
