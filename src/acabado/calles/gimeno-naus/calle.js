import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// El camino de la explanada, entre Ferrocarril y la N-340: la nave blanca y las casas de
// teja con patio que tiene detrás (15217 y 15219). La huella 15220 sale en el Catastro,
// pero en la ortofoto es una solera con escombro: no se le levanta fachada.
export default tramo({
 id:'gimeno-naus',nombre:'Camino de la explanada de Gimeno Tomás',via:'Benicàssim',caras:{...caras,...torres},
 zona:[-1072,-743,1225,1330],relleno:0,
 vias:[558248506]
})
