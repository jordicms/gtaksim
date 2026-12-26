import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'

// L'Azahar, junto a Jaume I.
export default tramo({
 id:'azahar',nombre:"Carrer de l'Azahar",via:"de l'Azahar",caras,
 zona:[-506,-420,1474,1507],relleno:1.5,
 vias:[24035715],
 locales:{direccion:/^(Carrer |C\/ )?Azahar/}
})
