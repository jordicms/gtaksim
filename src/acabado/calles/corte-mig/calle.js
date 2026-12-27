import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// De Violant de Casalduch al cruce con la Torre Sant Vicent.
export default boca({
 id:'corte-mig',nombre:'Carrer de la Corte, de Violant de Casalduch a la Torre',via:'la Corte',caras:quitando({...caras,...torres},dibujadas),
 vias:[169409381],zona:[-200,-112,-415,-72],suelo:{soloAceras:true,hondo:3}
})
