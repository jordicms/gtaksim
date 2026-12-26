import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De les Agulles a la Corte.
export default boca({
 id:'bonet-tarrega',nombre:'Carrer del Concejal Juan Bonet Tárrega',via:'Bonet',caras:{...caras,...torres},
 vias:[24002399],zona:[-255,-124,-502,-468],suelo:{soloAceras:true,sinSolera:true,hondo:3},
 direccion:/Bonet Tàrrega, 1(?!\d)/
})
