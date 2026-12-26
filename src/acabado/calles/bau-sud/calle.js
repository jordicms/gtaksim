import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Espadilla a Baladres.
export default boca({
 id:'bau-sud',vista,nombre:'Carrer del Conde Bau, de Espadilla a Baladres',via:'Conde Bau',caras:{...caras,...torres},
 vias:[24030582],zona:[-190,-118,-1402,-1092],suelo:{soloAceras:true,hondo:3}
})
