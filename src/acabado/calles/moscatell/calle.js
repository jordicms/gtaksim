import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// Moscatell, en el casco alto.
export default tramo({
 id:'moscatell',nombre:'Carrer Moscatell',via:"Moscatell",caras:{...caras,...torres},
 zona:[-980,-875,-608,-501],relleno:1.5,
 vias:[23977351],
 locales:{direccion:/Moscatell, 7(?!\d)/}
})
