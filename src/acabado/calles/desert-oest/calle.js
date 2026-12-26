import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'

// El Desert, hasta les Oliveres.
export default tramo({
 id:'desert-oest',nombre:'Carrer del Desert',via:"Desert",caras:{...caras,...torres},
 zona:[-1205,-1086,194,246],relleno:1.5,
 vias:[23911012,23977070,38620392,586081325,1584706645],
 locales:{direccion:/Desert, (24|27)(?!\d)/}
})
