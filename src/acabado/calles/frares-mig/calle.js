import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Els Frares, de Ferrocarril a Jaume I.
export default tramo({
 id:'frares-mig',nombre:'Carrer dels Frares, tramo central',via:"Carrer dels Frares",caras:{...caras,...torres},
 zona:[-700,-440,931,1046],relleno:1.5,
 vias:[37524407,224867479,515062904,586081270]
})
