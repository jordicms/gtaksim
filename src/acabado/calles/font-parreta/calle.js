import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De Carles Sarthou a Jorge Comín.
export default boca({
 id:'font-parreta',nombre:'Carrer de la Font de la Parreta',via:'Font de la Parreta',caras:quitando({...caras,...torres},dibujadas),
 vias:[23958845,37524042],zona:[-568,-546,-776,-602],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
