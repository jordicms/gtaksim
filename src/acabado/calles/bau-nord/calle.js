import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Jorge Comín a Espadilla.
export default boca({
 id:'bau-nord',vista,nombre:'Carrer del Conde Bau, de Jorge Comín a Espadilla',via:'Conde Bau',caras:{...caras,...torres},
 vias:[24030582],zona:[-196,-134,-1092,-750],suelo:{soloAceras:true,hondo:3}
})
