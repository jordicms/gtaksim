import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De Violant de Casalduch al cruce con la Torre Sant Vicent.
export default boca({
 id:'corte-mig',nombre:'Carrer de la Corte, de Violant de Casalduch a la Torre',via:'la Corte',caras:{...caras,...torres},
 vias:[169409381],zona:[-200,-112,-415,-72],suelo:{soloAceras:true,hondo:3}
})
