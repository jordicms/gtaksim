import {boca} from '../bocas/boca.js'
import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import vista from './vista.js'

// Primeros noventa metros del Carrer els Baladres, desde el paseo.
export default boca({
 id:'maritim-baladres',vista,nombre:'Carrer els Baladres',caras:{...caras,...torres},
 vias:[24030906],zona:[-135,-41.5,-1412,-1380]
})
