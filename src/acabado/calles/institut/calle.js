import {caras} from './caras.js'
import {tramo} from '../terra/tramo.js'

// El centro escolar entre la vía y la calle de poniente: dos cuerpos de aulas, el gimnasio
// y el porche del patio. Se ve desde la calle que lo rodea.
export default tramo({
 id:'institut',nombre:'Calle del centro escolar',via:'Benicàssim',caras,
 zona:[-1005,-860,470,690],relleno:1.5,
 vias:[40850411]
})
