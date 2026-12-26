import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// El Trinquet, de Sant Tomàs a Bayer.
export default tramo({
 id:'trinquet',nombre:'Carrer el Trinquet',via:"el Trinquet",caras:{...caras,...torres},
 zona:[-965,-913,-342,-312],relleno:1.5,
 vias:[23957721],
 locales:{direccion:/Trinquet, 3(?!\d)/}
})
