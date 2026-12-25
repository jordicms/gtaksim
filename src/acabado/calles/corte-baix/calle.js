import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {colores} from '../ferrandis-corte/colores.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// Del cruce con la Torre Sant Vicent a la plaza de la torre.
export default boca({
 id:'corte-baix',vista,nombre:'Carrer de la Corte, de la Torre a la plaza de la torre',via:'la Corte',caras:{...caras,...torres},sin:colores,
 vias:[169409381,169409383],zona:[-235,-160,-72,176],suelo:{soloAceras:true,hondo:3}
})
