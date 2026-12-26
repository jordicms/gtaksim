import {caras} from './caras.js'
import {bloques} from './bloques.js'
import {boca} from '../bocas/boca.js'

// El bloque de nueve plantas de Conde Bau.
export default boca({
 id:'espadilla',nombre:'Carrer d\'Espadilla',via:'Espadilla',caras:{...caras,...bloques},
 vias:[1122043820],zona:[-232,-134,-1162,-1092],suelo:{soloAceras:true,hondo:3}
})
