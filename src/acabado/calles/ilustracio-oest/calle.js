import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'

// La Il·lustració, hasta Antonio Puerto.
export default tramo({
 id:'ilustracio-oest',nombre:'Carrer de la Il·lustració',via:"la Il·lustració",caras,
 zona:[-1187,-1102,290,336],relleno:1.5,
 vias:[23957833],
 locales:{direccion:/Ilustració(?:n)?,? (8|10)(?!\d)/,vueltas:['nieves-window']}
})
