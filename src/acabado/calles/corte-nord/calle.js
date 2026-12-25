import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Jorge Comín a Violant de Casalduch, por detrás de las villas.
export default boca({
 id:'corte-nord',vista,nombre:'Carrer de la Corte, de Jorge Comín a Violant de Casalduch',via:'la Corte',caras:{...caras,...torres},
 vias:[169409381],zona:[-150,-80,-752,-415],suelo:{soloAceras:true,hondo:3}
})
