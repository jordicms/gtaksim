import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De les Agulles a la Corte.
export default boca({
 id:'almadrava',nombre:'Carrer Almadrava',via:'Carrer Almadrava',caras:{...caras,...torres},
 vias:[24002371],zona:[-252,-113,-578,-550],suelo:{soloAceras:true,sinSolera:true,hondo:3}
})
