import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'

// Avinguda del Ferrocarril, de Joanot Martorell a Frares: la curva, el enlace con Quatre
// Vents y el carril bici. Al oeste, la antigua vía; al este, las casas de Ametlers.
export default tramo({
 id:'ferrocarril-z650',nombre:'Avinguda del Ferrocarril, Z 650 a 960',via:'del Ferrocarril',caras,
 zona:[-775,-690,650,960],relleno:1.5,
 vias:[24035564,1050525545,224867482]
})
