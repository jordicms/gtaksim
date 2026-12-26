import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De Romerets a Boniche.
export default boca({
 id:'cremaller',nombre:'Carrer del Cremaller',via:'Cremaller',caras:quitando({...caras,...torres},dibujadas),
 vias:[24035207],zona:[-716,-640,278,489],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
